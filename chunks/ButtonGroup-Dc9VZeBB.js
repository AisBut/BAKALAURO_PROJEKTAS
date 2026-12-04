import { K, M as N, N as O, O as Q, Q as R, R as V, g as F, p as l, h as m, l as H, j as k, m as I, n as L, S as W, T as B, q as x, u as A, v as X, d as y, k as n, J as v, x as Y, y as Z, z as $, U as tt, B as et, V as nt, A as st, C as it } from "./index-DwUFKeC2.js";
import { C as ot } from "./CollapsedButtonGroup-CPKpm4Rj.js";
let d;
const at = () => {
  if (d)
    return d;
  const e = K.actions.getComponentDefinition(
    "@budibase/standard-components/button"
  );
  if (!e)
    return d = {}, d;
  const t = N(e);
  let s = {};
  return t?.forEach((o) => {
    s[o.key] = o;
  }), d = s, d;
}, lt = (e) => {
  if (!e?.length)
    return { visible: !0, settingUpdates: {} };
  const t = Q(e);
  let s = !t.find(
    (c) => c.action === "show"
  );
  const o = R(t), a = V(o);
  return a.visible != null && (s = a.visible), { visible: s, settingUpdates: a.settingUpdates };
}, ct = (e, t, s, o) => {
  const a = e?._conditions || e?.conditions, c = O(
    {
      ...e,
      _conditions: a
    },
    t,
    o
  ), { visible: p, settingUpdates: f } = lt(
    c._conditions
  );
  if (!p)
    return null;
  const u = {
    ...c,
    ...f
  };
  return {
    ...u,
    onClick: async () => {
      await (typeof u.onClick == "function" ? u.onClick : s(e.onClick, t))?.();
    }
  };
}, rt = (e, t, s) => {
  if (!e?.length)
    return [];
  const o = at();
  return e.map(
    (a) => ct(
      a,
      t,
      s,
      o
    )
  ).filter(Boolean);
};
function ft(e, t) {
  F(t, !1);
  const s = () => Z(M, "$context", o), [o, a] = $(), c = st();
  let p = l(t, "buttons", 24, () => []), f = l(t, "direction", 8, "row"), u = l(t, "hAlign", 8, "left"), C = l(t, "vAlign", 8, "top"), S = l(t, "gap", 8, "S"), _ = l(t, "collapsed", 8, !1), b = l(t, "collapsedText", 8, "Action"), z = l(t, "collapsedSize", 8, "M");
  const { enrichButtonActions: D } = m("sdk"), M = m("context");
  H(
    () => (k(_()), k(p()), s()),
    () => {
      it(c, _() ? rt(p(), s(), D) : null);
    }
  ), I(), L(), W(e, {
    children: (w, dt) => {
      {
        let U = v(() => ({
          direction: f(),
          hAlign: u(),
          vAlign: C(),
          gap: S(),
          wrap: !0
        }));
        B(w, {
          type: "container",
          get props() {
            return n(U);
          },
          styles: { normal: { height: "100%" } },
          children: (q, pt) => {
            var h = x(), P = A(h);
            {
              var T = (r) => {
                {
                  let g = v(() => b() || "Action");
                  ot(r, {
                    get text() {
                      return n(g);
                    },
                    get buttons() {
                      return n(c);
                    },
                    get size() {
                      return z();
                    }
                  });
                }
              }, E = (r) => {
                var g = x(), G = A(g);
                tt(G, 1, p, nt, (j, i) => {
                  {
                    let J = v(() => (n(i), et(() => ({
                      text: n(i)?.text || "Button",
                      onClick: n(i)?.onClick,
                      type: n(i)?.type,
                      quiet: n(i)?.quiet,
                      disabled: n(i)?.disabled,
                      icon: n(i)?.icon,
                      gap: n(i)?.gap,
                      size: n(i)?.size || "M",
                      _conditions: n(i)?._conditions || n(i)?.conditions
                    }))));
                    B(j, {
                      type: "button",
                      get props() {
                        return n(J);
                      }
                    });
                  }
                }), y(r, g);
              };
              X(P, (r) => {
                _() ? r(T) : r(E, -1);
              });
            }
            y(q, h);
          },
          $$slots: { default: !0 }
        });
      }
    },
    $$slots: { default: !0 }
  }), Y(), a();
}
export {
  ft as default
};

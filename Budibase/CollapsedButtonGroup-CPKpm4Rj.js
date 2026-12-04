import { p as n, u as _, aH as Z, a5 as x, a6 as $, t as b, b as k, d as u, k as t, _ as i, C as q, s as j, Z as D, a9 as E, q as F, U as K, B as d, V as L, A as y, J as C, f as N } from "./index-DwUFKeC2.js";
import { M as O, I as Q } from "./Item-DMQGwmK5.js";
var R = N("<!> <!>", 1);
function Y(P, a) {
  let w = n(a, "buttons", 8), z = n(a, "text", 8, "Action"), B = n(a, "size", 8, "M"), A = n(a, "align", 8, "left"), M = n(a, "offset", 24, () => {
  }), I = n(a, "animate", 24, () => {
  }), o = n(a, "quiet", 8, !1), f = y(), c = y();
  const G = async (e) => {
    t(c)?.hide(), await e.onClick?.();
  };
  var g = R(), m = _(g);
  {
    let e = C(() => !o()), v = C(() => !o());
    Z(m, {
      get size() {
        return B();
      },
      icon: "caret-down",
      get quiet() {
        return o();
      },
      get primary() {
        return o();
      },
      get cta() {
        return t(e);
      },
      get newStyles() {
        return t(v);
      },
      reverse: !0,
      get ref() {
        return t(f);
      },
      set ref(s) {
        q(f, s);
      },
      $$events: {
        click: [
          () => t(c)?.show(),
          function(s) {
            i.call(this, a, s);
          }
        ]
      },
      children: (s, J) => {
        x();
        var r = $();
        b(() => k(r, z() || "Action")), u(s, r);
      },
      $$slots: { default: !0 },
      $$legacy: !0
    });
  }
  var H = j(m, 2);
  D(
    E(H, {
      get align() {
        return A();
      },
      get anchor() {
        return t(f);
      },
      get offset() {
        return M();
      },
      get animate() {
        return I();
      },
      resizable: !1,
      $$events: {
        close: function(e) {
          i.call(this, a, e);
        },
        open: function(e) {
          i.call(this, a, e);
        },
        mouseenter: function(e) {
          i.call(this, a, e);
        },
        mouseleave: function(e) {
          i.call(this, a, e);
        }
      },
      children: (e, v) => {
        O(e, {
          children: (s, J) => {
            var r = F(), S = _(r);
            K(S, 1, w, L, (U, l) => {
              Q(U, {
                get icon() {
                  return t(l), d(() => t(l).icon);
                },
                get disabled() {
                  return t(l), d(() => t(l).disabled);
                },
                $$events: { click: () => G(t(l)) },
                children: (V, T) => {
                  x();
                  var h = $();
                  b(() => k(h, (t(l), d(() => t(l).text || "Button")))), u(V, h);
                },
                $$slots: { default: !0 }
              });
            }), u(s, r);
          },
          $$slots: { default: !0 }
        });
      },
      $$slots: { default: !0 },
      $$legacy: !0
    }),
    (e) => q(c, e),
    () => t(c)
  ), u(P, g);
}
export {
  Y as C
};

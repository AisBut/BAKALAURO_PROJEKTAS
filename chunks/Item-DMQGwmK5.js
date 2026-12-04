import { c as r, F as I, r as v, d, f as _, aZ as $, g as ee, a1 as te, h as ae, p as i, l as se, j as le, m as ne, n as ie, v as C, s as M, k as s, B as w, t as z, a as D, e as h, _ as A, x as oe, A as ce, I as E, au as re, U as ve, az as de, a6 as ue, b as ge, V as _e, J as F, C as fe } from "./index-DwUFKeC2.js";
var he = _('<ul class="spectrum-Menu" role="menu"><!></ul>');
function Ce(m, e) {
  var u = he(), o = r(u);
  I(o, e, "default", {}, null), v(u), d(m, u);
}
var me = _("<div><!></div>"), be = _('<div class="key svelte-1gnt6t5"><!></div>'), ke = _('<div class="keys svelte-1gnt6t5"><!> <!></div>'), xe = _('<li role="menuitem" tabindex="0"><!> <span class="spectrum-Menu-itemLabel svelte-1gnt6t5"><!></span> <!></li>');
function Me(m, e) {
  const u = $(e);
  ee(e, !1);
  const o = ce(), J = te(), W = ae("actionMenu");
  let B = i(e, "icon", 24, () => {
  }), H = i(e, "iconWeight", 8, "regular"), K = i(e, "iconColour", 24, () => {
  }), U = i(e, "iconHidden", 8, !1), V = i(e, "iconAlign", 8, "center"), L = i(e, "disabled", 24, () => {
  }), X = i(e, "noClose", 8, !1), S = i(e, "keyBind", 24, () => {
  });
  const Z = (t) => {
    let a = t?.split("+") || [];
    for (let l = 0; l < a.length; l++)
      a[l].toLowerCase() === "ctrl" && navigator.platform.startsWith("Mac") && (a[l] = "⌘");
    return a;
  }, p = () => {
    W && !X() && W.hideAll(), J("click");
  };
  se(() => le(S()), () => {
    fe(o, Z(S()));
  }), ne(), ie();
  var n = xe();
  let j;
  var q = r(n);
  {
    var G = (t) => {
      var a = me();
      let l;
      var k = r(a);
      {
        let x = F(() => K() || "var(--spectrum-global-color-gray-700)");
        E(k, {
          get name() {
            return B();
          },
          get weight() {
            return H();
          },
          size: "S",
          get color() {
            return s(x);
          }
        });
      }
      v(a), z(() => {
        l = D(a, 1, "icon svelte-1gnt6t5", null, l, { iconHidden: U() }), re(a, `align-self: ${V() ?? ""}`);
      }), d(t, a);
    };
    C(q, (t) => {
      B() && t(G);
    });
  }
  var b = M(q, 2), N = r(b);
  I(N, e, "default", {}, null), v(b);
  var O = M(b, 2);
  {
    var P = (t) => {
      var a = ke(), l = r(a);
      I(l, e, "right", {}, null);
      var k = M(l, 2);
      ve(k, 1, () => s(o), _e, (x, g) => {
        var y = be(), Q = r(y);
        {
          var R = (c) => {
            {
              let f = F(() => (s(g), w(() => s(g).split("!")[1])));
              E(c, {
                size: "XS",
                get weight() {
                  return H();
                },
                get name() {
                  return s(f);
                }
              });
            }
          }, T = de(() => (s(g), w(() => s(g).startsWith("!")))), Y = (c) => {
            var f = ue();
            z(() => ge(f, s(g))), d(c, f);
          };
          C(Q, (c) => {
            s(T) ? c(R) : c(Y, -1);
          });
        }
        v(y), d(x, y);
      }), v(a), d(t, a);
    };
    C(O, (t) => {
      s(o), w(() => s(o)?.length || u.right) && t(P);
    });
  }
  v(n), z(() => j = D(n, 1, "spectrum-Menu-item svelte-1gnt6t5", null, j, { "is-disabled": L() })), h("click", n, function(...t) {
    (L() ? null : p)?.apply(this, t);
  }), h("auxclick", n, function(t) {
    A.call(this, e, t);
  }), h("contextmenu", n, function(t) {
    A.call(this, e, t);
  }), h("keydown", n, function(t) {
    A.call(this, e, t);
  }), d(m, n), oe();
}
export {
  Me as I,
  Ce as M
};

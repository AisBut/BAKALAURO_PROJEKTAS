import { g as I, p as r, h as P, l as w, m as D, n as E, q as G, u as H, v as K, d as m, C as c, k as e, x as L, y as M, z as Q, A as f, c as R, B as n, r as U, t as W, au as X, f as Y, J as Z } from "./index-DwUFKeC2.js";
import { T as $ } from "./TextArea-pudRpvTr.js";
import { F as ee } from "./Field-BPkJ1gq2.js";
var te = Y("<div><!></div>");
function ne(v, l) {
  I(l, !1);
  const g = () => M(T, "$component", _), [_, y] = Q(), h = f();
  let b = r(l, "field", 8), x = r(l, "label", 8), S = r(l, "placeholder", 8), V = r(l, "disabled", 8, !1), A = r(l, "readonly", 8, !1), C = r(l, "defaultValue", 8, ""), p = r(l, "onChange", 8), J = r(l, "helpText", 8, null);
  const T = P("component"), N = [
    {
      constraint: "json",
      type: "json",
      error: "JSON syntax is invalid"
    }
  ];
  let t = f(), i = f();
  const O = (a) => JSON.stringify(a || void 0, null, 4) || "", j = (a) => {
    try {
      return JSON.parse(a);
    } catch {
      return a;
    }
  }, k = (a) => {
    const s = j(a.detail), d = e(i).setValue(s);
    p() && d && p()({ value: s });
  };
  w(() => g(), () => {
    c(h, g().styles?.normal?.height || "124px");
  }), D(), E(), ee(v, {
    get label() {
      return x();
    },
    get field() {
      return b();
    },
    get disabled() {
      return V();
    },
    get readonly() {
      return A();
    },
    get validation() {
      return N;
    },
    get defaultValue() {
      return C();
    },
    get helpText() {
      return J();
    },
    type: "json",
    get fieldState() {
      return e(t);
    },
    set fieldState(a) {
      c(t, a);
    },
    get fieldApi() {
      return e(i);
    },
    set fieldApi(a) {
      c(i, a);
    },
    children: (a, s) => {
      var d = G(), F = H(d);
      {
        var q = (u) => {
          var o = te(), z = R(o);
          {
            let B = Z(() => (e(t), n(() => O(e(t).value))));
            $(z, {
              get value() {
                return e(B);
              },
              get disabled() {
                return e(t), n(() => e(t).disabled);
              },
              get readonly() {
                return e(t), n(() => e(t).readonly);
              },
              get error() {
                return e(t), n(() => e(t).error);
              },
              get id() {
                return e(t), n(() => e(t).fieldId);
              },
              get placeholder() {
                return S();
              },
              $$events: { change: k }
            });
          }
          U(o), W(() => X(o, `--height: ${e(h) ?? ""};`)), m(u, o);
        };
        K(F, (u) => {
          e(t) && u(q);
        });
      }
      m(a, d);
    },
    $$slots: { default: !0 },
    $$legacy: !0
  }), L(), y();
}
export {
  ne as default
};

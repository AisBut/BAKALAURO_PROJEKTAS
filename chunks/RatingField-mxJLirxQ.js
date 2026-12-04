import { g as Q, p as n, l as C, j as m, k as e, m as W, n as Y, U as Z, d as L, C as s, ba as P, B, x as $, A as c, f as O, r as k, c as E, I as ee, t as te, a as I, au as ae, e as f, J as le, V as re } from "./index-DwUFKeC2.js";
import { F as ne } from "./Field-BPkJ1gq2.js";
var se = O('<button type="button"><div><!></div></button>'), oe = O('<div class="rating-container svelte-1np9d43"></div>');
function ce(U, l) {
  Q(l, !1);
  const w = c(), R = c(), d = c();
  let y = n(l, "colour", 8, ""), X = n(l, "disabled", 8, !1), j = n(l, "readonly", 8, !1), q = n(l, "field", 8), G = n(l, "label", 8), H = n(l, "numberOfStars", 8, 5), p = n(l, "size", 8, "L"), J = n(l, "type", 8, "star"), b = n(l, "variant", 8, "Primary"), N = n(l, "validation", 8), x = n(l, "onChange", 8), u = c(null), o = c(), h = c(), z = c();
  const T = {
    Primary: "var(--primaryColor)",
    Secondary: "var(--primaryColorHover)",
    Mono: "var(--spectrum-global-color-gray-900)",
    Gold: "var(--spectrum-global-color-yellow-500)",
    Red: "var(--spectrum-global-color-red-500)",
    Custom: "var(--primaryColor)"
  }, A = { XS: 0.25, S: 0.5, M: 1, L: 1.5, XL: 2 }, F = (t) => {
    if (e(d)) {
      const v = e(h)?.setValue(t);
      x() && v && x()({ value: t });
    }
  }, g = (t, v) => typeof t == "number" && t >= v + 1;
  C(() => (m(b()), m(y())), () => {
    s(w, b() === "Custom" && y() ? y() : T[b()] || "var(--primaryColor)");
  }), C(() => m(p()), () => {
    s(R, A[p()] || A.M);
  }), C(() => e(o), () => {
    s(d, !e(o)?.disabled && !e(o)?.readonly);
  }), W(), Y(), ne(U, {
    get label() {
      return G();
    },
    get field() {
      return q();
    },
    get disabled() {
      return X();
    },
    get readonly() {
      return j();
    },
    get validation() {
      return N();
    },
    get type() {
      return m(P), B(() => P.NUMBER);
    },
    defaultValue: "0",
    get fieldState() {
      return e(o);
    },
    set fieldState(t) {
      s(o, t);
    },
    get fieldApi() {
      return e(h);
    },
    set fieldApi(t) {
      s(h, t);
    },
    get fieldSchema() {
      return e(z);
    },
    set fieldSchema(t) {
      s(z, t);
    },
    children: (t, v) => {
      var _ = oe();
      Z(_, 5, () => ({ length: H() }), re, (D, ie, i) => {
        var r = se();
        let M;
        var S = E(r);
        let V;
        var K = E(S);
        {
          let a = le(() => (e(u), e(o), B(() => g(e(u), i) || g(e(o)?.value, i) ? "fill" : "regular")));
          ee(K, {
            get name() {
              return J();
            },
            get size() {
              return p();
            },
            get color() {
              return e(w);
            },
            get weight() {
              return e(a);
            }
          });
        }
        k(S), k(r), te(
          (a) => {
            M = I(r, 1, "rating-icon-wrapper svelte-1np9d43", null, M, { disabled: e(o)?.disabled }), ae(r, `padding: 0 ${e(R) ?? ""}px;`), V = I(S, 1, "icon-container svelte-1np9d43", null, V, { "hover-preview": a });
          },
          [
            () => g(e(u), i) && !g(e(o)?.value, i)
          ]
        ), f("mouseover", r, function(...a) {
          (e(d) ? () => s(u, i + 1) : null)?.apply(this, a);
        }), f("mouseleave", r, function(...a) {
          (e(d) ? () => s(u, null) : null)?.apply(this, a);
        }), f("focus", r, function(...a) {
          (e(d) ? () => s(u, i + 1) : null)?.apply(this, a);
        }), f("blur", r, function(...a) {
          (e(d) ? () => s(u, null) : null)?.apply(this, a);
        }), f("keydown", r, (a) => e(d) && a.key === "Enter" && F(i + 1)), f("click", r, () => F(i + 1)), L(D, r);
      }), k(_), L(t, _);
    },
    $$slots: { default: !0 },
    $$legacy: !0
  }), $();
}
export {
  ce as default
};

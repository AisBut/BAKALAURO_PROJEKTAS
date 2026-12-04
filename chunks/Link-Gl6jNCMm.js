import { g as ke, h as $, p as o, l as _, k as e, j as g, m as ye, n as ze, q as Z, u as D, v as ee, d as p, x as Se, y as te, z as Ce, A as u, B as ae, C as c, o as E, Z as Te, w as q, a8 as F, e as G, t as H, a as J, b as K, f as le, a4 as O, ar as qe } from "./index-DwUFKeC2.js";
var Be = le('<div contenteditable=""> </div>'), ne = le("<a> </a>");
function Me(se, n) {
  ke(n, !1);
  const l = () => te(de, "$component", Q), v = () => te(V, "$builderStore", Q), [Q, ie] = Ce(), x = u(), R = u(), B = u(), m = u(), k = u(), y = u(), {
    linkable: re,
    styleable: w,
    builderStore: V,
    sidePanelStore: oe,
    modalStore: ce
  } = $("sdk"), de = $("component");
  let b = o(n, "url", 8), z = o(n, "text", 8), h = o(n, "openInNewTab", 8), X = o(n, "color", 8), M = o(n, "align", 8), P = o(n, "bold", 8), U = o(n, "italic", 8), I = o(n, "underline", 8), N = o(n, "size", 8), S = u(), j = u(!1);
  const ue = () => {
    oe.actions.close(), ce.actions.close();
  }, fe = (t, a, s) => t ? a ? t : h() ? `#${t}` : t : a || s ? "#/" : "/", _e = (t, a, s) => !a.inBuilder || s.editing ? t || "" : t || s.name || "Placeholder text", ge = (t, a) => a ? { ...t, normal: { ...t?.normal, color: a } } : t, ve = (t) => {
    e(j) && V.actions.updateProp("text", t.target.textContent), c(j, !1);
  };
  _(() => (l(), e(S)), () => {
    l().editing && e(S)?.focus();
  }), _(() => g(b()), () => {
    c(x, b() && typeof b() == "string" && !b().startsWith("/"));
  }), _(() => g(h()), () => {
    c(R, h() ? "_blank" : "_self");
  }), _(() => (v(), g(z())), () => {
    c(B, v().inBuilder && !z());
  }), _(() => (g(z()), v(), l()), () => {
    c(m, _e(z(), v(), l()));
  }), _(
    () => (g(b()), e(x), g(h())),
    () => {
      c(k, fe(b(), e(x), h()));
    }
  ), _(() => (l(), g(X())), () => {
    c(y, ge(l().styles, X()));
  }), ye(), ze();
  var Y = Z(), me = D(Y);
  {
    var be = (t) => {
      var a = Be();
      let s;
      var A = E(a, !0);
      Te(a, (f) => c(S, f), () => e(S)), q(a, (f, d) => w?.(f, d), () => e(y)), F(() => G("blur", a, function(...f) {
        (l().editing ? ve : null)?.apply(this, f);
      })), F(() => G("input", a, () => c(j, !0))), H(() => {
        s = J(a, 1, `align--${(M() || "left") ?? ""} size--${(N() || "M") ?? ""}`, "svelte-p8qgcc", s, { bold: P(), italic: U(), underline: I() }), K(A, e(m));
      }), p(t, a);
    }, he = (t) => {
      var a = Z(), s = D(a);
      {
        var A = (d) => {
          var i = ne();
          let C;
          var L = E(i, !0);
          q(i, (r, T) => w?.(r, T), () => e(y)), H(() => {
            O(i, "target", e(R)), O(i, "href", e(k)), C = J(i, 1, `align--${(M() || "left") ?? ""} size--${(N() || "M") ?? ""}`, "svelte-p8qgcc", C, {
              placeholder: e(B),
              bold: P(),
              italic: U(),
              underline: I()
            }), K(L, e(m));
          }), p(d, i);
        }, f = (d) => {
          var i = Z(), C = D(i);
          qe(C, () => e(k), (L) => {
            var r = ne();
            let T;
            var pe = E(r, !0);
            q(r, (W) => re?.(W)), q(r, (W, xe) => w?.(W, xe), () => e(y)), F(() => G("click", r, ue)), H(() => {
              O(r, "href", e(k)), T = J(r, 1, `align--${(M() || "left") ?? ""} size--${(N() || "M") ?? ""}`, "svelte-p8qgcc", T, {
                placeholder: e(B),
                bold: P(),
                italic: U(),
                underline: I()
              }), K(pe, e(m));
            }), p(L, r);
          }), p(d, i);
        };
        ee(s, (d) => {
          e(x) || h() ? d(A) : d(f, -1);
        });
      }
      p(t, a);
    };
    ee(me, (t) => {
      l(), ae(() => l().editing) ? t(be) : (v(), e(m), ae(() => v().inBuilder || e(m)) && t(he, 1));
    });
  }
  p(se, Y), Se(), ie();
}
export {
  Me as default
};

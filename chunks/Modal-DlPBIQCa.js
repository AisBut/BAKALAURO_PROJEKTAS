import { g as V, h as O, p as h, l as _, j as y, k as e, m as W, n as X, q as Y, u as ee, v as P, d as q, x as se, y as g, z as te, A as S, B as j, C as k, Z as ae, aw as ne, c as p, r as $, s as oe, F as le, w as ie, t as de, a as ce, I as re, f as ve, J as me } from "./index-DwUFKeC2.js";
var ue = ve('<div><div class="modal-header svelte-hh44mt"><!></div> <div class="modal-main svelte-hh44mt"><div class="modal-main-inner svelte-hh44mt"><!></div></div></div>');
function _e(A, t) {
  V(t, !1);
  const a = () => g(Z, "$builderStore", r), s = () => g(H, "$component", r), n = () => g(m, "$modalStore", r), x = () => g(E, "$dndIsDragging", r), [r, F] = te(), o = S(), v = S(), H = O("component"), { styleable: J, modalStore: m, builderStore: Z, dndIsDragging: E } = O("sdk");
  let w = h(t, "onClose", 8), u = h(t, "ignoreClicksOutside", 8), I = h(t, "hideCloseIcon", 8), G = h(t, "size", 8), f = S();
  const z = async () => {
    w() && await w()(), m.actions.close();
  }, K = (l, i) => {
    i && (l ? i.show() : i.hide());
  };
  _(
    () => (a(), s(), n(), x()),
    () => {
      a().inBuilder && (s().inSelectedPath && n().contentId !== s().id ? m.actions.open(s().id) : !s().inSelectedPath && n().contentId === s().id && !x() && m.actions.close());
    }
  ), _(() => (n(), s()), () => {
    k(o, n().contentId === s().id);
  }), _(
    () => (y(I()), y(u())),
    () => {
      k(v, I() === void 0 ? !!u() : I());
    }
  ), _(() => (e(o), e(f)), () => {
    K(e(o), e(f));
  }), W(), X();
  var B = Y(), L = ee(B);
  {
    var N = (l) => {
      {
        let i = me(() => (a(), y(u()), e(v), j(() => a().inBuilder || u() || e(v))));
        ae(
          ne(l, {
            get disableCancel() {
              return e(i);
            },
            zIndex: 2,
            $$events: { cancel: z },
            children: (b, fe) => {
              var d = ue(), C = p(d), Q = p(C);
              {
                var R = (c) => {
                  re(c, {
                    color: "var(--spectrum-global-color-gray-800)",
                    name: "x",
                    hoverable: !0,
                    $$events: { click: z }
                  });
                };
                P(Q, (c) => {
                  e(v) || c(R);
                });
              }
              $(C);
              var D = oe(C, 2), M = p(D), T = p(M);
              le(T, t, "default", {}, null), $(M), $(D), $(d), ie(d, (c, U) => J?.(c, U), () => s().styles), de(() => ce(d, 1, `modal-content ${G()}`, "svelte-hh44mt")), q(b, d);
            },
            $$slots: { default: !0 },
            $$legacy: !0
          }),
          (b) => k(f, b),
          () => e(f)
        );
      }
    };
    P(L, (l) => {
      a(), e(o), j(() => !a().inBuilder || e(o)) && l(N);
    });
  }
  q(A, B), se(), F();
}
export {
  _e as default
};

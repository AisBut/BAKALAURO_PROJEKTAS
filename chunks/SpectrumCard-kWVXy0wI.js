import { g as $, p as s, h as B, n as ee, v as u, w as te, a8 as ae, t as c, e as D, d as r, x as se, z as ie, s as m, c as l, f as d, o as C, r as n, a as H, b as f, y as re, au as le, aH as ne, a5 as oe, a6 as ve } from "./index-DwUFKeC2.js";
var ce = d('<div class="spectrum-Card-coverPhoto svelte-eemyhf"></div>'), de = d('<div class="spectrum-Card-content"><div class="spectrum-Card-subtitle spectrum-Detail spectrum-Detail--sizeS svelte-eemyhf"> </div></div>'), ue = d('<div class="spectrum-Card-footer svelte-eemyhf"> </div>'), me = d('<div class="spectrum-Card-footer button-container svelte-eemyhf"><!></div>'), fe = d('<div tabindex="0" role="figure"><!> <div class="spectrum-Card-container svelte-eemyhf"><div class="spectrum-Card-body"><div class="spectrum-Card-header"><div> </div></div> <!></div> <!> <!></div></div>');
function pe(T, a) {
  $(a, !1);
  const O = () => re(J, "$component", X), [X, j] = ie();
  let q = s(a, "title", 8), g = s(a, "subtitle", 8), x = s(a, "description", 8), z = s(a, "imageURL", 8), _ = s(a, "linkURL", 8), A = s(a, "linkPeek", 8), E = s(a, "horizontal", 8), h = s(a, "showButton", 8), F = s(a, "buttonText", 8), p = s(a, "buttonOnClick", 8);
  const { styleable: G, routeStore: I } = B("sdk"), J = B("component"), K = (e) => {
    if (!_())
      return !1;
    e.preventDefault(), e.stopPropagation(), I.actions.navigate(_(), A());
  };
  ee();
  var i = fe();
  let L;
  var P = l(i);
  {
    var M = (e) => {
      var t = ce();
      c(() => le(t, `background-image: url(${z() ?? ""})`)), r(e, t);
    };
    u(P, (e) => {
      z() && e(M);
    });
  }
  var R = m(P, 2), k = l(R), b = l(k), y = l(b);
  let S;
  var N = C(y, !0);
  n(b);
  var Q = m(b, 2);
  {
    var V = (e) => {
      var t = de(), o = l(t), v = C(o, !0);
      n(t), c(() => f(v, g())), r(e, t);
    };
    u(Q, (e) => {
      g() && e(V);
    });
  }
  n(k);
  var U = m(k, 2);
  {
    var W = (e) => {
      var t = ue(), o = C(t, !0);
      c(() => f(o, x())), r(e, t);
    };
    u(U, (e) => {
      x() && e(W);
    });
  }
  var Y = m(U, 2);
  {
    var Z = (e) => {
      var t = me(), o = l(t);
      ne(o, {
        secondary: !0,
        $$events: {
          click: function(...v) {
            p()?.apply(this, v);
          }
        },
        children: (v, _e) => {
          oe();
          var w = ve();
          c(() => f(w, F() || "Click me")), r(v, w);
        },
        $$slots: { default: !0 }
      }), n(t), r(e, t);
    };
    u(Y, (e) => {
      h() && e(Z);
    });
  }
  n(R), n(i), te(i, (e, t) => G?.(e, t), () => O().styles), ae(() => D("click", i, function(...e) {
    (h() ? null : p())?.apply(this, e);
  })), c(() => {
    L = H(i, 1, "spectrum-Card svelte-eemyhf", null, L, {
      horizontal: E(),
      clickable: p() && !h()
    }), S = H(y, 1, "spectrum-Card-title spectrum-Heading spectrum-Heading--sizeXS svelte-eemyhf", null, S, { link: _() }), f(N, q() || "Card Title");
  }), D("click", y, K), r(T, i), se(), j();
}
export {
  pe as default
};

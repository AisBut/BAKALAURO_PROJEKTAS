import { g as U, p as t, l as Z, j as f, m as X, n as $, c as L, v as B, s as E, a2 as ie, r as K, Z as ee, t as H, a as q, a4 as Y, a3 as se, k as a, e as oe, _ as C, d as p, x as te, A as k, I as N, f as M, C as v, ct as ue, cm as ce, cj as de, ah as ve, Y as fe, u as Q, a9 as me, q as ge, cK as be, J as R, ck as he } from "./index-DwUFKeC2.js";
var _e = M('<div class="error-icon svelte-1rlhaz8"><!></div>'), ye = M('<button type="button" tabindex="-1"><!></button>'), Te = M('<div aria-required="false" aria-haspopup="true"><div><!> <input data-input="" type="text"/></div> <!></div>');
function ke(V, e) {
  U(e, !1);
  const O = k();
  let m = t(e, "anchor", 12), o = t(e, "disabled", 8), g = t(e, "readonly", 8), b = t(e, "error", 8), j = t(e, "focused", 8), h = t(e, "placeholder", 8), z = t(e, "id", 8), x = t(e, "value", 8), _ = t(e, "icon", 8), y = t(e, "enableTime", 8), P = t(e, "timeOnly", 8);
  Z(
    () => (f(x()), f(y()), f(P())),
    () => {
      v(O, ue(x(), { enableTime: y(), timeOnly: P() }));
    }
  ), X(), $();
  var i = Te();
  let I;
  var T = L(i);
  let S;
  var W = L(T);
  {
    var w = (l) => {
      var n = _e(), d = L(n);
      N(d, {
        name: "warning",
        color: "var(--spectrum-semantic-negative-color-icon)"
      }), K(n), p(l, n);
    };
    B(W, (l) => {
      b() && l(w);
    });
  }
  var s = E(W, 2);
  ie(s);
  let u;
  K(T);
  var D = E(T, 2);
  {
    var c = (l) => {
      var n = ye();
      let d;
      var G = L(n);
      N(G, {
        get name() {
          return _();
        }
      }), K(n), H(() => d = q(n, 1, "spectrum-Picker spectrum-Picker--sizeM spectrum-InputGroup-button", null, d, { "is-invalid": !!b() })), p(l, n);
    };
    B(D, (l) => {
      !o() && !g() && l(c);
    });
  }
  K(i), ee(i, (l) => m(l), () => m()), H(() => {
    I = q(i, 1, "spectrum-InputGroup spectrum-Datepicker svelte-1rlhaz8", null, I, {
      "is-disabled": o() || g(),
      "is-invalid": !!b(),
      "is-focused": j()
    }), Y(i, "aria-readonly", g()), S = q(T, 1, "spectrum-Textfield spectrum-InputGroup-textfield svelte-1rlhaz8", null, S, { "is-disabled": o(), "is-invalid": !!b() }), s.disabled = o(), s.readOnly = g(), u = q(s, 1, "spectrum-Textfield-input spectrum-InputGroup-input svelte-1rlhaz8", null, u, { "is-disabled": o() }), Y(s, "placeholder", h()), Y(s, "id", z()), se(s, a(O));
  }), oe("click", i, function(l) {
    C.call(this, e, l);
  }), p(V, i), te();
}
var Oe = M("<!> <!>", 1);
function ze(V, e) {
  U(e, !1);
  const O = k(), m = k();
  let o = t(e, "id", 8, null), g = t(e, "disabled", 8, !1), b = t(e, "readonly", 8, !1), j = t(e, "error", 8, null), h = t(e, "enableTime", 8, !0), z = t(e, "value", 8, null), x = t(e, "placeholder", 8, null), _ = t(e, "timeOnly", 8, !1), y = t(e, "setTimeTo", 24, () => {
  }), P = t(e, "ignoreTimezones", 8, !1), i = t(e, "useKeyboardShortcuts", 8, !0), I = t(e, "appendTo", 24, () => {
  }), T = t(e, "api", 12, null), S = t(e, "align", 24, () => ce.Left);
  const W = de();
  let w = t(e, "startDayOfWeek", 24, () => {
  }), s = t(e, "calendarLabels", 24, () => ve("calendar")), u = k(!1), D = k(), c = k();
  const l = () => {
    v(u, !0);
  }, n = () => {
    v(u, !1);
  };
  fe(() => {
    T({
      open: () => a(c)?.show(),
      close: () => a(c)?.hide()
    });
  }), Z(() => f(w()), () => {
    v(O, w() ?? W);
  }), Z(
    () => (f(z()), f(h()), f(y())),
    () => {
      v(m, he(z(), { enableTime: h(), setTimeTo: y() }));
    }
  ), X(), $();
  var d = Oe(), G = Q(d);
  {
    let A = R(() => _() ? "clock" : "calendar");
    ke(G, {
      get disabled() {
        return g();
      },
      get readonly() {
        return b();
      },
      get error() {
        return j();
      },
      get placeholder() {
        return x();
      },
      get id() {
        return o();
      },
      get enableTime() {
        return h();
      },
      get timeOnly() {
        return _();
      },
      get focused() {
        return a(u);
      },
      get value() {
        return a(m);
      },
      get icon() {
        return a(A);
      },
      get anchor() {
        return a(D);
      },
      set anchor(r) {
        v(D, r);
      },
      $$events: {
        click: function(...r) {
          a(c)?.show?.apply(this, r);
        }
      },
      $$legacy: !0
    });
  }
  var ae = E(G, 2);
  {
    let A = R(() => _() ? "fixed-to-anchor" : "no-anchor");
    ee(
      me(ae, {
        get portalTarget() {
          return I();
        },
        get anchor() {
          return a(D);
        },
        get align() {
          return S();
        },
        get widthMode() {
          return a(A);
        },
        resizable: !1,
        $$events: {
          open: [
            function(r) {
              C.call(this, e, r);
            },
            l
          ],
          close: [
            function(r) {
              C.call(this, e, r);
            },
            n
          ]
        },
        children: (r, De) => {
          var F = ge(), le = Q(F);
          {
            var re = (J) => {
              be(J, {
                get useKeyboardShortcuts() {
                  return i();
                },
                get ignoreTimezones() {
                  return P();
                },
                get enableTime() {
                  return h();
                },
                get timeOnly() {
                  return _();
                },
                get setTimeTo() {
                  return y();
                },
                get startDayOfWeek() {
                  return a(O);
                },
                get calendarLabels() {
                  return s();
                },
                get value() {
                  return a(m);
                },
                $$events: {
                  change: function(ne) {
                    C.call(this, e, ne);
                  }
                }
              });
            };
            B(le, (J) => {
              a(u) && J(re);
            });
          }
          p(r, F);
        },
        $$slots: { default: !0 },
        $$legacy: !0
      }),
      (r) => v(c, r),
      () => a(c)
    );
  }
  p(V, d), te();
}
export {
  ze as D
};

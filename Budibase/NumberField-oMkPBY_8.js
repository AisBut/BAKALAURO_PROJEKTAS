import { g as ie, p as n, a1 as fe, A as X, i as re, l as ee, C as T, j as Z, m as me, n as se, c as w, a2 as pe, r as D, s as te, v as $, t as le, a as he, k as u, a4 as z, bG as be, e as a, _ as M, d as j, x as de, I as ne, cT as U, f as ce, q as ae, u as ue, J as ge, B as _, d6 as ve } from "./index-DwUFKeC2.js";
import { F as _e } from "./Field-BPkJ1gq2.js";
var ye = ce('<span class="spectrum-Stepper-buttons"><button class="spectrum-ActionButton spectrum-ActionButton--sizeM spectrum-Stepper-stepUp" type="button" tabindex="-1"><!></button> <button class="spectrum-ActionButton spectrum-ActionButton--sizeM spectrum-Stepper-stepDown" type="button" tabindex="-1"><!></button></span>'), xe = ce('<div><div class="spectrum-Textfield spectrum-Stepper-textfield"><input type="number" class="spectrum-Textfield-input spectrum-Stepper-input"/></div> <!></div>');
function Se(G, t) {
  ie(t, !1);
  let f = n(t, "value", 8, null), J = n(t, "placeholder", 8, null), h = n(t, "disabled", 8, !1), P = n(t, "id", 8, null), m = n(t, "readonly", 8, !1), K = n(t, "updateOnChange", 8, !0), E = n(t, "quiet", 8, !1), g = n(t, "min", 8), v = n(t, "max", 8), c = n(t, "step", 12), L = n(t, "hideButtons", 8, !1);
  const Q = fe();
  let x = X(!1), N, I, k = X(f());
  const l = (e) => {
    if (m())
      return;
    const b = parseFloat(e);
    e = isNaN(b) ? null : b, e != null && (g() != null && e < g() ? e = g() : v() != null && e > v() && (e = v())), Q("change", e), T(k, e);
  }, A = () => {
    m() || T(x, !0);
  }, S = (e) => {
    m() || (T(x, !1), l(e.target.value));
  }, R = (e) => {
    m() || !K() || l(e.target.value);
  }, W = (e) => {
    m() || e.key === "Enter" && l(e.target.value);
  }, C = () => {
    m() || h() || (f() == null || isNaN(f()) ? l(c()) : l(f() + c()));
  }, B = () => {
    m() || h() || (f() == null || isNaN(f()) ? l(c()) : l(f() - c()));
  }, o = () => {
    N && (clearTimeout(N), N = void 0), I && (clearInterval(I), I = void 0);
  }, i = (e) => {
    m() || h() || (e(), N = setTimeout(
      () => {
        I = setInterval(e, 75);
      },
      300
    ));
  }, p = (e, b) => {
    e.detail === 0 && b();
  };
  re(() => {
    o();
  }), ee(() => Z(f()), () => {
    T(k, f());
  }), ee(() => Z(c()), () => {
    c(c() == null || isNaN(c()) ? 1 : c());
  }), me(), se();
  var O = xe();
  let V;
  var q = w(O), r = w(q);
  pe(r), D(q);
  var F = te(q, 2);
  {
    var H = (e) => {
      var b = ye(), d = w(b), y = w(d);
      ne(y, { name: "caret-up", size: "XS" }), D(d);
      var s = te(d, 2), oe = w(s);
      ne(oe, { name: "caret-down", size: "XS" }), D(s), D(b), le(() => {
        d.disabled = h(), s.disabled = h();
      }), a("mousedown", d, U(() => i(C))), a("mouseup", d, o), a("mouseleave", d, o), a("touchstart", d, U(() => i(C))), a("touchend", d, o), a("touchcancel", d, o), a("click", d, (Y) => p(Y, C)), a("mousedown", s, U(() => i(B))), a("mouseup", s, o), a("mouseleave", s, o), a("touchstart", s, U(() => i(B))), a("touchend", s, o), a("touchcancel", s, o), a("click", s, (Y) => p(Y, B)), j(e, b);
    };
    $(F, (e) => {
      L() || e(H);
    });
  }
  D(O), le(() => {
    V = he(O, 1, "spectrum-Stepper svelte-q400ii", null, V, {
      "spectrum-Stepper--quiet": E(),
      "is-disabled": h(),
      "is-focused": u(x)
    }), r.disabled = h(), r.readOnly = m(), z(r, "id", P()), z(r, "placeholder", J() || ""), z(r, "min", g()), z(r, "max", v()), z(r, "step", c());
  }), be(r, () => u(k), (e) => T(k, e)), a("click", r, function(e) {
    M.call(this, t, e);
  }), a("blur", r, function(e) {
    M.call(this, t, e);
  }), a("focus", r, function(e) {
    M.call(this, t, e);
  }), a("input", r, function(e) {
    M.call(this, t, e);
  }), a("keyup", r, function(e) {
    M.call(this, t, e);
  }), a("blur", r, S), a("focus", r, A), a("input", r, R), a("keyup", r, W), j(G, O), de();
}
function Ie(G, t) {
  ie(t, !1);
  let f = n(t, "field", 8), J = n(t, "label", 8), h = n(t, "placeholder", 8), P = n(t, "disabled", 8, !1), m = n(t, "readonly", 8, !1), K = n(t, "validation", 8), E = n(t, "defaultValue", 8), g = n(t, "min", 8), v = n(t, "max", 8), c = n(t, "step", 8, 1), L = n(t, "enableStepper", 8, !1), Q = n(t, "onChange", 8), x = n(t, "runOnInput", 8, !1), N = n(t, "debounceMs", 8, 500), I = n(t, "span", 8), k = n(t, "helpText", 8, null), l = X(), A = X(), S;
  const R = (i) => i == null || isNaN(i) ? null : parseFloat(i), W = (i) => i == null ? i : g() != null && i < g() ? g() : v() != null && i > v() ? v() : i, C = (i) => {
    const p = W(i.detail);
    u(A).setValue(p) && B(p);
  }, B = (i) => {
    S && clearTimeout(S), S = setTimeout(
      () => {
        Q()?.({ value: i });
      },
      Number(N()) || 0
    );
  }, o = (i) => {
    x() && B(i.target.value);
  };
  re(() => {
    S && clearTimeout(S);
  }), se();
  {
    let i = ge(() => (Z(E()), _(() => R(E()))));
    _e(G, {
      get label() {
        return J();
      },
      get field() {
        return f();
      },
      get disabled() {
        return P();
      },
      get readonly() {
        return m();
      },
      get validation() {
        return K();
      },
      get defaultValue() {
        return u(i);
      },
      get span() {
        return I();
      },
      get helpText() {
        return k();
      },
      type: "number",
      get fieldState() {
        return u(l);
      },
      set fieldState(p) {
        T(l, p);
      },
      get fieldApi() {
        return u(A);
      },
      set fieldApi(p) {
        T(A, p);
      },
      children: (p, O) => {
        var V = ae(), q = ue(V);
        {
          var r = (F) => {
            var H = ae(), e = ue(H);
            {
              var b = (y) => {
                Se(y, {
                  updateOnChange: !1,
                  get value() {
                    return u(l), _(() => u(l).value);
                  },
                  get disabled() {
                    return u(l), _(() => u(l).disabled);
                  },
                  get readonly() {
                    return u(l), _(() => u(l).readonly);
                  },
                  get id() {
                    return u(l), _(() => u(l).fieldId);
                  },
                  get placeholder() {
                    return h();
                  },
                  get min() {
                    return g();
                  },
                  get max() {
                    return v();
                  },
                  get step() {
                    return c();
                  },
                  $$events: {
                    change: C,
                    input: function(...s) {
                      (x() ? o : void 0)?.apply(this, s);
                    }
                  }
                });
              }, d = (y) => {
                ve(y, {
                  updateOnChange: !1,
                  get value() {
                    return u(l), _(() => u(l).value);
                  },
                  get disabled() {
                    return u(l), _(() => u(l).disabled);
                  },
                  get readonly() {
                    return u(l), _(() => u(l).readonly);
                  },
                  get id() {
                    return u(l), _(() => u(l).fieldId);
                  },
                  get placeholder() {
                    return h();
                  },
                  type: "number",
                  $$events: {
                    change: C,
                    input: function(...s) {
                      (x() ? o : void 0)?.apply(this, s);
                    }
                  }
                });
              };
              $(e, (y) => {
                L() ? y(b) : y(d, -1);
              });
            }
            j(F, H);
          };
          $(q, (F) => {
            u(l) && F(r);
          });
        }
        j(p, V);
      },
      $$slots: { default: !0 },
      $$legacy: !0
    });
  }
  de();
}
export {
  Ie as default
};

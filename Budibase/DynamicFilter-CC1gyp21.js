import { g as Ze, p as l, a1 as ct, l as F, k as e, C as i, j as r, m as ot, n as Xe, u as Ae, c as x, a2 as wa, r as w, s as k, I as Je, Z as Ut, a9 as Ta, v as fe, w as Aa, aD as Fa, t as Fe, a as Le, d as A, cm as Xt, B as o, q as Ge, U as It, o as rt, b as je, e as nt, cT as Ea, _ as Qe, V as Wt, az as At, a4 as Gt, a3 as Va, x as Ke, A as h, J as j, f as ne, cl as na, aZ as ra, z as Rt, cD as xa, $ as Ca, i as sa, cU as wt, a0 as Kt, y as Be, cV as La, cW as Pa, cX as Sa, cY as Ra, aH as qt, a5 as xt, a6 as Ct, F as st, au as $t, W as ea, cZ as oa, ab as ht, aY as ia, bR as ka, cn as Na, E as Ba, H as Ma, aO as We, bC as ua, bJ as za, cr as da, ah as ca, c_ as zt, aA as va, al as Tt, ba as O, bs as Dt, c$ as Da, d0 as Ia, h as Lt, b9 as Wa, av as Ga, d1 as ta, ak as Ua, cM as qa, co as Ft, G as Ha, br as Ya, d2 as ja, as as Ja, cx as Qa, D as Za, aw as Xa, aj as Ka, d3 as $a, d4 as el } from "./index-DwUFKeC2.js";
import { f as tl, D as al } from "./users-CWFalmz2.js";
import { M as ll } from "./Multiselect-qHww9r37.js";
import nl from "./Button-kRTM6Vwq.js";
var rl = ne('<li role="option" aria-selected="true" tabindex="0"><span class="spectrum-Menu-itemLabel svelte-1mzui26"> </span> <div class="check svelte-1mzui26"><!></div></li>'), sl = ne('<li class="spectrum-Menu-item empty svelte-1mzui26">No results</li>'), ol = ne('<div><ul class="spectrum-Menu" role="listbox"><!></ul></div>'), il = ne('<div><div><input type="text" class="spectrum-Textfield-input spectrum-InputGroup-input svelte-1mzui26"/></div> <button class="spectrum-Picker spectrum-Picker--sizeM spectrum-InputGroup-button" tabindex="-1" aria-haspopup="true"><!></button></div> <!>', 1);
function ul(ee, t) {
  Ze(t, !1);
  const u = h();
  let v = l(t, "value", 24, () => {
  }), J = l(t, "id", 24, () => {
  }), W = l(t, "placeholder", 8, "Choose an option or type"), P = l(t, "disabled", 8, !1), a = l(t, "readonly", 8, !1), U = l(t, "options", 24, () => []), d = l(t, "getOptionLabel", 8, (R) => `${R}`), N = l(t, "getOptionValue", 8, (R) => `${R}`), G = l(t, "popoverAutoWidth", 8, !1), Q = l(t, "wrapText", 8, !1);
  const q = ct();
  let E = h(!1), M = h(!1), z = h(), f = h("");
  const S = (R) => R == null ? "" : String(R).toLowerCase(), te = (R, C = !0) => {
    q("change", R), i(E, !C);
  }, H = (R) => {
    i(f, R.currentTarget.value), q("type", e(f)), i(E, !0);
  }, m = (R) => {
    i(f, R), q("pick", R), te(R);
  };
  F(() => (e(M), r(v())), () => {
    e(M) || i(f, v() || "");
  }), F(
    () => (e(f), r(U()), r(d()), r(N())),
    () => {
      i(u, !e(f).trim() || !U()?.length ? U() : U().filter((R) => {
        const C = S(d()(R)), se = S(N()(R)), y = S(e(f));
        return C.includes(y) || se.includes(y);
      }));
    }
  ), ot(), Xe();
  var B = il(), V = Ae(B);
  let c;
  var T = x(V);
  let D;
  var p = x(T);
  wa(p), w(T);
  var pe = k(T, 2), me = x(pe);
  Je(me, { name: "caret-down", size: "S" }), w(pe), w(V), Ut(V, (R) => i(z, R), () => e(z));
  var Ee = k(V, 2);
  {
    let R = j(() => G() ? "min-to-anchor" : "fixed-to-anchor"), C = j(() => G() ? 400 : void 0);
    Ta(Ee, {
      get anchor() {
        return e(z);
      },
      get open() {
        return e(E);
      },
      get align() {
        return r(Xt), o(() => Xt.Left);
      },
      get widthMode() {
        return e(R);
      },
      get maxWidth() {
        return e(C);
      },
      closeOnScroll: !0,
      $$events: { close: () => i(E, !1) },
      children: (se, y) => {
        var _ = ol();
        let Z;
        var ue = x(_), oe = x(ue);
        {
          var ye = (de) => {
            var Oe = Ge(), Me = Ae(Oe);
            It(Me, 1, () => e(u), Wt, ($e, xe) => {
              var s = rl();
              let g;
              var X = x(s), ce = rt(X, !0), ve = k(X, 2), be = x(ve);
              Je(be, { name: "check", size: "S" }), w(ve), w(s), Fe(
                (Ve, Y) => {
                  g = Le(s, 1, "spectrum-Menu-item svelte-1mzui26", null, g, { "is-selected": Ve }), je(ce, Y);
                },
                [
                  () => N()(e(xe)) === v(),
                  () => (r(d()), e(xe), o(() => d()(e(xe))))
                ]
              ), nt("mousedown", s, Ea(function(Ve) {
                Qe.call(this, t, Ve);
              })), nt("click", s, () => m(N()(e(xe)))), A($e, s);
            }), A(de, Oe);
          }, he = At(() => (e(u), o(() => e(u) && Array.isArray(e(u)) && e(u).length))), Ue = (de) => {
            var Oe = sl();
            A(de, Oe);
          };
          fe(oe, (de) => {
            e(he) ? de(ye) : de(Ue, -1);
          });
        }
        w(ue), w(_), Aa(_, (de, Oe) => Fa?.(de, Oe), () => () => {
          i(E, !1);
        }), Fe(() => Z = Le(_, 1, "popover-content svelte-1mzui26", null, Z, { "auto-width": G(), "wrap-text": Q() })), A(se, _);
      },
      $$slots: { default: !0 }
    });
  }
  Fe(() => {
    c = Le(V, 1, "spectrum-InputGroup svelte-1mzui26", null, c, {
      "is-focused": e(E) || e(M),
      "is-disabled": P()
    }), D = Le(T, 1, "spectrum-Textfield spectrum-InputGroup-textfield svelte-1mzui26", null, D, {
      "is-disabled": P(),
      "is-focused": e(E) || e(M)
    }), Gt(p, "id", J()), Va(p, e(f)), Gt(p, "placeholder", W() || ""), p.disabled = P(), p.readOnly = a(), pe.disabled = P();
  }), nt("focus", p, () => i(M, !0)), nt("blur", p, () => {
    i(M, !1), e(f) !== (v() || "") && q("change", e(f)), q("blur");
  }), nt("input", p, H), nt("click", pe, () => i(E, !e(E))), A(ee, B), Ke();
}
function aa(ee, t) {
  Ze(t, !1);
  let u = l(t, "value", 28, () => {
  }), v = l(t, "label", 24, () => {
  }), J = l(t, "disabled", 8, !1), W = l(t, "readonly", 8, !1), P = l(t, "labelPosition", 8, "above"), a = l(t, "error", 24, () => {
  }), U = l(t, "placeholder", 8, "Choose an option or type"), d = l(t, "options", 24, () => []), N = l(t, "helpText", 24, () => {
  }), G = l(t, "required", 8, !1), Q = l(t, "popoverAutoWidth", 8, !1), q = l(t, "wrapText", 8, !1);
  const E = (m, B) => {
    if (m && typeof m == "object" && B in m) {
      const c = m[B];
      return typeof c == "string" ? c : typeof c == "number" || typeof c == "boolean" ? String(c) : "";
    }
    return m == null ? "" : String(m);
  }, M = (m) => E(m, "label"), z = (m) => E(m, "value");
  let f = l(t, "getOptionLabel", 8, M), S = l(t, "getOptionValue", 8, z);
  const te = ct(), H = (m) => {
    u(m.detail), te("change", m.detail);
  };
  Xe(), na(ee, {
    get helpText() {
      return N();
    },
    get label() {
      return v();
    },
    get labelPosition() {
      return P();
    },
    get error() {
      return a();
    },
    get required() {
      return G();
    },
    children: (m, B) => {
      ul(m, {
        get disabled() {
          return J();
        },
        get value() {
          return u();
        },
        get options() {
          return d();
        },
        get placeholder() {
          return U();
        },
        get readonly() {
          return W();
        },
        get getOptionLabel() {
          return f();
        },
        get getOptionValue() {
          return S();
        },
        get popoverAutoWidth() {
          return Q();
        },
        get wrapText() {
          return q();
        },
        $$events: {
          change: H,
          pick: function(V) {
            Qe.call(this, t, V);
          },
          type: function(V) {
            Qe.call(this, t, V);
          },
          blur: function(V) {
            Qe.call(this, t, V);
          }
        }
      });
    },
    $$slots: { default: !0 }
  }), Ke();
}
function ga(ee, t) {
  Ze(t, !1);
  const u = h();
  let v = l(t, "value", 28, () => []), J = l(t, "label", 24, () => {
  }), W = l(t, "disabled", 8, !1), P = l(t, "readonly", 8, !1), a = l(t, "labelPosition", 8, "above"), U = l(t, "error", 24, () => {
  }), d = l(t, "placeholder", 24, () => {
  }), N = l(t, "options", 24, () => []), G = l(t, "getOptionLabel", 8, (T) => T), Q = l(t, "getOptionValue", 8, (T) => T), q = l(t, "sort", 8, !1), E = l(t, "autoWidth", 8, !1), M = l(t, "popoverAutoWidth", 8, !1), z = l(t, "autocomplete", 8, !1), f = l(t, "searchTerm", 28, () => {
  }), S = l(t, "customPopoverHeight", 24, () => {
  }), te = l(t, "helpText", 24, () => {
  }), H = l(t, "onOptionMouseenter", 8, () => {
  }), m = l(t, "onOptionMouseleave", 8, () => {
  }), B = l(t, "searchPlaceholder", 24, () => {
  });
  const V = ct(), c = (T) => {
    v(T.detail), V("change", T.detail);
  };
  F(() => r(v()), () => {
    i(u, v() && !Array.isArray(v()) ? [v()] : v());
  }), ot(), Xe(), na(ee, {
    get helpText() {
      return te();
    },
    get label() {
      return J();
    },
    get labelPosition() {
      return a();
    },
    get error() {
      return U();
    },
    children: (T, D) => {
      ll(T, {
        get disabled() {
          return W();
        },
        get readonly() {
          return P();
        },
        get options() {
          return N();
        },
        get placeholder() {
          return d();
        },
        get sort() {
          return q();
        },
        get getOptionLabel() {
          return G();
        },
        get getOptionValue() {
          return Q();
        },
        get autoWidth() {
          return E();
        },
        get popoverAutoWidth() {
          return M();
        },
        get autocomplete() {
          return z();
        },
        get customPopoverHeight() {
          return S();
        },
        get onOptionMouseenter() {
          return H();
        },
        get onOptionMouseleave() {
          return m();
        },
        get searchPlaceholder() {
          return B();
        },
        get value() {
          return e(u);
        },
        set value(p) {
          i(u, p);
        },
        get searchTerm() {
          return f();
        },
        set searchTerm(p) {
          f(p);
        },
        $$events: {
          change: c,
          click: function(p) {
            Qe.call(this, t, p);
          }
        },
        $$legacy: !0
      });
    },
    $$slots: { default: !0 }
  }), Ke();
}
const dl = "drawer-container", Et = ht([]), ft = ht(!1), Vt = ht(!0), Pt = ht(null), St = ht(null);
let pt = null;
const cl = () => {
  const ee = document.getElementsByClassName(dl)[0];
  if (pt || !(ee instanceof HTMLElement))
    return;
  pt = new ResizeObserver((u) => {
    if (!u?.[0])
      return;
    const v = u[0].target.getBoundingClientRect();
    Pt.set(v.left), St.set(v.width);
  }), pt.observe(ee);
  const t = ee.getBoundingClientRect();
  Pt.set(t.left), St.set(t.width);
}, vl = () => {
  ia(Et).length || (pt?.disconnect(), pt = null, ft.set(!1), Vt.set(!0), Pt.set(null), St.set(null));
};
var gl = ne('<div class="text svelte-1189ub1"> </div>'), fl = ne('<div class="drawer-wrapper"><div></div> <div><header class="svelte-1189ub1"><!> <div class="buttons svelte-1189ub1"><!> <!> <!></div></header> <!> <div></div></div></div>');
function pl(ee, t) {
  const u = ra(t);
  Ze(t, !1);
  const v = () => Be(Et, "$openDrawers", d), J = () => Be(La, "$overlayStack", d), W = () => Be(Pt, "$drawerLeft", d), P = () => Be(St, "$drawerWidth", d), a = () => Be(ft, "$modal", d), U = () => Be(Vt, "$resizable", d), [d, N] = Rt();
  let G = l(t, "title", 8, ""), Q = l(t, "forceModal", 8, !1), q = l(t, "zIndex", 24, () => {
  });
  const E = ct(), M = 11;
  let z = h(!1), f = xa(), S = h(0), te = h(-1), H = h(wt), m = h("");
  const B = (y, _, Z, ue, oe) => {
    let ye = `
      --scale-factor: ${pe(y)};
      --spacing: ${M}px;
      ${oe != null ? `z-index: ${oe};` : ""}
    `;
    return ue || _ == null || Z == null ? ye : `
      ${ye}
      left: ${_ + M}px;
      width: ${Z - 2 * M}px;
    `;
  };
  function V() {
    e(z) || (Q() && (ft.set(!0), Vt.set(!1)), cl(), i(z, !0), E("drawerShow", f), Et.update((y) => [...y, f]), Pa(f));
  }
  function c() {
    e(z) && (i(z, !1), E("drawerHide", f), Et.update((y) => y.filter((_) => _ !== f)), Sa(f), vl());
  }
  Ca("drawer", { hide: c, show: V, modal: ft, resizable: Vt });
  const T = (y) => y < 0.5 ? 2 * y * y : 1 - Math.pow(-2 * y + 2, 2) / 2, D = (y) => ({
    duration: 260,
    css: (_) => {
      const Z = T(_);
      return `
          transform: translateY(calc(${(1 - Z) * 200}px - 800px * (1 - var(--scale-factor))));
          opacity: ${Z};
        `;
    }
  }), p = (y) => ({
    duration: 260,
    css: (_) => `opacity: ${T(_)};`
  }), pe = (y) => 1 - (1 - 1 / (y * y + 1)) * 0.1;
  sa(() => {
    e(z) && c();
  }), F(() => v(), () => {
    i(S, v().length - v().indexOf(f) - 1);
  }), F(() => J(), () => {
    i(te, J().indexOf(f));
  }), F(() => (r(q()), e(te), wt), () => {
    i(H, q() ?? (e(te) === -1 ? wt : wt + e(te)));
  }), F(
    () => (e(S), W(), P(), a(), e(H)),
    () => {
      i(m, B(e(S), W(), P(), a(), e(H)));
    }
  ), ot();
  var me = { show: V, hide: c };
  Xe();
  var Ee = Ge(), R = Ae(Ee);
  {
    var C = (y) => {
      Ra(y, {
        target: ".modal-container",
        children: (_, Z) => {
          var ue = fl(), oe = x(ue);
          let ye;
          var he = k(oe, 2);
          let Ue;
          var de = x(he), Oe = x(de);
          {
            var Me = (Y) => {
              var ae = Ge(), we = Ae(ae);
              st(we, t, "title", {}, null), A(Y, ae);
            }, $e = (Y) => {
              var ae = gl(), we = rt(ae, !0);
              Fe(() => je(we, G() || "Bindings")), A(Y, ae);
            };
            fe(Oe, (Y) => {
              o(() => u.title) ? Y(Me) : Y($e, -1);
            });
          }
          var xe = k(Oe, 2), s = x(xe);
          qt(s, {
            secondary: !0,
            quiet: !0,
            $$events: { click: c },
            children: (Y, ae) => {
              xt();
              var we = Ct("Cancel");
              A(Y, we);
            },
            $$slots: { default: !0 }
          });
          var g = k(s, 2);
          st(g, t, "buttons", {}, null);
          var X = k(g, 2);
          {
            var ce = (Y) => {
              oa(Y, {
                size: "M",
                quiet: !0,
                get selected() {
                  return a();
                },
                $$events: { click: () => ft.set(!a()) },
                children: (ae, we) => {
                  {
                    let it = j(() => a() ? "arrows-in-simple" : "arrows-out-simple");
                    Je(ae, {
                      get name() {
                        return e(it);
                      },
                      size: "S"
                    });
                  }
                },
                $$slots: { default: !0 }
              });
            };
            fe(X, (Y) => {
              U() && Y(ce);
            });
          }
          w(xe), w(de);
          var ve = k(de, 2);
          st(ve, t, "body", {}, null);
          var be = k(ve, 2);
          let Ve;
          w(he), w(ue), Fe(() => {
            ye = Le(oe, 1, "underlay svelte-1189ub1", null, ye, { hidden: !a() }), $t(oe, `z-index: ${e(H) - 1}`), Ue = Le(he, 1, "drawer svelte-1189ub1", null, Ue, { stacked: e(S) > 0, modal: a() }), $t(he, e(m)), Ve = Le(be, 1, "overlay svelte-1189ub1", null, Ve, { hidden: a() || e(S) === 0 });
          }), ea(3, oe, () => p), ea(3, he, () => D), A(_, ue);
        },
        $$slots: { default: !0 }
      });
    };
    fe(R, (y) => {
      e(z) && y(C);
    });
  }
  A(ee, Ee), Kt(t, "show", V), Kt(t, "hide", c);
  var se = Ke(me);
  return N(), se;
}
var hl = ne('<div class="user-control"><!></div>');
function bl(ee, t) {
  Ze(t, !1);
  const u = () => Be(e(W), "$fetch", v), [v, J] = Rt(), W = h(), P = h(), a = h(), U = h(), d = h();
  let N = l(t, "API", 24, ka), G = l(t, "value", 8, null), Q = l(t, "disabled", 8, !1), q = l(t, "multiselect", 8, !1), E = h(null), M = "", z = h({}), f = /* @__PURE__ */ new Set();
  const S = Na("picker"), te = za(
    (c) => {
      c !== M && (M = c, e(W).update({ query: c ? { string: { email: c } } : {} }));
    },
    250
  ), H = async (c) => {
    const T = c.filter((p) => !f.has(p));
    if (!T.length)
      return;
    T.forEach((p) => f.add(p));
    const D = await tl(N(), T);
    T.forEach((p) => f.delete(p)), Object.keys(D).length && i(z, { ...e(z), ...D });
  }, m = (c, T) => {
    const D = new Set(T);
    return [...c].sort((p, pe) => {
      const me = D.has(p._id), Ee = D.has(pe._id);
      return me !== Ee ? me ? -1 : 1 : (p.email || "").localeCompare(pe.email || "");
    });
  };
  F(() => r(N()), () => {
    Ba(
      i(W, Ma({
        API: N(),
        datasource: { type: "user" },
        options: { limit: 100 }
      })),
      "$fetch",
      v
    );
  }), F(() => e(E), () => {
    te(e(E) || "");
  }), F(() => r(G()), () => {
    i(P, G() ? Array.isArray(G()) ? G() : [G()] : []);
  }), F(() => u(), () => {
    i(a, new Set((u().rows || []).map((c) => c._id)));
  }), F(() => (e(P), e(a), e(z)), () => {
    H(e(P).filter((c) => !e(a).has(c) && !e(z)[c]));
  }), F(
    () => (u(), e(z), e(P), e(a)),
    () => {
      i(U, m(
        [
          ...u().rows || [],
          ...Object.values(e(z)).filter((c) => e(P).includes(c._id) && !e(a).has(c._id))
        ],
        e(P)
      ));
    }
  ), F(() => (r(q()), We), () => {
    i(d, q() ? ga : We);
  }), ot(), Xe();
  var B = hl(), V = x(B);
  ua(V, () => e(d), (c, T) => {
    T(c, {
      get value() {
        return G();
      },
      autocomplete: !0,
      get options() {
        return e(U);
      },
      getOptionLabel: (D) => D.email,
      getOptionValue: (D) => D._id,
      get disabled() {
        return Q();
      },
      get searchPlaceholder() {
        return o(() => S.searchPlaceholder);
      },
      popoverAutoWidth: !0,
      get searchTerm() {
        return e(E);
      },
      set searchTerm(D) {
        i(E, D);
      },
      $$events: {
        change: function(D) {
          Qe.call(this, t, D);
        }
      },
      $$legacy: !0
    });
  }), w(B), A(ee, B), Ke(), J();
}
var la = ne("<div><!></div>"), ml = ne('<div><!> <div><div class="field svelte-1alme8h"><!></div> <div class="binding-control svelte-1alme8h"><!></div></div></div>');
function yl(ee, t) {
  Ze(t, !1);
  const u = h(), v = h(), J = h(), W = h(), P = h();
  let a = l(t, "filter", 8), U = l(t, "disabled", 8, !1), d = l(t, "bindings", 24, () => []), N = l(t, "allowBindings", 8, !1), G = l(t, "schemaFields", 8), Q = l(t, "panel", 8, void 0), q = l(t, "drawerTitle", 8, void 0), E = l(t, "toReadable", 8, void 0), M = l(t, "toRuntime", 8, void 0), z = l(t, "evaluationContext", 24, () => ({})), f = l(t, "bindingValueType", 24, () => da.BINDING), S = l(t, "useConditionValueControls", 8, !1), te = l(t, "calendarLabels", 24, () => ca("calendar"));
  const H = ct(), { OperatorOptions: m, FilterValueType: B } = va;
  let V = h();
  const c = (s) => G().find((X) => X.name === s)?.constraints?.inclusion || [], T = (s) => G().find((g) => g.name === s.field), D = (s) => {
    i(J, s.detail);
  }, p = (s) => {
    i(u, s.detail), H("change", {
      value: M() ? M()(d(), e(u)) : e(u)
    });
  }, pe = () => {
    H("change", {
      value: M() ? M()(d(), e(J)) : e(J),
      valueType: e(J) ? f() : B.VALUE
    });
  }, me = (s) => !s || !isNaN(new Date(s).valueOf()), Ee = (s) => {
    let g = [];
    if (Array.isArray(s))
      g = s;
    else if (s && typeof s == "string")
      g = s.split(",");
    else
      return !s;
    const X = T(a())?.constraints?.inclusion;
    return X?.length ? g.every((ce) => X.includes(ce)) : !0;
  }, R = (s) => s === "false" || s === "true" || s == "", C = (s) => {
    let g = [];
    if (Array.isArray(s))
      g = s;
    else if (s && typeof s == "string")
      g = s.split(",");
    else
      return !s;
    return g.every((X) => X.startsWith("ro_"));
  }, se = {
    date: me,
    datetime: me,
    bb_reference: C,
    bb_reference_single: C,
    array: Ee,
    longform: (s) => !zt(s),
    options: (s) => !zt(s) && !Da(s)?.length,
    boolean: R
  }, y = (s) => {
    const g = se[a().type];
    return g ? g(s) : !0;
  }, _ = (s) => (Array.isArray(s) ? s.join(",") : e(v)) ?? "";
  F(() => r(a()), () => {
    i(u, a()?.value);
  }), F(
    () => (r(E()), r(d()), e(u)),
    () => {
      i(v, E() ? E()(d(), e(u)) : e(u));
    }
  ), F(() => e(u), () => {
    i(J, _(e(u)));
  }), F(() => e(u), () => {
    i(W, zt(e(u)));
  }), F(() => e(u), () => {
    i(P, y(e(u)));
  }), ot(), Xe();
  var Z = ml(), ue = x(Z);
  {
    let s = j(() => (r(q()), r(a()), o(() => q() || a().field)));
    Ut(
      pl(ue, {
        get title() {
          return e(s);
        },
        forceModal: !0,
        $$events: {
          drawerHide: function(g) {
            Qe.call(this, t, g);
          },
          drawerShow: function(g) {
            Qe.call(this, t, g);
          }
        },
        $$slots: {
          buttons: (g, X) => {
            qt(g, {
              cta: !0,
              slot: "buttons",
              $$events: {
                click: () => {
                  pe(), e(V).hide();
                }
              },
              children: (ce, ve) => {
                xt();
                var be = Ct("Confirm");
                A(ce, be);
              },
              $$slots: { default: !0 }
            });
          },
          body: (g, X) => {
            var ce = Ge(), ve = Ae(ce);
            ua(ve, Q, (be, Ve) => {
              Ve(be, {
                slot: "body",
                get value() {
                  return e(J);
                },
                allowJS: !0,
                allowHelpers: !0,
                allowHBS: !0,
                get bindings() {
                  return d();
                },
                get context() {
                  return z();
                },
                $$events: { change: D }
              });
            }), A(g, ce);
          }
        },
        $$legacy: !0
      }),
      (g) => i(V, g),
      () => e(V)
    );
  }
  var oe = k(ue, 2);
  let ye;
  var he = x(oe), Ue = x(he);
  {
    var de = (s) => {
      {
        let g = j(() => e(W) ? "(JavaScript function)" : e(v));
        Tt(s, {
          get disabled() {
            return r(a()), o(() => a().noValue);
          },
          get readonly() {
            return e(W);
          },
          get value() {
            return e(g);
          },
          $$events: { change: p }
        });
      }
    }, Oe = (s) => {
      var g = la(), X = x(g);
      {
        var ce = (b) => {
          Tt(b, {
            type: "number",
            get disabled() {
              return r(a()), o(() => a().noValue);
            },
            get value() {
              return e(v);
            },
            $$events: { change: p }
          });
        }, ve = (b) => {
          Tt(b, {
            get disabled() {
              return r(a()), o(() => a().noValue);
            },
            get value() {
              return e(v);
            },
            $$events: { change: p }
          });
        }, be = At(() => (r(O), r(a()), o(() => [
          O.STRING,
          O.LONGFORM,
          O.NUMBER,
          O.BIGINT,
          O.FORMULA,
          O.AI,
          O.BARCODEQR
        ].includes(a().type)))), Ve = (b) => {
          {
            let K = j(() => (e(v), o(() => Array.isArray(e(v)) ? e(v) : [])));
            Ia(b, {
              get disabled() {
                return r(a()), o(() => a().noValue);
              },
              get value() {
                return e(K);
              },
              onchange: (Se) => p({ detail: Se })
            });
          }
        }, Y = At(() => (r(a()), r(O), r(S()), o(() => a().type === O.ARRAY && S() && !c(a().field).length))), ae = (b) => {
          {
            let K = j(() => (r(a()), o(() => c(a().field))));
            ga(b, {
              get disabled() {
                return r(a()), o(() => a().noValue);
              },
              get options() {
                return e(K);
              },
              get value() {
                return e(v);
              },
              popoverAutoWidth: !0,
              $$events: { change: p }
            });
          }
        }, we = (b) => {
          {
            let K = j(() => (r(a()), o(() => c(a().field))));
            We(b, {
              get disabled() {
                return r(a()), o(() => a().noValue);
              },
              get options() {
                return e(K);
              },
              get value() {
                return e(v);
              },
              popoverAutoWidth: !0,
              wrapText: !0,
              $$events: { change: p }
            });
          }
        }, it = (b) => {
          {
            let K = j(() => (r(a()), o(() => c(a().field))));
            aa(b, {
              get disabled() {
                return r(a()), o(() => a().noValue);
              },
              get options() {
                return e(K);
              },
              get value() {
                return e(v);
              },
              popoverAutoWidth: !0,
              wrapText: !0,
              $$events: { change: p }
            });
          }
        }, kt = (b) => {
          We(b, {
            placeholder: !1,
            get disabled() {
              return r(a()), o(() => a().noValue);
            },
            options: [
              { label: "True", value: "true" },
              { label: "False", value: "false" }
            ],
            get value() {
              return e(v);
            },
            popoverAutoWidth: !0,
            $$events: { change: p }
          });
        }, n = (b) => {
          aa(b, {
            get disabled() {
              return r(a()), o(() => a().noValue);
            },
            options: [
              { label: "True", value: "true" },
              { label: "False", value: "false" }
            ],
            get value() {
              return e(v);
            },
            popoverAutoWidth: !0,
            $$events: { change: p }
          });
        }, L = (b) => {
          {
            let K = j(() => (r(a()), o(() => !T(a())?.dateOnly))), Se = j(() => (r(a()), o(() => T(a())?.timeOnly)));
            al(b, {
              get disabled() {
                return r(a()), o(() => a().noValue);
              },
              get enableTime() {
                return e(K);
              },
              get timeOnly() {
                return e(Se);
              },
              get calendarLabels() {
                return te();
              },
              get value() {
                return e(v);
              },
              $$events: { change: p }
            });
          }
        }, ge = (b) => {
          {
            let K = j(() => (r(a()), o(() => [m.In.value, m.ContainsAny.value].includes(a().operator))));
            bl(b, {
              get multiselect() {
                return e(K);
              },
              get disabled() {
                return r(a()), o(() => a().noValue);
              },
              get value() {
                return e(v);
              },
              $$events: { change: p }
            });
          }
        }, Pe = At(() => (r(O), r(a()), o(() => [O.BB_REFERENCE, O.BB_REFERENCE_SINGLE].includes(a().type)))), ut = (b) => {
          Tt(b, { disabled: !0 });
        };
        fe(X, (b) => {
          r(a()), r(O), r(S()), o(() => a().type === O.NUMBER && S()) ? b(ce) : e(be) ? b(ve, 1) : e(Y) ? b(Ve, 2) : (r(a()), r(O), r(Dt), o(() => a().type === O.ARRAY || a().type === O.OPTIONS && (a().operator === Dt.ONE_OF || a().operator === Dt.NOT_ONE_OF)) ? b(ae, 3) : (r(a()), r(O), r(S()), o(() => a().type === O.OPTIONS && S()) ? b(we, 4) : (r(a()), r(O), o(() => a().type === O.OPTIONS) ? b(it, 5) : (r(a()), r(O), r(S()), o(() => a().type === O.BOOLEAN && S()) ? b(kt, 6) : (r(a()), r(O), o(() => a().type === O.BOOLEAN) ? b(n, 7) : (r(a()), r(O), o(() => a().type === O.DATETIME) ? b(L, 8) : e(Pe) ? b(ge, 9) : b(ut, -1)))))));
        });
      }
      w(g), A(s, g);
    };
    fe(Ue, (s) => {
      r(a()), o(() => a().valueType === B.BINDING) ? s(de) : s(Oe, -1);
    });
  }
  w(he);
  var Me = k(he, 2), $e = x(Me);
  {
    var xe = (s) => {
      var g = la();
      let X;
      var ce = x(g);
      Je(ce, { size: "S", weight: "fill", name: "lightning" }), w(g), Fe(() => X = Le(g, 1, "icon svelte-1alme8h", null, X, { binding: a().valueType === "Binding" })), nt("click", g, () => {
        e(V).show();
      }), A(s, g);
    };
    fe($e, (s) => {
      r(U()), r(N()), r(a()), o(() => !U() && N() && !a().noValue) && s(xe);
    });
  }
  w(Me), w(oe), w(Z), Fe(() => ye = Le(oe, 1, "field-wrap svelte-1alme8h", null, ye, { bindings: N(), valid: e(P) })), A(ee, Z), Ke();
}
var _l = ne('<div class="global-filter-header svelte-1bn7luf"><span> </span> <span class="operator-picker svelte-1bn7luf"><!></span> <span> </span></div>'), Ol = ne("<div><!> <!> <!> <!> <!></div>"), wl = ne('<div class="group svelte-1bn7luf"><div class="group-header svelte-1bn7luf"><div class="group-options svelte-1bn7luf"><span> </span> <span class="operator-picker svelte-1bn7luf"><!></span> <span> </span></div> <div class="group-actions svelte-1bn7luf"><!> <!></div></div> <div class="filters svelte-1bn7luf"></div></div>'), Tl = ne('<div class="filter-groups svelte-1bn7luf"></div>'), Al = ne('<div class="empty-filter svelte-1bn7luf"><span>Return</span> <span class="empty-filter-picker svelte-1bn7luf"><!></span> <span> </span></div>'), Fl = ne('<a target="_blank"><!></a>'), El = ne('<!> <div class="add-group svelte-1bn7luf"><!> <!></div>', 1), Vl = ne('<!> <!> <!> <div class="filters-footer svelte-1bn7luf"><!></div>', 1), xl = ne("<div><!></div>");
function Cl(ee, t) {
  const u = ra(t);
  Ze(t, !1);
  const v = () => Be(ue, "$appStore", W), J = () => Be(de, "$context", W), [W, P] = Rt(), a = h(), U = h(), d = h(), N = h(), G = ct(), {
    OperatorOptions: Q,
    DEFAULT_BB_DATASOURCE_ID: q,
    FilterOperator: E,
    OnEmptyFilter: M,
    FilterValueType: z
  } = va;
  let f = l(t, "schemaFields", 12), S = l(t, "filters", 8), te = l(t, "tables", 24, () => []), H = l(t, "datasource", 8), m = l(t, "behaviourFilters", 8, !1), B = l(t, "allowBindings", 8, !1), V = l(t, "allowOnEmpty", 8, !0), c = l(t, "docsURL", 8, "https://docs.budibase.com/docs/searchfilter-data"), T = l(t, "prefix", 8, "Show data which matches"), D = l(t, "filterTypeLabel", 8, "filter"), p = l(t, "drawerTitle", 8, null), pe = l(t, "bindingValueType", 24, () => da.BINDING), me = l(t, "useConditionValueControls", 8, !1), Ee = l(t, "flagInvalidFields", 8, !1), R = l(t, "bindings", 8), C = l(t, "panel", 8), se = l(t, "toReadable", 8), y = l(t, "toRuntime", 8), _ = l(t, "evaluationContext", 24, () => ({}));
  const Z = Lt("sdk") || {}, { appStore: ue } = Z, oe = (n) => Array.isArray(n) ? qa(n) : Ft(n), ye = Object.values(E).map((n) => ({ value: n, label: Wa(n) })), he = {
    [M.RETURN_ALL]: "All rows",
    [M.RETURN_NONE]: "No rows"
  }, Ue = Object.values(M).map((n) => ({ value: n, label: he[n] })), de = Lt("context"), Oe = "This field may have been deleted or renamed. No rows will be returned until it is updated or removed", Me = (n, L) => Ee() && !!n.field && !L.some((ge) => ge.value === n.field), $e = (n, L) => Me(n, L) ? [
    {
      label: n.field,
      value: n.field,
      icon: {
        component: Je,
        props: {
          name: "warning",
          size: "M",
          color: "var(--spectrum-global-color-yellow-600)"
        }
      }
    },
    ...L
  ] : L, xe = (n) => {
    const L = n.type;
    ce(n), ve(n), be(n, L);
  }, s = (n) => {
    ve(n), be(n, n.type);
  }, g = (n) => f().find((L) => L.name === n.field), X = (n) => Qa(n?.type ? n : { ...n, type: O.STRING }, n?.field || n?.name, H()), ce = (n) => {
    const L = f().find((ge) => ge.name === n.field);
    n.type = L?.type, n.subtype = L?.subtype, n.formulaType = L?.formulaType, n.constraints = L?.constraints, n.externalType = g(n)?.externalType;
  }, ve = (n) => {
    const L = X(n).map((Pe) => Pe.value);
    L.includes(n.operator) || (n.operator = L[0] ?? Q.Equals.value);
    const ge = [Q.Empty.value, Q.NotEmpty.value];
    n.noValue = ge.includes(n.operator);
  }, be = (n, L) => {
    if (n.noValue) {
      n.value = null;
      return;
    }
    Array.isArray(n.value) ? (n.valueType !== "Value" || n.type !== O.ARRAY) && (n.value = null) : n.type === O.ARRAY && n.valueType === "Value" ? n.value = [] : L !== n.type && (L === O.BB_REFERENCE || n.type === O.BB_REFERENCE) && (n.value = n.type === O.ARRAY ? [] : null);
  }, Ve = (n) => n == 0 ? "When" : { [E.ANY]: "or", [E.ALL]: "and" }[e(d).logicalOperator], Y = (n, L, ge) => {
    const Pe = Ft(n);
    ae({ groupIdx: L, filterIdx: ge, filter: { ...Pe } });
  }, ae = (n) => {
    const {
      groupIdx: L,
      filterIdx: ge,
      filter: Pe,
      group: ut,
      addFilter: b,
      addGroup: K,
      deleteGroup: Se,
      deleteFilter: vt,
      logicalOperator: et,
      onEmptyFilter: bt
    } = n;
    let re = Ft(e(d)), ze = re?.groups?.[L];
    ze?.filters?.[ge] ? vt ? (ze.filters.splice(ge, 1), ze.filters.length === 0 && re.groups.splice(L, 1)) : Pe && (ze.filters[ge] = Pe) : ze ? Se ? re.groups.splice(L, 1) : b ? ze.filters.push({ valueType: z.VALUE }) : ut && (re.groups[L] = { ...ze, ...ut }) : K ? (re?.groups?.length || (re = {
      logicalOperator: Ya.ALL,
      onEmptyFilter: Ha.RETURN_NONE,
      groups: []
    }), re.groups.push({
      logicalOperator: ja.ANY,
      filters: [{ valueType: z.VALUE }]
    })) : et ? re = { ...re, logicalOperator: et } : bt && (re = { ...re, onEmptyFilter: bt }), re = re.groups.length ? re : null, G("change", re);
  };
  F(() => v(), () => {
    i(a, Ga(ue ? v().application?.translationOverrides : void 0));
  }), F(() => e(a), () => {
    i(U, ca("calendar", e(a)));
  }), F(() => r(S()), () => {
    i(d, oe(S()));
  }), F(
    () => (r(te()), r(H()), r(f())),
    () => {
      te().find((n) => n._id === H()?.tableId && n.sourceId === q) && !f().some((n) => n.name === "_id") && f([...f(), { name: "_id", type: "string" }]);
    }
  ), F(() => r(f()), () => {
    i(N, (f() || []).filter((n) => !n.calculationType).map((n) => ({ label: n.displayName || n.name, value: n.name })));
  }), ot(), Xe();
  var we = xl();
  let it;
  var kt = x(we);
  ta(kt, {
    noPadding: !0,
    children: (n, L) => {
      var ge = Ge(), Pe = Ae(ge);
      {
        var ut = (K) => {
          var Se = Vl(), vt = Ae(Se);
          st(vt, t, "filtering-hero-content", {}, null);
          var et = k(vt, 2);
          {
            var bt = (De) => {
              var qe = _l(), tt = x(qe), Ie = rt(tt, !0), $ = k(tt, 2), He = x($);
              {
                let dt = j(() => (e(d), o(() => e(d)?.logicalOperator)));
                We(He, {
                  get value() {
                    return e(dt);
                  },
                  get options() {
                    return ye;
                  },
                  getOptionLabel: (ie) => ie.label,
                  getOptionValue: (ie) => ie.value,
                  placeholder: !1,
                  popoverAutoWidth: !0,
                  $$events: {
                    change: (ie) => {
                      ae({ logicalOperator: ie.detail });
                    }
                  }
                });
              }
              w($);
              var Ye = k($, 2), at = rt(Ye);
              w(qe), Fe(() => {
                je(Ie, T()), je(at, `of the following ${D() ?? ""} groups:`);
              }), A(De, qe);
            };
            fe(et, (De) => {
              e(d), o(() => e(d)?.groups?.length) && De(bt);
            });
          }
          var re = k(et, 2);
          {
            var ze = (De) => {
              var qe = Tl();
              It(
                qe,
                5,
                () => (e(d), o(() => e(d)?.groups)),
                Wt,
                (tt, Ie, $) => {
                  var He = wl(), Ye = x(He), at = x(Ye), dt = x(at), ie = rt(dt, !0), Te = k(dt, 2), Re = x(Te);
                  {
                    let gt = j(() => (e(Ie), o(() => e(Ie)?.logicalOperator)));
                    We(Re, {
                      get value() {
                        return e(gt);
                      },
                      get options() {
                        return ye;
                      },
                      getOptionLabel: (I) => I.label,
                      getOptionValue: (I) => I.value,
                      placeholder: !1,
                      popoverAutoWidth: !0,
                      $$events: {
                        change: (I) => {
                          ae({ groupIdx: $, group: { logicalOperator: I.detail } });
                        }
                      }
                    });
                  }
                  w(Te);
                  var Bt = k(Te, 2), Mt = rt(Bt);
                  w(at);
                  var mt = k(at, 2), yt = x(mt);
                  Je(yt, {
                    name: "plus",
                    hoverable: !0,
                    hoverColor: "var(--ink)",
                    $$events: {
                      click: () => {
                        ae({ groupIdx: $, addFilter: !0 });
                      }
                    }
                  });
                  var lt = k(yt, 2);
                  Je(lt, {
                    name: "trash",
                    hoverable: !0,
                    hoverColor: "var(--ink)",
                    $$events: {
                      click: () => {
                        ae({ groupIdx: $, deleteGroup: !0 });
                      }
                    }
                  }), w(mt), w(Ye);
                  var Ht = k(Ye, 2);
                  It(Ht, 5, () => (e(Ie), o(() => e(Ie).filters)), Wt, (gt, I, ke) => {
                    var _t = Ol();
                    Le(_t, 1, "filter svelte-1bn7luf", null, {}, { "has-extra-column": !!u["extra-column"] });
                    var Yt = x(_t);
                    {
                      var pa = (le) => {
                        var _e = Ge(), Ce = Ae(_e);
                        st(
                          Ce,
                          t,
                          "field-column",
                          {
                            get filter() {
                              return e(I);
                            },
                            groupIdx: $,
                            filterIdx: ke,
                            onUpdate: (Ne) => Y(Ne, $, ke),
                            sanitizeOperator: ve,
                            sanitizeValue: be
                          },
                          null
                        ), A(le, _e);
                      }, ha = (le) => {
                        {
                          let _e = j(() => (e(I), e(N), o(() => Me(e(I), e(N)) ? Oe : "")));
                          Ja(le, {
                            get text() {
                              return e(_e);
                            },
                            children: (Ce, Ne) => {
                              {
                                let Ot = j(() => (e(I), e(N), o(() => $e(e(I), e(N)))));
                                We(Ce, {
                                  get value() {
                                    return e(I), o(() => e(I).field);
                                  },
                                  get options() {
                                    return e(Ot);
                                  },
                                  placeholder: "Column",
                                  popoverAutoWidth: !0,
                                  $$events: {
                                    change: (Oa) => {
                                      const Zt = { ...e(I), field: Oa.detail };
                                      xe(Zt), Y(Zt, $, ke);
                                    }
                                  }
                                });
                              }
                            },
                            $$slots: { default: !0 }
                          });
                        }
                      };
                      fe(Yt, (le) => {
                        o(() => u["field-column"]) ? le(pa) : le(ha, -1);
                      });
                    }
                    var jt = k(Yt, 2);
                    {
                      let le = j(() => (e(I), o(() => e(I).operator || Q.Equals.value))), _e = j(() => (e(I), o(() => !e(I).field && !u["field-column"]))), Ce = j(() => (e(I), o(() => X(e(I)))));
                      We(jt, {
                        get value() {
                          return e(le);
                        },
                        get disabled() {
                          return e(_e);
                        },
                        get options() {
                          return e(Ce);
                        },
                        placeholder: !1,
                        popoverAutoWidth: !0,
                        $$events: {
                          change: (Ne) => {
                            const Ot = { ...e(I), operator: Ne.detail };
                            s(Ot), Y(Ot, $, ke);
                          }
                        }
                      });
                    }
                    var Jt = k(jt, 2);
                    {
                      var ba = (le) => {
                        var _e = Ge(), Ce = Ae(_e);
                        st(
                          Ce,
                          t,
                          "extra-column",
                          {
                            get filter() {
                              return e(I);
                            },
                            groupIdx: $,
                            filterIdx: ke,
                            onUpdate: (Ne) => Y(Ne, $, ke),
                            sanitizeOperator: ve,
                            sanitizeValue: be
                          },
                          null
                        ), A(le, _e);
                      };
                      fe(Jt, (le) => {
                        o(() => u["extra-column"]) && le(ba);
                      });
                    }
                    var Qt = k(Jt, 2);
                    {
                      var ma = (le) => {
                        var _e = Ge(), Ce = Ae(_e);
                        st(
                          Ce,
                          t,
                          "value-column",
                          {
                            get filter() {
                              return e(I);
                            },
                            groupIdx: $,
                            filterIdx: ke,
                            onUpdate: (Ne) => Y(Ne, $, ke),
                            sanitizeOperator: ve,
                            sanitizeValue: be
                          },
                          null
                        ), A(le, _e);
                      }, ya = (le) => {
                        {
                          let _e = j(() => (e(I), o(() => !e(I).field && !u["field-column"]))), Ce = j(() => (e(I), o(() => ({ ...e(I) }))));
                          yl(le, {
                            placeholder: "Value",
                            get disabled() {
                              return e(_e);
                            },
                            get drawerTitle() {
                              return p();
                            },
                            get allowBindings() {
                              return B();
                            },
                            get filter() {
                              return e(Ce);
                            },
                            get schemaFields() {
                              return f();
                            },
                            get calendarLabels() {
                              return e(U);
                            },
                            get bindings() {
                              return R();
                            },
                            get panel() {
                              return C();
                            },
                            get toReadable() {
                              return se();
                            },
                            get toRuntime() {
                              return y();
                            },
                            get evaluationContext() {
                              return _();
                            },
                            get bindingValueType() {
                              return pe();
                            },
                            get useConditionValueControls() {
                              return me();
                            },
                            $$events: {
                              change: (Ne) => {
                                Y({ ...e(I), ...Ne.detail }, $, ke);
                              }
                            }
                          });
                        }
                      };
                      fe(Qt, (le) => {
                        o(() => u["value-column"]) ? le(ma) : le(ya, -1);
                      });
                    }
                    var _a = k(Qt, 2);
                    oa(_a, {
                      size: "M",
                      icon: "trash",
                      $$events: {
                        click: () => {
                          ae({ groupIdx: $, filterIdx: ke, deleteFilter: !0 });
                        }
                      }
                    }), w(_t), A(gt, _t);
                  }), w(Ht), w(He), Fe(
                    (gt) => {
                      je(ie, gt), je(Mt, `of the following ${D() ?? ""}s are matched:`);
                    },
                    [
                      () => (e(d), o(() => Ve($, e(d).logicalOperator)))
                    ]
                  ), A(tt, He);
                }
              ), w(qe), A(De, qe);
            };
            fe(re, (De) => {
              e(d), o(() => e(d)?.groups?.length) && De(ze);
            });
          }
          var Nt = k(re, 2), fa = x(Nt);
          ta(fa, {
            noPadding: !0,
            children: (De, qe) => {
              var tt = El(), Ie = Ae(tt);
              {
                var $ = (ie) => {
                  var Te = Al(), Re = k(x(Te), 2), Bt = x(Re);
                  {
                    let yt = j(() => (e(d), o(() => e(d)?.onEmptyFilter)));
                    We(Bt, {
                      get value() {
                        return e(yt);
                      },
                      get options() {
                        return Ue;
                      },
                      getOptionLabel: (lt) => lt.label,
                      getOptionValue: (lt) => lt.value,
                      placeholder: !1,
                      popoverAutoWidth: !0,
                      $$events: {
                        change: (lt) => {
                          ae({ onEmptyFilter: lt.detail });
                        }
                      }
                    });
                  }
                  w(Re);
                  var Mt = k(Re, 2), mt = rt(Mt);
                  w(Te), Fe(() => je(mt, `when all ${D() ?? ""}s are empty`)), A(ie, Te);
                };
                fe(Ie, (ie) => {
                  r(m()), r(V()), e(d), o(() => m() && V() && e(d)?.groups?.length) && ie($);
                });
              }
              var He = k(Ie, 2), Ye = x(He);
              qt(Ye, {
                icon: "plus-circle",
                size: "M",
                secondary: !0,
                $$events: {
                  click: () => {
                    ae({ addGroup: !0 });
                  }
                },
                children: (ie, Te) => {
                  xt();
                  var Re = Ct();
                  Fe(() => je(Re, `Add ${D() ?? ""} group`)), A(ie, Re);
                },
                $$slots: { default: !0 }
              });
              var at = k(Ye, 2);
              {
                var dt = (ie) => {
                  var Te = Fl(), Re = x(Te);
                  Je(Re, {
                    name: "question",
                    color: "var(--spectrum-global-color-gray-600)"
                  }), w(Te), Fe(() => Gt(Te, "href", c())), A(ie, Te);
                };
                fe(at, (ie) => {
                  c() && ie(dt);
                });
              }
              w(He), A(De, tt);
            },
            $$slots: { default: !0 }
          }), w(Nt), A(K, Se);
        }, b = (K) => {
          Ua(K, {
            size: "S",
            children: (Se, vt) => {
              xt();
              var et = Ct("None of the table column can be used for filtering.");
              A(Se, et);
            },
            $$slots: { default: !0 }
          });
        };
        fe(Pe, (K) => {
          e(N), o(() => e(N)?.length) ? K(ut) : K(b, -1);
        });
      }
      A(n, ge);
    },
    $$slots: { default: !0 }
  }), w(we), Fe(() => it = Le(we, 1, "container svelte-1bn7luf", null, it, { mobile: J()?.device?.mobile })), A(ee, we), Ke(), P();
}
var Ll = ne("<!> <!>", 1);
function Nl(ee, t) {
  Ze(t, !1);
  const u = () => Be(M, "$component", v), [v, J] = Rt(), W = h(), P = h(), a = h(), U = h(), d = h(), N = h(), G = h();
  let Q = l(t, "dataProvider", 8), q = l(t, "allowedFields", 8), E = l(t, "size", 8, "M");
  const M = Lt("component"), { builderStore: z, ActionTypes: f, getAction: S, fetchDatasourceSchema: te } = Lt("sdk");
  let H = h(), m = h(), B = h(), V = h(!1), c = h();
  async function T(C) {
    C && i(c, await te(C, { enrichRelationships: !0 })), i(V, !0);
  }
  function D(C, se) {
    if (!e(V))
      return {};
    let y = {};
    return se?.length ? se?.forEach((_) => {
      C?.[_.name] ? (y[_.name] = C[_.name], y[_.name].displayName = _.displayName) : C?.[_] && (y[_] = C[_]);
    }) : y = C || {}, Object.values(y || {}).filter((_) => !$a.includes(_.type)).concat(e(a) ? [{ name: "_id", type: "string" }] : []);
  }
  const p = () => {
    ia(z).inBuilder || (i(m, e(B) ? Ft(e(B)) : null), e(H).show());
  }, pe = () => {
    i(B, el(e(m)));
  };
  sa(() => {
    e(d)?.(u().id);
  }), F(() => r(Q()), () => {
    i(W, Q()?.id);
  }), F(() => r(Q()), () => {
    i(P, Q()?.datasource);
  }), F(() => e(P), () => {
    i(a, ["table", "link", "viewV2"].includes(e(P)?.type));
  }), F(() => e(W), () => {
    i(U, S(e(W), f.AddDataProviderQueryExtension));
  }), F(() => e(W), () => {
    i(d, S(e(W), f.RemoveDataProviderQueryExtension));
  }), F(() => e(P), () => {
    T(e(P));
  }), F(() => (e(c), r(q())), () => {
    i(N, D(e(c), q()));
  }), F(() => e(B), () => {
    i(G, e(B)?.groups?.reduce(
      (C, se) => (C += se?.filters?.length || 0, C),
      0
    ));
  }), F(
    () => (e(G), e(B), e(U), u(), e(d)),
    () => {
      if (e(G)) {
        const C = Za(e(B));
        delete C.onEmptyFilter, e(U)?.(u().id, C);
      } else
        e(d)?.(u().id);
    }
  ), ot(), Xe();
  var me = Ge(), Ee = Ae(me);
  {
    var R = (C) => {
      var se = Ll(), y = Ae(se);
      {
        let Z = j(() => (e(B), o(() => e(B)?.groups?.length > 0)));
        nl(y, {
          onClick: p,
          icon: "ri-filter-3-line",
          text: "Filter",
          get size() {
            return E();
          },
          type: "secondary",
          quiet: !0,
          get active() {
            return e(Z);
          }
        });
      }
      var _ = k(y, 2);
      Ut(
        Xa(_, {
          children: (Z, ue) => {
            Ka(Z, {
              title: "Edit filters",
              size: "XL",
              onConfirm: pe,
              children: (oe, ye) => {
                Cl(oe, {
                  get filters() {
                    return e(m);
                  },
                  get schemaFields() {
                    return e(N);
                  },
                  get datasource() {
                    return e(P);
                  },
                  filtersLabel: null,
                  $$events: {
                    change: (he) => {
                      i(m, he.detail);
                    }
                  }
                });
              },
              $$slots: { default: !0 }
            });
          },
          $$slots: { default: !0 },
          $$legacy: !0
        }),
        (Z) => i(H, Z),
        () => e(H)
      ), A(C, se);
    };
    fe(Ee, (C) => {
      e(V) && C(R);
    });
  }
  A(ee, me), Ke(), J();
}
export {
  Nl as default
};

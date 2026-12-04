import { p as r, o as Xe, t as $, b as re, W as Br, X as ha, d as l, f as U, g as Oe, h as ft, Y as $r, n as Fe, c as S, F as ot, r as y, s as B, v as T, Z as Je, a as _e, e as be, _ as Mt, x as He, I as Ue, $ as It, a0 as zt, a1 as Pt, C as u, k as e, l as P, j as _, m as Ke, u as fe, a2 as _a, a3 as ma, a4 as Le, a5 as Ve, a6 as Ne, a7 as ba, A as m, w as gt, a8 as dt, a9 as xa, q as Ie, J as qe, aa as cr, ab as Lt, z as ht, ac as Ur, ad as vr, ae as dr, B as c, y as me, af as ya, ag as pt, ah as ut, ai as ka, aj as qr, ak as Mr, al as Ut, am as ur, an as Sa, ao as wa, ap as La, aq as pa, ar as Pa, U as zr, V as Er, as as qt, at as nt, au as lt, av as Ca, aw as fr, ax as gr, ay as Ta, az as Et, aA as Aa, aB as Na, aC as Ba, aD as $a, aE as Ua, aF as hr, aG as _r, aH as mr, aI as qa, aJ as Ma, O as za, Q as Ea, R as Ia } from "./index-DwUFKeC2.js";
import { U as Oa, h as Fa } from "./UserAvatar-D5biuaHy.js";
import { M as Ha, I as St } from "./Item-DMQGwmK5.js";
import { h as Wa } from "./users-9FEI3KeN.js";
function br(v) {
  return !!v.providerType;
}
var Ra = U('<div class="error-message svelte-x1z8mp"> </div>');
function Da(v, t) {
  let a = r(t, "error", 8, null);
  var n = Ra(), g = Xe(n, !0);
  $(() => re(g, a())), Br(3, n, () => ha, () => ({ duration: 130 })), l(v, n);
}
var Va = U('<div class="error-icon svelte-ct7phr"><!></div>'), ja = U('<div><div class="content svelte-ct7phr"><div class="field svelte-ct7phr"><!></div> <!></div> <!></div>');
function Ga(v, t) {
  Oe(t, !1);
  let a = r(t, "disabled", 8, !1), n = r(t, "error", 12, null), g = r(t, "focused", 8, !1), i = r(t, "clickable", 8, !1), C = r(t, "validate", 8), o = r(t, "value", 8), h = r(t, "ref", 28, () => {
  }), H = r(t, "autoHeight", 24, () => {
  }), A = r(t, "compact", 8, !1);
  const q = ft("fancy-form"), F = Math.random().toString(), f = {
    validate: () => (C() && n(C()(o())), !n())
  };
  $r(() => (q && q.registerField(F, f), () => {
    q && q.unregisterField(F);
  })), Fe();
  var x = ja();
  let N;
  var E = S(x), L = S(E), b = S(L);
  ot(b, t, "default", {}, null), y(L);
  var Q = B(L, 2);
  {
    var I = (w) => {
      var R = Va(), ae = S(R);
      Ue(ae, { name: "warning" }), y(R), l(w, R);
    };
    T(Q, (w) => {
      n() && w(I);
    });
  }
  y(E);
  var M = B(E, 2);
  {
    var d = (w) => {
      Da(w, {
        get error() {
          return n();
        }
      });
    };
    T(M, (w) => {
      n() && w(d);
    });
  }
  y(x), Je(x, (w) => h(w), () => h()), $(() => N = _e(x, 1, "fancy-field svelte-ct7phr", null, N, {
    error: n(),
    disabled: a(),
    focused: g(),
    clickable: i(),
    compact: A(),
    "auto-height": H()
  })), be("click", E, function(w) {
    Mt.call(this, t, w);
  }), l(v, x), He();
}
var Xa = U("<div><!></div>");
function Ya(v, t) {
  let a = r(t, "placeholder", 8, !0);
  var n = Xa();
  let g;
  var i = S(n);
  ot(i, t, "default", {}, null), y(n), $(() => g = _e(n, 1, "svelte-m3thcp", null, g, { placeholder: a() })), l(v, n);
}
var Za = U('<div class="fancy-form svelte-7xsnp"><!></div>');
function Ja(v, t) {
  Oe(t, !1);
  let a = {};
  It("fancy-form", {
    registerField: (o, h) => {
      a = { ...a, [o]: h };
    },
    unregisterField: (o) => {
      delete a[o], a = a;
    }
  });
  const n = () => {
    let o = !0;
    return Object.values(a).forEach((h) => {
      h.validate() || (o = !1);
    }), o;
  };
  var g = { validate: n };
  Fe();
  var i = Za(), C = S(i);
  return ot(C, t, "default", {}, null), y(i), l(v, i), zt(t, "validate", n), He(g);
}
var Ka = U('<div class="suffix svelte-w1fx0n"> </div>'), Qa = U("<!> <input/> <!>", 1);
function xr(v, t) {
  Oe(t, !1);
  const a = m();
  let n = r(t, "label", 8), g = r(t, "value", 12), i = r(t, "type", 8, "text"), C = r(t, "disabled", 8, !1), o = r(t, "error", 12, null), h = r(t, "validate", 8, null), H = r(t, "suffix", 8, null), A = r(t, "validateOn", 8, "change");
  const q = Pt();
  let F = m(), f = m(!1), x = m(!1);
  const N = (L) => {
    const b = L.target.value;
    q("change", b), g(b), h() && (o() || A() === "change") && o(h()(b));
  }, E = (L) => {
    u(f, !1);
    const b = L.target.value;
    q("blur", b), h() && A() === "blur" && o(h()(b));
  };
  $r(() => {
    const L = setInterval(
      () => {
        u(x, e(F)?.matches(":-webkit-autofill")), e(x) && clearInterval(L);
      },
      100
    ), b = setTimeout(
      () => {
        clearInterval(L);
      },
      2e3
    );
    return () => {
      clearInterval(L), clearTimeout(b);
    };
  }), P(
    () => (e(x), e(f), _(g())),
    () => {
      u(a, !e(x) && !e(f) && !g());
    }
  ), Ke(), Fe(), Ga(v, {
    get error() {
      return o();
    },
    get value() {
      return g();
    },
    get validate() {
      return h();
    },
    get disabled() {
      return C();
    },
    get focused() {
      return e(f);
    },
    children: (L, b) => {
      var Q = Qa(), I = fe(Q);
      {
        var M = (ie) => {
          Ya(ie, {
            get placeholder() {
              return e(a);
            },
            children: (ne, J) => {
              Ve();
              var ee = Ne();
              $(() => re(ee, n())), l(ne, ee);
            },
            $$slots: { default: !0 }
          });
        };
        T(I, (ie) => {
          n() && ie(M);
        });
      }
      var d = B(I, 2);
      _a(d);
      let w;
      Je(d, (ie) => u(F, ie), () => e(F));
      var R = B(d, 2);
      {
        var ae = (ie) => {
          var ne = Ka(), J = Xe(ne, !0);
          $(() => re(J, H())), Br(1, ne, () => ba, () => ({ duration: 130 })), l(ie, ne);
        };
        T(R, (ie) => {
          H() && !e(a) && ie(ae);
        });
      }
      $(() => {
        d.disabled = C(), ma(d, g() || ""), Le(d, "type", i() || "text"), w = _e(d, 1, "svelte-w1fx0n", null, w, { placeholder: e(a) });
      }), be("input", d, N), be("focus", d, () => u(f, !0)), be("blur", d, E), l(L, Q);
    },
    $$slots: { default: !0 }
  }), He();
}
var en = U("<div><!></div> <!>", 1);
function tn(v, t) {
  Oe(t, !1);
  let a = r(t, "disabled", 8, !1), n = r(t, "align", 8, "left"), g = r(t, "portalTarget", 24, () => {
  }), i = r(t, "openOnHover", 8, !1), C = r(t, "animate", 8, !0), o = r(t, "offset", 24, () => {
  }), h = r(t, "widthMode", 8, "no-anchor"), H = r(t, "roundedPopover", 8, !1), A = r(t, "customZIndex", 24, () => {
  });
  const q = ft("actionMenu");
  let F = m(), f = m(), x, N = m(!1);
  function E(J) {
    u(F, J.firstElementChild ?? void 0);
  }
  const L = () => {
    d(), e(f).show();
  }, b = () => {
    e(f).hide();
  }, Q = () => {
    b(), q?.hide();
  }, I = (J) => {
    a() || (J.stopPropagation(), L());
  }, M = () => {
    x = setTimeout(b, 10);
  }, d = () => {
    clearTimeout(x);
  };
  It("actionMenu", { show: L, hide: b, hideAll: Q });
  var w = { show: L, hide: b };
  Fe();
  var R = en(), ae = fe(R), ie = S(ae);
  ot(
    ie,
    t,
    "control",
    {
      get open() {
        return e(N);
      }
    },
    null
  ), y(ae), gt(ae, (J) => E?.(J)), dt(() => be("click", ae, function(...J) {
    (i() ? null : I)?.apply(this, J);
  })), dt(() => be("mouseenter", ae, function(...J) {
    (i() ? L : null)?.apply(this, J);
  })), dt(() => be("mouseleave", ae, function(...J) {
    (i() ? M : null)?.apply(this, J);
  }));
  var ne = B(ae, 2);
  {
    let J = qe(() => H() ? "12px" : void 0);
    Je(
      xa(ne, {
        get anchor() {
          return e(F);
        },
        get align() {
          return n();
        },
        get portalTarget() {
          return g();
        },
        get animate() {
          return C();
        },
        get offset() {
          return o();
        },
        get customZIndex() {
          return A();
        },
        get widthMode() {
          return h();
        },
        resizable: !1,
        get borderRadius() {
          return e(J);
        },
        get open() {
          return e(N);
        },
        set open(ee) {
          u(N, ee);
        },
        $$events: {
          open: function(ee) {
            Mt.call(this, t, ee);
          },
          close: function(ee) {
            Mt.call(this, t, ee);
          },
          mouseenter: () => {
            i() && d();
          },
          mouseleave: () => {
            i() && M();
          }
        },
        children: (ee, Ye) => {
          Ha(ee, {
            children: (Me, Qe) => {
              var je = Ie(), We = fe(je);
              ot(We, t, "default", {}, null), l(Me, je);
            },
            $$slots: { default: !0 }
          });
        },
        $$slots: { default: !0 },
        $$legacy: !0
      }),
      (ee) => u(f, ee),
      () => e(f)
    );
  }
  return l(v, R), zt(t, "show", L), zt(t, "hide", b), He(w);
}
function yr(v) {
  return v != null && v !== "" || "This field is required";
}
function kr(v, ...t) {
  let a = !1;
  const n = Lt(""), g = cr(n, () => a || (a = !0, !1)), i = cr(
    [n, g],
    ([C, o]) => o && rn(C, t)
  );
  return [n, i, g];
}
function rn(v, t) {
  const a = t.find((n) => n(v) !== !0);
  return a && a(v);
}
var an = U("<!> <!>", 1);
function nn(v, t) {
  Oe(t, !1);
  const a = () => me(E, "$firstPassword", o), n = () => me(b, "$firstTouched", o), g = () => me(L, "$passwordError", o), i = () => me(M, "$repeatTouched", o), C = () => me(Q, "$repeatPassword", o), [o, h] = ht(), H = m();
  let A = r(t, "passwordForm", 28, () => {
  }), q = r(t, "password", 12), F = r(t, "error", 12), f = r(t, "policy", 8, Ur), x = r(t, "labels", 24, () => ({}));
  const N = (d) => {
    const w = ya({ password: d, policy: f() });
    return w.valid ? null : !d || d.length < f().minLength ? x()?.minLengthText?.replace("{minLength}", f().minLength.toString()) || w.error : w.error || `Password must contain no more than ${f().maxLength} characters.`;
  }, [E, L, b] = kr("", yr), [Q, I, M] = kr("", yr, N);
  P(() => a(), () => {
    q(a());
  }), P(
    () => (n(), g(), i(), _(q())),
    () => {
      u(H, n() && g() || i() && N(q()));
    }
  ), P(
    () => (a(), n(), i(), C(), e(H)),
    () => {
      F(!a() || !n() || !i() || a() !== C() || e(H));
    }
  ), Ke(), Fe(), Je(
    Ja(v, {
      children: (d, w) => {
        var R = an(), ae = fe(R);
        {
          let ne = qe(() => (_(x()), c(() => x()?.passwordLabel ?? "Password")));
          xr(ae, {
            get label() {
              return e(ne);
            },
            type: "password",
            get error() {
              return e(H);
            },
            get value() {
              return dr(), a();
            },
            set value(J) {
              vr(E, J);
            },
            $$legacy: !0
          });
        }
        var ie = B(ae, 2);
        {
          let ne = qe(() => (_(x()), c(() => x()?.repeatLabel ?? "Repeat password"))), J = qe(() => (i(), a(), C(), _(x()), c(() => i() && a() !== C() && (x()?.mismatchText ?? "Passwords must match"))));
          xr(ie, {
            get label() {
              return e(ne);
            },
            type: "password",
            get error() {
              return e(J);
            },
            get value() {
              return dr(), C();
            },
            set value(ee) {
              vr(Q, ee);
            },
            $$legacy: !0
          });
        }
        l(d, R);
      },
      $$slots: { default: !0 },
      $$legacy: !0
    }),
    (d) => A(d),
    () => A()
  ), He(), h();
}
var ln = U("<!> <!>", 1);
function on(v, t) {
  Oe(t, !1);
  const a = m();
  let n = r(t, "API", 8), g = r(t, "passwordPolicy", 8, Ur), i = r(t, "notifySuccess", 24, () => pt.success), C = r(t, "notifyError", 24, () => pt.error);
  const o = ut("passwordModal");
  let h = r(t, "labels", 24, () => ({}));
  const H = Pt();
  let A = m(""), q = m("");
  const F = async () => {
    try {
      await n().updateSelf({ password: e(A) }), i()(e(a).successText), H("save");
    } catch {
      C()(e(a).errorText);
    }
  }, f = (x) => {
    x.key === "Enter" && !e(q) && e(A) && F();
  };
  P(() => _(h()), () => {
    u(a, { ...o, ...h() });
  }), Ke(), Fe(), be("keydown", ka, f);
  {
    let x = qe(() => !!e(q) || !e(A));
    qr(v, {
      get title() {
        return e(a), c(() => e(a).title);
      },
      get confirmText() {
        return e(a), c(() => e(a).saveText);
      },
      get cancelText() {
        return e(a), c(() => e(a).cancelText);
      },
      onConfirm: F,
      get disabled() {
        return e(x);
      },
      children: (N, E) => {
        var L = ln(), b = fe(L);
        Mr(b, {
          size: "S",
          children: (I, M) => {
            Ve();
            var d = Ne();
            $(() => re(d, (e(a), c(() => e(a).body)))), l(I, d);
          },
          $$slots: { default: !0 }
        });
        var Q = B(b, 2);
        nn(Q, {
          get policy() {
            return g();
          },
          get labels() {
            return e(a);
          },
          get password() {
            return e(A);
          },
          set password(I) {
            u(A, I);
          },
          get error() {
            return e(q);
          },
          set error(I) {
            u(q, I);
          },
          $$legacy: !0
        }), l(N, L);
      },
      $$slots: { default: !0 }
    });
  }
  He();
}
var sn = U("<!> <!> <!> <!>", 1);
function cn(v, t) {
  Oe(t, !1);
  const a = () => me(f, "$values", n), [n, g] = ht(), i = m();
  let C = r(t, "user", 24, () => {
  }), o = r(t, "API", 8), h = r(t, "notifySuccess", 24, () => pt.success), H = r(t, "notifyError", 24, () => pt.error);
  const A = ut("profileModal");
  let q = r(t, "labels", 24, () => ({}));
  const F = Pt(), f = Lt({ firstName: C()?.firstName, lastName: C()?.lastName }), x = async () => {
    try {
      await o().updateSelf(a()), h()(e(i).successText), F("save");
    } catch (N) {
      console.error(N), H()(e(i).errorText);
    }
  };
  P(() => _(q()), () => {
    u(i, { ...A, ...q() });
  }), Ke(), Fe(), qr(v, {
    get title() {
      return e(i), c(() => e(i).title);
    },
    get confirmText() {
      return e(i), c(() => e(i).saveText);
    },
    get cancelText() {
      return e(i), c(() => e(i).cancelText);
    },
    onConfirm: x,
    children: (N, E) => {
      var L = sn(), b = fe(L);
      Mr(b, {
        size: "S",
        children: (d, w) => {
          Ve();
          var R = Ne();
          $(() => re(R, (e(i), c(() => e(i).body)))), l(d, R);
        },
        $$slots: { default: !0 }
      });
      var Q = B(b, 2);
      {
        let d = qe(() => (_(C()), c(() => C()?.email || "")));
        Ut(Q, {
          disabled: !0,
          get value() {
            return e(d);
          },
          get label() {
            return e(i), c(() => e(i).emailLabel);
          }
        });
      }
      var I = B(Q, 2);
      Ut(I, {
        get label() {
          return e(i), c(() => e(i).firstNameLabel);
        },
        get value() {
          return a().firstName;
        },
        set value(d) {
          ur(f, c(a).firstName = d, c(a));
        },
        $$legacy: !0
      });
      var M = B(I, 2);
      Ut(M, {
        get label() {
          return e(i), c(() => e(i).lastNameLabel);
        },
        get value() {
          return a().lastName;
        },
        set value(d) {
          ur(f, c(a).lastName = d, c(a));
        },
        $$legacy: !0
      }), l(N, L);
    },
    $$slots: { default: !0 }
  }), He(), g();
}
const wt = [];
let Ir;
function Or(v) {
  const t = v.pattern.test(Ir);
  Sr(v, v.className, t), Sr(v, v.inactiveClassName, !t);
}
function Sr(v, t, a) {
  (t || "").split(" ").forEach((n) => {
    n && (v.node.classList.remove(n), a && v.node.classList.add(n));
  });
}
Sa.subscribe((v) => {
  Ir = v.location + (v.querystring ? "?" + v.querystring : ""), wt.map(Or);
});
function wr(v, t) {
  if (t && (typeof t == "string" || typeof t == "object" && t instanceof RegExp) ? t = {
    path: t
  } : t = t || {}, !t.path && v.hasAttribute("href") && (t.path = v.getAttribute("href"), t.path && t.path.length > 1 && t.path.charAt(0) == "#" && (t.path = t.path.substring(1))), t.className || (t.className = "active"), !t.path || typeof t.path == "string" && (t.path.length < 1 || t.path.charAt(0) != "/" && t.path.charAt(0) != "*"))
    throw Error('Invalid value for "path" argument');
  const { pattern: a } = typeof t.path == "string" ? wa(t.path) : { pattern: t.path }, n = {
    node: v,
    className: t.className,
    inactiveClassName: t.inactiveClassName,
    pattern: a
  };
  return wt.push(n), Or(n), {
    // When the element is destroyed, remove it from the list
    destroy() {
      wt.splice(wt.indexOf(n), 1);
    }
  };
}
var Lr = U('<span class="nav-item-letter svelte-e981re"><!></span>'), pr = U("<!> ", 1), Pr = U("<a><!></a>"), vn = U('<div class="link"><!></div>'), dn = U('<span class="nav-item-letter svelte-e981re"> </span>'), un = U('<!> <span class="svelte-e981re"> </span> <!>', 1), fn = U("<a> </a>"), gn = U('<a class="svelte-e981re"> </a>'), hn = U('<div><div><!></div> <div class="sublinks-wrapper svelte-e981re"><div class="sublinks svelte-e981re"></div></div></div>');
function _n(v, t) {
  Oe(t, !1);
  const a = () => me(La, "$builderStore", i), n = () => me(pa, "$screenStore", i), g = () => me(w(), "$navStateStore", i), [i, C] = ht(), o = m(), h = m(), H = m(), A = m(), q = m(), F = m(), f = m();
  let x = r(t, "type", 8), N = r(t, "url", 8), E = r(t, "text", 8), L = r(t, "subLinks", 8), b = r(t, "icon", 8), Q = r(t, "internalLink", 8), I = r(t, "customStyles", 8), M = r(t, "leftNav", 8, !1), d = r(t, "mobile", 8, !1), w = r(t, "navStateStore", 8), R = r(t, "collapsed", 8, !1);
  const ae = Pt();
  let ie = m();
  const ne = "var(--navLinkIconColor, var(--navTextColor))", J = (le) => {
    if (!le)
      return "";
    const we = le.trim().split(/\s+/);
    return we.length === 1 ? we[0].charAt(0).toUpperCase() : we.slice(0, 2).map((oe) => oe.charAt(0).toUpperCase()).join("");
  }, ee = () => {
    ae("clickLink"), u(ie, Math.random());
  }, Ye = () => {
    e(q) && w().update((le) => ({ ...le, [E()]: !le[E()] }));
  };
  P(() => (a(), n()), () => {
    u(o, (le) => a().inBuilder && le && le === n().activeScreen?.routing?.route);
  }), P(() => (e(o), _(N())), () => {
    u(h, e(o)(N()));
  }), P(() => (_(L()), e(o)), () => {
    u(H, (L() || []).some((le) => e(o)(le.url)));
  }), P(
    () => (g(), _(E()), e(H)),
    () => {
      u(A, !!g()[E()] || e(H));
    }
  ), P(() => (_(M()), _(d())), () => {
    u(q, M() || d());
  }), P(() => (e(q), e(A)), () => {
    u(F, !e(q) || e(A) ? "caret-down" : "caret-right");
  }), P(() => _(E()), () => {
    u(f, J(E()));
  }), Ke(), Fe();
  var Me = Ie(), Qe = fe(Me);
  {
    var je = (le) => {
      var we = vn(), oe = S(we);
      {
        var ge = (ce) => {
          var G = Pr();
          let X;
          var xe = S(G);
          {
            var Re = (Y) => {
              qt(Y, {
                get text() {
                  return E();
                },
                get position() {
                  return _(nt), c(() => nt.Right);
                },
                children: (ve, se) => {
                  var p = Lr(), de = S(p);
                  {
                    var z = (O) => {
                      Ue(O, {
                        get name() {
                          return b();
                        },
                        color: ne,
                        size: "XS"
                      });
                    }, he = (O) => {
                      var j = Ne();
                      $(() => re(j, e(f))), l(O, j);
                    };
                    T(de, (O) => {
                      b() ? O(z) : O(he, -1);
                    });
                  }
                  y(p), l(ve, p);
                },
                $$slots: { default: !0 }
              });
            }, Pe = (Y) => {
              var ve = pr(), se = fe(ve);
              {
                var p = (z) => {
                  Ue(z, {
                    get name() {
                      return b();
                    },
                    color: ne,
                    size: "S"
                  });
                };
                T(se, (z) => {
                  b() && z(p);
                });
              }
              var de = B(se);
              $(() => re(de, ` ${E() ?? ""}`)), l(Y, ve);
            };
            T(xe, (Y) => {
              R() ? Y(Re) : Y(Pe, -1);
            });
          }
          y(G), dt(() => be("click", G, ee)), gt(G, (Y, ve) => wr?.(Y, ve), N), $(() => {
            Le(G, "href", `#${N() ?? ""}`), lt(G, I()), X = _e(G, 1, "svelte-e981re", null, X, { builderActive: e(h), collapsed: R() });
          }), l(ce, G);
        }, pe = (ce) => {
          var G = Pr();
          let X;
          var xe = S(G);
          {
            var Re = (Y) => {
              qt(Y, {
                get text() {
                  return E();
                },
                get position() {
                  return _(nt), c(() => nt.Right);
                },
                children: (ve, se) => {
                  var p = Lr(), de = S(p);
                  {
                    var z = (O) => {
                      Ue(O, {
                        get name() {
                          return b();
                        },
                        color: ne,
                        size: "L"
                      });
                    }, he = (O) => {
                      var j = Ne();
                      $(() => re(j, e(f))), l(O, j);
                    };
                    T(de, (O) => {
                      b() ? O(z) : O(he, -1);
                    });
                  }
                  y(p), l(ve, p);
                },
                $$slots: { default: !0 }
              });
            }, Pe = (Y) => {
              var ve = pr(), se = fe(ve);
              {
                var p = (z) => {
                  Ue(z, {
                    get name() {
                      return b();
                    },
                    color: ne,
                    size: "S"
                  });
                };
                T(se, (z) => {
                  b() && z(p);
                });
              }
              var de = B(se);
              $(() => re(de, ` ${E() ?? ""}`)), l(Y, ve);
            };
            T(xe, (Y) => {
              R() ? Y(Re) : Y(Pe, -1);
            });
          }
          y(G), $(() => {
            Le(G, "href", N()), X = _e(G, 1, "svelte-e981re", null, X, { collapsed: R() });
          }), be("click", G, ee), l(ce, G);
        };
        T(oe, (ce) => {
          Q() ? ce(ge) : ce(pe, -1);
        });
      }
      y(we), l(le, we);
    }, We = (le) => {
      var we = Ie(), oe = fe(we);
      Pa(oe, () => e(ie), (ge) => {
        var pe = hn();
        let ce;
        var G = S(pe);
        let X;
        var xe = S(G);
        {
          var Re = (se) => {
            qt(se, {
              get text() {
                return E();
              },
              get position() {
                return _(nt), c(() => nt.Right);
              },
              children: (p, de) => {
                var z = Ie(), he = fe(z);
                {
                  var O = (W) => {
                    Ue(W, {
                      get name() {
                        return b();
                      },
                      color: ne,
                      size: "S"
                    });
                  }, j = (W) => {
                    var Ce = dn(), Te = Xe(Ce, !0);
                    $(() => re(Te, e(f))), l(W, Ce);
                  };
                  T(he, (W) => {
                    b() ? W(O) : W(j, -1);
                  });
                }
                l(p, z);
              },
              $$slots: { default: !0 }
            });
          }, Pe = (se) => {
            var p = un(), de = fe(p);
            {
              var z = (W) => {
                Ue(W, {
                  get name() {
                    return b();
                  },
                  color: ne,
                  size: "S"
                });
              };
              T(de, (W) => {
                b() && W(z);
              });
            }
            var he = B(de, 2), O = Xe(he, !0), j = B(he, 2);
            Ue(j, {
              get name() {
                return e(F);
              },
              color: ne,
              size: "S"
            }), $(() => re(O, E())), l(se, p);
          };
          T(xe, (se) => {
            R() ? se(Re) : se(Pe, -1);
          });
        }
        y(G);
        var Y = B(G, 2), ve = S(Y);
        zr(ve, 5, () => L() || [], Er, (se, p) => {
          var de = Ie(), z = fe(de);
          {
            var he = (j) => {
              var W = fn();
              let Ce;
              var Te = Xe(W, !0);
              dt(() => be("click", W, ee)), gt(W, (Be, ue) => wr?.(Be, ue), () => e(p).url), $(
                (Be) => {
                  Le(W, "href", `#${e(p), c(() => e(p).url) ?? ""}`), Ce = _e(W, 1, "sublink svelte-e981re", null, Ce, { active: !1, builderActive: Be }), re(Te, (e(p), c(() => e(p).text)));
                },
                [() => e(o)(e(p).url)]
              ), l(j, W);
            }, O = (j) => {
              var W = gn(), Ce = Xe(W, !0);
              $(() => {
                Le(W, "href", (e(p), c(() => e(p).url))), re(Ce, (e(p), c(() => e(p).text)));
              }), be("click", W, ee), l(j, W);
            };
            T(z, (j) => {
              e(p), c(() => e(p).internalLink) ? j(he) : j(O, -1);
            });
          }
          l(se, de);
        }), y(ve), y(Y), y(pe), $(() => {
          ce = _e(pe, 1, "dropdown svelte-e981re", null, ce, { left: e(q), expanded: e(A) }), X = _e(G, 1, "text svelte-e981re", null, X, { collapsed: R() });
        }), be("click", G, Ye), l(ge, pe);
      }), l(le, we);
    };
    T(Qe, (le) => {
      !x() || x() === "link" ? le(je) : le(We, -1);
    });
  }
  l(v, Me), He(), C();
}
var mn = U("<!> <!> <!> <!>", 1), bn = U('<div class="text svelte-ynrlno"><div class="name svelte-ynrlno"> </div></div>'), xn = U("<!> <!>", 1), yn = U('<div class="container svelte-ynrlno"><!> <!></div>'), kn = U("<!> <!> <!>", 1), Sn = U('<div class="text svelte-ynrlno"><div class="name svelte-ynrlno">Log in</div></div>'), wn = U('<button class="container login-button svelte-ynrlno"><!> <!></button>');
function Cr(v, t) {
  Oe(t, !1);
  const a = () => me(M, "$authStore", i), n = () => me(d, "$environmentStore", i), g = () => me(R, "$appStore", i), [i, C] = ht(), o = m(), h = m(), H = m(), A = m(), q = m(), F = m(), f = m(), x = m(), N = m(), E = m();
  let L = r(t, "compact", 8, !1), b = r(t, "collapsed", 8, !1), Q = r(t, "showLoginButton", 8, !0), I = r(t, "isPublicPreview", 8, !1);
  const { authStore: M, environmentStore: d, notificationStore: w, appStore: R } = ft("sdk");
  let ae = m(), ie = m();
  const { accountPortalAccountUrl: ne, builderUrl: J, portalUrl: ee } = Fa, Ye = (oe) => {
    if (!oe)
      return "";
    if (oe.firstName) {
      let ge = oe.firstName;
      return oe.lastName && (ge += ` ${oe.lastName}`), ge;
    } else
      return oe.email;
  }, Me = (oe) => {
    const ge = oe ? J() : ee();
    window.location.href = ge;
  }, Qe = () => {
    Ta();
  };
  P(() => a(), () => {
    u(o, Ye(a()));
  }), P(() => a(), () => {
    u(h, Wa(a()));
  }), P(() => (a(), br), () => {
    u(H, a() != null && br(a()));
  }), P(() => (a(), n()), () => {
    u(A, a()?.accountPortalAccess && n().cloud);
  }), P(() => g(), () => {
    u(q, g().embedded || g().inIframe);
  }), P(() => g(), () => {
    u(F, Ca(g().application?.translationOverrides));
  }), P(() => e(F), () => {
    u(f, ut("userMenu", e(F)));
  }), P(() => e(F), () => {
    u(x, ut("profileModal", e(F)));
  }), P(() => e(F), () => {
    u(N, ut("passwordModal", e(F)));
  }), P(() => a(), () => {
    u(E, a());
  }), Ke(), Fe();
  var je = Ie(), We = fe(je);
  {
    var le = (oe) => {
      var ge = kn(), pe = fe(ge);
      {
        let X = qe(() => L() ? "right" : "left");
        tn(pe, {
          get align() {
            return e(X);
          },
          children: (xe, Re) => {
            var Pe = mn(), Y = fe(Pe);
            St(Y, {
              icon: "user-gear",
              $$events: { click: () => e(ae)?.show() },
              children: (z, he) => {
                Ve();
                var O = Ne();
                $(() => re(O, (e(f), c(() => e(f).profile)))), l(z, O);
              },
              $$slots: { default: !0 }
            });
            var ve = B(Y, 2);
            {
              var se = (z) => {
                St(z, {
                  icon: "lock",
                  $$events: {
                    click: () => {
                      e(A) ? window.location.href = ne(n().accountPortalUrl) : e(ie)?.show();
                    }
                  },
                  children: (he, O) => {
                    Ve();
                    var j = Ne();
                    $(() => re(j, (e(f), c(() => e(f).password)))), l(he, j);
                  },
                  $$slots: { default: !0 }
                });
              };
              T(ve, (z) => {
                e(H) || z(se);
              });
            }
            var p = B(ve, 2);
            St(p, {
              icon: "squares-four",
              get disabled() {
                return e(q);
              },
              $$events: { click: () => Me(e(h)) },
              children: (z, he) => {
                var O = Ie(), j = fe(O);
                {
                  var W = (Te) => {
                    var Be = Ne();
                    $(() => re(Be, (e(f), c(() => e(f).builder)))), l(Te, Be);
                  }, Ce = (Te) => {
                    var Be = Ne();
                    $(() => re(Be, (e(f), c(() => e(f).portal)))), l(Te, Be);
                  };
                  T(j, (Te) => {
                    e(h) ? Te(W) : Te(Ce, -1);
                  });
                }
                l(z, O);
              },
              $$slots: { default: !0 }
            });
            var de = B(p, 2);
            St(de, {
              icon: "sign-out",
              get disabled() {
                return e(q);
              },
              $$events: {
                click: function(...z) {
                  M.actions.logOut?.apply(this, z);
                }
              },
              children: (z, he) => {
                Ve();
                var O = Ne();
                $(() => re(O, (e(f), c(() => e(f).logout)))), l(z, O);
              },
              $$slots: { default: !0 }
            }), l(xe, Pe);
          },
          $$slots: {
            default: !0,
            control: (xe, Re) => {
              var Pe = yn(), Y = S(Pe);
              Oa(Y, {
                get user() {
                  return e(E);
                },
                size: "M",
                showTooltip: !1
              });
              var ve = B(Y, 2);
              {
                var se = (p) => {
                  var de = xn(), z = fe(de);
                  {
                    var he = (j) => {
                      var W = bn(), Ce = S(W), Te = Xe(Ce, !0);
                      y(W), $(() => re(Te, e(o))), l(j, W);
                    };
                    T(z, (j) => {
                      L() || j(he);
                    });
                  }
                  var O = B(z, 2);
                  Ue(O, { size: "S", name: "caret-down", color: "var(--navTextColor)" }), l(p, de);
                };
                T(ve, (p) => {
                  b() || p(se);
                });
              }
              y(Pe), l(xe, Pe);
            }
          }
        });
      }
      var ce = B(pe, 2);
      Je(
        fr(ce, {
          children: (X, xe) => {
            cn(X, {
              get API() {
                return gr;
              },
              get user() {
                return a();
              },
              get notifySuccess() {
                return c(() => w.actions.success);
              },
              get notifyError() {
                return c(() => w.actions.error);
              },
              get labels() {
                return e(x);
              },
              $$events: { save: () => M.actions.fetchUser() }
            });
          },
          $$slots: { default: !0 },
          $$legacy: !0
        }),
        (X) => u(ae, X),
        () => e(ae)
      );
      var G = B(ce, 2);
      Je(
        fr(G, {
          children: (X, xe) => {
            on(X, {
              get API() {
                return gr;
              },
              get passwordPolicy() {
                return n(), c(() => n().passwordPolicy);
              },
              get notifySuccess() {
                return c(() => w.actions.success);
              },
              get notifyError() {
                return c(() => w.actions.error);
              },
              get labels() {
                return e(N);
              },
              $$events: { save: () => M.actions.logOut() }
            });
          },
          $$slots: { default: !0 },
          $$legacy: !0
        }),
        (X) => u(ie, X),
        () => e(ie)
      ), l(oe, ge);
    }, we = (oe) => {
      var ge = wn(), pe = S(ge);
      {
        let X = qe(() => b() ? "M" : "S");
        Ue(pe, {
          get size() {
            return e(X);
          },
          name: "sign-in",
          color: "var(--navTextColor)"
        });
      }
      var ce = B(pe, 2);
      {
        var G = (X) => {
          var xe = Sn();
          l(X, xe);
        };
        T(ce, (X) => {
          b() || X(G);
        });
      }
      y(ge), $(() => ge.disabled = e(q)), be("click", ge, Qe), l(oe, ge);
    };
    T(We, (oe) => {
      a() && !I() ? oe(le) : Q() && oe(we, 1);
    });
  }
  l(v, je), He(), C();
}
var Tr = U('<a><img class="svelte-1yowvh9"/></a>'), Ln = U('<img class="svelte-1yowvh9"/>');
function Ar(v, t) {
  Oe(t, !1);
  let a = r(t, "logoUrl", 8), n = r(t, "logoLinkUrl", 8), g = r(t, "openLogoLinkInNewTab", 8), i = r(t, "hideLogo", 8, !1), C = r(t, "title", 8), o = r(t, "isInternal", 8), h = r(t, "getSanitizedUrl", 8), H = r(t, "linkable", 8);
  Fe();
  var A = Ie(), q = fe(A);
  {
    var F = (f) => {
      var x = Ie(), N = fe(x);
      {
        var E = (I) => {
          var M = Tr(), d = Xe(M);
          gt(M, (w) => H()?.(w)), $(
            (w) => {
              Le(M, "href", w), Le(d, "src", a() || "/builder/bblogo.png"), Le(d, "alt", C());
            },
            [
              () => (_(h()), _(n()), _(g()), c(() => h()(n(), g())))
            ]
          ), l(I, M);
        }, L = Et(() => (_(n()), _(o()), _(g()), c(() => n() && o()(n()) && !g()))), b = (I) => {
          var M = Tr(), d = Xe(M);
          $(
            (w) => {
              Le(M, "target", g() ? "_blank" : "_self"), Le(M, "href", w), Le(d, "src", a() || "/builder/bblogo.png"), Le(d, "alt", C());
            },
            [
              () => (_(h()), _(n()), _(g()), c(() => h()(n(), g())))
            ]
          ), l(I, M);
        }, Q = (I) => {
          var M = Ln();
          $(() => {
            Le(M, "src", a() || "/builder/bblogo.png"), Le(M, "alt", C());
          }), l(I, M);
        };
        T(N, (I) => {
          e(L) ? I(E) : n() ? I(b, 1) : I(Q, -1);
        });
      }
      l(f, x);
    };
    T(q, (f) => {
      i() || f(F);
    });
  }
  l(v, A), He();
}
const pn = ({
  template: v,
  url: t
} = {}) => {
  let a = t;
  if (t)
    try {
      a = new URL(t, "http://example.com").pathname;
    } catch {
      a = t;
    }
  if (!v || !a)
    return !1;
  if (v === a)
    return !0;
  const n = v.split("/").filter(Boolean), g = a.split("/").filter(Boolean), i = (() => {
    let o = 0;
    for (let h = n.length - 1; h >= 0; h--) {
      const H = n[h];
      if (!H.startsWith(":") || !H.endsWith("?"))
        break;
      o++;
    }
    return o;
  })(), C = n.length - i;
  if (g.length < C || g.length > n.length)
    return !1;
  for (let o = 0; o < n.length; o++) {
    const h = n[o], H = g[o];
    if (!H)
      return h.startsWith(":") && h.endsWith("?");
    if (!h.startsWith(":") && h !== H)
      return !1;
  }
  return !0;
};
var Nr = U('<div class="banner svelte-qff93a"><div class="banner-content svelte-qff93a"> <!></div></div>'), Pn = U('<div class="burger svelte-qff93a"><!></div>'), Cn = U('<div class="nav-toggle svelte-qff93a"><i class="ph ph-sidebar-simple"></i></div>'), Tn = U('<div class="user top svelte-qff93a"><!></div>'), An = U("<div><!></div>"), Nn = U("<div><!> <!></div>"), Bn = U('<div data-name="Navigation" data-icon="eye"><div><div><div class="nav-header svelte-qff93a"><!> <div><!> <!></div> <!> <!></div> <div></div> <div><!></div> <!></div></div></div>'), $n = U('<div data-name="Screen" data-icon="browser"><div><!> <div class="layout-content svelte-qff93a"><!> <div class="main-wrapper svelte-qff93a"><div class="main-content-area svelte-qff93a"><!> <div><!></div></div></div></div></div> <div id="side-panel-container"><div><button type="button" class="side-panel-close-button svelte-qff93a" aria-label="Close side panel"><!></button></div></div> <div class="modal-container"></div></div>');
function En(v, t) {
  Oe(t, !1);
  const a = () => me(Na, "$authStore", A), n = () => me(Ba, "$currentRole", A), g = () => me(je, "$context", A), i = () => me(J, "$roleStore", A), C = () => me(ne, "$routeStore", A), o = () => me(Ye, "$builderStore", A), h = () => me(Me, "$sidePanelStore", A), H = () => me(We, "$navStateStore", A), [A, q] = ht(), F = m(), f = m(), x = m(), N = m(), E = m(), L = m(), b = m(), Q = m(), I = m(), M = m(), d = m(), w = m(), R = m(), ae = m(), ie = ft("sdk"), {
    routeStore: ne,
    roleStore: J,
    linkable: ee,
    builderStore: Ye,
    sidePanelStore: Me,
    modalStore: Qe
  } = ie, je = ft("context"), We = Lt({});
  let le = m({}), we = r(t, "title", 8), oe = r(t, "hideTitle", 8, !1), ge = r(t, "logoUrl", 8), pe = r(t, "hideLogo", 8, !1), ce = r(t, "navigation", 8, "Top"), G = r(t, "sticky", 8, !1), X = r(t, "links", 8), xe = r(t, "width", 8, "Large"), Re = r(t, "navBackground", 8), Pe = r(t, "navTextColor", 8), Y = r(t, "navLinkHoverTextColor", 8), ve = r(t, "navLinkHoverIconColor", 8), se = r(t, "navLinkHoverBackground", 8), p = r(t, "navLinkActiveTextColor", 8), de = r(t, "navLinkActiveIconColor", 8), z = r(t, "navLinkActiveBackground", 8), he = r(t, "navWidth", 8), O = r(t, "pageWidth", 8), j = r(t, "logoLinkUrl", 8), W = r(t, "logoHeight", 8), Ce = r(t, "openLogoLinkInNewTab", 8), Te = r(t, "textAlign", 8), Be = r(t, "embedded", 8, !1), ue = r(t, "banner", 8), Ot = r(t, "showLoginButton", 8, !0), Fr = r(t, "collapsible", 8, !1), Ft = r(t, "screenBackground", 8), Ht = r(t, "screenGradient", 8), Wt = r(t, "screenCustomCss", 8);
  const Rt = { Top: "top", Left: "left", None: "none" }, _t = {
    Max: "max",
    Large: "l",
    Medium: "m",
    Small: "s",
    "Extra small": "xs"
  };
  let Dt = r(
    t,
    "logoPosition",
    8,
    "top"
    // "top" or "bottom"
  ), Hr = r(t, "titleSize", 8, "S"), Wr = r(t, "titleColor", 8), et = m(!1), $e = m(!1);
  const Vt = Lt({ headerHeight: 0 });
  It("layout", Vt);
  let ze = m(), mt = m(null);
  const jt = (s) => {
    const k = st(s.url);
    return {
      ...s,
      internalLink: k,
      url: k ? s.url : Gt(s.url)
    };
  }, Rr = (s, k) => {
    if (o().inBuilder)
      return !0;
    const D = s?.url;
    return D ? !st(D) || D.includes("{{") ? !0 : [...k].some((Z) => pn({ template: Z, url: D })) : !1;
  }, Dr = (s, k, D = []) => {
    if (!s?.length)
      return [];
    const Z = new Set(D.map((K) => K.path));
    return s.filter((K) => {
      if (!K.text || K.type !== "sublinks" && !K.url)
        return !1;
      const ye = K.roleId || hr.BASIC;
      return k?.find((ke) => ke === ye);
    }).map((K) => {
      const ye = jt(K);
      return K.type === "sublinks" && K.subLinks?.length && (ye.subLinks = K.subLinks.filter((ke) => ke.text && Rr(ke, Z)).map(jt)), ye;
    }).filter((K) => K.type !== "sublinks" || K.subLinks?.length > 0);
  };
  function Vr(s = []) {
    if (!s?.length) return !0;
    const k = za(s), D = Ea(k), { visible: Z } = Ia(D);
    return Z ?? !k.some((ye) => ye.action === "show");
  }
  const st = (s) => s?.startsWith("/"), Gt = (s) => s?.length ? s.startsWith("http") ? s : `http://${s}` : s, jr = (s, k) => s !== "Left" ? 0 : k ? "0px" : "250px", Gr = (s, k) => k ? !s || s === "None" ? 0 : "61px" : s === "Top" ? "137px" : "0px", Xr = (s, k, D, Z, K, ye, ke, De, rt, Ge, at) => {
    let Ae = `--width:${Ge}px; --height:${at}px;`;
    return s && (Ae += `--navBackground:${s};`), k && (Ae += `--navTextColor:${k};`), D && (Ae += `--navLinkHoverTextColor:${D};`), Z && (Ae += `--navLinkHoverIconColor:${Z};`), K && (Ae += `--navLinkHoverBackground:${K};`), ye && (Ae += `--navLinkActiveTextColor:${ye};`), ke && (Ae += `--navLinkActiveIconColor:${ke};`), De && (Ae += `--navLinkActiveBackground:${De};`), Ae += `--logoHeight:${rt || 24}px;`, Ae;
  }, Yr = (s, k, D) => {
    let Z = "";
    return s && (Z += `--bannerBackground:${s};`), k && (Z += `--bannerTextColor:${k};`), D && (Z += `--bannerTextSize:${D}px;`), Z;
  }, Zr = (s, k, D) => {
    let Z = "";
    return k ? Z += `background: ${k};` : s && (Z += `background-color: ${s};`), D && (Z += D), Z || void 0;
  }, Xt = (s, k) => st(s) ? k ? `#${s}` : s : Gt(s), Jr = () => {
    u(et, !1), Me.actions.close(), Qe.actions.close();
  }, Yt = () => {
    typeof ue()?.action?.onClick == "function" && ue().action.onClick();
  };
  P(() => (a(), n(), Aa), () => {
    u(F, a() != null && n() === hr.PUBLIC);
  }), P(() => g(), () => {
    u(f, g().device.mobile);
  }), P(() => (_(ce()), e(f)), () => {
    Vt.set({
      screenXOffset: jr(ce(), e(f)),
      screenYOffset: Gr(ce(), e(f))
    });
  }), P(() => (_(X()), i(), C()), () => {
    u(x, Dr(X(), i(), C().routes));
  }), P(() => _(ce()), () => {
    u(N, Rt[ce()] || Rt.None);
  }), P(() => (_(he()), _(xe())), () => {
    u(E, _t[he() || xe()] || _t.Large);
  }), P(() => (_(O()), _(xe())), () => {
    u(L, _t[O() || xe()] || _t.Large);
  }), P(
    () => (_(Re()), _(Pe()), _(Y()), _(ve()), _(se()), _(p()), _(de()), _(z()), _(W()), g()),
    () => {
      u(b, Xr(Re(), Pe(), Y(), ve(), se(), p(), de(), z(), W(), g().device.width, g().device.height));
    }
  ), P(() => _(ue()), () => {
    u(Q, Yr(ue()?.background, ue()?.textColor, ue()?.textSize));
  }), P(() => (_(ue()), e(N)), () => {
    u(I, !!ue()?.text?.trim?.() && e(N) !== "none");
  }), P(() => (o(), h()), () => {
    u(M, !o().inBuilder && h().open && !h().ignoreClicksOutside);
  }), P(() => h(), () => {
    u(d, h().position || "right");
  }), P(
    () => (e(ze), e(d), e(mt)),
    () => {
      e(ze) && e(d) !== e(mt) && (e(mt) != null && (_r(ze, e(ze).style.transition = "none"), e(ze).classList.toggle("position--left", e(d) === "left"), e(ze).classList.toggle("position--right", e(d) !== "left"), e(ze).offsetHeight, _r(ze, e(ze).style.transition = "")), u(mt, e(d)));
    }
  ), P(() => o(), () => {
    u(w, o().inBuilder ? `${o().screen?._id}-screen` : "screen");
  }), P(() => o(), () => {
    u(R, o().inBuilder ? `${o().screen?._id}-navigation` : "navigation");
  }), P(
    () => (_(Ft()), _(Ht()), _(Wt())),
    () => {
      u(ae, Zr(Ft(), Ht(), Wt()));
    }
  ), Ke(), Fe();
  var it = $n();
  let Zt;
  var bt = S(it);
  let Jt;
  var Kt = S(bt);
  {
    var Kr = (s) => {
      var k = Nr(), D = S(k), Z = S(D), K = B(Z);
      {
        var ye = (ke) => {
          mr(ke, {
            cta: !0,
            $$events: { click: Yt },
            children: (De, rt) => {
              Ve();
              var Ge = Ne();
              $(() => re(Ge, (_(ue()), c(() => ue().action.label)))), l(De, Ge);
            },
            $$slots: { default: !0 }
          });
        };
        T(K, (ke) => {
          _(ue()), c(() => ue()?.action) && ke(ye);
        });
      }
      y(D), y(k), $(() => {
        lt(k, e(Q)), re(Z, `${_(ue()), c(() => ue()?.text) ?? ""} `);
      }), l(s, k);
    };
    T(Kt, (s) => {
      e(I) && (e(N) !== "left" || e(f)) && s(Kr);
    });
  }
  var Qt = B(Kt, 2), er = S(Qt);
  {
    var Qr = (s) => {
      var k = Bn(), D = S(k), Z = Et(() => o().inBuilder ? Ye.actions.selectComponent(e(R)) : null);
      let K;
      var ye = S(D);
      let ke;
      var De = S(ye), rt = S(De);
      {
        var Ge = (V) => {
          var te = Pn(), Ee = S(te);
          Ue(Ee, {
            hoverable: !0,
            name: "list",
            color: "var(--navTextColor)",
            $$events: { click: () => u(et, !e(et)) }
          }), y(te), l(V, te);
        };
        T(rt, (V) => {
          e(x), c(() => e(x).length) && V(Ge);
        });
      }
      var at = B(rt, 2);
      let Ae;
      var lr = S(at);
      {
        var aa = (V) => {
          {
            let te = qe(() => pe() && !e($e));
            Ar(V, {
              get logoUrl() {
                return ge();
              },
              get logoLinkUrl() {
                return j();
              },
              get openLogoLinkInNewTab() {
                return Ce();
              },
              get hideLogo() {
                return e(te);
              },
              get title() {
                return we();
              },
              get linkable() {
                return ee;
              },
              isInternal: st,
              getSanitizedUrl: Xt
            });
          }
        };
        T(lr, (V) => {
          Dt() === "top" && V(aa);
        });
      }
      var na = B(lr, 2);
      {
        var la = (V) => {
          qa(V, {
            get size() {
              return Hr();
            },
            get textAlign() {
              return Te();
            },
            get color() {
              return Wr();
            },
            children: (te, Ee) => {
              Ve();
              var Ze = Ne();
              $(() => re(Ze, we())), l(te, Ze);
            },
            $$slots: { default: !0 }
          });
        };
        T(na, (V) => {
          !oe() && we() && !e($e) && V(la);
        });
      }
      y(at);
      var or = B(at, 2);
      {
        var oa = (V) => {
          var te = Cn(), Ee = S(te);
          lt(Ee, "", {}, { color: "var(--navTextColor)" }), y(te), be("click", te, Ma(() => {
            u(le, H()), We.set({}), u($e, !e($e));
          })), l(V, te);
        };
        T(or, (V) => {
          ce() === "Left" && Fr() && !e(f) && !e($e) && V(oa);
        });
      }
      var sa = B(or, 2);
      {
        var ia = (V) => {
          var te = Tn(), Ee = S(te);
          Cr(Ee, {
            compact: !0,
            get showLoginButton() {
              return Ot();
            },
            get isPublicPreview() {
              return e(F);
            }
          }), y(te), l(V, te);
        };
        T(sa, (V) => {
          Be() || V(ia);
        });
      }
      y(De);
      var Nt = B(De, 2);
      let sr;
      var yt = B(Nt, 2);
      let ir;
      var ca = S(yt);
      {
        var va = (V) => {
          var te = Ie(), Ee = fe(te);
          zr(Ee, 1, () => e(x), Er, (Ze, Se) => {
            var kt = Ie(), ct = fe(kt);
            {
              var vt = ($t) => {
                {
                  let fa = qe(() => (e(Se), c(() => e(Se)._styles?.custom))), ga = qe(() => ce() === "Left");
                  _n($t, {
                    get type() {
                      return e(Se), c(() => e(Se).type);
                    },
                    get text() {
                      return e(Se), c(() => e(Se).text);
                    },
                    get url() {
                      return e(Se), c(() => e(Se).url);
                    },
                    get subLinks() {
                      return e(Se), c(() => e(Se).subLinks);
                    },
                    get icon() {
                      return e(Se), c(() => e(Se).icon);
                    },
                    get internalLink() {
                      return e(Se), c(() => e(Se).internalLink);
                    },
                    get customStyles() {
                      return e(fa);
                    },
                    get leftNav() {
                      return e(ga);
                    },
                    get mobile() {
                      return e(f);
                    },
                    get navStateStore() {
                      return We;
                    },
                    get collapsed() {
                      return e($e);
                    },
                    $$events: { clickLink: Jr }
                  });
                }
              }, Bt = Et(() => (e(Se), c(() => Vr(e(Se)._conditions))));
              T(ct, ($t) => {
                e(Bt) && $t(vt);
              });
            }
            l(Ze, kt);
          }), l(V, te);
        };
        T(ca, (V) => {
          e(x), c(() => e(x).length) && V(va);
        });
      }
      y(yt);
      var da = B(yt, 2);
      {
        var ua = (V) => {
          var te = Nn();
          let Ee;
          var Ze = S(te);
          Cr(Ze, {
            get collapsed() {
              return e($e);
            },
            get showLoginButton() {
              return Ot();
            },
            get isPublicPreview() {
              return e(F);
            }
          });
          var Se = B(Ze, 2);
          {
            var kt = (ct) => {
              var vt = An(), Bt = S(vt);
              Ar(Bt, {
                get logoUrl() {
                  return ge();
                },
                get logoLinkUrl() {
                  return j();
                },
                get openLogoLinkInNewTab() {
                  return Ce();
                },
                get hideLogo() {
                  return pe();
                },
                get title() {
                  return we();
                },
                get linkable() {
                  return ee;
                },
                isInternal: st,
                getSanitizedUrl: Xt
              }), y(vt), l(ct, vt);
            };
            T(Se, (ct) => {
              Dt() === "bottom" && ct(kt);
            });
          }
          y(te), $(() => Ee = _e(te, 1, "user left svelte-qff93a", null, Ee, { collapsed: e($e) })), l(V, te);
        };
        T(da, (V) => {
          Be() || V(ua);
        });
      }
      y(ye), y(D), y(k), $(() => {
        _e(k, 1, `interactive component ${e(R) ?? ""}`, "svelte-qff93a"), Le(k, "data-id", e(R)), K = _e(D, 1, `nav-wrapper ${e(R) ?? ""}-dom`, "svelte-qff93a", K, {
          sticky: G(),
          hidden: C().queryParams?.peek,
          clickable: o().inBuilder
        }), lt(D, e(b)), ke = _e(ye, 1, `nav nav--${e(N) ?? ""} size--${e(E) ?? ""}`, "svelte-qff93a", ke, { collapsed: e($e) }), Ae = _e(at, 1, "logo svelte-qff93a", null, Ae, { "collapsed-logo": e($e) }), sr = _e(Nt, 1, "mobile-click-handler svelte-qff93a", null, sr, { visible: e(et) }), ir = _e(yt, 1, "links svelte-qff93a", null, ir, { visible: e(et) });
      }), be("click", Nt, () => u(et, !1)), be("click", ye, () => {
        e($e) && (We.set(e(le)), u(le, {}), u($e, !1));
      }), be("click", D, function(...V) {
        e(Z)?.apply(this, V);
      }), l(s, k);
    };
    T(er, (s) => {
      e(N) !== "none" && s(Qr);
    });
  }
  var xt = B(er, 2), tr = S(xt), rr = S(tr);
  {
    var ea = (s) => {
      var k = Nr(), D = S(k), Z = S(D), K = B(Z);
      {
        var ye = (ke) => {
          mr(ke, {
            cta: !0,
            $$events: { click: Yt },
            children: (De, rt) => {
              Ve();
              var Ge = Ne();
              $(() => re(Ge, (_(ue()), c(() => ue().action.label)))), l(De, Ge);
            },
            $$slots: { default: !0 }
          });
        };
        T(K, (ke) => {
          _(ue()), c(() => ue()?.action) && ke(ye);
        });
      }
      y(D), y(k), $(() => {
        lt(k, e(Q)), re(Z, `${_(ue()), c(() => ue()?.text) ?? ""} `);
      }), l(s, k);
    };
    T(rr, (s) => {
      e(I) && e(N) === "left" && !e(f) && s(ea);
    });
  }
  var Ct = B(rr, 2), ta = S(Ct);
  ot(ta, t, "default", {}, null), y(Ct), y(tr), y(xt), y(Qt), y(bt);
  var tt = B(bt, 2);
  let ar;
  var Tt = S(tt);
  let nr;
  var At = S(Tt), ra = S(At);
  {
    let s = qe(() => e(d) === "left" ? "caret-line-left" : "caret-line-right");
    Ue(ra, {
      color: "currentColor",
      get name() {
        return e(s);
      }
    });
  }
  y(At), y(Tt), y(tt), Je(tt, (s) => u(ze, s), () => e(ze)), gt(tt, (s, k) => $a?.(s, k), () => e(M) ? Me.actions.close : null), Ve(2), y(it), $(() => {
    Zt = _e(it, 1, `component layout layout--${e(N) ?? ""}`, "svelte-qff93a", Zt, { desktop: !e(f), mobile: !!e(f) }), Le(it, "data-id", e(w)), Jt = _e(bt, 1, "screen-wrapper layout-body svelte-qff93a", null, Jt, {
      "pdf-screen": o().screen?.variant === Ua.PDF
    }), lt(xt, e(ae)), _e(Ct, 1, `main size--${e(L) ?? ""}`, "svelte-qff93a"), ar = _e(
      tt,
      1,
      (h(), c(() => "size--" + (h().size || "small"))),
      "svelte-qff93a",
      ar,
      {
        open: h().open,
        builder: o().inBuilder,
        "position--left": e(d) === "left",
        "position--right": e(d) !== "left"
      }
    ), tt.inert = (h(), c(() => h().open ? void 0 : !0)), nr = _e(Tt, 1, "side-panel-header svelte-qff93a", null, nr, { left: e(d) === "left" });
  }), be("click", xt, () => {
    o().inBuilder && Ye.actions.selectComponent(e(w));
  }), be("click", At, function(...s) {
    Me.actions.close?.apply(this, s);
  }), l(v, it), He(), q();
}
export {
  En as default
};

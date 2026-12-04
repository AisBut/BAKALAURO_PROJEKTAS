import { g as Pe, z as Qe, p as u, cj as wt, ah as ot, a1 as Ze, l as v, j as f, k as e, m as Je, n as Ve, c as Z, s as fe, I as yt, r as J, d as q, x as Me, y as be, A as l, ab as ht, aN as Ae, C as a, f as pe, ck as rt, cl as xt, bs as Fe, cm as Ct, h as Le, cn as bt, ba as i, u as xe, F as It, Z as Ye, a9 as Bt, v as ke, _ as nt, aO as lt, B as p, aH as Ot, a5 as Tt, a6 as _t, t as $e, b as We, e as Et, a0 as it, co as He, cp as ut, J as ce, al as ct, az as st, q as Xe, ar as dt, bC as St, cq as vt, av as zt, bq as Lt, cr as kt, cs as qe, o as et, a as tt, a4 as Pt, b9 as Vt, ct as at, bo as Mt, $ as Gt, br as ft, G as jt, Y as Ut, i as $t, cu as Wt, cv as we, U as qt, cw as Ue, V as Yt, cx as Ht, D as Qt, K as Zt, cy as pt } from "./index-DwUFKeC2.js";
import Jt from "./Container-CLvowR6E.js";
import { D as Kt, f as Xt } from "./users-CWFalmz2.js";
import { D as gt } from "./DatePicker-rBtoSmxq.js";
import { C as ea } from "./CheckboxGroup-CKNTFc8w.js";
import { R as mt } from "./RadioGroup-5bA_wt-7.js";
import ta from "./BBReferenceField-B3PpOAjj.js";
import { u as aa } from "./utc-DcyCAlzx.js";
import { F as ra } from "./datasources-BG3Ca1hN.js";
var na = pe('<div class="date-range svelte-2900xs"><!> <div class="arrow svelte-2900xs"><!></div> <!></div>');
function sa(Y, n) {
  Pe(n, !1);
  const w = () => be(A, "$valueStore", L), [L, te] = Qe(), K = l(), k = l(), M = l();
  let t = u(n, "enableTime", 8, !1), b = u(n, "timeOnly", 8, !1), P = u(n, "ignoreTimezones", 8, !1);
  const O = wt();
  let $ = u(n, "startDayOfWeek", 24, () => {
  }), x = u(n, "calendarLabels", 24, () => ot("calendar")), y = u(n, "value", 24, () => []);
  const C = Ze(), A = ht();
  let _ = l(), h = l();
  const de = (r) => {
    !Array.isArray(r) || !r[0] || !r[1] ? (a(_, null), a(h, null)) : (a(_, Ae(r[0])), a(h, Ae(r[1])));
  }, X = (r) => {
    const c = r ? t() ? Ae(r) : Ae(r).startOf("day") : null;
    c && (!e(h) || c.isAfter(e(h))) ? a(h, t() ? c : c.endOf("day")) : c || a(h, null), C("change", [c, e(h)]);
  }, le = (r) => {
    const c = r ? t() ? Ae(r) : Ae(r).startOf("day") : null;
    c && (!e(_) || c.isBefore(e(_))) ? a(_, t() ? c : c.startOf("day")) : c || a(_, null), C("change", [e(_), c]);
  };
  v(() => f(y()), () => {
    A.set(y() || []);
  }), v(() => w(), () => {
    de(w());
  }), v(() => f($()), () => {
    a(K, $() ?? O);
  }), v(() => (e(_), f(t())), () => {
    a(k, e(_) ? rt(e(_), { enableTime: t() }) : void 0);
  }), v(() => (e(h), f(t())), () => {
    a(M, e(h) ? rt(e(h), { enableTime: t() }) : void 0);
  }), Je(), Ve();
  var G = na(), ae = Z(G);
  gt(ae, {
    get value() {
      return e(k);
    },
    get enableTime() {
      return t();
    },
    get timeOnly() {
      return b();
    },
    get ignoreTimezones() {
      return P();
    },
    get startDayOfWeek() {
      return e(K);
    },
    get calendarLabels() {
      return x();
    },
    $$events: { change: (r) => X(r.detail) }
  });
  var re = fe(ae, 2), N = Z(re);
  yt(N, { name: "caret-right" }), J(re);
  var ie = fe(re, 2);
  gt(ie, {
    get value() {
      return e(M);
    },
    get enableTime() {
      return t();
    },
    get timeOnly() {
      return b();
    },
    get ignoreTimezones() {
      return P();
    },
    get startDayOfWeek() {
      return e(K);
    },
    get calendarLabels() {
      return x();
    },
    $$events: { change: (r) => le(r.detail) }
  }), J(G), q(Y, G), Me(), te();
}
function oa(Y, n) {
  Pe(n, !1);
  let w = u(n, "value", 12, void 0), L = u(n, "label", 8, null), te = u(n, "labelPosition", 8, "above"), K = u(n, "disabled", 8, !1), k = u(n, "readonly", 8, !1), M = u(n, "error", 8, null), t = u(n, "helpText", 8, null), b = u(n, "appendTo", 8, void 0), P = u(n, "ignoreTimezones", 8, !1), O = u(n, "enableTime", 8, !1), $ = u(n, "timeOnly", 8, !1), x = u(n, "calendarLabels", 24, () => ot("calendar"));
  const y = Ze(), C = (A) => {
    w(A.detail), y("change", A.detail);
  };
  Ve(), xt(Y, {
    get helpText() {
      return t();
    },
    get label() {
      return L();
    },
    get labelPosition() {
      return te();
    },
    get error() {
      return M();
    },
    children: (A, _) => {
      sa(A, {
        get error() {
          return M();
        },
        get disabled() {
          return K();
        },
        get readonly() {
          return k();
        },
        get value() {
          return w();
        },
        get appendTo() {
          return b();
        },
        get ignoreTimezones() {
          return P();
        },
        get enableTime() {
          return O();
        },
        get timeOnly() {
          return $();
        },
        get calendarLabels() {
          return x();
        },
        $$events: { change: C }
      });
    },
    $$slots: { default: !0 }
  }), Me();
}
function De(Y) {
  return Y === Fe.CONTAINS_ANY || Y === Fe.ONE_OF || Y === Fe.NOT_ONE_OF;
}
var la = pe('<div class="operator svelte-1jhm1bi"><!></div> <!> <!>', 1), ia = pe('<div class="filter-popover svelte-1jhm1bi"><div class="filter-popover-body svelte-1jhm1bi"><!></div></div>'), ua = pe('<div class="anchor"><!></div> <!>', 1);
function ca(Y, n) {
  Pe(n, !1);
  const w = () => be(ae, "$appStore", te), L = () => be(G, "$rowCache", te), [te, K] = Qe(), k = l(), M = l(), t = l(), b = l(), P = l();
  Ae.extend(aa);
  const O = () => e(N)?.show(), $ = () => e(N)?.hide();
  let x = u(n, "align", 24, () => Ct.Left), y = u(n, "showPopover", 8, !0), C = u(n, "filter", 24, () => {
  }), A = u(n, "schema", 8, null), _ = u(n, "buttonText", 24, () => {
  }), h = u(n, "config", 24, () => {
  }), de = u(n, "defaultOperator", 24, () => {
  }), X = u(n, "operators", 24, () => {
  });
  const le = Ze(), G = Le("rows"), { appStore: ae } = Le("sdk"), re = bt("filter");
  let N = l(), ie = l(), r = l(!1), c = l(), V = l(), R = l();
  const j = (s) => {
    if (!s)
      return;
    const g = [s.low, s.high];
    if (g.filter((m) => m).length === 2)
      return g;
  }, T = (s) => {
    if (!s) return;
    const g = He(s), m = De(s.operator);
    m && typeof s.value == "string" && ![i.STRING, i.NUMBER].includes(s.type) ? g.value = [s.value] : m && !s?.value?.length ? delete g.value : !m && Array.isArray(s.value) && (g.value = s.value[0]);
    const W = [ut.Empty.value, ut.NotEmpty.value];
    return g.noValue = W.includes(g.operator), g?.operator || delete g.value, g;
  }, ne = (s) => s ? e(b)?.constraints?.inclusion ?? [] : [], ue = (s, g, m) => {
    if (s)
      return He(s);
    if (!g || !m)
      return;
    const W = g[m.field], Ne = W?.type === i.BOOLEAN ? "true" : void 0, Se = {
      valueType: kt.VALUE,
      field: m.field,
      type: W?.type,
      operator: Lt.EMPTY,
      value: Ne
    }, me = (ye) => ye && X()?.find((Te) => Te.value === ye)?.value, Re = X()?.[0]?.value, Oe = me(m?.defaultOperator), ze = me(de());
    return {
      ...Se,
      operator: Oe ?? ze ?? Re
    };
  }, U = (s) => {
    !s || !e(t) || a(t, T({ ...e(t), value: s.value }));
  }, ge = (s) => {
    const g = s.detail.reduce(
      (m, W) => (m[W._id] = W, m),
      {}
    );
    G.update((m) => ({ ...m, ...g }));
  }, se = () => {
    const s = T(e(t)), { noValue: g, value: m, operator: W } = s || {};
    le("change", !g && !m || !W ? void 0 : s), $();
  };
  v(() => w(), () => {
    a(k, zt(w().application?.translationOverrides));
  }), v(() => e(k), () => {
    a(M, ot("calendar", e(k)));
  }), v(
    () => (f(C()), f(A()), f(h())),
    () => {
      a(t, ue(C(), A(), h()));
    }
  ), v(() => (f(h()), f(A())), () => {
    a(b, h() ? A()?.[h()?.field] : void 0);
  }), v(() => e(b), () => {
    a(P, ne(e(b)));
  }), v(() => (e(b), i), () => {
    e(b)?.type === i.DATETIME && (a(c, !e(b)?.dateOnly), a(V, !!e(b)?.timeOnly), a(R, !!e(b)?.ignoreTimezones));
  }), Je();
  var D = { show: O, hide: $ };
  Ve();
  var H = ua(), I = xe(H), Ce = Z(I);
  It(Ce, n, "anchor", {}, null), J(I), Ye(I, (s) => a(ie, s), () => e(ie));
  var Ie = fe(I, 2);
  Ye(
    Bt(Ie, {
      minWidth: 300,
      maxWidth: 300,
      get anchor() {
        return e(ie);
      },
      get align() {
        return x();
      },
      get showPopover() {
        return y();
      },
      customZIndex: 5,
      get open() {
        return e(r);
      },
      set open(s) {
        a(r, s);
      },
      $$events: {
        open: function(s) {
          nt.call(this, n, s);
        },
        close: function(s) {
          nt.call(this, n, s);
        }
      },
      children: (s, g) => {
        var m = ia(), W = Z(m), Ne = Z(W);
        {
          var Se = (me) => {
            var Re = la(), Oe = xe(Re), ze = Z(Oe);
            {
              let d = ce(() => (e(t), p(() => !e(t).field)));
              lt(ze, {
                quiet: !0,
                get value() {
                  return e(t), p(() => e(t).operator);
                },
                get disabled() {
                  return e(d);
                },
                get options() {
                  return X();
                },
                autoWidth: !0,
                $$events: {
                  change: (F) => {
                    if (!e(t)) return;
                    const z = T({ ...e(t), operator: F.detail });
                    a(t, { ...z || e(t) });
                  }
                }
              });
            }
            J(Oe);
            var ye = fe(Oe, 2);
            {
              var Te = (d) => {
                ct(d, {
                  autofocus: !0,
                  get disabled() {
                    return e(t), p(() => e(t).noValue);
                  },
                  get value() {
                    return e(t), p(() => e(t).value);
                  },
                  $$events: {
                    change: (F) => {
                      e(t) && a(t, T({ ...e(t), value: F.detail }));
                    },
                    enterkey: se
                  }
                });
              }, Ge = st(() => (e(t), f(i), p(() => e(t)?.type && [
                i.STRING,
                i.LONGFORM,
                i.NUMBER,
                i.BIGINT,
                i.FORMULA,
                i.AI
              ].includes(e(t).type)))), Ke = (d) => {
                const F = ce(() => (f(De), e(t), p(() => De(e(t).operator)))), z = ce(() => e(F) ? ea : mt);
                var oe = Xe(), ve = xe(oe);
                dt(ve, () => e(z), (Ee) => {
                  var je = Xe(), At = xe(je);
                  {
                    let Dt = ce(() => (e(t), p(() => e(t).value || [])));
                    St(At, () => e(z), (Ft, Nt) => {
                      Nt(Ft, {
                        get value() {
                          return e(Dt);
                        },
                        get disabled() {
                          return e(t), p(() => e(t).noValue);
                        },
                        get options() {
                          return e(P);
                        },
                        direction: "vertical",
                        $$events: {
                          change: (Rt) => {
                            e(t) && a(t, T({ ...e(t), value: Rt.detail }));
                          }
                        }
                      });
                    });
                  }
                  q(Ee, je);
                }), q(d, oe);
              }, o = (d) => {
                mt(d, {
                  get value() {
                    return e(t), p(() => e(t).value);
                  },
                  get disabled() {
                    return e(t), p(() => e(t).noValue);
                  },
                  get options() {
                    return e(P);
                  },
                  direction: "vertical",
                  $$events: {
                    change: (F) => {
                      e(t) && a(t, T({ ...e(t), value: F.detail }));
                    }
                  }
                });
              }, E = (d) => {
                {
                  let F = ce(() => (e(t), p(() => j(e(t).value))));
                  oa(d, {
                    get enableTime() {
                      return e(c);
                    },
                    get timeOnly() {
                      return e(V);
                    },
                    get ignoreTimezones() {
                      return e(R);
                    },
                    get calendarLabels() {
                      return e(M);
                    },
                    get value() {
                      return e(F);
                    },
                    $$events: {
                      change: (z) => {
                        const [oe, ve] = z.detail, Ee = e(c) ? oe.utc().format() : vt(oe, {
                          enableTime: e(c),
                          timeOnly: e(V),
                          ignoreTimezones: e(R)
                        }), je = e(c) ? ve.utc().format() : vt(ve, {
                          enableTime: e(c),
                          timeOnly: e(V),
                          ignoreTimezones: e(R)
                        });
                        e(t) && a(t, T({
                          ...e(t),
                          value: { low: Ee, high: je }
                        }));
                      }
                    }
                  });
                }
              }, B = (d) => {
                Kt(d, {
                  get enableTime() {
                    return e(c);
                  },
                  get timeOnly() {
                    return e(V);
                  },
                  get ignoreTimezones() {
                    return e(R);
                  },
                  get calendarLabels() {
                    return e(M);
                  },
                  get disabled() {
                    return e(t), p(() => e(t).noValue);
                  },
                  get value() {
                    return e(t), p(() => e(t).value);
                  },
                  $$events: {
                    change: (F) => {
                      e(t) && a(t, T({ ...e(t), value: F.detail }));
                    }
                  }
                });
              }, S = (d) => {
                {
                  let F = ce(() => p(() => [
                    { label: re.true, value: "true" },
                    { label: re.false, value: "false" }
                  ]));
                  lt(d, {
                    get value() {
                      return e(t), p(() => e(t).value);
                    },
                    get disabled() {
                      return e(t), p(() => e(t).noValue);
                    },
                    get options() {
                      return e(F);
                    },
                    $$events: {
                      change: (z) => {
                        e(t) && a(t, T({ ...e(t), value: z.detail }));
                      }
                    }
                  });
                }
              }, he = (d) => {
                const F = ce(() => (f(De), e(t), p(() => De(e(t).operator))));
                var z = Xe(), oe = xe(z);
                dt(oe, () => e(F), (ve) => {
                  {
                    let Ee = ce(() => (L(), p(() => Object.values(L()))));
                    ta(ve, {
                      get disabled() {
                        return e(t), p(() => e(t).noValue);
                      },
                      get defaultValue() {
                        return e(t), p(() => e(t).value);
                      },
                      get multi() {
                        return e(F);
                      },
                      onChange: U,
                      get defaultRows() {
                        return e(Ee);
                      },
                      $$events: { rows: ge }
                    });
                  }
                }), q(d, z);
              }, Q = st(() => (e(t), f(i), p(() => e(t).type && [i.BB_REFERENCE, i.BB_REFERENCE_SINGLE].includes(e(t).type)))), ee = (d) => {
                ct(d, { disabled: !0 });
              };
              ke(ye, (d) => {
                e(Ge) ? d(Te) : (e(t), f(i), f(Fe), p(() => e(t)?.type && e(t)?.type === i.ARRAY || e(t).type === i.OPTIONS && (e(t).operator === Fe.ONE_OF || e(t).operator === Fe.NOT_ONE_OF)) ? d(Ke, 1) : (e(t), f(i), p(() => e(t).type === i.OPTIONS) ? d(o, 2) : (e(t), f(i), p(() => e(t).type === i.DATETIME && e(t).operator === "range") ? d(E, 3) : (e(t), f(i), p(() => e(t).type === i.DATETIME) ? d(B, 4) : (e(t), f(i), p(() => e(t).type === i.BOOLEAN) ? d(S, 5) : e(Q) ? d(he, 6) : d(ee, -1))))));
              });
            }
            var _e = fe(ye, 2);
            Ot(_e, {
              cta: !0,
              $$events: { click: se },
              children: (d, F) => {
                Tt();
                var z = _t();
                $e(() => We(z, _() || "Apply")), q(d, z);
              },
              $$slots: { default: !0 }
            }), q(me, Re);
          };
          ke(Ne, (me) => {
            e(t) && e(b) && me(Se);
          });
        }
        J(W), J(m), q(s, m);
      },
      $$slots: { default: !0 },
      $$legacy: !0
    }),
    (s) => a(N, s),
    () => e(N)
  ), Et("click", I, O), q(Y, H), it(n, "show", O), it(n, "hide", $);
  var Be = Me(D);
  return K(), Be;
}
var da = pe('<span class="display svelte-zc2c1d"> </span>'), va = pe('<span class="filterMeta"> </span>'), fa = pe('<div slot="anchor"><div><div><div class="toggle-wrap svelte-zc2c1d"><!></div> <span><span class="field"> </span> <!></span> <!></div></div></div>');
function pa(Y, n) {
  Pe(n, !1);
  const w = () => be(de, "$rowCache", L), [L, te] = Qe(), K = l(), k = l(), M = l(), t = l(), b = l();
  let P = u(n, "disabled", 8, !1), O = u(n, "size", 8, "S"), $ = u(n, "buttonText", 8, "Apply"), x = u(n, "defaultOperator", 24, () => {
  }), y = u(n, "filter", 24, () => {
  }), C = u(n, "config", 24, () => {
  }), A = u(n, "schema", 8, null), _ = u(n, "operators", 24, () => {
  });
  const h = Ze(), de = Le("rows");
  let X = l(), le = l(), G = l(), ae = l();
  const re = (r, c) => {
    if (!r || !c || c.type !== i.DATETIME) return "";
    if (r.operator === qe.RANGE) {
      const j = !c.dateOnly, { high: T, low: ne } = r.value;
      return `${at(ne, { enableTime: j })}
        - ${at(T, { enableTime: j })}`;
    }
    const V = rt(r.value, { enableTime: !c.dateOnly });
    return `${at(V, { enableTime: !c.dateOnly })}`;
  }, N = (r) => {
    const c = Array.isArray(r) && r?.length > 1 ? `+${r?.length - 1} more` : void 0;
    return a(G, c), a(ae, `${r?.join(", ")}`), `${r?.[0]}`;
  }, ie = (r, c, V) => {
    if (a(G, void 0), a(ae, void 0), !r || !c) return;
    let R = r.value;
    if (c.type === i.BOOLEAN)
      R = Vt(r.value);
    else if (c.type === i.DATETIME)
      R = re(r, c);
    else if (c.type === i.ARRAY)
      if (!De(r.operator))
        R = r.value;
      else {
        const j = Array.isArray(r.value) ? r.value : [r.value];
        R = N(j);
      }
    else if (c.type === i.BB_REFERENCE || c.type === i.BB_REFERENCE_SINGLE) {
      let j = "";
      if (!De(r.operator))
        j = V?.[r.value]?.email ?? r.value;
      else {
        const T = Array.isArray(r.value) ? r.value : [r.value];
        j = N(T.map((ne) => V?.[ne]?.email ?? ne));
      }
      R = j;
    }
    return `${e(M)?.label.toLowerCase()} ${r.noValue ? "" : R}`;
  };
  v(() => f(y()), () => {
    a(K, y() ? "x-circle" : "sliders-horizontal");
  }), v(() => (f(C()), f(A())), () => {
    a(k, C() ? A()?.[C()?.field] : void 0);
  }), v(() => (f(y()), f(_())), () => {
    a(M, y() ? _()?.find((r) => r.value === y().operator) : void 0);
  }), v(() => (e(M), qe), () => {
    a(t, e(M)?.value !== qe.RANGE);
  }), v(() => (f(y()), e(k), w()), () => {
    a(b, ie(y(), e(k), w()));
  }), Je(), Ve(), Ye(
    ca(Y, {
      get filter() {
        return y();
      },
      get operators() {
        return _();
      },
      get schema() {
        return A();
      },
      get config() {
        return C();
      },
      get buttonText() {
        return $();
      },
      get defaultOperator() {
        return x();
      },
      $$events: {
        change: function(r) {
          nt.call(this, n, r);
        }
      },
      $$slots: {
        anchor: (r, c) => {
          var V = fa(), R = Z(V);
          let j;
          var T = Z(R);
          let ne;
          var ue = Z(T), U = Z(ue);
          yt(U, {
            get name() {
              return e(K);
            },
            get size() {
              return O();
            }
          }), J(ue);
          var ge = fe(ue, 2);
          let se;
          var D = Z(ge), H = et(D, !0), I = fe(D, 2);
          {
            var Ce = (s) => {
              var g = da(), m = et(g, !0);
              $e(() => We(m, e(b))), q(s, g);
            };
            ke(I, (s) => {
              y() && s(Ce);
            });
          }
          J(ge);
          var Ie = fe(ge, 2);
          {
            var Be = (s) => {
              var g = va(), m = et(g, !0);
              $e(() => We(m, e(G))), q(s, g);
            };
            ke(Ie, (s) => {
              e(G) && s(Be);
            });
          }
          J(T), Ye(T, (s) => a(le, s), () => e(le)), J(R), J(V), $e(
            (s) => {
              j = tt(R, 1, "filter-button-wrap svelte-zc2c1d", null, j, { inactive: !y() }), ne = tt(T, 1, `new-styles spectrum-Button spectrum-Button--secondary spectrum-Button--size${s ?? ""}`, "svelte-zc2c1d", ne, { "is-disabled": P() }), Pt(T, "title", e(ae) || e(b)), se = tt(ge, 1, "spectrum-Button-label svelte-zc2c1d", null, se, { truncate: e(t) }), We(H, (f(C()), p(() => C()?.label || C()?.field)));
            },
            [
              () => (f(O()), p(() => O().toUpperCase()))
            ]
          ), Et("click", ue, (s) => {
            y() && s.stopPropagation(), P() || h("toggle");
          }), q(r, V);
        }
      },
      $$legacy: !0
    }),
    (r) => a(X, r),
    () => e(X)
  ), Me(), te();
}
var ga = pe("<!> <!>", 1), ma = pe('<div><div class="filters svelte-116ylo9"><!></div></div>');
function Fa(Y, n) {
  Pe(n, !1);
  const w = () => be(V, "$memoFilters", k), L = () => be(R, "$component", k), te = () => be(ue, "$rowCache", k), K = () => be(Ue, "$uiStateStore", k), [k, M] = Qe(), t = l(), b = l(), P = l(), O = l(), $ = l(), x = l(), y = l(), C = l(), A = l(), _ = l(), h = l(), de = l(), X = l(), le = l();
  let G = u(n, "persistFilters", 8, !1), ae = u(n, "showClear", 8, !1), re = u(n, "filterConfig", 24, () => []), N = u(n, "targetComponent", 8), ie = u(n, "size", 8, "M"), r = u(n, "buttonText", 8, "Apply"), c = u(n, "defaultOperator", 24, () => {
  });
  const V = Mt({}), R = Le("component"), { API: j, fetchDatasourceSchema: T, getRelationshipSchemaAdditions: ne } = Le("sdk"), ue = ht({});
  Gt("rows", ue);
  const U = bt("filter"), ge = {
    logicalOperator: ft.ALL,
    onEmptyFilter: jt.RETURN_NONE,
    groups: [
      {
        logicalOperator: ft.ALL,
        // could be configurable
        filters: []
      }
    ]
  };
  let se = l(!1), D = l({}), H = l(), I = l(null);
  const Ce = (o) => {
    !e(I) && o ? (a(I, o), e(se) || ye()) : e(I) && !o && (a(se, !1), a(I, null), a(D, {}), a(H, null));
  }, Ie = (o, E) => {
    if (!o?.field || !o.columnType || !E)
      return [];
    const B = o.columnType || E[o.field].type;
    let S = Ht({ type: B }, o.field, e(P));
    const he = B === i.DATETIME, Q = {
      equal: U.is,
      notEqual: U.isNot,
      string: U.startsWith,
      fuzzy: U.like,
      empty: U.empty,
      notEmpty: U.notEmpty,
      oneOf: U.isIn,
      notOneOf: U.notOneOf,
      rangeLow: U.moreThanOrEqualTo,
      rangeHigh: U.lessThanOrEqualTo
    };
    return S = [
      ...S,
      ...B === i.DATETIME ? [{ value: qe.RANGE, label: U.between }] : []
    ], S.filter((ee) => !(he && (ee.value === ra.ONE_OF || ee.value === Fe.NOT_ONE_OF))).map((ee) => ({ ...ee, label: Q[ee.value] || ee.label }));
  }, Be = (o) => {
    const E = He(ge);
    if (delete E.onEmptyFilter, E.groups) {
      const B = E.groups;
      B[0].filters = Object.values(o);
    }
    return E;
  }, s = (o) => {
    if (!(!L()?.id || !e(O))) {
      if (Object.keys(e(D)).length == 0) {
        e(de)?.(L().id), g();
        return;
      }
      G() && g(), e(h)?.(L().id, e(y) ? o : e(b));
    }
  }, g = () => {
    Ue.update((o) => ({
      ...o,
      [L().id]: {
        sourceId: e(P).resourceId,
        filters: e(D)
      }
    }));
  }, m = () => {
    Ue.update((o) => (delete o[L().id], o));
  }, W = [
    i.ATTACHMENT_SINGLE,
    i.ATTACHMENTS,
    i.AI
  ];
  async function Ne(o) {
    if (o) {
      const E = await T(o, { enrichRelationships: !0, formSchema: !1 }), B = Object.entries(E || {}).filter(([Q, ee]) => !W.includes(ee.type)), S = Object.fromEntries(B), he = await ne(S);
      a(H, { ...S, ...he });
    } else
      a(H, null);
  }
  const Se = (o, E) => Ie(o, E), me = () => {
    a(D, {}), Ue.update((o) => (delete o[L().id], o));
  }, Re = (o) => {
    const E = Object.entries(o || {}).filter(([B, S]) => S.type === i.BB_REFERENCE_SINGLE || S.type === i.BB_REFERENCE);
    return Object.fromEntries(E);
  }, Oe = (o) => {
    const E = Object.entries(o || {}).reduce(
      (S, [he, Q]) => ((Q.type === i.BB_REFERENCE_SINGLE || Q.type === i.BB_REFERENCE) && Q.value && (S = [
        ...S,
        ...Array.isArray(Q.value) ? Q.value : [Q.value]
      ]), S),
      []
    ), B = new Set(E);
    return Array.from(B);
  }, ze = async (o) => {
    if (!o.length)
      return;
    const E = await Xt(j, o);
    Object.keys(E).length && ue.update((B) => ({ ...B, ...E }));
  }, ye = () => {
    if (G()) {
      const o = K()[L().id]?.filters;
      a(D, He(o || {}));
    }
    a(se, !0);
  };
  Ut(() => {
    G() ? ye() : m();
  }), $t(() => {
    e(de)?.(L().id);
  }), v(() => e(D), () => {
    V.set(e(D));
  }), v(() => w(), () => {
    a(t, Be(w()));
  }), v(() => (e(t), Wt), () => {
    a(b, e(t) ? Qt(e(t)) : null);
  }), v(() => f(N()), () => {
    a(P, N()?.embeddedData?.dataSource ?? N()?.datasource);
  }), v(() => f(N()), () => {
    a(O, N()?.embeddedData?.componentId ?? N()?.id);
  }), v(() => e(O), () => {
    a($, Zt.actions.getComponentById(e(O)));
  }), v(() => f(N()), () => {
    a(x, (N()?.embeddedData?.loaded ?? N()?.loaded) || !1);
  }), v(() => (e(x), e($)), () => {
    e(x) && Ce(e($));
  }), v(() => (e(I), e(P)), () => {
    e(I) && Ne(e(P));
  }), v(() => e(I), () => {
    a(y, e(I)?._component === "@budibase/standard-components/gridblock");
  }), v(() => (f(re()), e(H)), () => {
    a(C, re()?.filter((o) => o.active && e(H)?.[o.field]));
  }), v(() => (e(y), we), () => {
    a(A, e(y) ? we.AddDataProviderFilterExtension : we.AddDataProviderQueryExtension);
  }), v(() => (e(y), we), () => {
    a(_, e(y) ? we.RemoveDataProviderFilterExtension : we.RemoveDataProviderQueryExtension);
  }), v(
    () => (e(O), e(x), e(A)),
    () => {
      a(h, e(O) && e(x) ? pt(e(O), e(A)) : null);
    }
  ), v(
    () => (e(O), e(x), e(_)),
    () => {
      a(de, e(O) && e(x) ? pt(e(O), e(_)) : null);
    }
  ), v(
    () => (e(se), e(I), e(x), e(h), e(t)),
    () => {
      e(se) && e(I) && e(x) && e(h) && s(e(t));
    }
  ), v(() => w(), () => {
    a(X, Re(w()));
  }), v(() => e(X), () => {
    a(le, Oe(e(X)));
  }), v(() => (e(le), te()), () => {
    ze(e(le).filter((o) => !te()[o]));
  }), Je(), Ve();
  var Te = ma(), Ge = Z(Te), Ke = Z(Ge);
  Jt(Ke, {
    wrap: !0,
    direction: "row",
    hAlign: "left",
    vAlign: "top",
    gap: "S",
    children: (o, E) => {
      var B = ga(), S = xe(B);
      qt(S, 1, () => e(C) || [], Yt, (_e, d) => {
        const F = ce(() => (w(), e(d), p(() => w()[e(d).field])));
        {
          let z = ce(() => (e(d), e(H), p(() => Se(e(d), e(H)))));
          pa(_e, {
            get size() {
              return ie();
            },
            get config() {
              return e(d);
            },
            get filter() {
              return e(F);
            },
            get schema() {
              return e(H);
            },
            get buttonText() {
              return r();
            },
            get defaultOperator() {
              return c();
            },
            get operators() {
              return e(z);
            },
            $$events: {
              change: (oe) => {
                if (oe.detail)
                  a(D, { ...e(D), [e(d).field]: oe.detail });
                else {
                  const { [e(d).field]: ve, ...Ee } = e(D);
                  a(D, { ...Ee });
                }
              },
              toggle: () => {
                const { [e(d).field]: oe, ...ve } = e(D);
                a(D, { ...ve });
              }
            }
          });
        }
      });
      var he = fe(S, 2);
      {
        var Q = (_e) => {
          Ot(_e, {
            get size() {
              return ie();
            },
            secondary: !0,
            $$events: { click: me },
            children: (d, F) => {
              Tt();
              var z = _t("Clear all");
              q(d, z);
            },
            $$slots: { default: !0 }
          });
        }, ee = st(() => (f(ae()), e(D), p(() => ae() && Object.keys(e(D)).length)));
        ke(he, (_e) => {
          e(ee) && _e(Q);
        });
      }
      q(o, B);
    },
    $$slots: { default: !0 }
  }), J(Ge), J(Te), q(Y, Te), Me(), M();
}
export {
  Fa as default
};

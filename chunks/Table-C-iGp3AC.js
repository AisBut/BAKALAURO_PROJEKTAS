import { g as ce, p as l, l as m, j as r, C as d, m as Ae, n as de, c as F, F as Ie, r as G, t as k, a as oe, au as Xe, k as e, e as Je, _ as nt, d as v, x as ue, A as f, f as I, o as qe, B as x, b as ne, a2 as jt, s as $, I as je, cI as It, aN as pt, a1 as Pt, u as se, U as Ze, V as We, q as ye, v as V, a5 as mt, a6 as Qe, di as Rt, a4 as ot, az as Nt, aJ as Yt, bl as Ft, ag as kt, bZ as Gt, bC as Vt, bM as yt, cZ as Xt, Y as Jt, ar as Zt, Z as Wt, P as Kt, J as Ke, cQ as St, co as Qt, h as ft, i as Ut, dj as $t, w as el, a0 as tl, y as zt, z as ll, aM as al } from "./index-DwUFKeC2.js";
import { c as rl } from "./table-CB-ji9af.js";
var ol = I("<span><!></span>");
function qt(A, t) {
  ce(t, !1);
  const i = f();
  let a = l(t, "size", 8, "M"), o = l(t, "grey", 8, !1), _ = l(t, "red", 8, !1), h = l(t, "orange", 8, !1), w = l(t, "yellow", 8, !1), T = l(t, "seafoam", 8, !1), P = l(t, "green", 8, !1), L = l(t, "active", 8, !1), R = l(t, "inactive", 8, !1), y = l(t, "hoverable", 8, !1), g = l(t, "outlineColor", 8, null), u = l(t, "backgroundColor", 8, null), q = l(t, "textColor", 8, null);
  m(
    () => (r(g()), r(u()), r(q())),
    () => {
      d(i, [
        g() ? `border: 2px solid ${g()}` : "",
        u() ? `background-color: ${u()}` : "",
        q() ? `color: ${q()}` : ""
      ].filter(Boolean).join("; "));
    }
  ), Ae(), de();
  var M = ol();
  let C;
  var D = F(M);
  Ie(D, t, "default", {}, null), G(M), k(() => {
    C = oe(M, 1, "spectrum-Label svelte-1n3ntwl", null, C, {
      hoverable: y(),
      "spectrum-Label--small": a() === "S",
      "spectrum-Label--large": a() === "L",
      "spectrum-Label--grey": o(),
      "spectrum-Label--red": _(),
      "spectrum-Label--green": P(),
      "spectrum-Label--orange": h(),
      "spectrum-Label--yellow": w(),
      "spectrum-Label--seafoam": T(),
      "spectrum-Label--active": L(),
      "spectrum-Label--inactive": R()
    }), Xe(M, e(i));
  }), Je("click", M, function(B) {
    nt.call(this, t, B);
  }), v(A, M), ue();
}
var nl = I("<div> </div>");
function Ve(A, t) {
  ce(t, !1);
  let i = l(t, "value", 8), a = l(t, "schema", 8);
  de();
  var o = nl();
  let _;
  var h = qe(o, !0);
  k(
    (w) => {
      _ = oe(o, 1, "svelte-sc2tmf", null, _, { capitalise: a()?.capitalise }), ne(h, w);
    },
    [
      () => (r(i()), x(() => typeof i() == "object" ? JSON.stringify(i()) : i()))
    ]
  ), v(A, o), ue();
}
var sl = I('<label class="spectrum-Checkbox spectrum-Checkbox--sizeM spectrum-Checkbox--emphasized svelte-1pzamsw"><input type="checkbox" class="spectrum-Checkbox-input" id="checkbox-1" disabled=""/> <span class="spectrum-Checkbox-box svelte-1pzamsw"><!> <!></span></label>');
function il(A, t) {
  let i = l(t, "value", 8);
  var a = sl(), o = F(a);
  jt(o);
  var _ = $(o, 2), h = F(_);
  je(h, { name: "check", size: "S" });
  var w = $(h, 2);
  je(w, { name: "minus", size: "S" }), G(_), G(a), k(() => It(o, !!i())), v(A, a);
}
var cl = I('<div class="svelte-q68b7"> </div>');
function dl(A, t) {
  ce(t, !1);
  const i = f(), a = f(), o = f(), _ = f();
  let h = l(t, "value", 8), w = l(t, "schema", 8);
  m(() => r(h()), () => {
    d(i, /* @__PURE__ */ new Date(`0-${h()}`));
  }), m(() => (e(i), r(w())), () => {
    d(a, !isNaN(e(i)) || w()?.timeOnly);
  }), m(() => r(w()), () => {
    d(o, w()?.dateOnly);
  }), m(() => (e(a), e(o)), () => {
    d(_, e(a) ? "HH:mm:ss" : e(o) ? "MMMM D YYYY" : "MMMM D YYYY, HH:mm");
  }), Ae(), de();
  var T = cl(), P = qe(T, !0);
  k((L) => ne(P, L), [
    () => (r(pt), e(a), e(i), r(h()), e(_), x(() => pt(e(a) ? e(i) : h()).format(e(_))))
  ]), v(A, T), ue();
}
var ul = I("<div> </div>"), vl = I("<!> <!>", 1);
function Tt(A, t) {
  ce(t, !1);
  const i = f(), a = f();
  let o = l(t, "row", 8), _ = l(t, "value", 8), h = l(t, "schema", 8);
  const w = Pt(), T = 5, P = (u) => {
    u.stopPropagation(), w("clickrelationship", {
      tableId: o().tableId,
      rowId: o()._id,
      fieldName: h()?.name
    });
  };
  m(() => r(_()), () => {
    d(i, _()?.slice(0, T) ?? []);
  }), m(() => (r(_()), e(i)), () => {
    d(a, (_()?.length ?? 0) - e(i).length);
  }), Ae(), de();
  var L = vl(), R = se(L);
  Ze(R, 1, () => e(i), We, (u, q) => {
    var M = ye(), C = se(M);
    {
      var D = (B) => {
        qt(B, {
          hoverable: !0,
          grey: !0,
          $$events: { click: P },
          children: (Z, _e) => {
            mt();
            var N = Qe();
            k(() => ne(N, (e(q), x(() => e(q).primaryDisplay)))), v(Z, N);
          },
          $$slots: { default: !0 }
        });
      };
      V(C, (B) => {
        e(q), x(() => e(q)?.primaryDisplay) && B(D);
      });
    }
    v(u, M);
  });
  var y = $(R, 2);
  {
    var g = (u) => {
      var q = ul(), M = qe(q);
      k(() => ne(M, `+${e(a) ?? ""} more`)), v(u, q);
    };
    V(y, (u) => {
      e(a) && u(g);
    });
  }
  v(A, L), ue();
}
var gl = I('<div class="center svelte-1ho6t7f"><img class="svelte-1ho6t7f"/></div>'), fl = I('<div class="file svelte-1ho6t7f"><!></div>'), ml = I("<div> </div>"), hl = I("<!> <!>", 1);
function _l(A, t) {
  ce(t, !1);
  const i = f(), a = f();
  let o = l(t, "value", 8);
  const _ = 5, h = ["png", "tiff", "gif", "raw", "jpg", "jpeg"], w = (y) => h.includes(y?.toLowerCase() ?? "");
  m(() => r(o()), () => {
    d(i, o()?.slice(0, _) ?? []);
  }), m(() => (r(o()), e(i)), () => {
    d(a, (o()?.length ?? 0) - e(i).length);
  }), Ae(), de();
  var T = hl(), P = se(T);
  Ze(P, 1, () => e(i), We, (y, g) => {
    var u = ye(), q = se(u);
    {
      var M = (B) => {
        Rt(B, {
          quiet: !0,
          target: "_blank",
          get download() {
            return e(g), x(() => e(g).name);
          },
          get href() {
            return e(g), x(() => e(g).url);
          },
          $$events: {
            click: (Z) => {
              Z.stopPropagation();
            }
          },
          children: (Z, _e) => {
            var N = gl(), Se = qe(N);
            k(() => {
              ot(N, "title", (e(g), x(() => e(g).name))), ot(Se, "src", (e(g), x(() => e(g).url))), ot(Se, "alt", (e(g), x(() => e(g).extension)));
            }), v(Z, N);
          },
          $$slots: { default: !0 }
        });
      }, C = Nt(() => (e(g), x(() => w(e(g).extension)))), D = (B) => {
        var Z = fl(), _e = F(Z);
        Rt(_e, {
          quiet: !0,
          target: "_blank",
          get download() {
            return e(g), x(() => e(g).name);
          },
          get href() {
            return e(g), x(() => e(g).url);
          },
          $$events: {
            click: (N) => {
              N.stopPropagation();
            }
          },
          children: (N, Se) => {
            mt();
            var H = Qe();
            k(() => ne(H, (e(g), x(() => e(g).extension)))), v(N, H);
          },
          $$slots: { default: !0 }
        }), G(Z), k(() => ot(Z, "title", (e(g), x(() => e(g).name)))), v(B, Z);
      };
      V(q, (B) => {
        e(C) ? B(M) : B(D, -1);
      });
    }
    v(y, u);
  });
  var L = $(P, 2);
  {
    var R = (y) => {
      var g = ml(), u = qe(g);
      k(() => ne(u, `+${e(a) ?? ""} more`)), v(y, g);
    };
    V(L, (y) => {
      e(a) && y(R);
    });
  }
  v(A, T), ue();
}
var bl = I("<div> </div>"), wl = I("<!> <!>", 1);
function yl(A, t) {
  ce(t, !1);
  const i = f(), a = f(), o = f();
  let _ = l(t, "value", 8);
  const h = 5;
  m(() => r(_()), () => {
    d(i, Array.isArray(_()) ? _() : [_()].filter((R) => !!R));
  }), m(() => e(i), () => {
    d(a, e(i).slice(0, h));
  }), m(() => (e(i), e(a)), () => {
    d(o, e(i).length - e(a).length);
  }), Ae(), de();
  var w = wl(), T = se(w);
  Ze(T, 1, () => e(a), We, (R, y) => {
    qt(R, {
      size: "S",
      grey: !0,
      children: (g, u) => {
        mt();
        var q = Qe();
        k(() => ne(q, e(y))), v(g, q);
      },
      $$slots: { default: !0 }
    });
  });
  var P = $(T, 2);
  {
    var L = (R) => {
      var y = bl(), g = qe(y);
      k(() => ne(g, `+${e(o) ?? ""} more`)), v(R, y);
    };
    V(P, (R) => {
      e(o) && R(L);
    });
  }
  v(A, w), ue();
}
var Cl = I("<div><!></div>");
function xl(A, t) {
  ce(t, !1);
  let i = l(t, "value", 8);
  const a = async (h) => {
    h.stopPropagation();
    try {
      await Ft(i()), kt.success("Copied to clipboard");
    } catch {
      kt.error("Failed to copy to clipboard. Check the dev console for the value."), console.warn("Failed to copy the value", i());
    }
  };
  de();
  var o = Cl(), _ = F(o);
  je(_, { size: "S", name: "copy" }), G(o), Je("click", o, Yt(a)), v(A, o), ue();
}
var pl = I('<div class="svelte-10fvnlm"><!></div>');
function Rl(A, t) {
  ce(t, !1);
  const i = f(), a = f(), o = f();
  let _ = l(t, "row", 8), h = l(t, "schema", 8), w = l(t, "value", 8), T = l(t, "customRenderers", 24, () => []), P = l(t, "snippets", 8), L = f();
  const R = {
    boolean: il,
    datetime: dl,
    link: Tt,
    attachment: _l,
    string: Ve,
    options: Ve,
    number: Ve,
    longform: Ve,
    array: yl,
    internal: xl,
    bb_reference: Tt
  }, y = (C) => C?.type === "datetime" && C?.template ? "string" : C?.type || "string", g = (C, D) => D ? Gt(D, { value: C, snippets: P() }) : C;
  m(() => r(h()), () => {
    d(i, y(h()));
  }), m(
    () => (r(T()), r(h())),
    () => {
      d(a, T()?.find((C) => C.column === h()?.name));
    }
  ), m(() => (e(a), e(i), Ve), () => {
    d(L, e(a)?.component ?? R[e(i)] ?? Ve);
  }), m(() => (r(w()), r(h())), () => {
    d(o, g(w(), h().template));
  }), Ae(), de();
  var u = ye(), q = se(u);
  {
    var M = (C) => {
      var D = pl(), B = F(D);
      Vt(B, () => e(L), (Z, _e) => {
        _e(Z, {
          get row() {
            return _();
          },
          get schema() {
            return h();
          },
          get value() {
            return e(o);
          },
          $$events: {
            clickrelationship: function(N) {
              nt.call(this, t, N);
            },
            buttonclick: function(N) {
              nt.call(this, t, N);
            }
          },
          children: (N, Se) => {
            var H = ye(), Ue = se(H);
            Ie(Ue, t, "default", {}, null), v(N, H);
          },
          $$slots: { default: !0 }
        });
      }), G(D), k(() => Xe(D, `--max-cell-width: ${r(h()), x(() => h().width ? "none" : "200px") ?? ""};`)), v(C, D);
    };
    V(q, (C) => {
      e(L) && (e(a) || e(o) != null && e(o) !== "") && C(M);
    });
  }
  v(A, u), ue();
}
var kl = I('<div class="svelte-34xm6e"><!> <!></div>');
function Et(A, t) {
  ce(t, !1);
  let i = l(t, "selected", 8), a = l(t, "onEdit", 8), o = l(t, "allowSelectRows", 8, !1), _ = l(t, "allowEditRows", 8, !1), h = l(t, "data", 8);
  de();
  var w = kl(), T = F(w);
  {
    var P = (y) => {
      yt(y, {
        get value() {
          return i();
        },
        get disabled() {
          return r(h()), x(() => h().__disabled);
        }
      });
    };
    V(T, (y) => {
      r(o()), r(h()), x(() => o() && h().__selectable !== !1) && y(P);
    });
  }
  var L = $(T, 2);
  {
    var R = (y) => {
      Xt(y, {
        size: "S",
        $$events: {
          click: function(...g) {
            a()?.apply(this, g);
          }
        },
        children: (g, u) => {
          mt();
          var q = Qe("Edit");
          v(g, q);
        },
        $$slots: { default: !0 }
      });
    };
    V(L, (y) => {
      _() && y(R);
    });
  }
  G(w), v(A, w), ue();
}
var Sl = I('<div class="loading svelte-1qzi7hd"><!></div>'), Oe = I("<div><!></div>"), zl = I('<div><div class="title svelte-1qzi7hd"> <!> <!> <!></div></div>'), Tl = I('<div class="spectrum-Table-head svelte-1qzi7hd"><!> <!> <!></div>'), El = I("<div><!> <!> <!></div>"), Pl = I('<div class="placeholder-content svelte-1qzi7hd"><!> <div class="svelte-1qzi7hd"> </div></div>'), ql = I("<div><!> <!></div>");
function Al(A, t) {
  ce(t, !1);
  const i = f(), a = f(), o = f(), _ = f(), h = f(), w = f(), T = f(), P = f(), L = f(), R = f(), y = f();
  let g = l(t, "data", 24, () => []), u = l(t, "schema", 28, () => ({})), q = l(t, "showAutoColumns", 8, !1), M = l(t, "rowCount", 8, 0), C = l(t, "quiet", 8, !1), D = l(t, "loading", 8, !1), B = l(t, "allowSelectRows", 8, !1), Z = l(t, "allowEditRows", 8, !0), _e = l(t, "allowEditColumns", 8, !0), N = l(t, "allowClickRows", 8, !0), Se = l(t, "selectOnRowClick", 8, !0), H = l(t, "selectedRows", 28, () => []), Ue = l(t, "customRenderers", 24, () => []), st = l(t, "disableSorting", 8, !1), it = l(t, "autoSortColumns", 8, !0), $e = l(t, "compact", 8, !1), ct = l(t, "customPlaceholder", 8, !1), ze = l(t, "showHeaderBorder", 8, !0), Ce = l(t, "hideHeader", 8, !1), ht = l(t, "placeholderText", 8, "No rows found"), dt = l(t, "snippets", 24, () => []), _t = l(t, "defaultSortColumn", 24, () => {
  }), X = l(t, "defaultSortOrder", 8, "Ascending"), ut = l(t, "rounded", 8, !1), bt = l(t, "stickyHeader", 8, !0), Te = l(t, "editColumnPosition", 8, "left"), Ne = l(t, "editColumnHeader", 8, "Edit");
  const Ye = Pt();
  let et = f();
  const vt = 36;
  let te = f(), ve = f(), tt = f(0), lt = f(!1), Le = f(!1);
  const S = (c) => {
    let n = {};
    return Object.entries(c || {}).forEach(([s, z]) => {
      typeof z == "string" ? n[s] = { type: z, name: s } : n[s] = { ...z, name: s };
      const Y = n[s].width;
      Y != null && `${Y}`.trim().match(/^[0-9]+$/) && delete n[s].width;
    }), n;
  }, K = (c, n, s, z, Y) => c ? z ? Math.min(s, z) : Math.min(s, Math.ceil(n / Y)) : z || 0, Ee = (c, n, s, z, Y, J) => Y ? `height: ${J + c * z}px;` : !n || !c || s <= n ? "" : `height: ${J + c * z}px;`, ae = (c, n, s, z) => {
    let Y = "grid-template-columns:";
    return s && z === "left" && (Y += " auto"), c?.forEach((J) => {
      const E = n[J];
      E.width && typeof E.width == "string" ? Y += ` ${E.width}` : Y += " minmax(auto, 1fr)";
    }), s && z === "right" && (Y += " auto"), Y += ";", Y;
  }, ie = (c, n, s) => (n = n ?? _t(), s = s ?? X(), !n || !s || st() ? c : c.slice().sort((z, Y) => {
    const J = z[n], E = Y[n];
    return s === "Descending" ? J > E ? -1 : 1 : J > E ? 1 : -1;
  })), ee = (c) => {
    st() || c.sortable !== !1 && (c.name === e(te) ? d(ve, e(ve) === "Descending" ? "Ascending" : "Descending") : (d(te, c.name), d(ve, "Descending")), Ye("sort", { column: e(te), order: e(ve) }));
  }, at = (c) => {
    let n = c?.displayName;
    return c && n === void 0 && (n = c.name), n || "";
  }, xe = (c, n, s) => {
    let z = [], Y = [];
    return Object.entries(c || {}).forEach(([J, E]) => {
      !J || !E || (!s || !E?.autocolumn ? z.push(E) : n && Y.push(E));
    }), z.sort((J, E) => {
      if (J.divider)
        return J;
      if (E.divider)
        return E;
      const re = J.order || Number.MAX_SAFE_INTEGER, De = E.order || Number.MAX_SAFE_INTEGER, Ge = at(J), wt = at(E);
      return re !== De ? re < De ? J : E : Ge < wt ? J : E;
    }).concat(Y).map((J) => J.name);
  }, pe = (c, n) => {
    c.stopPropagation(), Ye("editcolumn", n);
  }, Fe = (c, n) => {
    c.stopPropagation(), Ye("editrow", Qt(n));
  }, Me = (c) => {
    B() && (H().some((n) => n._id === c._id) ? H(H().filter((n) => n._id !== c._id)) : H([...H(), c]));
  }, Ct = (c) => {
    if (!!c.detail) {
      const s = [...H()];
      e(o).forEach((z) => {
        z.__selectable !== !1 && s.findIndex((Y) => Y._id === z._id) === -1 && s.push(z);
      }), H(s);
    } else
      H(H().filter((s) => e(o).every((z) => z._id !== s._id)));
  }, At = (c) => {
    let n = {};
    return Object.keys(c || {}).forEach((s) => {
      n[s] = "", c[s].color && (n[s] += `color: ${c[s].color};`), c[s].background && (n[s] += `background-color: ${c[s].background};`), c[s].align === "Center" && (n[s] += "justify-content: center; text-align: center;"), c[s].align === "Right" && (n[s] += "justify-content: flex-end; text-align: right;"), c[s].borderLeft && (n[s] += "border-left: 1px solid var(--spectrum-global-color-gray-200);"), c[s].borderLeft && (n[s] += "border-right: 1px solid var(--spectrum-global-color-gray-200);"), c[s].minWidth && (n[s] += `min-width: ${c[s].minWidth};`);
    }), n;
  }, Lt = (c) => {
    const n = new ResizeObserver((s) => {
      if (!s?.[0])
        return;
      const z = s[0].target.getBoundingClientRect();
      d(tt, z.height);
    });
    return n.observe(c), n;
  };
  Jt(() => {
    let c = Lt(e(et));
    return () => {
      c.disconnect();
    };
  }), m(() => r($e()), () => {
    d(i, $e() ? 46 : 55);
  }), m(() => r(u()), () => {
    u(S(u()));
  }), m(() => r(D()), () => {
    D() || d(lt, !0);
  }), m(
    () => (r(u()), r(q()), r(it())),
    () => {
      d(a, xe(u(), q(), it()));
    }
  ), m(() => (e(a), r(g())), () => {
    d(o, e(a)?.length ? g() || [] : []);
  }), m(() => e(o), () => {
    d(_, e(o)?.length || 0);
  }), m(
    () => (e(lt), e(tt), e(o), r(M()), e(i)),
    () => {
      d(h, K(e(lt), e(tt), e(o).length, M(), e(i)));
    }
  ), m(() => r(Ce()), () => {
    d(w, Ce() ? 0 : vt);
  }), m(
    () => (e(h), r(M()), e(_), e(i), r(D()), e(w)),
    () => {
      d(T, Ee(e(h), M(), e(_), e(i), D(), e(w)));
    }
  ), m(() => (e(o), e(te), e(ve)), () => {
    d(P, ie(e(o), e(te), e(ve)));
  }), m(
    () => (r(Z()), r(B())),
    () => {
      d(R, Z() || B());
    }
  ), m(
    () => (e(a), r(u()), e(R), r(Te())),
    () => {
      d(L, ae(e(a), u(), e(R), Te()));
    }
  ), m(() => r(u()), () => {
    d(y, At(u()));
  }), m(() => (e(o), r(H())), () => {
    e(o).filter((n) => H().some((s) => n._id === s._id)).length === 0 && d(Le, !1);
  }), Ae(), de();
  var xt = ye(), Mt = se(xt);
  Zt(Mt, () => (e(a), x(() => e(a)?.length)), (c) => {
    var n = Oe();
    let s;
    var z = F(n);
    {
      var Y = (E) => {
        var re = Sl(), De = F(re);
        Ie(De, t, "loadingIndicator", {}, (Ge) => {
          Kt(Ge, {});
        }), G(re), k(() => Xe(re, e(T))), v(E, re);
      }, J = (E) => {
        var re = ql();
        let De;
        var Ge = F(re);
        {
          var wt = (be) => {
            var ge = Tl(), Be = F(ge);
            {
              var rt = (W) => {
                var p = Oe();
                let Q;
                var we = F(p);
                {
                  var Re = (b) => {
                    yt(b, {
                      get value() {
                        return e(Le);
                      },
                      set value(j) {
                        d(Le, j);
                      },
                      $$events: { change: Ct },
                      $$legacy: !0
                    });
                  }, U = (b) => {
                    var j = Qe();
                    k(() => ne(j, Ne())), v(b, j);
                  };
                  V(we, (b) => {
                    B() ? b(Re) : Ne() && b(U, 1);
                  });
                }
                G(p), k(() => Q = oe(p, 1, "spectrum-Table-headCell spectrum-Table-headCell--divider spectrum-Table-headCell--edit spectrum-Table-headCell--editLeft svelte-1qzi7hd", null, Q, { noBorderHeader: !ze() })), v(W, p);
              };
              V(Be, (W) => {
                e(R) && Te() === "left" && W(rt);
              });
            }
            var O = $(Be, 2);
            Ze(O, 1, () => e(a), We, (W, p) => {
              var Q = zl();
              let we;
              var Re = F(Q), U = F(Re), b = $(U);
              {
                var j = (le) => {
                  je(le, {
                    name: "magic-wand",
                    size: "S",
                    color: "var(--spectrum-global-color-gray-600)"
                  });
                };
                V(b, (le) => {
                  r(u()), e(p), x(() => u()[e(p)]?.autocolumn) && le(j);
                });
              }
              var ke = $(b, 2);
              {
                var me = (le) => {
                  je(le, {
                    name: "caret-down",
                    size: "S",
                    color: "var(--spectrum-global-color-gray-700)"
                  });
                };
                V(ke, (le) => {
                  e(te) === e(p) && le(me);
                });
              }
              var he = $(ke, 2);
              {
                var He = (le) => {
                  je(le, {
                    name: "pencil",
                    size: "S",
                    hoverable: !0,
                    color: "var(--spectrum-global-color-gray-600)",
                    hoverColor: "var(--spectrum-global-color-gray-900)",
                    $$events: { click: (gt) => pe(gt, e(p)) }
                  });
                };
                V(he, (le) => {
                  r(_e()), r(u()), e(p), x(() => _e() && u()[e(p)]?.editable !== !1) && le(He);
                });
              }
              G(Re), G(Q), k(
                (le) => {
                  we = oe(Q, 1, "spectrum-Table-headCell svelte-1qzi7hd", null, we, {
                    noBorderHeader: !ze(),
                    "spectrum-Table-headCell--alignCenter": u()[e(p)].align === "Center",
                    "spectrum-Table-headCell--alignRight": u()[e(p)].align === "Right",
                    "is-sortable": u()[e(p)].sortable !== !1,
                    "is-sorted-desc": e(te) === e(p) && e(ve) === "Descending",
                    "is-sorted-asc": e(te) === e(p) && e(ve) === "Ascending"
                  }), ot(Re, "title", e(p)), ne(U, `${le ?? ""} `);
                },
                [
                  () => (r(u()), e(p), x(() => at(u()[e(p)])))
                ]
              ), Je("click", Q, () => ee(u()[e(p)])), v(W, Q);
            });
            var Pe = $(O, 2);
            {
              var fe = (W) => {
                var p = Oe();
                let Q;
                var we = F(p);
                {
                  var Re = (b) => {
                    yt(b, {
                      get value() {
                        return e(Le);
                      },
                      set value(j) {
                        d(Le, j);
                      },
                      $$events: { change: Ct },
                      $$legacy: !0
                    });
                  }, U = (b) => {
                    var j = Qe();
                    k(() => ne(j, Ne())), v(b, j);
                  };
                  V(we, (b) => {
                    B() ? b(Re) : Ne() && b(U, 1);
                  });
                }
                G(p), k(() => Q = oe(p, 1, "spectrum-Table-headCell spectrum-Table-headCell--divider spectrum-Table-headCell--edit spectrum-Table-headCell--editRight svelte-1qzi7hd", null, Q, { noBorderHeader: !ze() })), v(W, p);
              };
              V(Pe, (W) => {
                e(R) && Te() === "right" && W(fe);
              });
            }
            G(ge), v(be, ge);
          };
          V(Ge, (be) => {
            e(a), r(Ce()), x(() => e(a).length && !Ce()) && be(wt);
          });
        }
        var Dt = $(Ge, 2);
        {
          var Bt = (be) => {
            var ge = ye(), Be = se(ge);
            Ze(Be, 1, () => e(P), We, (rt, O) => {
              var Pe = El();
              let fe;
              var W = F(Pe);
              {
                var p = (U) => {
                  var b = Oe();
                  let j;
                  var ke = F(b);
                  {
                    let me = Ke(() => (r(H()), e(O), x(() => H().findIndex((he) => he._id === e(O)._id) !== -1)));
                    Et(ke, {
                      get data() {
                        return e(O);
                      },
                      get selected() {
                        return e(me);
                      },
                      onEdit: (he) => Fe(he, e(O)),
                      get allowSelectRows() {
                        return B();
                      },
                      get allowEditRows() {
                        return Z();
                      }
                    });
                  }
                  G(b), k(() => j = oe(b, 1, "spectrum-Table-cell spectrum-Table-cell--divider spectrum-Table-cell--edit spectrum-Table-cell--editLeft svelte-1qzi7hd", null, j, { noBorderCheckbox: !ze() })), Je("click", b, (me) => {
                    e(O).__selectable !== !1 && (Me(e(O)), me.stopPropagation());
                  }), v(U, b);
                };
                V(W, (U) => {
                  e(R) && Te() === "left" && U(p);
                });
              }
              var Q = $(W, 2);
              Ze(Q, 1, () => e(a), We, (U, b) => {
                var j = Oe();
                let ke;
                var me = F(j);
                {
                  let he = Ke(() => (r(St), e(O), e(b), x(() => St(e(O), e(b)))));
                  Rl(me, {
                    get customRenderers() {
                      return Ue();
                    },
                    get row() {
                      return e(O);
                    },
                    get snippets() {
                      return dt();
                    },
                    get schema() {
                      return r(u()), e(b), x(() => u()[e(b)]);
                    },
                    get value() {
                      return e(he);
                    },
                    $$events: {
                      clickrelationship: function(He) {
                        nt.call(this, t, He);
                      },
                      buttonclick: function(He) {
                        nt.call(this, t, He);
                      }
                    },
                    children: (He, le) => {
                      var gt = ye(), Ot = se(gt);
                      Ie(Ot, t, "default", {}, null), v(He, gt);
                    },
                    $$slots: { default: !0 }
                  });
                }
                G(j), k(() => {
                  ke = oe(j, 1, "spectrum-Table-cell svelte-1qzi7hd", null, ke, {
                    "spectrum-Table-cell--divider": !!u()[e(b)].divider
                  }), Xe(j, (e(y), e(b), x(() => e(y)[e(b)])));
                }), Je("click", j, () => {
                  !u()[e(b)]?.preventSelectRow && (N() || e(O).__clickable) && (Ye("click", e(O)), Se() && Me(e(O)));
                }), v(U, j);
              });
              var we = $(Q, 2);
              {
                var Re = (U) => {
                  var b = Oe();
                  let j;
                  var ke = F(b);
                  {
                    let me = Ke(() => (r(H()), e(O), x(() => H().some((he) => he._id === e(O)._id))));
                    Et(ke, {
                      get data() {
                        return e(O);
                      },
                      get selected() {
                        return e(me);
                      },
                      onEdit: (he) => Fe(he, e(O)),
                      get allowSelectRows() {
                        return B();
                      },
                      get allowEditRows() {
                        return Z();
                      }
                    });
                  }
                  G(b), k(() => j = oe(b, 1, "spectrum-Table-cell spectrum-Table-cell--divider spectrum-Table-cell--edit spectrum-Table-cell--editRight svelte-1qzi7hd", null, j, { noBorderCheckbox: !ze() })), Je("click", b, (me) => {
                    e(O).__selectable !== !1 && (Me(e(O)), me.stopPropagation());
                  }), v(U, b);
                };
                V(we, (U) => {
                  e(R) && Te() === "right" && U(Re);
                });
              }
              G(Pe), k(() => fe = oe(Pe, 1, "spectrum-Table-row svelte-1qzi7hd", null, fe, { clickable: N() || !!e(O).__clickable })), v(rt, Pe);
            }), v(be, ge);
          }, Ht = (be) => {
            var ge = Oe();
            let Be;
            var rt = F(ge);
            {
              var O = (fe) => {
                var W = ye(), p = se(W);
                Ie(p, t, "placeholder", {}, null), v(fe, W);
              }, Pe = (fe) => {
                var W = Pl(), p = F(W);
                je(p, {
                  name: "table",
                  size: "XXL",
                  color: "var(--spectrum-global-color-gray-600)"
                });
                var Q = $(p, 2), we = qe(Q, !0);
                G(W), k(() => ne(we, ht())), v(fe, W);
              };
              V(rt, (fe) => {
                ct() ? fe(O) : fe(Pe, -1);
              });
            }
            G(ge), k(() => Be = oe(ge, 1, "placeholder svelte-1qzi7hd", null, Be, {
              "placeholder--custom": ct(),
              "placeholder--no-fields": !e(a)?.length
            })), v(be, ge);
          };
          V(Dt, (be) => {
            e(P), x(() => e(P)?.length) ? be(Bt) : be(Ht, -1);
          });
        }
        G(re), k(() => {
          De = oe(re, 1, "spectrum-Table svelte-1qzi7hd", null, De, {
            "no-scroll": !M(),
            rounded: ut(),
            "show-header": !Ce()
          }), Xe(re, `${e(T)}${e(L)}`);
        }), v(E, re);
      };
      V(z, (E) => {
        D() ? E(Y) : E(J, -1);
      });
    }
    G(n), Wt(n, (E) => d(et, E), () => e(et)), k(() => {
      s = oe(n, 1, "wrapper svelte-1qzi7hd", null, s, {
        "wrapper--quiet": C(),
        "wrapper--compact": $e(),
        "wrapper--sticky-header": bt()
      }), Xe(n, `--row-height: ${e(i)}px; --header-height: ${Ce() ? 0 : vt}px;`);
    }), v(c, n);
  }), v(A, xt), ue();
}
function Ll(A, t) {
  ce(t, !1);
  let i = l(t, "row", 8);
  const { Provider: a, ContextScopes: o } = ft("sdk");
  de(), a(A, {
    get data() {
      return i();
    },
    get scope() {
      return x(() => o.Local);
    },
    children: (_, h) => {
      var w = ye(), T = se(w);
      Ie(T, t, "default", {}, null), v(_, w);
    },
    $$slots: { default: !0 }
  }), ue();
}
var Ml = I('<div class="row-count svelte-90j9v3"> </div>'), Dl = I("<div><!> <!></div>");
function Ol(A, t) {
  ce(t, !1);
  const i = () => zt(it, "$context", o), a = () => zt(st, "$component", o), [o, _] = ll(), h = f(), w = f(), T = f(), P = f(), L = f(), R = f(), y = f(), g = f(), u = f(), q = f(), M = f();
  let C = l(t, "dataProvider", 8), D = l(t, "columns", 8), B = l(t, "rowCount", 8), Z = l(t, "quiet", 8), _e = l(t, "size", 8), N = l(t, "allowSelectRows", 8), Se = l(t, "compact", 8), H = l(t, "onClick", 8), Ue = l(t, "noRowsMessage", 8);
  const st = ft("component"), it = ft("context"), {
    styleable: $e,
    getAction: ct,
    ActionTypes: ze,
    rowSelectionStore: Ce,
    generateGoldenSample: ht
  } = ft("sdk"), dt = `custom-${Math.random()}`, _t = [{ column: dt, component: Ll }];
  let X = f([]);
  const ut = () => ({ eventContext: { row: ht(e(P)) } }), bt = (S, K, Ee, ae) => {
    if (K?.length)
      return K;
    let ie = [], ee = [];
    return Object.entries(S).forEach(([xe, pe]) => {
      pe.visible !== !1 && (pe?.autocolumn || ie.push(xe));
    }), ie.concat(ee).sort((xe, pe) => {
      if (xe === ae)
        return -1;
      if (pe === ae)
        return 1;
      const Fe = S[xe].order, Me = S[pe].order;
      return Fe === Me ? 0 : Fe == null ? 1 : Me == null || Fe < Me ? -1 : 1;
    });
  }, Te = (S, K, Ee) => {
    let ae = {};
    return Ee && (ae[dt] = {
      displayName: null,
      order: 0,
      sortable: !1,
      divider: !0,
      width: "auto",
      preventSelectRow: !0
    }), K.forEach((ie) => {
      const ee = typeof ie == "string" ? ie : ie.name;
      S[ee] && (ae[ee] = S[ee], rl(S[ee]) || (ae[ee].sortable = !1), typeof ie == "object" && (ae[ee] = { ...ae[ee], ...ie }));
    }), ae;
  }, Ne = (S) => {
    e(u)({ column: S.detail.column, order: S.detail.order });
  }, Ye = (S) => {
    H() && H()({ row: S.detail });
  }, et = [
    {
      type: ze.ClearRowSelection,
      callback: () => d(X, [])
    }
  ];
  Ut(() => {
    Ce.actions.updateSelection(a().id, []);
  }), m(() => i(), () => {
    d(h, i().snippets);
  }), m(() => a(), () => {
    d(w, a().children);
  }), m(() => r(C()), () => {
    d(T, C()?.loading ?? !1);
  }), m(() => r(C()), () => {
    d(P, C()?.rows || []);
  }), m(() => r(C()), () => {
    d(L, C()?.schema ?? {});
  }), m(() => r(C()), () => {
    d(R, C()?.primaryDisplay);
  }), m(
    () => (e(L), r(D()), e(R)),
    () => {
      d(y, bt(e(L), D(), !1, e(R)));
    }
  ), m(() => (e(L), e(y), e(w)), () => {
    d(g, Te(e(L), e(y), e(w)));
  }), m(() => r(C()), () => {
    d(u, ct(C()?.id, ze.SetDataProviderSorting));
  }), m(() => r(C()), () => {
    d(q, C()?.datasource?.type === "table");
  }), m(() => (e(P), e(X)), () => {
    if (e(P)) {
      let S = e(P).map((K) => K._id);
      S.length && d(X, e(X).filter((K) => S.includes(K._id)));
    }
  }), m(() => (a(), e(X)), () => {
    Ce.actions.updateSelection(a().id, e(X).length ? e(X)[0].tableId : "", e(X).map((S) => S._id));
  }), m(() => e(X), () => {
    d(M, { selectedRows: e(X) });
  }), Ae();
  var vt = { getAdditionalDataContext: ut };
  de();
  var te = Dl(), ve = F(te);
  $t(ve, {
    get actions() {
      return et;
    },
    get data() {
      return e(M);
    },
    children: (S, K) => {
      {
        let Ee = Ke(() => N() && e(q)), ae = Ke(() => (r(D()), x(() => !D()?.length))), ie = Ke(() => Ue() || "No rows found");
        Al(S, {
          get data() {
            return e(P);
          },
          get schema() {
            return e(g);
          },
          get loading() {
            return e(T);
          },
          get rowCount() {
            return B();
          },
          get quiet() {
            return Z();
          },
          get compact() {
            return Se();
          },
          get customRenderers() {
            return _t;
          },
          get snippets() {
            return e(h);
          },
          get allowSelectRows() {
            return e(Ee);
          },
          allowEditRows: !1,
          allowEditColumns: !1,
          showAutoColumns: !0,
          disableSorting: !0,
          get autoSortColumns() {
            return e(ae);
          },
          get placeholderText() {
            return e(ie);
          },
          get selectedRows() {
            return e(X);
          },
          set selectedRows(ee) {
            d(X, ee);
          },
          $$events: { sort: Ne, click: Ye },
          children: (ee, at) => {
            var xe = ye(), pe = se(xe);
            Ie(pe, t, "default", {}, null), v(ee, xe);
          },
          $$slots: { default: !0 },
          $$legacy: !0
        });
      }
    },
    $$slots: { default: !0 }
  });
  var tt = $(ve, 2);
  {
    var lt = (S) => {
      var K = Ml(), Ee = qe(K);
      k(() => ne(Ee, `${e(X), x(() => e(X).length) ?? ""} row${e(X), x(() => e(X).length === 1 ? "" : "s") ?? ""} selected`)), v(S, K);
    };
    V(tt, (S) => {
      r(N()), e(X), x(() => N() && e(X).length) && S(lt);
    });
  }
  G(te), el(te, (S, K) => $e?.(S, K), () => a().styles), k(() => oe(te, 1, al(_e()), "svelte-90j9v3")), v(A, te), tl(t, "getAdditionalDataContext", ut);
  var Le = ue(vt);
  return _(), Le;
}
export {
  Ol as default
};

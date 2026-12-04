import { g as We, p as N, l as q, C as R, j as O, m as ut, n as Ge, c as me, I as Dt, k as e, s as U, o as Nt, F as bt, q as mt, u as Se, U as Ft, V as Ht, t as Me, b as dt, d as P, v as ge, r as de, a as tt, x as Ke, A as z, aH as vo, a5 as Be, a6 as Ze, a4 as go, f as ne, J as re, aZ as ko, au as At, B as H, i as Mo, as as is, a_ as cs, a$ as po, a1 as Wo, aa as ve, ab as Te, aY as b, b0 as Go, b1 as Qt, b2 as Co, b3 as Ko, aW as ds, b4 as Xo, aX as Zt, H as us, b5 as fs, ay as vs, b6 as gs, b7 as oo, b8 as Mt, b9 as hs, ba as $t, bb as ms, bc as ao, bd as ws, be as Yo, bf as Gt, bg as qt, bh as ps, bi as $s, bj as bs, bk as _s, bl as Jo, bm as Cs, bn as Qo, bo as to, bp as St, bq as $o, br as yo, bs as ys, ag as ho, bt as Rs, bu as Ss, bv as xs, bw as Is, bx as ks, h as Je, Y as Ot, Z as Tt, aw as ro, aj as lo, ak as Lo, y as m, z as ot, e as Re, by as Ms, bz as Ro, _ as Bt, bA as As, bB as Ls, E as So, bC as Ps, ad as et, bD as Jt, bE as Ao, al as Es, bF as Ds, a2 as Ts, bG as Os, bH as zs, bI as Ns, bJ as Zo, bK as Po, ar as es, bL as xo, bM as Fs, W as Vt, a7 as Ut, aG as Hs, bN as js, bO as Eo, bP as no, bQ as Bs, bR as Vs, $ as Us, a0 as ts, bS as eo, bT as Do, bU as qs, bV as Ws, w as os, aD as Gs, P as Ks, bW as Xs, bX as To, bY as Ys, G as Js, bZ as Qs } from "./index-DwUFKeC2.js";
import { c as Zs } from "./autoRefresh-DITnPTDZ.js";
import { C as en } from "./CollapsedButtonGroup-CPKpm4Rj.js";
import { c as io, a as Oo } from "./table-CB-ji9af.js";
import { M as ss, I as lt } from "./Item-DMQGwmK5.js";
import { U as tn } from "./UserAvatar-D5biuaHy.js";
var on = ne('<div class="spectrum-InLineAlert-content"> </div>'), sn = ne('<div class="spectrum-InLineAlert-footer button svelte-1lbp5qh"><!></div>'), nn = ne('<div id="docs-link" class="svelte-1lbp5qh"><a target="_blank" rel="noopener noreferrer" class="docs-link svelte-1lbp5qh"> <!></a></div>'), rn = ne('<div><!> <div class="spectrum-InLineAlert-header"> </div> <!> <!> <!></div>');
function ln(c, t) {
  We(t, !1);
  const o = z(), r = z();
  let d = N(t, "type", 8, "info"), u = N(t, "header", 8, ""), a = N(t, "message", 8, ""), s = N(t, "onConfirm", 24, () => {
  }), n = N(t, "buttonText", 8, ""), l = N(t, "cta", 8, !1), i = N(t, "link", 8, ""), w = N(t, "linkText", 8, "");
  function p(C) {
    switch (C) {
      case "error":
      case "negative":
        return "warning";
      case "success":
        return "check-circle";
      case "help":
        return "question";
      default:
        return "info";
    }
  }
  q(() => O(d()), () => {
    R(o, p(d()));
  }), q(() => O(a()), () => {
    R(r, a().split(`
`));
  }), ut(), Ge();
  var S = rn(), I = me(S);
  Dt(I, {
    get name() {
      return e(o);
    },
    size: "M"
  });
  var _ = U(I, 2), g = Nt(_, !0), h = U(_, 2);
  bt(h, t, "default", {}, (C) => {
    var L = mt(), x = Se(L);
    Ft(x, 1, () => e(r), Ht, (M, E) => {
      var y = on(), T = Nt(y, !0);
      Me(() => dt(T, e(E))), P(M, y);
    }), P(C, L);
  });
  var v = U(h, 2);
  {
    var $ = (C) => {
      var L = sn(), x = me(L);
      {
        let M = re(() => !l());
        vo(x, {
          get cta() {
            return l();
          },
          get secondary() {
            return e(M);
          },
          $$events: {
            click: function(...E) {
              s()?.apply(this, E);
            }
          },
          children: (E, y) => {
            Be();
            var T = Ze();
            Me(() => dt(T, n() || "OK")), P(E, T);
          },
          $$slots: { default: !0 }
        });
      }
      de(L), P(C, L);
    };
    ge(v, (C) => {
      s() && C($);
    });
  }
  var k = U(v, 2);
  {
    var f = (C) => {
      var L = nn(), x = me(L), M = me(x), E = U(M);
      Dt(E, { name: "arrow-square-out", size: "XS" }), de(x), de(L), Me(() => {
        go(x, "href", i()), dt(M, `${w() ?? ""} `);
      }), P(C, L);
    };
    ge(k, (C) => {
      i() && w() && C(f);
    });
  }
  de(S), Me(() => {
    tt(S, 1, `spectrum-InLineAlert spectrum-InLineAlert--${d() ?? ""}`, "svelte-1lbp5qh"), dt(g, u());
  }), P(c, S), Ke();
}
var an = ne("<div><!></div>"), cn = ne("<div> </div>"), dn = ne('<div role="progressbar" aria-valuemin="0" aria-valuemax="100"><!> <!> <div class="spectrum-ProgressBar-track"><div></div></div> <div class="spectrum-ProgressBar-label"></div></div>');
function mo(c, t) {
  const o = ko(t);
  let r = N(t, "value", 8, !1), d = N(t, "duration", 8, 1e3), u = N(t, "width", 8, !1), a = N(t, "sideLabel", 8, !1), s = N(t, "hidePercentage", 8, !0), n = N(t, "color", 24, () => {
  }), l = N(t, "size", 8, "M");
  var i = dn();
  let w;
  var p = me(i);
  {
    var S = (k) => {
      var f = an(), C = me(f);
      bt(C, t, "default", {}, null), de(f), Me(() => tt(f, 1, `spectrum-FieldLabel spectrum-ProgressBar-label spectrum-FieldLabel--size${l() ?? ""}`, "svelte-9qxmzd")), P(k, f);
    };
    ge(p, (k) => {
      o && k(S);
    });
  }
  var I = U(p, 2);
  {
    var _ = (k) => {
      var f = cn(), C = Nt(f);
      Me(
        (L) => {
          tt(f, 1, `spectrum-FieldLabel spectrum-ProgressBar-percentage spectrum-FieldLabel--size${l() ?? ""}`, "svelte-9qxmzd"), dt(C, `${L ?? ""}%`);
        },
        [
          () => (O(r()), H(() => Math.round(Number(r()))))
        ]
      ), P(k, f);
    };
    ge(I, (k) => {
      !s() && (r() || r() === 0) && k(_);
    });
  }
  var g = U(I, 2), h = me(g);
  let v;
  de(g);
  var $ = U(g, 2);
  go($, "hidden", !1), de(i), Me(() => {
    w = tt(i, 1, `spectrum-ProgressBar spectrum-ProgressBar--size${l() ?? ""}`, "svelte-9qxmzd", w, {
      "spectrum-ProgressBar--indeterminate": !r() && r() !== 0,
      "spectrum-ProgressBar--sideLabel": a()
    }), go(i, "aria-valuenow", typeof r() == "number" ? r() : void 0), At(i, u() ? `width: ${typeof u() == "string" ? u() : ""};` : ""), v = tt(h, 1, "spectrum-ProgressBar-fill svelte-9qxmzd", null, v, {
      "color-green": n() === "green",
      "color-red": n() === "red"
    }), At(h, `width: ${(typeof r() == "number" ? r() : 0) ?? ""}%; --duration: ${d() ?? ""}ms;`);
  }), P(c, i);
}
function ns(c, t) {
  We(t, !1);
  let o = N(t, "text", 8, null), r = N(t, "condition", 8, !0), d = N(t, "duration", 8, 5e3), u = N(t, "position", 8), a = N(t, "type", 8), s = z(!1), n;
  const l = () => {
    R(s, !0), n = setTimeout(
      () => {
        R(s, !1);
      },
      d()
    );
  }, i = () => {
    R(s, !1), clearTimeout(n);
  };
  Mo(i), q(() => O(r()), () => {
    r() ? l() : i();
  }), ut(), Ge();
  {
    let w = re(() => e(s) ? o() : null);
    is(c, {
      get position() {
        return u();
      },
      get type() {
        return a();
      },
      get text() {
        return e(w);
      },
      get fixed() {
        return e(s);
      },
      children: (p, S) => {
        var I = mt(), _ = Se(I);
        bt(_, t, "default", {}, null), P(p, I);
      },
      $$slots: { default: !0 }
    });
  }
  Ke();
}
const zo = (c) => {
  if (c.schema.icon && !c.schema.icon.startsWith("ri-"))
    return c.schema.icon;
  if (c.calculationType)
    return "calculator";
  if (c.schema.autocolumn)
    return "shapes";
  if (cs(c.schema))
    return "user";
  const { type: t, subtype: o } = c.schema;
  return (typeof po[t] == "object" && o ? po[t][o] : po[t]) || "article";
}, un = () => {
  const c = Wo();
  let t = {};
  return { dispatch: (d, u) => {
    c(d, u);
    const a = t[d] || [];
    for (let s = 0; s < a.length; s++)
      a[s](u);
  }, subscribe: (d, u) => {
    const a = t[d] || [];
    return t[d] = [...a, u], () => {
      t[d] = t[d].filter((s) => s !== u);
    };
  } };
}, fn = () => {
  const c = Te({
    left: 0,
    top: 0,
    width: 0,
    height: 0
  }), t = ve(c, (r) => r.width, 0), o = ve(c, (r) => r.height, 0);
  return { bounds: c, height: o, width: t };
}, vn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createStores: fn
}, Symbol.toStringTag, { value: "Module" })), gn = () => {
  const c = Te([]), t = ve(c, (o) => {
    let r = Qt, d = 0;
    return o.map((u) => {
      const a = {
        ...u,
        __idx: d,
        __left: r
      };
      return u.visible && (d++, r += u.width ?? 0), a;
    });
  });
  return {
    columns: {
      ...c,
      subscribe: t.subscribe
    }
  };
}, hn = (c) => {
  const { columns: t } = c, o = ve(t, (n) => {
    let l = {};
    return n.forEach((i) => {
      l[i.name] = i;
    }), l;
  }), r = ve(t, (n) => n.filter((l) => !l.related)), d = ve(t, (n) => n.filter((l) => l.visible)), u = ve(d, (n) => n.find((l) => l.primaryDisplay)), a = ve(d, (n) => n.filter((l) => !l.primaryDisplay)), s = ve(t, (n) => n.filter((i) => !i.schema?.autocolumn).length > 0);
  return {
    tableColumns: r,
    displayColumn: u,
    columnLookupMap: o,
    visibleColumns: d,
    scrollableColumns: a,
    hasNonAutoColumn: s
  };
}, mn = (c) => {
  const { columns: t, datasource: o } = c;
  return {
    columns: {
      ...t,
      actions: {
        changeAllColumnWidths: async (u) => {
          b(t).forEach((s) => {
            const { related: n } = s, l = { width: u };
            n ? o.actions.addSubSchemaMutation(
              n.subField,
              n.field,
              l
            ) : o.actions.addSchemaMutation(s.name, l);
          }), await o.actions.saveSchemaMutations();
        },
        isReadonly: (u) => u?.schema ? u.schema.autocolumn || u.schema.disabled || u.schema.type === "formula" || u.schema.type === "ai" || u.schema.readonly : !1
      }
    }
  };
}, wn = (c) => {
  const { definition: t, columns: o, displayColumn: r, enrichedSchema: d } = c, u = (a) => {
    const s = b(t);
    if (!a || !s) {
      o.set([]);
      return;
    }
    const n = b(r);
    let l;
    const i = s.primaryDisplay || n?.name;
    i && a[i] && (l = i), o.set(
      Object.keys(a).map((w) => {
        const p = a[w], S = {
          type: p.type,
          name: w,
          label: p.displayName || w,
          schema: p,
          width: p.width || Go,
          visible: p.visible ?? !0,
          readonly: p.readonly,
          order: p.order,
          conditions: p.conditions,
          related: p.related,
          calculationType: p.calculationType,
          format: p.format,
          __left: void 0,
          // TODO
          __idx: void 0
          // TODO
        };
        return w === l && (S.order = 0, S.primaryDisplay = !0), S;
      }).sort((w, p) => {
        if (w.name === l)
          return -1;
        if (p.name === l)
          return 1;
        const S = w.order, I = p.order;
        if (S != null && I != null)
          return S < I ? -1 : 1;
        if (S != null)
          return -1;
        if (I != null)
          return 1;
        const _ = w.schema?.autocolumn, g = p.schema?.autocolumn;
        return _ === g ? 0 : _ ? 1 : -1;
      })
    );
  };
  d.subscribe(u);
}, pn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: mn,
  createStores: gn,
  deriveStores: hn,
  initialise: wn
}, Symbol.toStringTag, { value: "Module" })), Et = (c) => {
  if (!c)
    return { rowId: void 0, field: void 0 };
  const t = c.split(Co), o = t.pop();
  return { rowId: t.join(Co), field: o };
}, gt = (c, t) => `${c}${Co}${t}`, Yt = (c) => {
  const t = c;
  return {
    x: t.clientX ?? t.touches?.[0]?.clientX,
    y: t.clientY ?? t.touches?.[0]?.clientY
  };
}, $n = () => `${Ko}${ds()}`, bn = (c) => c?.startsWith(Ko), _n = () => ({
  menu: Te({
    left: 0,
    top: 0,
    visible: !1,
    multiRowMode: !1,
    multiCellMode: !1
  })
}), Cn = (c) => {
  const {
    menu: t,
    focusedCellId: o,
    gridID: r,
    selectedRows: d,
    selectedRowCount: u,
    selectedCellMap: a,
    selectedCellCount: s
  } = c;
  return {
    menu: {
      ...t,
      actions: {
        open: (i, w) => {
          w.preventDefault(), w.stopPropagation();
          const S = document.getElementById(r)?.getElementsByClassName("grid-data-outer")?.[0];
          if (!S)
            return;
          const I = w.target.getBoundingClientRect(), _ = S.getBoundingClientRect();
          let g = !1;
          if (b(u) > 1) {
            const { rowId: v } = Et(i);
            v !== void 0 && b(d)[v] && (g = !0);
          }
          let h = !1;
          !g && b(s) > 1 && b(a)[i] && (h = !0), !g && !h && o.set(i), t.set({
            left: I.left - _.left + w.offsetX,
            top: I.top - _.top + w.offsetY,
            visible: !0,
            multiRowMode: g,
            multiCellMode: h
          });
        },
        close: () => {
          t.update((i) => ({
            ...i,
            visible: !1
          }));
        }
      }
    }
  };
}, yn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: Cn,
  createStores: _n
}, Symbol.toStringTag, { value: "Module" })), Rn = (c) => {
  const { scrolledRowCount: t, rows: o, visualRowCapacity: r } = c, d = ve(o, (s) => s.length, 0), u = ve(
    [t, d, r],
    ([s, n, l]) => Math.max(0, n - s - l)
  );
  ve(
    [u, d],
    ([s, n]) => s < 25 && n
  ).subscribe((s) => {
    s && o.actions.loadNextPage();
  });
}, Sn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  initialise: Rn
}, Symbol.toStringTag, { value: "Module" })), rs = {
  sourceColumn: null,
  targetColumn: null,
  insertAfter: !1,
  breakpoints: [],
  gridLeft: 0,
  width: 0,
  increment: 0
}, xn = () => {
  const c = Te(rs), t = ve(
    c,
    (o) => !!o.sourceColumn,
    !1
  );
  return {
    reorder: c,
    isReordering: t
  };
}, In = (c) => {
  const {
    reorder: t,
    columns: o,
    columnLookupMap: r,
    scrollableColumns: d,
    scroll: u,
    bounds: a,
    visibleColumns: s,
    datasource: n,
    stickyWidth: l,
    width: i,
    scrollLeft: w,
    maxScrollLeft: p
  } = c;
  let S = 0, I, _;
  const g = (M, E) => {
    const y = b(d), T = b(a), B = b(l), te = y.map((Z) => ({
      x: Z.__left - B,
      column: Z.name,
      insertAfter: !1
    })), j = y[y.length - 1];
    j && te.push({
      x: j.__left + j.width - B,
      column: j.name,
      insertAfter: !0
    }), t.set({
      sourceColumn: M,
      targetColumn: null,
      breakpoints: te,
      gridLeft: T.left,
      width: T.width
    }), document.addEventListener("mousemove", h), document.addEventListener("mouseup", f), document.addEventListener("touchmove", h), document.addEventListener("touchend", f), document.addEventListener("touchcancel", f), h(E);
  }, h = (M) => {
    const { x: E } = Yt(M);
    S = E, v();
    const y = b(w), T = b(p), B = b(t), te = Math.min(140, b(i) / 6), j = 16, Z = Math.max(0, B.gridLeft + B.width - E), le = Math.max(0, E - B.gridLeft);
    if (Z < te && y < T) {
      const ue = (te - Z) / te * j;
      t.update((ce) => ({ ...ce, increment: ue })), $();
    } else if (le < te && y > 0) {
      const ue = -1 * (te - le) / te * j;
      t.update((ce) => ({ ...ce, increment: ue })), $();
    } else
      k();
  }, v = () => {
    const M = b(t), E = b(w);
    let y, T = Number.MAX_SAFE_INTEGER;
    const B = S - M.gridLeft + E;
    M.breakpoints.forEach((te) => {
      const j = Math.abs(te.x - B);
      j < T && (T = j, y = te);
    }), y && (y.column !== M.targetColumn || y.insertAfter !== M.insertAfter) && t.update((te) => ({
      ...te,
      targetColumn: y.column,
      insertAfter: y.insertAfter
    }));
  }, $ = () => {
    _ || (_ = !0, I = setInterval(() => {
      const M = b(p), { increment: E } = b(t);
      u.update((y) => ({
        ...y,
        left: Math.max(0, Math.min(M, y.left + E))
      })), v();
    }, 10));
  }, k = () => {
    _ = !1, clearInterval(I);
  }, f = async () => {
    k(), document.removeEventListener("mousemove", h), document.removeEventListener("mouseup", f), document.removeEventListener("touchmove", h), document.removeEventListener("touchend", f), document.removeEventListener("touchcancel", f);
    const { sourceColumn: M, targetColumn: E, insertAfter: y } = b(t);
    t.set(rs), M !== E && await C({
      sourceColumn: M,
      targetColumn: E,
      insertAfter: y
    });
  }, C = async ({
    sourceColumn: M,
    targetColumn: E,
    insertAfter: y = !1
  }) => {
    const T = b(o);
    let B = T.findIndex((j) => j.name === M), te = T.findIndex((j) => j.name === E);
    y && te++, o.update((j) => {
      const Z = j.splice(B, 1);
      return --te < B && te++, j.toSpliced(te, 0, Z[0]);
    }), b(o).forEach((j, Z) => {
      const { related: le } = j, oe = { order: Z };
      le ? n.actions.addSubSchemaMutation(
        le.subField,
        le.field,
        oe
      ) : n.actions.addSchemaMutation(j.name, oe);
    }), await n.actions.saveSchemaMutations();
  };
  return {
    reorder: {
      ...t,
      actions: {
        startReordering: g,
        stopReordering: f,
        moveColumnLeft: async (M) => {
          const E = b(s), T = b(r)[M].__idx;
          await C({
            sourceColumn: M,
            targetColumn: E[T - 1]?.name
          });
        },
        moveColumnRight: async (M) => {
          const E = b(s), T = b(r)[M].__idx;
          T !== E.length - 1 && await C({
            sourceColumn: M,
            targetColumn: E[T + 1]?.name,
            insertAfter: !0
          });
        }
      }
    }
  };
}, kn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: In,
  createStores: xn
}, Symbol.toStringTag, { value: "Module" })), ls = {
  initialMouseX: null,
  initialWidth: null,
  column: null,
  width: 0,
  left: 0
}, Mn = () => {
  const c = Te(ls), t = ve(c, (o) => o.column != null, !1);
  return {
    resize: c,
    isResizing: t
  };
}, An = (c) => {
  const { resize: t, ui: o, datasource: r } = c, d = (n, l) => {
    const { x: i } = Yt(l);
    l.stopPropagation(), l.preventDefault(), o.actions.blur(), t.set({
      width: n.width,
      left: n.__left,
      initialWidth: n.width,
      initialMouseX: i,
      column: n.name,
      related: n.related
    }), document.addEventListener("mousemove", u), document.addEventListener("mouseup", a), document.addEventListener("touchmove", u), document.addEventListener("touchend", a), document.addEventListener("touchcancel", a);
  }, u = (n) => {
    const { initialMouseX: l, initialWidth: i, width: w, column: p, related: S } = b(t), { x: I } = Yt(n), _ = I - l, g = Math.round(Math.max(Xo, i + _));
    Math.abs(w - g) < 5 || (S ? r.actions.addSubSchemaMutation(S.subField, S.field, {
      width: w
    }) : r.actions.addSchemaMutation(p, { width: w }), t.update((h) => ({
      ...h,
      width: g
    })));
  }, a = async () => {
    const n = b(t);
    t.set(ls), document.removeEventListener("mousemove", u), document.removeEventListener("mouseup", a), document.removeEventListener("touchmove", u), document.removeEventListener("touchend", a), document.removeEventListener("touchcancel", a), n.width !== n.initialWidth && await r.actions.saveSchemaMutations();
  };
  return {
    resize: {
      ...t,
      actions: {
        startResizing: d,
        resetSize: async (n) => {
          r.actions.addSchemaMutation(n.name, {
            width: Go
          }), await r.actions.saveSchemaMutations();
        }
      }
    }
  };
}, Ln = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: An,
  createStores: Mn
}, Symbol.toStringTag, { value: "Module" })), Pn = ({
  remainingRowCount: c,
  hasNextPage: t
}) => c === 0 && t, En = () => {
  const c = Te([]), t = Te(!1), o = Te(!1), r = Te(!1), d = Te({}), u = Te({}), a = Te(!1), s = Te(null), n = Te(!1), l = Te(null);
  let i = !1;
  return t.subscribe((w) => {
    w ? i = !0 : i && o.set(!0);
  }), {
    rows: c,
    fetch: l,
    loaded: o,
    refreshing: r,
    loading: t,
    rowChangeCache: d,
    inProgressChanges: u,
    hasNextPage: a,
    error: s,
    definitionMissing: n
  };
}, Dn = (c) => {
  const { rows: t, enrichedSchema: o } = c, r = ve(
    [t, o],
    ([a, s]) => {
      const n = Object.values(s || {}), l = n.filter((w) => w.related), i = n.filter((w) => w.format);
      return a.map((w, p) => {
        const S = l.reduce(
          (_, g) => {
            const h = s[g.related.field];
            return _[g.name] = ms(
              w,
              { ...g, related: g.related },
              h
            ), _;
          },
          {}
        ), I = i.reduce(
          (_, g) => (_[g.name] = g.format(w), _),
          {}
        );
        return {
          ...w,
          ...S,
          __formatted: I,
          __idx: p
        };
      });
    }
  ), d = ve(r, (a) => {
    let s = {};
    for (let n = 0; n < a.length; n++)
      s[a[n]._id] = a[n];
    return s;
  }), u = ve(t, (a) => a.length);
  return {
    rows: {
      ...t,
      subscribe: r.subscribe
    },
    rowLookupMap: d,
    rowCount: u
  };
}, Tn = (c) => {
  const {
    rows: t,
    rowLookupMap: o,
    definition: r,
    allFilters: d,
    loading: u,
    sort: a,
    datasource: s,
    API: n,
    scroll: l,
    validation: i,
    focusedCellId: w,
    columns: p,
    rowChangeCache: S,
    inProgressChanges: I,
    hasNextPage: _,
    error: g,
    definitionMissing: h,
    notifications: v,
    fetch: $,
    hasBudibaseIdentifiers: k,
    refreshing: f,
    columnLookupMap: C
  } = c, L = Te(!1);
  let x = {}, M = null, E = null;
  s.subscribe(async (A) => {
    if (M?.(), M = null, $.set(null), L.set(!1), u.set(!0), S.set({}), !s.actions.isDatasourceValid(A)) {
      g.set("Datasource is invalid");
      return;
    }
    await Zt();
    const D = b(d), Y = b(a).map((G) => ({
      field: G.column,
      order: G.order
    })), W = us({
      API: n,
      datasource: A,
      options: {
        filter: D,
        sorts: Y,
        limit: gs,
        paginate: !0,
        // Disable client side limiting, so that for queries and custom data
        // sources we don't impose fake row limits. We want all the data.
        clientSideLimiting: !1
      }
    });
    M = W.subscribe(async (G) => {
      if (G.error) {
        (G.error.status === 401 || G.error.status === 403) && fs.set({
          text: "Session not authenticated",
          variant: "session-not-authenticated",
          action: {
            label: "Log in",
            onClick: () => vs()
          }
        });
        let ie = "An unknown error occurred";
        G.error.status === 403 ? ie = "You don't have access to this data" : G.error.status === 404 && G.error.url && G.error.url.includes("/api/tables/") || G.error.url.includes("/api/v2/views/") ? (h.set(!0), ie = G.error.message) : G.error.message && (ie = G.error.message), g.set(ie);
      } else if (G.loaded && !G.loading) {
        g.set(null), _.set(G.hasNextPage);
        const ie = b(L), $e = G.resetKey !== E, se = E;
        E = G.resetKey, !ie && se && (t.set([]), await Zt()), (!ie || $e) && r.set(G.definition ?? null), ie ? $e && l.update((Q) => ({ ...Q, top: 0 })) : (L.set(!0), l.set({ top: 0, left: 0 })), pe(G.rows, $e), u.set(!1);
      }
      f.set(G.loading);
    }), $.set(W);
  });
  const y = (A, D) => {
    let V;
    if (typeof D == "string" ? V = D : typeof D?.message == "string" && (V = D.message), typeof D != "string" && !D?.json?.validationErrors && V) {
      const { field: Y } = Et(b(w));
      Y && (D = {
        json: {
          validationErrors: {
            [Y]: D.message
          }
        }
      });
    }
    if (typeof D != "string" && D?.json?.validationErrors) {
      const Y = Object.keys(D.json.validationErrors), W = b(p);
      let F = [], G = [];
      for (let $e of Y)
        s.actions.canUseColumn($e) ? F.push($e) : G.push($e);
      const { json: ie } = D;
      for (let $e of F) {
        let se = ie.validationErrors[$e];
        Array.isArray(se) && (se = se[0]), (typeof se != "string" || !se.length) && (D = "Something went wrong"), i.actions.setError(
          gt(A, $e),
          hs(se)
        );
        const Q = W.findIndex((ee) => ee.name === $e);
        Q !== -1 && !W[Q].visible && p.update((ee) => (ee[Q].visible = !0, ee.slice()));
      }
      for (let $e of G)
        b(v).error(`${$e} is required but is missing`);
    } else
      b(v).error(V || "An unknown error occurred");
  }, T = async ({
    row: A,
    idx: D,
    bubble: V = !1,
    notify: Y = !0
  }) => {
    try {
      const W = await s.actions.addRow(A);
      return D != null ? (x[W._id] = !0, t.update((F) => (F.splice(D, 0, W), F.slice()))) : pe([W]), Y && b(v).success("Row created successfully"), W;
    } catch (W) {
      if (V)
        throw W;
      y(Mt, W), i.actions.focusFirstRowError(Mt);
    }
  }, B = async (A) => {
    let D = J(A);
    delete D._id, delete D._rev;
    try {
      const V = await T({
        row: D,
        idx: A.__idx + 1,
        bubble: !0,
        notify: !1
      });
      return b(v).success("Duplicated 1 row"), V;
    } catch (V) {
      y(A._id, V), i.actions.focusFirstRowError(A._id);
    }
  }, te = async (A, D) => {
    const V = b(o), Y = A.map((se) => V[se._id]?.__idx), W = Math.max(...Y), F = A.length, G = A.map((se) => {
      let Q = J(se);
      return delete Q._id, delete Q._rev, Q;
    });
    let ie = [], $e = 0;
    for (let se = 0; se < F; se++) {
      try {
        const Q = await s.actions.addRow(G[se]);
        ie.push(Q), x[Q._id] = !0, await oo(50);
      } catch (Q) {
        $e++, console.error("Duplicating row failed", Q);
      }
      D?.((se + 1) / F);
    }
    return ie.length && t.update((se) => se.toSpliced(W + 1, 0, ...ie)), $e ? b(v).error(`Failed to duplicate ${$e} of ${F} rows`) : ie.length && b(v).success(`Duplicated ${ie.length} rows`), ie;
  }, j = (A, D) => {
    const V = b(t), W = b(o)[A]?.__idx;
    D ? W != null ? t.update((F) => (F[W] = { ...D }, F)) : pe([D]) : W != null && K([V[W]]);
  }, Z = async (A) => {
    try {
      const D = await s.actions.getRow(A);
      j(A, D);
    } catch {
    }
  }, le = async () => {
    await b($)?.getInitialData();
  }, oe = (A, D) => {
    const V = Object.keys(D || {});
    return !A || !V.length ? !1 : V.some((Y) => A[Y] !== D[Y]);
  }, ue = (A, D) => {
    const V = b(o), Y = b(C), W = V[A];
    for (let F of Object.keys(D || {})) {
      const G = Y[F]?.schema?.type;
      (G === $t.STRING || G == $t.LONGFORM) && D[F] != null && typeof D[F] != "string" && (D[F] = JSON.stringify(D[F]));
    }
    return !W || !oe(W, D) ? !1 : (S.update((F) => ({
      ...F,
      [A]: {
        ...F[A],
        ...D
      }
    })), !0);
  }, ce = async ({
    rowId: A,
    changes: D = null,
    updateState: V = !0,
    handleErrors: Y = !0
  }) => {
    const F = b(o)[A];
    if (F == null)
      return;
    let G;
    try {
      I.update((Q) => ({
        ...Q,
        [A]: (Q[A] || 0) + 1
      }));
      const ie = b(S)[A], $e = { ...J(F), ...ie, ...D };
      G = await s.actions.updateRow($e), G?._id ? V && t.update((Q) => (Q[F.__idx] = G, Q.slice())) : G?.id && await Z(G.id);
      const se = b(S)[A];
      S.update((Q) => (Object.keys(ie || {}).forEach((ee) => {
        ie[ee] === se?.[ee] && delete Q[A][ee];
      }), Q));
    } catch (ie) {
      Y && (y(A, ie), i.actions.focusFirstRowError(A));
    }
    return I.update((ie) => ({
      ...ie,
      [A]: (ie[A] || 1) - 1
    })), G;
  }, xe = async ({
    rowId: A,
    column: D,
    value: V,
    apply: Y = !0
  }) => {
    ue(A, { [D]: V }) && Y && await ce({ rowId: A });
  }, _e = async (A, D) => {
    const V = Object.keys(A || {}), Y = V.length;
    if (!Y)
      return;
    const W = b(C);
    let F = [], G = 0;
    for (let ie = 0; ie < Y; ie++) {
      const $e = V[ie];
      let se = A[$e] || {};
      for (let Q of Object.keys(se)) {
        const ee = W[Q];
        p.actions.isReadonly(ee) && delete se[Q];
      }
      if (!Object.keys(se).length) {
        D?.((ie + 1) / Y);
        continue;
      }
      try {
        const Q = await ce({
          rowId: $e,
          changes: A[$e],
          updateState: !1,
          handleErrors: !1
        });
        Q ? F.push(Q) : G++, await oo(50);
      } catch (Q) {
        G++, console.error("Failed to update row", Q);
      }
      D?.((ie + 1) / Y);
    }
    if (F.length) {
      const ie = b(o);
      t.update(($e) => {
        for (let se of F) {
          const Q = ie[se._id].__idx;
          $e[Q] = se;
        }
        return $e.slice();
      });
    }
    if (G) {
      const ie = `row${Y === 1 ? "" : "s"}`;
      b(v).error(`Failed to update ${G} of ${Y} ${ie}`);
    } else if (F.length) {
      const ie = `row${F.length === 1 ? "" : "s"}`;
      b(v).success(`Updated ${F.length} ${ie}`);
    }
  }, we = async (A) => {
    A?.length && (A.forEach((D) => delete D.__idx), await s.actions.deleteRows(A), K(A), Pn({
      remainingRowCount: b(t).length,
      hasNextPage: b(_)
    }) && await le());
  }, pe = (A, D) => {
    D && (x = {});
    let V = [], Y;
    const W = b(k);
    for (let F = 0; F < A.length; F++)
      Y = A[F], !W && !Y._id?.length && (Y._id = $n()), x[Y._id] || (x[Y._id] = !0, V.push(Y));
    D ? t.set(V) : V.length && t.update((F) => [...F, ...V]);
  }, K = (A) => {
    const D = A.map((V) => V._id);
    t.update((V) => V.filter((Y) => !D.includes(Y._id)));
  }, ae = () => {
    b($)?.nextPage();
  }, J = (A) => {
    let D = { ...A };
    return delete D.__idx, delete D.__metadata, delete D.__formatted, !b(k) && bn(D._id) && delete D._id, D;
  };
  return {
    rows: {
      ...t,
      actions: {
        addRow: T,
        duplicateRow: B,
        bulkDuplicate: te,
        updateValue: xe,
        applyRowChanges: ce,
        deleteRows: we,
        loadNextPage: ae,
        refreshRow: Z,
        replaceRow: j,
        refreshData: le,
        cleanRow: J,
        bulkUpdate: _e
      }
    }
  };
}, On = (c) => {
  const {
    rowChangeCache: t,
    inProgressChanges: o,
    previousFocusedRowId: r,
    previousFocusedCellId: d,
    rows: u,
    validation: a
  } = c;
  r.subscribe((s) => {
    s && !b(o)[s] && Object.keys(b(t)[s] || {}).length && t.update((n) => (delete n[s], n));
  }), d.subscribe(async (s) => {
    if (!s)
      return;
    let { rowId: n, field: l } = Et(s);
    n = n, l = l;
    const i = l in (b(t)[n] || {}), w = a.actions.rowHasErrors(n), p = b(o)[n];
    n && !w && i && !p && await u.actions.applyRowChanges({ rowId: n });
  });
}, zn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: Tn,
  createStores: En,
  deriveStores: Dn,
  initialise: On
}, Symbol.toStringTag, { value: "Module" })), Nn = () => {
  const c = Te({
    left: 0,
    top: 0
  }), t = ve(c, (r) => Math.round(r.top)), o = ve(c, (r) => Math.round(r.left));
  return {
    scroll: c,
    scrollTop: t,
    scrollLeft: o
  };
}, Fn = (c) => {
  const {
    rows: t,
    visibleColumns: o,
    displayColumn: r,
    rowHeight: d,
    width: u,
    height: a,
    buttonColumnWidth: s,
    config: n
  } = c, l = ve(r, (h) => (h?.width || 0) + Qt), i = ve(
    [o, s],
    ([h, v]) => {
      let $ = Qt + Math.max(v, ws);
      return h.forEach((k) => {
        $ += k.width;
      }), $;
    }
  ), w = ve(
    [u, l],
    ([h, v]) => h + v
  ), p = ve(
    [i, w],
    ([h, v]) => Math.round(Math.max(h - v, 0))
  ), S = ve(
    [i, w],
    ([h, v]) => h > v
  ), I = ve(
    [t, d, S, n],
    ([h, v, $, k]) => {
      let f = h.length * v + Yo;
      return $ && (f += Gt * 3), k.canAddRows && (f += v), f;
    }
  ), _ = ve(
    [a, I],
    ([h, v]) => Math.round(Math.max(v - h, 0))
  ), g = ve(
    [I, a],
    ([h, v]) => h > v
  );
  return {
    stickyWidth: l,
    contentHeight: I,
    contentWidth: i,
    screenWidth: w,
    maxScrollTop: _,
    maxScrollLeft: p,
    showHScrollbar: S,
    showVScrollbar: g
  };
}, Hn = (c) => {
  const {
    focusedCellId: t,
    focusedRow: o,
    scroll: r,
    bounds: d,
    rowHeight: u,
    stickyWidth: a,
    scrollTop: s,
    maxScrollTop: n,
    scrollLeft: l,
    maxScrollLeft: i,
    buttonColumnWidth: w,
    columnLookupMap: p
  } = c, S = ve(
    [s, n],
    ([_, g]) => _ > g,
    !1
  ), I = ve(
    [l, i],
    ([_, g]) => _ > g,
    !1
  );
  S.subscribe((_) => {
    _ && r.update((g) => ({
      ...g,
      top: b(n)
    }));
  }), I.subscribe((_) => {
    _ && r.update((g) => ({
      ...g,
      left: b(i)
    }));
  }), t.subscribe(async (_) => {
    await Zt();
    const g = b(o), h = b(r), v = b(d), $ = b(u);
    if (g) {
      const x = g.__idx * $, M = h.top + v.height - $ - ao;
      let E = x - M;
      if (E > 0)
        r.update((y) => ({
          ...y,
          top: y.top + E
        }));
      else {
        const y = h.top - x + ao;
        y > 0 && r.update((T) => ({
          ...T,
          top: Math.max(0, T.top - y)
        }));
      }
    }
    const { field: k } = Et(_), f = b(p)[k];
    if (!f || f.primaryDisplay)
      return;
    const C = b(a);
    let L = h.left - f.__left + ao + C;
    if (L > 0)
      r.update((x) => ({
        ...x,
        left: Math.max(0, x.left - L)
      }));
    else {
      const x = b(w), M = f.__left + f.width, E = v.width + h.left - ao - x;
      L = M - E - C, L > 0 && r.update((y) => ({
        ...y,
        left: y.left + L
      }));
    }
  });
}, jn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createStores: Nn,
  deriveStores: Fn,
  initialise: Hn
}, Symbol.toStringTag, { value: "Module" })), Bn = (c) => {
  const { props: t } = c, o = Te(null), r = Te(null), d = Te({}), u = Te(null), a = Te(b(t).fixedRowHeight || qt), s = Te(null), n = Te(null), l = Te(!1), i = Te(!1), w = Te(!1), p = Te(0), S = Te({
    active: !1,
    sourceCellId: null,
    targetCellId: null
  });
  return {
    focusedCellId: o,
    focusedCellAPI: r,
    previousFocusedRowId: s,
    previousFocusedCellId: n,
    hoveredRowId: u,
    rowHeight: a,
    gridFocused: l,
    keyboardBlocked: i,
    isDragging: w,
    buttonColumnWidth: p,
    selectedRows: d,
    cellSelection: S
  };
}, Vn = (c) => {
  const {
    focusedCellId: t,
    rows: o,
    rowLookupMap: r,
    rowHeight: d,
    width: u,
    selectedRows: a,
    cellSelection: s,
    columnLookupMap: n,
    visibleColumns: l
  } = c, i = ve(t, ($) => Et($).rowId ?? null), w = ve(
    [i, r],
    ([$, k]) => {
      if ($ !== null)
        return $ === Mt ? { _id: Mt } : k[$];
    }
  ), p = ve(d, ($) => $ >= ps ? 3 : $ >= $s ? 2 : 1), S = ve(u, ($) => $ < 600), I = ve(a, ($) => Object.keys($).length), _ = ve(s, ($) => $.active), g = ve(
    [s, r, n],
    ([$, k, f]) => {
      const { sourceCellId: C, targetCellId: L } = $;
      if (!C || !L || C === L)
        return [];
      const x = b(o), M = b(l), E = Et(C), y = Et(L);
      if (E.rowId === Mt)
        return [];
      const T = k[E.rowId]?.__idx, B = k[y.rowId]?.__idx;
      if (T == null || B == null)
        return [];
      const te = Math.min(T, B);
      let j = Math.max(T, B);
      j = Math.min(j, te + 49);
      const Z = f[E.field].__idx || 0, le = f[y.field].__idx || 0, oe = Math.min(Z, le), ue = Math.max(Z, le);
      let ce = [], xe, _e;
      for (let we = te; we <= j; we++) {
        let pe = [];
        for (let K = oe; K <= ue; K++)
          xe = x[we]._id, _e = M[K].name, pe.push(gt(xe, _e));
        ce.push(pe);
      }
      return ce;
    }
  ), h = ve(g, ($) => {
    let k = {};
    for (let f of $)
      for (let C of f)
        k[C] = !0;
    return k;
  }), v = ve(h, ($) => Object.keys($).length);
  return {
    focusedRowId: i,
    focusedRow: w,
    contentLines: p,
    compact: S,
    selectedRowCount: I,
    isSelectingCells: _,
    selectedCells: g,
    selectedCellMap: h,
    selectedCellCount: v
  };
}, Un = (c) => {
  const {
    focusedCellId: t,
    hoveredRowId: o,
    selectedRows: r,
    rowLookupMap: d,
    rows: u,
    selectedRowCount: a,
    cellSelection: s,
    selectedCells: n
  } = c;
  let l = null;
  const i = () => {
    t.set(null), o.set(null), h();
  }, w = (v) => {
    r.update(($) => {
      let k = {
        ...$,
        [v]: !$[v]
      };
      return k[v] ? l = b(d)[v].__idx : delete k[v], k;
    });
  }, p = (v) => {
    if (!b(a)) {
      w(v);
      return;
    }
    if (l == null)
      return;
    const $ = b(d)[v].__idx;
    if (l === $)
      return;
    const k = Math.min(l, $), f = Math.max(l, $), C = b(u);
    r.update((L) => {
      for (let x = k; x <= f; x++)
        L[C[x]._id] = !0;
      return L;
    });
  }, S = (v) => {
    s.set({
      active: !0,
      sourceCellId: v,
      targetCellId: v
    });
  }, I = (v) => {
    s.update(($) => ({
      ...$,
      targetCellId: v
    }));
  }, _ = () => {
    s.update((v) => ({
      ...v,
      active: !1
    }));
  }, g = (v, $) => {
    s.set({
      active: !1,
      sourceCellId: v,
      targetCellId: $
    });
  }, h = () => {
    s.set({
      active: !1,
      sourceCellId: null,
      targetCellId: null
    });
  };
  return {
    ui: {
      actions: {
        blur: i
      }
    },
    selectedRows: {
      ...r,
      actions: {
        toggleRow: w,
        bulkSelectRows: p
      }
    },
    selectedCells: {
      ...n,
      actions: {
        startSelecting: S,
        updateTarget: I,
        stopSelecting: _,
        selectRange: g,
        clear: h
      }
    }
  };
}, qn = (c) => {
  const {
    focusedRowId: t,
    previousFocusedRowId: o,
    previousFocusedCellId: r,
    rowLookupMap: d,
    focusedCellId: u,
    selectedRows: a,
    hoveredRowId: s,
    definition: n,
    rowHeight: l,
    fixedRowHeight: i,
    selectedRowCount: w,
    menu: p,
    selectedCellCount: S,
    selectedCells: I,
    cellSelection: _
  } = c;
  d.subscribe(async (v) => {
    await Zt();
    const $ = b(t), k = b(a), f = b(s), C = (x) => v[x] != null;
    $ && !C($) && u.set(null), f && !C(f) && s.set(null);
    const L = Object.keys(k);
    if (L.length) {
      let x = { ...k }, M = !1;
      for (let E = 0; E < L.length; E++)
        C(L[E]) || (delete x[L[E]], M = !0);
      M && a.set(x);
    }
  });
  let g = null;
  t.subscribe((v) => {
    o.set(g), g = v;
  });
  let h = null;
  u.subscribe((v) => {
    r.set(h), h = v, v && b(s) && s.set(null), v && b(w) && a.set({}), v && b(S) && I.actions.clear(), p.actions.close();
  }), n.subscribe((v) => {
    b(i) || l.set(v?.rowHeight || qt);
  }), i.subscribe((v) => {
    v ? l.set(v) : l.set(b(n)?.rowHeight || qt);
  }), w.subscribe((v) => {
    v && (b(u) && u.set(null), b(S) && I.actions.clear());
  }), S.subscribe((v) => {
    v && b(w) && a.set({});
  }), _.subscribe(async ({ sourceCellId: v, targetCellId: $ }) => {
    v && v !== $ && b(u) !== v && u.set(v);
  });
}, Wn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: Un,
  createStores: Bn,
  deriveStores: Vn,
  initialise: qn
}, Symbol.toStringTag, { value: "Module" })), Gn = () => {
  const c = Te([]), t = ve(c, (o) => o.map((r) => ({
    ...r,
    color: _s(r),
    label: bs(r)
  })));
  return {
    users: {
      ...c,
      subscribe: t.subscribe
    }
  };
}, Kn = (c) => {
  const { users: t, focusedCellId: o } = c;
  return {
    userCellMap: ve(
      [t, o],
      ([d, u]) => {
        let a = {};
        return d.forEach((s) => {
          const n = s.gridMetadata?.focusedCellId;
          n && n !== u && (a[n] = s);
        }), a;
      }
    )
  };
}, Xn = (c) => {
  const { users: t } = c;
  return {
    users: {
      ...t,
      actions: {
        updateUser: (d) => {
          const u = b(t);
          u.some((a) => a.sessionId === d.sessionId) ? t.update((a) => {
            const s = a.findIndex((n) => n.sessionId === d.sessionId);
            return a[s] = d, a.slice();
          }) : t.set([...u, d]);
        },
        removeUser: (d) => {
          t.update((u) => u.filter((a) => a.sessionId !== d));
        }
      }
    }
  };
}, Yn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: Xn,
  createStores: Gn,
  deriveStores: Kn
}, Symbol.toStringTag, { value: "Module" })), Jn = () => ({
  validation: Te({})
}), Qn = (c) => {
  const { validation: t } = c;
  return {
    validationRowLookupMap: ve(t, (r) => {
      const d = {};
      return Object.entries(r).forEach(([u, a]) => {
        if (a) {
          const { rowId: s } = Et(u);
          s !== void 0 && (d[s] || (d[s] = []), d[s].push(u));
        }
      }), d;
    })
  };
}, Zn = (c) => {
  const { validation: t, focusedCellId: o, validationRowLookupMap: r } = c;
  return {
    validation: {
      ...t,
      actions: {
        setError: (s, n) => {
          s && t.update((l) => ({
            ...l,
            [s]: n
          }));
        },
        rowHasErrors: (s) => b(r)[s]?.length > 0,
        focusFirstRowError: (s) => {
          const l = b(r)[s]?.[0];
          l && o.set(l);
        }
      }
    }
  };
}, er = (c) => {
  const { validation: t, previousFocusedRowId: o, validationRowLookupMap: r } = c;
  o.subscribe((d) => {
    if (d) {
      const u = b(r)[d];
      u?.length && t.update((a) => {
        for (let s of u)
          delete a[s];
        return a;
      });
    }
  });
}, tr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: Zn,
  createStores: Jn,
  deriveStores: Qn,
  initialise: er
}, Symbol.toStringTag, { value: "Module" })), or = (c) => {
  const {
    rowHeight: t,
    scrollableColumns: o,
    rows: r,
    scrollTop: d,
    scrollLeft: u,
    width: a,
    height: s,
    rowChangeCache: n,
    metadata: l
  } = c, i = ve(
    [d, t],
    ([_, g]) => Math.floor(_ / g)
  ), w = ve(
    [s, t],
    ([_, g]) => Math.ceil(_ / g) + 1
  ), p = ve(
    [r, i, w, n, l],
    ([
      _,
      g,
      h,
      v,
      $
    ]) => _.slice(g, g + h).map((k) => ({
      ...k,
      ...v[k._id],
      __metadata: $[k._id]
    }))
  ), S = ve(u, (_) => {
    const g = Xo;
    return Math.round(_ / g) * g;
  }), I = ve(
    [o, S, a],
    ([_, g, h]) => {
      if (!_.length)
        return {};
      let v = 0, $ = _[0].width;
      for (; $ < g && v < _.length - 1; )
        v++, $ += _[v].width;
      let k = v + 1, f = $;
      for (; f < h + g && k < _.length; )
        f += _[k].width, k++;
      let C = {};
      return _.slice(Math.max(0, v), k).forEach((L) => {
        C[L.name] = !0;
      }), C;
    }
  );
  return {
    scrolledRowCount: i,
    visualRowCapacity: w,
    renderedRows: p,
    columnRenderMap: I
  };
}, sr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  deriveStores: or
}, Symbol.toStringTag, { value: "Module" })), nr = (c) => {
  let t;
  if (c?.externalClipboard?.clipboard) {
    const r = c.externalClipboard.clipboard.get();
    r.multiCellCopy ? t = {
      value: r.value,
      multiCellCopy: !0
    } : t = {
      value: r.value,
      multiCellCopy: !1
    };
  } else
    t = {
      value: void 0,
      multiCellCopy: !1
    };
  return {
    clipboard: Te(t)
  };
}, rr = (c) => {
  const {
    clipboard: t,
    focusedCellAPI: o,
    selectedCellCount: r,
    config: d,
    focusedRowId: u,
    props: a
  } = c, s = ve(o, (l) => l != null), n = ve(
    [t, o, r, d, u, a],
    ([
      l,
      i,
      w,
      p,
      S,
      I
    ]) => {
      let _ = l.value != null;
      if (!_ && I.externalClipboard?.clipboard && (_ = I.externalClipboard.clipboard.get().value != null), !_ || !p.canEditRows || !i || S === Mt)
        return !1;
      const g = w > 1;
      return !(!l.multiCellCopy && !g && i.isReadonly());
    }
  );
  return {
    copyAllowed: s,
    pasteAllowed: n
  };
}, lr = (c) => {
  const {
    clipboard: t,
    focusedCellAPI: o,
    copyAllowed: r,
    pasteAllowed: d,
    selectedCells: u,
    selectedCellCount: a,
    rowLookupMap: s,
    rowChangeCache: n,
    rows: l,
    focusedCellId: i,
    columnLookupMap: w,
    visibleColumns: p,
    props: S
  } = c, I = () => {
    if (!b(r))
      return;
    const h = b(u), v = b(o), k = b(a) > 1;
    if (k) {
      const f = b(s), C = b(n), L = [];
      for (const M of h) {
        const E = [];
        for (const y of M) {
          const { rowId: T = "", field: B = "" } = Et(y), te = {
            ...f[T],
            ...C[T]
          };
          E.push(te[B]);
        }
        L.push(E);
      }
      t.set({
        value: L,
        multiCellCopy: !0
      });
      const { externalClipboard: x } = b(S);
      x?.onCopy && x.onCopy({
        value: L,
        multiCellCopy: !0,
        tableId: x.tableId,
        viewId: x.viewId
      });
    } else {
      const f = v?.getValue();
      t.set({
        value: f,
        multiCellCopy: k
      });
      const { externalClipboard: C } = b(S);
      C?.onCopy && C.onCopy({
        value: f,
        multiCellCopy: !1,
        tableId: C.tableId,
        viewId: C.viewId
      });
      let L = "";
      f != null && f !== "" && (L = typeof f == "object" ? JSON.stringify(f) : f), Jo(L);
    }
  }, _ = async (h) => {
    if (!b(d))
      return;
    const { externalClipboard: v } = b(S);
    let $ = b(t);
    if (v?.clipboard) {
      const L = v.clipboard.get();
      L.value !== void 0 && (L.multiCellCopy ? $ = {
        value: L.value,
        multiCellCopy: !0
      } : $ = {
        value: L.value,
        multiCellCopy: !1
      });
    }
    const { value: k, multiCellCopy: f } = $, C = b(a) > 1;
    if (f)
      if (C) {
        let L = k;
        const x = b(u), M = x.length, E = x[0].length, y = k.length, T = k[0].length;
        if (M > y && E === T) {
          L = [];
          for (let B = 0; B < M; B++)
            L.push(k[B % y]);
        }
        await g(L, h);
      } else {
        const L = b(i), { rowId: x, field: M } = Et(L), E = b(s), y = b(w), T = E[x].__idx, B = y[M].__idx || 0, te = b(l), j = b(p), Z = j.length, le = te.length, oe = k.length, ue = k[0].length, ce = Math.min(oe, le - T) - 1, xe = Math.min(ue, Z - B) - 1, _e = te[T + ce]._id, we = j[B + xe].name, pe = gt(_e, we);
        pe === L ? b(o)?.setValue(k[0][0]) : (u.actions.selectRange(L, pe), await g(k, h));
      }
    else if (C) {
      const L = b(u).map((x) => x.map(() => k));
      await g(L, h);
    } else
      b(o)?.setValue(k ?? null);
  }, g = async (h, v) => {
    const $ = b(u), k = Math.min(h.length, $.length), f = Math.min(h[0].length, $[0].length);
    let C = {};
    for (let L = 0; L < k; L++)
      for (let x = 0; x < f; x++) {
        const M = $[L][x];
        let { rowId: E, field: y } = Et(M);
        E = E, y = y, C[E] || (C[E] = {}), C[E][y] = h[L][x];
      }
    await l.actions.bulkUpdate(C, v);
  };
  return {
    clipboard: {
      ...t,
      actions: {
        copy: I,
        paste: _
      }
    }
  };
}, ar = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: lr,
  createStores: nr,
  deriveStores: rr
}, Symbol.toStringTag, { value: "Module" })), ir = (c) => {
  const { props: t } = c, o = (w) => Cs(t, (p) => p[w]), r = o("datasource"), d = o("initialSortColumn"), u = o("initialSortOrder"), a = o("initialFilter"), s = o("fixedRowHeight"), n = o("schemaOverrides"), l = o("notifySuccess"), i = o("notifyError");
  return {
    datasource: r,
    initialSortColumn: d,
    initialSortOrder: u,
    initialFilter: a,
    fixedRowHeight: s,
    schemaOverrides: n,
    notifySuccess: l,
    notifyError: i
  };
}, cr = (c) => {
  const { props: t, definition: o, hasNonAutoColumn: r } = c;
  return {
    config: ve(
      [t, o, r],
      ([u, a, s]) => {
        let n = { ...u, canSelectRows: !1 };
        const l = u.datasource?.type;
        return l === "viewV2" && (n.canEditColumns = !1, a?.type === Qo.CALCULATION && (n.canAddRows = !1, n.canEditRows = !1, n.canDeleteRows = !1, n.canExpandRows = !1)), s || (n.canAddRows = !1), l && !["table", "viewV2"].includes(l) && (n.canAddRows = !1, n.canEditRows = !1, n.canDeleteRows = !1, n.canExpandRows = !1, n.canSaveSchema = !1, n.canEditColumns = !1), n.canSelectRows = u.canSelectRows !== !1, n;
      }
    )
  };
}, dr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createStores: ir,
  deriveStores: cr
}, Symbol.toStringTag, { value: "Module" })), ur = (c) => {
  const { props: t } = c, o = b(t);
  return {
    sort: to(
      o.initialSortColumn ? [
        {
          column: o.initialSortColumn,
          order: o.initialSortOrder || St.ASCENDING
        }
      ] : []
    )
  };
}, fr = (c) => {
  const { sort: t, initialSortColumn: o, initialSortOrder: r, schema: d } = c;
  o.subscribe((a) => {
    t.set(
      a ? [
        {
          column: a,
          order: b(r) || St.ASCENDING
        }
      ] : []
    );
  }), r.subscribe((a) => {
    t.update((s) => s.length ? [
      {
        ...s[0],
        order: a || St.ASCENDING
      },
      ...s.slice(1)
    ] : s);
  }), ve([t, d], ([a, s]) => s ? a.filter((n) => s[n.column] != null) : a).subscribe((a) => {
    const s = b(t);
    JSON.stringify(a) !== JSON.stringify(s) && t.set(a);
  });
}, vr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createStores: ur,
  initialise: fr
}, Symbol.toStringTag, { value: "Module" })), gr = (c) => {
  const { props: t } = c, o = to(b(t).initialFilter ?? void 0), r = to([]);
  return {
    filter: o,
    inlineFilters: r
  };
}, hr = (c) => {
  const { filter: t, inlineFilters: o } = c;
  return {
    allFilters: ve(
      [t, o],
      ([d, u]) => {
        if (!u?.length)
          return d;
        const a = {
          logicalOperator: yo.ALL,
          groups: [
            {
              logicalOperator: yo.ALL,
              filters: u
            }
          ]
        };
        return d?.groups?.length && (a.groups = [...a.groups, ...d.groups]), a;
      }
    )
  };
}, mr = (c) => {
  const { filter: t, inlineFilters: o } = c;
  return {
    filter: {
      ...t,
      actions: {
        addInlineFilter: (d, u) => {
          const a = `inline-${d.name}`, s = d.schema.type, n = {
            field: d.name,
            id: a,
            operator: $o.STRING,
            valueType: "value",
            type: s,
            value: u
          };
          s === $t.NUMBER ? (n.value = parseFloat(u), n.operator = $o.EQUAL) : s === $t.BIGINT ? n.operator = $o.EQUAL : s === $t.ARRAY && (n.operator = ys.CONTAINS), o.update((l) => (l = l?.filter((i) => i.id !== a), u && l.push(n), l));
        }
      }
    }
  };
}, wr = (c) => {
  const { filter: t, initialFilter: o } = c;
  o.subscribe(
    (r) => t.set(r ?? void 0)
  );
}, pr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: mr,
  createStores: gr,
  deriveStores: hr,
  initialise: wr
}, Symbol.toStringTag, { value: "Module" })), $r = (c) => {
  const { notifySuccess: t, notifyError: o } = c;
  return {
    notifications: ve(
      [t, o],
      ([d, u]) => ({
        success: d || ho.success,
        error: u || ho.error
      })
    )
  };
}, br = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createStores: $r
}, Symbol.toStringTag, { value: "Module" })), _r = () => {
  const c = to(null), t = to({}), o = to({});
  return {
    definition: c,
    schemaMutations: t,
    subSchemaMutations: o
  };
}, Cr = (c) => {
  const {
    API: t,
    definition: o,
    schemaOverrides: r,
    datasource: d,
    schemaMutations: u,
    subSchemaMutations: a
  } = c, s = ve(o, (i) => {
    const w = xs({
      API: t,
      datasource: b(d),
      definition: i ?? void 0
    });
    return w ? (Object.keys(w).forEach((p) => {
      typeof w[p] != "object" && (w[p] = { name: p, type: w[p] });
    }), w) : null;
  }), n = ve(
    [s, r, u, a],
    ([i, w, p, S]) => {
      if (!i)
        return null;
      const I = Is(i), _ = {};
      return Object.keys(I || {}).forEach((g) => {
        if (_[g] = {
          ...I?.[g],
          ...w?.[g],
          ...p[g]
        }, S[g]) {
          _[g].columns ??= {};
          for (const h of Object.keys(S[g])) {
            const v = S[g][h];
            _[g].columns[h] = {
              ..._[g].columns[h],
              ...v
            };
          }
        }
      }), _;
    }
  ), l = ve(
    [d, o],
    ([i, w]) => {
      let p = i?.type;
      return p === "provider" && (p = i.value?.datasource?.type), p === "viewV2" && w && "type" in w && w.type === Qo.CALCULATION ? !1 : !!p && ["table", "viewV2", "link"].includes(p);
    }
  );
  return {
    schema: s,
    enrichedSchema: n,
    hasBudibaseIdentifiers: l
  };
}, yr = (c) => {
  const {
    API: t,
    datasource: o,
    definition: r,
    config: d,
    dispatch: u,
    table: a,
    viewV2: s,
    nonPlus: n,
    schemaMutations: l,
    subSchemaMutations: i,
    schema: w,
    notifications: p
  } = c, S = () => {
    const T = b(o)?.type;
    if (!T)
      return null;
    switch (T) {
      case "table":
        return a;
      case "viewV2":
        return s;
      default:
        return n;
    }
  }, I = async () => {
    const y = await Ss({
      API: t,
      datasource: b(o)
    });
    r.set(y ?? null);
  }, _ = async (y) => {
    const T = b(r);
    if (r.set(y), b(d).canSaveSchema)
      try {
        await S()?.actions.saveDefinition(y), u("updatedatasource", y);
      } catch (B) {
        const te = B?.message || B || "Unknown error";
        b(p).error(`Error saving schema: ${te}`), r.set(T);
      }
  }, g = async (y) => {
    let T = Rs(b(r));
    return T.primaryDisplay = y, T.schema && (T.schema[y].constraints || (T.schema[y].constraints = {}), T.schema[y].constraints.presence = { allowEmpty: !1 }, "default" in T.schema[y] && delete T.schema[y].default), await _(T);
  }, h = (y, T) => {
    !y || !T || l.update((B) => ({
      ...B,
      [y]: {
        ...B[y],
        ...T
      }
    }));
  }, v = (y, T, B) => {
    !y || !T || !B || i.update((te) => ({
      ...te,
      [T]: {
        ...te[T],
        [y]: {
          ...(te[T] || {})[y],
          ...B
        }
      }
    }));
  }, $ = async () => {
    if (!b(d).canSaveSchema)
      return;
    const y = b(r), T = b(l), B = b(i), te = b(w) || {};
    let j = {};
    Object.keys(te).forEach((Z) => {
      if (j[Z] = {
        ...te[Z],
        ...T[Z]
      }, B[Z]) {
        j[Z].columns ??= {};
        for (const le of Object.keys(B[Z])) {
          const oe = B[Z][le];
          j[Z].columns[le] = {
            ...j[Z].columns[le],
            ...oe
          };
        }
      }
    }), await _({
      ...y,
      schema: j
    }), k();
  }, k = () => {
    l.set({}), i.set({});
  };
  return {
    datasource: {
      ...o,
      actions: {
        refreshDefinition: I,
        saveDefinition: _,
        addRow: async (y) => await S()?.actions.addRow(y),
        updateRow: async (y) => await S()?.actions.updateRow(y),
        deleteRows: async (y) => await S()?.actions.deleteRows(y),
        getRow: async (y) => await S()?.actions.getRow(y),
        isDatasourceValid: (y) => S()?.actions.isDatasourceValid(y),
        canUseColumn: (y) => S()?.actions.canUseColumn(y),
        changePrimaryDisplay: g,
        addSchemaMutation: h,
        addSubSchemaMutation: v,
        saveSchemaMutations: $,
        resetSchemaMutations: k
      }
    }
  };
}, Rr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: yr,
  createStores: _r,
  deriveStores: Cr
}, Symbol.toStringTag, { value: "Module" })), Sr = !0, xr = (c) => {
  const { API: t, datasource: o, columns: r } = c, d = async (i) => {
    await t.saveTable(i);
  }, u = async (i) => {
    i = {
      ...i,
      tableId: b(o)?.tableId
    };
    const w = await t.saveRow(i, Sr);
    return { ...w, _id: w._id };
  };
  return {
    table: {
      actions: {
        saveDefinition: d,
        addRow: u,
        updateRow: u,
        deleteRows: async (i) => {
          await t.deleteRows(b(o).tableId, i);
        },
        getRow: async (i) => {
          const p = (await t.searchTable(b(o).tableId, {
            limit: 1,
            query: {
              equal: {
                _id: i
              }
            },
            paginate: !1
          }))?.rows?.[0];
          if (p)
            return { ...p, _id: p._id };
        },
        isDatasourceValid: (i) => i?.type === "table" && !!i?.tableId,
        canUseColumn: (i) => b(r).some((w) => w.name === i)
      }
    }
  };
}, Ir = (c) => {
  const {
    datasource: t,
    fetch: o,
    filter: r,
    inlineFilters: d,
    allFilters: u,
    sort: a,
    table: s,
    initialFilter: n,
    initialSortColumn: l,
    initialSortOrder: i
  } = c;
  let w = [];
  t.subscribe((p) => {
    if (w?.forEach((I) => I()), w = [], !s.actions.isDatasourceValid(p))
      return;
    r.set(b(n) ?? void 0), d.set([]);
    const S = b(l);
    a.set(
      S ? [
        {
          column: S,
          order: b(i) || St.ASCENDING
        }
      ] : []
    ), w.push(
      u.subscribe((I) => {
        const _ = b(o);
        _?.options?.datasource?.tableId === p.tableId && _.update({
          filter: I
        });
      })
    ), w.push(
      a.subscribe((I) => {
        const _ = b(o);
        if (_?.options?.datasource?.tableId !== p.tableId)
          return;
        const g = I.map((h) => ({
          field: h.column,
          order: h.order
        }));
        _.update({
          sorts: g
        });
      })
    );
  });
}, kr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: xr,
  initialise: Ir
}, Symbol.toStringTag, { value: "Module" })), Mr = !0, No = (c) => c ? (Array.isArray(c) ? c : [c]).filter((o) => o?.field).map((o) => ({
  column: o.field,
  order: o.order || St.ASCENDING
})) : [], Ar = (c) => {
  const t = c.filter((o) => o.column).map((o) => ({
    field: o.column,
    order: o.order || St.ASCENDING
  }));
  return t.length ? t : void 0;
}, Lr = (c, t) => c.length !== t.length ? !1 : c.every(
  (o, r) => o.column === t[r]?.column && o.order === t[r]?.order
), Pr = (c) => {
  const { API: t, datasource: o, columns: r } = c, d = async (i) => {
    await t.viewV2.update(i);
  }, u = async (i) => {
    const w = b(o);
    i = {
      ...i,
      tableId: w?.tableId,
      _viewId: w?.id
    };
    const p = await t.saveRow(i, Mr);
    return {
      ...p,
      _id: p._id,
      _viewId: i._viewId
    };
  };
  return {
    viewV2: {
      actions: {
        saveDefinition: d,
        addRow: u,
        updateRow: u,
        deleteRows: async (i) => {
          await t.deleteRows(b(o).id, i);
        },
        getRow: async (i) => {
          const p = (await t.viewV2.fetch(b(o).id, {
            limit: 1,
            query: {
              equal: {
                _id: i
              }
            },
            paginate: !1
          }))?.rows?.[0];
          if (p)
            return { ...p, _id: p._id };
        },
        isDatasourceValid: (i) => i?.type === "viewV2" && !!i?.id && !!i?.tableId,
        canUseColumn: (i) => b(r).some((w) => w.name === i && w.visible)
      }
    }
  };
}, Er = (c) => {
  const {
    definition: t,
    datasource: o,
    sort: r,
    rows: d,
    filter: u,
    inlineFilters: a,
    allFilters: s,
    subscribe: n,
    viewV2: l,
    initialFilter: i,
    initialSortColumn: w,
    initialSortOrder: p,
    config: S,
    fetch: I
  } = c;
  let _ = [];
  o.subscribe((g) => {
    if (_?.forEach((v) => v()), _ = [], !l.actions.isDatasourceValid(g))
      return;
    u.set(b(i) ?? void 0), a.set([]);
    const h = b(w);
    r.set(
      h ? [
        {
          column: h,
          order: b(p) || St.ASCENDING
        }
      ] : []
    ), _.push(
      t.subscribe((v) => {
        b(S).canSaveSchema && (!v || !("id" in v) || v?.id === g.id && (b(w) || r.set(No(v.sort)), b(i) || u.set(v.queryUI)));
      })
    ), _.push(
      r.subscribe(async (v) => {
        const $ = b(t);
        if (!$ || !("id" in $) || $?.id !== g.id)
          return;
        const k = No($.sort);
        if (Lr(v, k))
          return;
        b(S).canSaveSchema && await o.actions.saveDefinition({
          ...$,
          sort: Ar(v)
        });
        const f = b(I);
        if (f?.options?.datasource?.id !== g.id)
          return;
        const C = v.map((L) => ({
          field: L.column,
          order: L.order
        }));
        f.update({
          sorts: C
        });
      })
    ), _?.push(
      u.subscribe(async (v) => {
        if (!b(S).canSaveSchema)
          return;
        const $ = b(t);
        !$ || !("id" in $) || $?.id === g.id && JSON.stringify(v) !== JSON.stringify($.queryUI) && (await o.actions.saveDefinition({
          ...$,
          queryUI: v
        }), await d.actions.refreshData());
      })
    ), _.push(
      a.subscribe((v) => {
        if (!b(S).canSaveSchema)
          return;
        const $ = b(I);
        $?.options?.datasource?.id === g.id && $.update({
          filter: v
        });
      })
    ), _.push(
      s.subscribe((v) => {
        if (b(S).canSaveSchema)
          return;
        const $ = b(I);
        $?.options?.datasource?.id === g.id && $.update({
          filter: v
        });
      })
    ), _.push(
      n("show-column", async () => {
        await d.actions.refreshData();
      })
    );
  });
}, Dr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: Pr,
  initialise: Er
}, Symbol.toStringTag, { value: "Module" })), Tr = (c) => {
  const { columns: t, table: o, viewV2: r } = c, d = async () => {
    throw "This datasource does not support updating the definition";
  }, u = async () => {
    throw "This datasource does not support saving rows";
  };
  return {
    nonPlus: {
      actions: {
        saveDefinition: d,
        addRow: u,
        updateRow: u,
        deleteRows: async () => {
          throw "This datasource does not support deleting rows";
        },
        getRow: () => {
          throw "This datasource does not support fetching individual rows";
        },
        isDatasourceValid: (i) => !o.actions.isDatasourceValid(i) && !r.actions.isDatasourceValid(i) && i?.type != null,
        canUseColumn: (i) => b(t).some((w) => w.name === i)
      }
    }
  };
}, Fo = (c, t) => JSON.stringify(c) === JSON.stringify(t), Or = (c) => {
  const {
    datasource: t,
    sort: o,
    filter: r,
    inlineFilters: d,
    allFilters: u,
    nonPlus: a,
    initialFilter: s,
    initialSortColumn: n,
    initialSortOrder: l,
    fetch: i
  } = c;
  let w = [];
  t.subscribe((p) => {
    if (w?.forEach((I) => I()), w = [], !a.actions.isDatasourceValid(p))
      return;
    r.set(b(s) ?? void 0), d.set([]);
    const S = b(n);
    o.set(
      S ? [
        {
          column: S,
          order: b(l) || St.ASCENDING
        }
      ] : []
    ), w.push(
      u.subscribe((I) => {
        const _ = b(i);
        Fo(_?.options?.datasource, p) && _?.update({
          filter: I
        });
      })
    ), w.push(
      o.subscribe((I) => {
        const _ = b(i);
        if (!Fo(_?.options?.datasource, p))
          return;
        const g = I.map((h) => ({
          field: h.column,
          order: h.order
        }));
        _?.update({
          sorts: g
        });
      })
    );
  });
}, zr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: Tr,
  initialise: Or
}, Symbol.toStringTag, { value: "Module" })), Nr = (c) => {
  const { API: t } = c;
  let o = {};
  const r = () => {
    o = {};
  }, d = async (s) => (o[s] || (o[s] = t.fetchTableDefinition(s)), await o[s]);
  return {
    cache: {
      actions: {
        getPrimaryDisplayForTableId: async (s) => {
          const n = await d(s), l = Object.keys(n?.schema || {})[0];
          return n?.primaryDisplay || l;
        },
        getTable: async (s) => await d(s),
        resetCache: r
      }
    }
  };
}, Fr = (c) => {
  const { datasource: t, cache: o } = c;
  t.subscribe(o.actions.resetCache);
}, Hr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createActions: Nr,
  initialise: Fr
}, Symbol.toStringTag, { value: "Module" })), co = [
  vr,
  pr,
  vn,
  kr,
  Dr,
  zr,
  Rr,
  pn,
  dr,
  jn,
  tr,
  zn,
  ks,
  Wn,
  Ln,
  sr,
  kn,
  Yn,
  yn,
  Sn,
  ar,
  br,
  Hr
], jr = (c) => {
  for (let t of co)
    "createStores" in t && (c = { ...c, ...t.createStores?.(c) });
  for (let t of co)
    "deriveStores" in t && (c = { ...c, ...t.deriveStores?.(c) });
  for (let t of co)
    "createActions" in t && (c = { ...c, ...t.createActions?.(c) });
  for (let t of co)
    "initialise" in t && t.initialise?.(c);
  return c;
};
var Ho = ne("Are you sure you want to delete <strong> </strong>?", 1), bo = ne("<!> <!>", 1);
function Br(c, t) {
  We(t, !1);
  const o = () => m(p, "$selectedRows", l), r = () => m(k, "$rowLookupMap", l), d = () => m(v, "$selectedRowCount", l), u = () => m(f, "$config", l), a = () => m(h, "$selectedCellCount", l), s = () => m(_, "$notifications", l), n = () => m($, "$selectedCells", l), [l, i] = ot(), w = z(), {
    selectedRows: p,
    rows: S,
    subscribe: I,
    notifications: _,
    menu: g,
    selectedCellCount: h,
    selectedRowCount: v,
    selectedCells: $,
    rowLookupMap: k,
    config: f
  } = Je("grid"), C = 260;
  let L = z(), x = z(), M = z(!1), E = z(0), y = z(0);
  const T = () => {
    R(E, 0), g.actions.close(), d() && u().canDeleteRows ? d() === 1 ? B() : (R(y, d()), e(L)?.show()) : a() && u().canEditRows && (R(y, a()), e(x)?.show());
  }, B = async () => {
    R(M, !0);
    const oe = e(w).length;
    await S.actions.deleteRows(e(w)), R(E, 100), await oo(C), s().success(`Deleted ${oe} row${oe === 1 ? "" : "s"}`), R(M, !1);
  }, te = async () => {
    R(M, !0);
    let oe = {};
    for (let ue of n())
      for (let ce of ue) {
        const { rowId: xe, field: _e } = Et(ce);
        oe[xe] || (oe[xe] = {}), oe[xe][_e] = null;
      }
    await S.actions.bulkUpdate(oe, (ue) => {
      R(E, ue * 100);
    }), await oo(C), R(M, !1);
  };
  Ot(() => I("request-bulk-delete", T)), q(() => (o(), r()), () => {
    R(w, Object.keys(o()).map((oe) => r()[oe]).filter((oe) => oe != null));
  }), ut(), Ge();
  var j = bo(), Z = Se(j);
  Tt(
    ro(Z, {
      children: (oe, ue) => {
        lo(oe, {
          title: "Delete rows",
          confirmText: "Delete rows",
          warning: !0,
          cancelText: "Cancel",
          onConfirm: B,
          size: "M",
          children: (ce, xe) => {
            var _e = bo(), we = Se(_e);
            Lo(we, {
              children: (ae, J) => {
                Be();
                var A = Ho(), D = U(Se(A)), V = Nt(D);
                Be(), Me(() => dt(V, `${e(y) ?? ""} selected rows`)), P(ae, A);
              },
              $$slots: { default: !0 }
            });
            var pe = U(we, 2);
            {
              var K = (ae) => {
                mo(ae, {
                  size: "L",
                  get value() {
                    return e(E);
                  },
                  duration: C,
                  width: "100%"
                });
              };
              ge(pe, (ae) => {
                e(M) && ae(K);
              });
            }
            P(ce, _e);
          },
          $$slots: { default: !0 }
        });
      },
      $$slots: { default: !0 },
      $$legacy: !0
    }),
    (oe) => R(L, oe),
    () => e(L)
  );
  var le = U(Z, 2);
  Tt(
    ro(le, {
      children: (oe, ue) => {
        lo(oe, {
          title: "Delete cells",
          confirmText: "Delete cells",
          warning: !0,
          cancelText: "Cancel",
          onConfirm: te,
          size: "M",
          children: (ce, xe) => {
            var _e = bo(), we = Se(_e);
            Lo(we, {
              children: (ae, J) => {
                Be();
                var A = Ho(), D = U(Se(A)), V = Nt(D);
                Be(), Me(() => dt(V, `${e(y) ?? ""} selected ${e(y) === 1 ? "cell" : "cells"}`)), P(ae, A);
              },
              $$slots: { default: !0 }
            });
            var pe = U(we, 2);
            {
              var K = (ae) => {
                mo(ae, {
                  size: "L",
                  get value() {
                    return e(E);
                  },
                  duration: C,
                  width: "100%"
                });
              };
              ge(pe, (ae) => {
                e(M) && ae(K);
              });
            }
            P(ce, _e);
          },
          $$slots: { default: !0 }
        });
      },
      $$slots: { default: !0 },
      $$legacy: !0
    }),
    (oe) => R(x, oe),
    () => e(x)
  ), P(c, j), Ke(), i();
}
var Vr = ne(" <!>", 1);
function Ur(c, t) {
  We(t, !1);
  const o = () => m(n, "$selectedRows", a), r = () => m(I, "$rowLookupMap", a), d = () => m(p, "$visibleColumns", a), u = () => m(w, "$selectedRowCount", a), [a, s] = ot(), {
    selectedRows: n,
    rows: l,
    subscribe: i,
    selectedRowCount: w,
    visibleColumns: p,
    selectedCells: S,
    rowLookupMap: I
  } = Je("grid"), _ = 260;
  let g = z(), h = z(0), v = z(!1), $ = z(0);
  const k = async () => {
    R(h, 0), R(v, !0);
    const C = Object.keys(o()).map((x) => r()[x]), L = await l.actions.bulkDuplicate(C, (x) => {
      R(h, x * 100);
    });
    if (await oo(_), L.length) {
      const x = L[0], M = L[L.length - 1], E = d()[0], y = d()[d().length - 1], T = gt(x._id, E.name), B = gt(M._id, y.name);
      S.actions.selectRange(T, B);
    }
    R(v, !1);
  }, f = () => {
    R($, u()), e(g)?.show();
  };
  Ot(() => i("request-bulk-duplicate", f)), Ge(), Tt(
    ro(c, {
      children: (C, L) => {
        lo(C, {
          title: "Duplicate rows",
          confirmText: "Continue",
          cancelText: "Cancel",
          onConfirm: k,
          size: "M",
          children: (x, M) => {
            Be();
            var E = Vr(), y = Se(E), T = U(y);
            {
              var B = (te) => {
                mo(te, {
                  size: "L",
                  get value() {
                    return e(h);
                  },
                  duration: _,
                  width: "100%"
                });
              };
              ge(T, (te) => {
                e(v) && te(B);
              });
            }
            Me(() => dt(y, `Are you sure you want to duplicate ${e($) ?? ""} rows? `)), P(x, E);
          },
          $$slots: { default: !0 }
        });
      },
      $$slots: { default: !0 },
      $$legacy: !0
    }),
    (C) => R(g, C),
    () => e(g)
  ), Ke(), s();
}
var qr = ne("Are you sure you want to paste? This will update multiple values. <!>", 1);
function Wr(c, t) {
  We(t, !1);
  const o = () => m(i, "$copyAllowed", a), r = () => m(w, "$pasteAllowed", a), d = () => m(p, "$selectedCellCount", a), u = () => m(n, "$clipboard", a), [a, s] = ot(), {
    clipboard: n,
    subscribe: l,
    copyAllowed: i,
    pasteAllowed: w,
    selectedCellCount: p,
    focusedCellAPI: S
  } = Je("grid"), I = 260;
  let _ = z(), g = z(0), h = z(!1);
  const v = () => {
    o() && n.actions.copy();
  }, $ = async () => {
    if (b(S)?.isActive() || (R(g, 0), !r()))
      return;
    const f = d() > 1;
    u().multiCellCopy || f ? e(_)?.show() : n.actions.paste();
  }, k = async () => {
    R(h, !0), await n.actions.paste((f) => {
      R(g, f * 100);
    }), await oo(I), R(h, !1);
  };
  Ot(() => l("copy", v)), Ot(() => l("paste", $)), Ge(), Tt(
    ro(c, {
      children: (f, C) => {
        lo(f, {
          title: "Confirm paste",
          confirmText: "Continue",
          cancelText: "Cancel",
          onConfirm: k,
          size: "M",
          children: (L, x) => {
            Be();
            var M = qr(), E = U(Se(M));
            {
              var y = (T) => {
                mo(T, {
                  size: "L",
                  get value() {
                    return e(g);
                  },
                  duration: I,
                  width: "100%"
                });
              };
              ge(E, (T) => {
                e(h) && T(y);
              });
            }
            P(L, M);
          },
          $$slots: { default: !0 }
        });
      },
      $$slots: { default: !0 },
      $$legacy: !0
    }),
    (f) => R(_, f),
    () => e(_)
  ), Ke(), s();
}
var Gr = ne('<div class="outer svelte-1fiqqlr"><div class="inner svelte-1fiqqlr"><!></div></div>');
function so(c, t) {
  We(t, !1);
  const o = () => m(E, "$scrollLeft", p), r = () => m(M, "$scrollTop", p), d = () => m(_, "$rowHeight", p), u = () => m(x, "$focusedCellAPI", p), a = () => m(L, "$menu", p), s = () => m(g, "$scroll", p), n = () => m($, "$maxScrollTop", p), l = () => m(k, "$maxScrollLeft", p), i = () => m(f, "$bounds", p), w = () => m(v, "$renderedRows", p), [p, S] = ot(), I = z(), {
    rowHeight: _,
    scroll: g,
    ui: h,
    renderedRows: v,
    maxScrollTop: $,
    maxScrollLeft: k,
    bounds: f,
    hoveredRowId: C,
    menu: L,
    focusedCellAPI: x,
    scrollTop: M,
    scrollLeft: E
  } = Je("grid");
  let y = N(t, "scrollVertically", 8, !1), T = N(t, "scrollHorizontally", 8, !1), B = N(t, "attachHandlers", 8, !1), te = N(t, "ref", 12), j, Z;
  const le = (K, ae, J) => {
    const A = T() ? -1 * K : 0, D = y() ? -1 * (ae % J) : 0;
    return `transform: translate(${A}px, ${D}px);`;
  }, oe = (K) => {
    K.preventDefault(), xe(K.deltaX, K.deltaY, K.clientY), u()?.blur(), a().visible && L.actions.close();
  }, ue = (K) => {
    K.touches?.[0] && (j = K.touches[0].clientX, Z = K.touches[0].clientY);
  }, ce = (K) => {
    if (!K.touches?.[0]) return;
    K.preventDefault();
    const ae = j - K.touches[0].clientX, J = Z - K.touches[0].clientY;
    xe(ae, J), j = K.touches[0].clientX, Z = K.touches[0].clientY, a().visible && L.actions.close();
  }, xe = Ro((K, ae, J) => {
    const { top: A, left: D } = s();
    let V = A + ae;
    V = Math.max(0, Math.min(V, n()));
    let Y = D + K;
    if (Y = Math.max(0, Math.min(Y, l())), g.set({
      left: T() ? Y : D,
      top: y() ? V : A
    }), J != null) {
      const W = J - i().top + V % d(), F = w()[Math.floor(W / d())];
      C.set(F?._id);
    }
  });
  q(() => (o(), r(), d()), () => {
    R(I, le(o(), r(), d()));
  }), ut(), Ge();
  var _e = Gr(), we = me(_e), pe = me(we);
  bt(pe, t, "default", {}, null), de(we), Tt(we, (K) => te(K), () => te()), de(_e), Me(() => At(we, e(I))), Re("wheel", _e, function(...K) {
    (B() ? oe : null)?.apply(this, K);
  }), Re("touchstart", _e, function(...K) {
    (B() ? ue : null)?.apply(this, K);
  }), Re("touchmove", _e, function(...K) {
    (B() ? ce : null)?.apply(this, K);
  }), Re("click", _e, Ms(function(...K) {
    h.actions.blur?.apply(this, K);
  })), P(c, _e), Ke(), S();
}
var jo = ne('<div class="label svelte-k838y2"> </div>'), Kr = ne("<div><!> <!> <!></div>");
function Kt(c, t) {
  We(t, !1);
  const o = z();
  let r = N(t, "focused", 8, !1), d = N(t, "selected", 8, !1), u = N(t, "highlighted", 8, !1), a = N(t, "width", 8, ""), s = N(t, "selectedUser", 8, null), n = N(t, "error", 8, null), l = N(t, "rowIdx", 8), i = N(t, "topRow", 8, !1), w = N(t, "defaultHeight", 8, !1), p = N(t, "center", 8, !1), S = N(t, "readonly", 8, !1), I = N(t, "hidden", 8, !1), _ = N(t, "metadata", 8, null);
  const g = (x, M, E) => {
    let y;
    return x === "auto" || x === "100%" ? y = `width: ${x};` : y = `flex: 0 0 ${x}px;`, M && (y += `--user-color :${M.color};`), E?.backgroundColor && (y += `--cell-background: ${E.backgroundColor};`), E?.textColor && (y += `--cell-font-color: ${E.textColor};`), y;
  };
  q(
    () => (O(a()), O(s()), O(_())),
    () => {
      R(o, g(a(), s(), _()));
    }
  ), ut(), Ge();
  var h = Kr();
  let v;
  var $ = me(h);
  {
    var k = (x) => {
      var M = jo(), E = Nt(M, !0);
      Me(() => dt(E, n())), P(x, M);
    };
    ge($, (x) => {
      n() && x(k);
    });
  }
  var f = U($, 2);
  bt(f, t, "default", {}, null);
  var C = U(f, 2);
  {
    var L = (x) => {
      var M = jo(), E = Nt(M, !0);
      Me(() => dt(E, (O(s()), H(() => s().label)))), P(x, M);
    };
    ge(C, (x) => {
      s() && !r() && x(L);
    });
  }
  de(h), Me(() => {
    v = tt(h, 1, "cell svelte-k838y2", null, v, {
      selected: d(),
      highlighted: u(),
      focused: r(),
      error: n(),
      center: p(),
      readonly: S(),
      hidden: I(),
      "default-height": w(),
      "selected-other": s() != null,
      alt: l() % 2 === 1,
      top: i()
    }), At(h, e(o));
  }), Re("focus", h, function(x) {
    Bt.call(this, t, x);
  }), Re("mousedown", h, function(x) {
    Bt.call(this, t, x);
  }), Re("mouseup", h, function(x) {
    Bt.call(this, t, x);
  }), Re("click", h, function(x) {
    Bt.call(this, t, x);
  }), Re("contextmenu", h, function(x) {
    Bt.call(this, t, x);
  }), Re(
    "touchstart",
    h,
    function(x) {
      Bt.call(this, t, x);
    },
    void 0,
    !0
  ), Re("touchend", h, function(x) {
    Bt.call(this, t, x);
  }), Re("touchcancel", h, function(x) {
    Bt.call(this, t, x);
  }), Re("mouseenter", h, function(x) {
    Bt.call(this, t, x);
  }), P(c, h), Ke();
}
var Xr = ne("<!> <!>", 1);
function wo(c, t) {
  We(t, !1);
  const o = () => m(k, "$config", a), r = () => m(h, "$focusedCellId", a), d = () => m(L, "$selectedCellCount", a), u = () => m(e(w), "$error", a), [a, s] = ot(), n = z(), l = z(), i = z(), w = z(), p = z(), S = z(), I = z(), {
    rows: _,
    columns: g,
    focusedCellId: h,
    focusedCellAPI: v,
    menu: $,
    config: k,
    validation: f,
    selectedCells: C,
    selectedCellCount: L
  } = Je("grid");
  let x = N(t, "highlighted", 8), M = N(t, "rowFocused", 8), E = N(t, "rowSelected", 8), y = N(t, "rowIdx", 8), T = N(t, "topRow", 8, !1), B = N(t, "focused", 8), te = N(t, "selectedUser", 8), j = N(t, "column", 8), Z = N(t, "row", 8), le = N(t, "cellId", 8), oe = N(t, "updateValue", 24, () => _.actions.updateValue), ue = N(t, "contentLines", 8, 1), ce = N(t, "hidden", 8, !1), xe = N(t, "isSelectingCells", 8, !1), _e = N(t, "cellSelected", 8, !1);
  const we = Te(null);
  let pe = z();
  const K = (Y, W) => Y ? ve(f, (F) => F[W]) : we, ae = {
    focus: () => e(pe)?.focus?.(),
    blur: () => e(pe)?.blur?.(),
    isActive: () => e(pe)?.isActive?.() ?? !1,
    onKeyDown: (...Y) => e(pe)?.onKeyDown?.(...Y),
    isReadonly: () => e(p),
    getType: () => j().schema.type,
    getValue: () => e(i),
    setValue: (Y, W = { apply: !0 }) => {
      f.actions.setError(le(), null), oe()({
        rowId: Z()._id,
        column: j().name,
        value: Y,
        apply: W?.apply
      });
    }
  }, J = (Y) => {
    Y.button !== 0 || Y.shiftKey || C.actions.startSelecting(le());
  }, A = (Y) => {
    if (Y.buttons !== 1) {
      C.actions.stopSelecting();
      return;
    }
    C.actions.updateTarget(le());
  }, D = () => {
    C.actions.stopSelecting();
  }, V = (Y) => {
    Y.shiftKey && r() ? C.actions.selectRange(r(), le()) : Y.shiftKey && d() ? C.actions.updateTarget(le()) : h.set(le());
  };
  q(() => (O(j()), O(Z())), () => {
    R(n, j().format && !Z()._isNewRow);
  }), q(
    () => (e(n), O(j())),
    () => {
      R(l, e(n) ? As : Ls(j()));
    }
  ), q(
    () => (e(n), O(Z()), O(j())),
    () => {
      R(i, e(n) ? Z().__formatted?.[j().name] : Z()[j().name]);
    }
  ), q(() => (O(M()), O(le())), () => {
    So(R(w, K(M(), le())), "$error", a);
  }), q(
    () => (e(n), O(j()), o(), O(Z())),
    () => {
      R(p, e(n) || g.actions.isReadonly(j()) || !o().canEditRows && !Z()._isNewRow);
    }
  ), q(() => O(B()), () => {
    B() && v.set(ae);
  }), q(() => O(xe()), () => {
    R(S, xe() ? A : null);
  }), q(() => O(xe()), () => {
    R(I, xe() ? D : null);
  }), ut(), Ge();
  {
    let Y = re(() => E() || _e()), W = re(() => (O(Z()), O(j()), H(() => ({
      ...Z().__metadata?.row,
      ...Z().__metadata?.cell[j().name]
    }))));
    Kt(c, {
      get highlighted() {
        return x();
      },
      get rowIdx() {
        return y();
      },
      get topRow() {
        return T();
      },
      get focused() {
        return B();
      },
      get selectedUser() {
        return te();
      },
      get readonly() {
        return e(p);
      },
      get hidden() {
        return ce();
      },
      get selected() {
        return e(Y);
      },
      get error() {
        return u();
      },
      get width() {
        return O(j()), H(() => j().width);
      },
      get metadata() {
        return e(W);
      },
      $$events: {
        contextmenu: (F) => $.actions.open(le(), F),
        mousedown: J,
        mouseenter: function(...F) {
          e(S)?.apply(this, F);
        },
        mouseup: function(...F) {
          e(I)?.apply(this, F);
        },
        click: V
      },
      children: (F, G) => {
        var ie = Xr(), $e = Se(ie);
        Ps($e, () => e(l), (Q, ee) => {
          ee(Q, {
            get value() {
              return e(i);
            },
            get schema() {
              return O(j()), H(() => j().schema);
            },
            get onChange() {
              return H(() => ae.setValue);
            },
            get focused() {
              return B();
            },
            get readonly() {
              return e(p);
            },
            get contentLines() {
              return ue();
            },
            get api() {
              return e(pe);
            },
            set api(Ie) {
              R(pe, Ie);
            },
            $$legacy: !0
          });
        });
        var se = U($e, 2);
        bt(se, t, "default", {}, null), P(F, ie);
      },
      $$slots: { default: !0 }
    });
  }
  Ke(), s();
}
var Yr = ne('<div class="row svelte-58itob"><!> <!></div>');
function Jr(c, t) {
  We(t, !1);
  const o = () => m(B, "$selectedRows", h), r = () => m(j, "$hoveredRowId", h), d = () => m(K, "$selectedCellCount", h), u = () => m(we, "$isSelectingCells", h), a = () => m(Z, "$focusedRow", h), s = () => m(T, "$reorder", h), n = () => m(ae, "$gridProps", h), l = () => m(J, "$buttonColumnWidth", h), i = () => m(oe, "$isDragging", h), w = () => m(te, "$scrollableColumns", h), p = () => m(pe, "$selectedCellMap", h), S = () => m(y, "$focusedCellId", h), I = () => m(_e, "$userCellMap", h), _ = () => m(le, "$contentLines", h), g = () => m(xe, "$columnRenderMap", h), [h, v] = ot(), $ = z(), k = z(), f = z(), C = z(), L = z(), x = z();
  let M = N(t, "row", 8), E = N(t, "top", 8, !1);
  const {
    focusedCellId: y,
    reorder: T,
    selectedRows: B,
    scrollableColumns: te,
    hoveredRowId: j,
    focusedRow: Z,
    contentLines: le,
    isDragging: oe,
    dispatch: ue,
    rows: ce,
    columnRenderMap: xe,
    userCellMap: _e,
    isSelectingCells: we,
    selectedCellMap: pe,
    selectedCellCount: K,
    props: ae,
    buttonColumnWidth: J
  } = Je("grid");
  q(() => (o(), O(M())), () => {
    R($, !!o()[M()._id]);
  }), q(
    () => (r(), O(M()), d(), u()),
    () => {
      R(k, r() === M()._id && (!d() || !u()));
    }
  ), q(() => (a(), O(M())), () => {
    R(f, a()?._id === M()._id);
  }), q(() => s(), () => {
    R(C, s().sourceColumn);
  }), q(() => n(), () => {
    R(L, n()?.buttons?.length > 0);
  }), q(() => (e(L), l()), () => {
    R(x, e(L) && l() > 0);
  }), ut(), Ge();
  var A = Yr(), D = me(A);
  Ft(D, 1, w, Ht, (W, F) => {
    const G = re(() => (O(gt), O(M()), e(F), H(() => gt(M()._id, e(F).name))));
    {
      let ie = re(() => (e(k), e(f), e(C), e(F), H(() => e(k) || e(f) || e(C) === e(F).name))), $e = re(() => S() === e(G)), se = re(() => (g(), e(F), H(() => !g()[e(F).name])));
      wo(W, {
        get cellId() {
          return e(G);
        },
        get column() {
          return e(F);
        },
        get row() {
          return M();
        },
        get rowFocused() {
          return e(f);
        },
        get rowSelected() {
          return e($);
        },
        get cellSelected() {
          return p(), O(e(G)), H(() => p()[e(G)]);
        },
        get highlighted() {
          return e(ie);
        },
        get rowIdx() {
          return O(M()), H(() => M().__idx);
        },
        get topRow() {
          return E();
        },
        get focused() {
          return e($e);
        },
        get selectedUser() {
          return I(), O(e(G)), H(() => I()[e(G)]);
        },
        get width() {
          return e(F), H(() => e(F).width);
        },
        get contentLines() {
          return _();
        },
        get hidden() {
          return e(se);
        },
        get isSelectingCells() {
          return u();
        }
      });
    }
  });
  var V = U(D, 2);
  {
    var Y = (W) => {
      {
        let F = re(() => e(k) || e(f));
        Kt(W, {
          get width() {
            return l();
          },
          get selected() {
            return e($);
          },
          get highlighted() {
            return e(F);
          },
          get rowIdx() {
            return O(M()), H(() => M().__idx);
          }
        });
      }
    };
    ge(V, (W) => {
      e(x) && W(Y);
    });
  }
  de(A), Re("focus", A, function(W) {
    Bt.call(this, t, W);
  }), Re("mouseenter", A, function(...W) {
    (i() ? null : () => et(j, M()._id))?.apply(this, W);
  }), Re("mouseleave", A, function(...W) {
    (i() ? null : () => et(j, null))?.apply(this, W);
  }), Re("click", A, () => ue("rowclick", ce.actions.cleanRow(M()))), P(c, A), Ke(), v();
}
var Qr = ne('<div class="button-placeholder-collapsed svelte-g8kt2l"></div>'), Zr = ne('<div class="button-placeholder svelte-g8kt2l"></div>'), Bo = ne("<!> <!>", 1), el = ne("<div><!></div>"), tl = ne('<div class="row svelte-g8kt2l"><!></div>'), ol = ne('<div class="row blank svelte-g8kt2l"><!></div>'), sl = ne('<div><div class="content svelte-g8kt2l"><!></div></div>');
function nl(c, t) {
  We(t, !1);
  const o = () => m(M, "$gridProps", g), r = () => m(te, "$scrollableColumns", g), d = () => m(j, "$scrollLeft", g), u = () => m(E, "$width", g), a = () => m(le, "$buttonColumnWidth", g), s = () => m(_e, "$metadata", g), n = () => m(x, "$hoveredRowId", g), l = () => m(L, "$renderedRows", g), i = () => m(B, "$selectedRows", g), w = () => m(T, "$focusedRow", g), p = () => m(Z, "$isDragging", g), S = () => m(oe, "$showVScrollbar", g), I = () => m(ue, "$showHScrollbar", g), _ = () => m(xe, "$config", g), [g, h] = ot(), v = z(), $ = z(), k = z(), f = z(), C = z(), {
    renderedRows: L,
    hoveredRowId: x,
    props: M,
    width: E,
    rows: y,
    focusedRow: T,
    selectedRows: B,
    scrollableColumns: te,
    scrollLeft: j,
    isDragging: Z,
    buttonColumnWidth: le,
    showVScrollbar: oe,
    showHScrollbar: ue,
    dispatch: ce,
    config: xe,
    metadata: _e
  } = Je("grid");
  let we = z();
  const pe = ({ buttons: W, buttonsCollapsed: F }) => {
    let G = W || [];
    return F ? G : G.slice(0, 3);
  }, K = (W, F) => {
    if (!W || !F) return W;
    const G = s()?.[F._id]?.button || {};
    return W.map((ie, $e) => {
      const se = G[$e];
      return se ? se.hidden ? null : { ...ie, ...se } : ie;
    }).filter((ie) => ie !== null);
  }, ae = async (W, F) => {
    await W.onClick?.(y.actions.cleanRow(F)), await y.actions.refreshRow(F._id);
  }, J = (W, F) => W.map((G) => ({ ...G, onClick: () => ae(G, F) }));
  Ot(() => {
    new ResizeObserver((F) => {
      const G = F?.[0]?.contentRect?.width ?? 0;
      le.set(G - 1);
    }).observe(e(we));
  }), q(() => o(), () => {
    R(v, pe(o()));
  }), q(() => r(), () => {
    R($, r().reduce((W, F) => W += F.width, 0));
  }), q(() => (e($), d()), () => {
    R(k, e($) - d() - 1);
  }), q(() => (u(), a()), () => {
    R(f, u() - a() - 1);
  }), q(() => (e(k), e(f)), () => {
    R(C, Math.min(e(k), e(f)));
  }), ut(), Ge();
  var A = sl();
  let D;
  var V = me(A), Y = me(V);
  so(Y, {
    scrollVertically: !0,
    attachHandlers: !0,
    get ref() {
      return e(we);
    },
    set ref(W) {
      R(we, W);
    },
    children: (W, F) => {
      var G = Bo(), ie = Se(G);
      Ft(ie, 1, l, Ht, (Q, ee) => {
        const Ie = re(() => (i(), e(ee), H(() => !!i()[e(ee)._id]))), be = re(() => (n(), e(ee), H(() => n() === e(ee)._id))), ke = re(() => (w(), e(ee), H(() => w()?._id === e(ee)._id))), Ee = re(() => (e(v), e(ee), H(() => K(e(v), e(ee)))));
        var Pe = tl(), Ve = me(Pe);
        {
          let De = re(() => e(be) || e(ke)), Ue = re(() => (e(ee), H(() => e(ee).__metadata?.row)));
          Kt(Ve, {
            width: "100%",
            get rowIdx() {
              return e(ee), H(() => e(ee).__idx);
            },
            get selected() {
              return e(Ie);
            },
            get highlighted() {
              return e(De);
            },
            get metadata() {
              return e(Ue);
            },
            children: (Lt, Pt) => {
              var ze = el();
              let Ae;
              var wt = me(ze);
              {
                var Xe = (He) => {
                  var qe = mt(), ft = Se(qe);
                  {
                    var xt = (fe) => {
                      {
                        let X = re(() => (O(e(Ee)), e(ee), H(() => J(e(Ee), e(ee))))), Ce = re(() => (o(), H(() => o().buttonsCollapsedText || "Action")));
                        en(fe, {
                          get buttons() {
                            return e(X);
                          },
                          get text() {
                            return e(Ce);
                          },
                          align: "right",
                          offset: 5,
                          size: "S",
                          animate: !1,
                          $$events: { mouseenter: () => et(x, e(ee)._id) }
                        });
                      }
                    }, he = (fe) => {
                      var X = Qr();
                      P(fe, X);
                    };
                    ge(ft, (fe) => {
                      O(e(Ee)), H(() => e(Ee).length > 0) ? fe(xt) : fe(he, -1);
                    });
                  }
                  P(He, qe);
                }, Fe = (He) => {
                  var qe = Bo(), ft = Se(qe);
                  Ft(ft, 1, () => e(Ee), Ht, (fe, X) => {
                    {
                      let Ce = re(() => (e(X), H(() => e(X).type === "cta"))), ye = re(() => (e(X), H(() => e(X).type === "primary"))), Le = re(() => (e(X), H(() => e(X).type === "secondary"))), vt = re(() => (e(X), H(() => e(X).type === "warning"))), pt = re(() => (e(X), H(() => e(X).type === "overBackground")));
                      vo(fe, {
                        newStyles: !0,
                        size: "S",
                        get icon() {
                          return e(X), H(() => e(X).icon);
                        },
                        get cta() {
                          return e(Ce);
                        },
                        get primary() {
                          return e(ye);
                        },
                        get secondary() {
                          return e(Le);
                        },
                        get warning() {
                          return e(vt);
                        },
                        get overBackground() {
                          return e(pt);
                        },
                        $$events: { click: () => ae(e(X), e(ee)) },
                        children: (It, at) => {
                          Be();
                          var yt = Ze();
                          Me(() => dt(yt, (e(X), H(() => e(X).text || "Button")))), P(It, yt);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                  });
                  var xt = U(ft, 2);
                  {
                    var he = (fe) => {
                      var X = Zr();
                      P(fe, X);
                    };
                    ge(xt, (fe) => {
                      O(e(Ee)), H(() => e(Ee).length === 0) && fe(he);
                    });
                  }
                  P(He, qe);
                };
                ge(wt, (He) => {
                  o(), H(() => o().buttonsCollapsed) ? He(Xe) : He(Fe, -1);
                });
              }
              de(ze), Me(() => Ae = tt(ze, 1, "buttons svelte-g8kt2l", null, Ae, { offset: S() && I() })), P(Lt, ze);
            },
            $$slots: { default: !0 }
          });
        }
        de(Pe), Re("mouseenter", Pe, function(...De) {
          (p() ? null : () => et(x, e(ee)._id))?.apply(this, De);
        }), Re("mouseleave", Pe, function(...De) {
          (p() ? null : () => et(x, null))?.apply(this, De);
        }), P(Q, Pe);
      });
      var $e = U(ie, 2);
      {
        var se = (Q) => {
          var ee = ol(), Ie = me(ee);
          {
            let be = re(() => n() === Jt);
            Kt(Ie, {
              width: "100%",
              get highlighted() {
                return e(be);
              },
              $$events: { click: () => ce("add-row-inline") }
            });
          }
          de(ee), Re("mouseenter", ee, function(...be) {
            (p() ? null : () => et(x, Jt))?.apply(this, be);
          }), Re("mouseleave", ee, function(...be) {
            (p() ? null : () => et(x, null))?.apply(this, be);
          }), P(Q, ee);
        };
        ge($e, (Q) => {
          _(), H(() => _().canAddRows) && Q(se);
        });
      }
      P(W, G);
    },
    $$slots: { default: !0 },
    $$legacy: !0
  }), de(V), de(A), Me(() => {
    D = tt(A, 1, "button-column svelte-g8kt2l", null, D, { hidden: a() === 0 }), At(A, `left:${e(C) ?? ""}px`);
  }), Re("mouseleave", V, () => et(x, null)), P(c, A), Ke(), h();
}
var rl = ne('<div class="row blank svelte-sq75hb"><!></div>'), ll = ne("<!> <!>", 1), al = ne('<div class="grid-body svelte-sq75hb"><!> <!></div>');
function il(c, t) {
  We(t, !1);
  const o = () => m(S, "$scrollableColumns", n), r = () => m(p, "$renderedRows", n), d = () => m(h, "$config", n), u = () => m(g, "$isDragging", n), a = () => m(I, "$hoveredRowId", n), s = () => m(v, "$gridProps", n), [n, l] = ot(), i = z(), {
    bounds: w,
    renderedRows: p,
    scrollableColumns: S,
    hoveredRowId: I,
    dispatch: _,
    isDragging: g,
    config: h,
    props: v
  } = Je("grid");
  let $ = z();
  const k = () => {
    w.set(e($).getBoundingClientRect());
  };
  Ot(() => {
    const M = new ResizeObserver(k);
    return M.observe(e($)), window.addEventListener("wheel", k, !0), () => {
      M.disconnect(), window.removeEventListener("wheel", k, !0);
    };
  }), q(() => o(), () => {
    R(i, o().reduce((M, E) => M += E.width, 0));
  }), ut(), Ge();
  var f = al(), C = me(f);
  so(C, {
    scrollHorizontally: !0,
    scrollVertically: !0,
    attachHandlers: !0,
    children: (M, E) => {
      var y = ll(), T = Se(y);
      Ft(T, 1, r, Ht, (j, Z, le) => {
        Jr(j, {
          get row() {
            return e(Z);
          },
          top: le === 0
        });
      });
      var B = U(T, 2);
      {
        var te = (j) => {
          var Z = rl(), le = me(Z);
          {
            let oe = re(() => a() === Jt);
            Kt(le, {
              get width() {
                return e(i);
              },
              get highlighted() {
                return e(oe);
              },
              $$events: { click: () => _("add-row-inline") }
            });
          }
          de(Z), Re("mouseenter", Z, function(...oe) {
            (u() ? null : () => et(I, Jt))?.apply(this, oe);
          }), Re("mouseleave", Z, function(...oe) {
            (u() ? null : () => et(I, null))?.apply(this, oe);
          }), P(j, Z);
        };
        ge(B, (j) => {
          d(), H(() => d().canAddRows) && j(te);
        });
      }
      P(M, y);
    },
    $$slots: { default: !0 }
  });
  var L = U(C, 2);
  {
    var x = (M) => {
      nl(M, {});
    };
    ge(L, (M) => {
      s(), H(() => s().buttons?.length) && M(x);
    });
  }
  de(f), Tt(f, (M) => R($, M), () => e($)), P(c, f), Ke(), l();
}
var cl = ne('<div><div class="resize-indicator svelte-d0ro6a"></div></div>');
function dl(c, t) {
  We(t, !1);
  const o = () => m(i, "$isReordering", a), r = () => m(l, "$visibleColumns", a), d = () => m(n, "$resize", a), u = () => m(w, "$scrollLeft", a), [a, s] = ot(), { resize: n, visibleColumns: l, isReordering: i, scrollLeft: w } = Je("grid"), p = (g, h) => {
    let v = g.__left + g.width;
    return g.primaryDisplay || (v -= h), `left:${v}px;`;
  };
  Ge();
  var S = mt(), I = Se(S);
  {
    var _ = (g) => {
      var h = mt(), v = Se(h);
      Ft(v, 1, r, Ht, ($, k) => {
        var f = cl();
        let C;
        Me(
          (L) => {
            C = tt(f, 1, "resize-slider svelte-d0ro6a", null, C, { visible: d().column === e(k).name }), At(f, L);
          },
          [() => p(e(k), u())]
        ), Re("mousedown", f, (L) => n.actions.startResizing(e(k), L)), Re("touchstart", f, (L) => n.actions.startResizing(e(k), L)), Re("dblclick", f, () => n.actions.resetSize(e(k))), P($, f);
      }), P(g, h);
    };
    ge(I, (g) => {
      o() || g(_);
    });
  }
  P(c, S), Ke(), s();
}
var ul = ne('<div class="reorder-overlay svelte-44y6yr"></div>'), fl = ne('<div class="reorder-wrapper svelte-44y6yr"><!></div>');
function vl(c, t) {
  We(t, !1);
  const o = () => m($, "$columnLookupMap", l), r = () => m(v, "$reorder", l), d = () => m(C, "$scrollLeft", l), u = () => m(k, "$rowHeight", l), a = () => m(f, "$renderedRows", l), s = () => m(h, "$isReordering", l), n = () => m(L, "$stickyWidth", l), [l, i] = ot(), w = z(), p = z(), S = z(), I = z(), _ = z(), g = z(), {
    isReordering: h,
    reorder: v,
    columnLookupMap: $,
    rowHeight: k,
    renderedRows: f,
    scrollLeft: C,
    stickyWidth: L
  } = Je("grid"), x = (T, B, te) => {
    if (!T)
      return 0;
    let j = T.__left - te;
    return B && (j += T.width), j;
  };
  q(() => (o(), r()), () => {
    R(w, o()[r().targetColumn]);
  }), q(() => r(), () => {
    R(p, r().insertAfter);
  }), q(() => (e(w), e(p), d()), () => {
    R(S, x(e(w), e(p), d()));
  }), q(() => (u(), a(), qt), () => {
    R(I, u() * a().length + qt);
  }), q(() => (e(S), e(I)), () => {
    R(_, `left:${e(S)}px; height:${e(I)}px;`);
  }), q(() => (s(), e(S), n()), () => {
    R(g, s() && e(S) >= n());
  }), ut(), Ge();
  var M = mt(), E = Se(M);
  {
    var y = (T) => {
      var B = fl(), te = me(B);
      so(te, {
        scrollVertically: !0,
        children: (j, Z) => {
          var le = ul();
          Me(() => At(le, e(_))), P(j, le);
        },
        $$slots: { default: !0 }
      }), de(B), P(T, B);
    };
    ge(E, (T) => {
      e(g) && T(y);
    });
  }
  P(c, M), Ke(), i();
}
var gl = ne('<div class="grid-popover-container svelte-13wuvvd"></div>');
function hl(c) {
  var t = gl();
  P(c, t);
}
var ml = ne('<div class="content svelte-1nq234b"><!></div>'), wl = ne('<div id="add-column-button" class="add svelte-1nq234b"><!></div> <!>', 1);
function pl(c, t) {
  We(t, !1);
  const o = () => m(i, "$scrollableColumns", u), r = () => m(w, "$scrollLeft", u), d = () => m(p, "$width", u), [u, a] = ot(), s = z(), n = z(), l = z(), {
    scrollableColumns: i,
    scrollLeft: w,
    width: p,
    subscribe: S,
    ui: I,
    keyboardBlocked: _
  } = Je("grid");
  let g = z(), h = z(!1);
  const v = () => {
    I.actions.blur(), R(h, !0);
  }, $ = () => {
    R(h, !1);
  };
  Ot(() => S("close-edit-column", $)), q(() => o(), () => {
    R(s, o().reduce((M, E) => M += E.width, 0));
  }), q(() => (e(s), r()), () => {
    R(n, e(s) - 1 - r());
  }), q(() => (d(), e(n)), () => {
    R(l, Math.min(d() - 40, e(n)));
  }), q(() => e(h), () => {
    _.set(e(h));
  }), ut(), Ge();
  var k = wl(), f = Se(k), C = me(f);
  Dt(C, { name: "plus" }), de(f), Tt(f, (M) => R(g, M), () => e(g));
  var L = U(f, 2);
  {
    var x = (M) => {
      {
        let E = re(() => (o(), H(() => o().length ? "right" : "left")));
        Ao(M, {
          get anchor() {
            return e(g);
          },
          get align() {
            return e(E);
          },
          maxHeight: null,
          resizable: !0,
          minWidth: 360,
          $$events: { close: $ },
          children: (y, T) => {
            var B = ml(), te = me(B);
            bt(te, t, "default", {}, null), de(B), P(y, B);
          },
          $$slots: { default: !0 }
        });
      }
    };
    ge(L, (M) => {
      e(h) && M(x);
    });
  }
  Me(() => At(f, `left:${e(l) ?? ""}px`)), Re("click", f, v), P(c, k), Ke(), a();
}
var $l = ne(" <!> <!>", 1);
function bl(c, t) {
  We(t, !1);
  const o = () => m(s, "$definition", r), [r, d] = ot(), u = z(), { API: a, definition: s, rows: n } = Je("grid");
  let l = N(t, "column", 8), i = z(`${l().schema.name} migrated`);
  const w = (S) => {
    if (S === "")
      return "Column name can't be empty.";
    if (S in o().schema)
      return "New column name can't be the same as an existing column name.";
    if (S.match(Ds) === null)
      return "Illegal character; must be alpha-numeric.";
  }, p = async () => {
    try {
      await a.migrateColumn(o()._id, l().schema.name, e(i)), ho.success("Column migrated");
    } catch (S) {
      ho.error(`Failed to migrate: ${S.message}`);
    }
    await n.actions.refreshData();
  };
  q(() => e(i), () => {
    R(u, w(e(i)));
  }), ut(), Ge();
  {
    let S = re(() => e(u) !== void 0);
    lo(c, {
      title: "Migrate column",
      confirmText: "Continue",
      cancelText: "Cancel",
      onConfirm: p,
      get disabled() {
        return e(S);
      },
      size: "M",
      children: (I, _) => {
        Be();
        var g = $l(), h = Se(g), v = U(h);
        ln(v, {
          type: "error",
          header: "Are you sure?",
          message: "This will leave bindings which utilised the user relationship column in a state where they will need to be updated to use the new column instead."
        });
        var $ = U(v, 2);
        Es($, {
          label: "New column name",
          get error() {
            return e(u);
          },
          get value() {
            return e(i);
          },
          set value(k) {
            R(i, k);
          },
          $$legacy: !0
        }), Me(() => dt(h, `This operation will kick off a migration of the column "${O(l()), H(() => l().schema.name) ?? ""}"
  to a new column, with the name provided - this operation may take a moment to
  complete. `)), P(I, g);
      },
      $$slots: { default: !0 }
    });
  }
  Ke(), d();
}
var _l = ne('<input type="text" data-grid-ignore="" class="svelte-16y79dd"/>'), Cl = ne('<div class="column-icon svelte-16y79dd"><!></div>'), yl = ne('<div class="clear-icon svelte-16y79dd"><!></div>'), Rl = ne('<div class="sort-indicator svelte-16y79dd"><!></div>'), Sl = ne('<!> <div class="more-icon svelte-16y79dd"><!></div>', 1), xl = ne('<!> <!> <div class="search-icon svelte-16y79dd"><!></div> <div class="name svelte-16y79dd"> </div> <!>', 1), Il = ne('<div class="content svelte-16y79dd"><!></div>'), kl = ne("<!> <!> <!>", 1), Vo = ne("<!> <!> <!> <!>", 1), Ml = ne("<!>  <div><!></div> <!>", 1);
function as(c, t) {
  We(t, !1);
  const o = () => m(E, "$sort", i), r = () => m(y, "$scrollableColumns", i), d = () => m(te, "$config", i), u = () => m(xe, "$inlineFilters", i), a = () => m(oe, "$schema", i), s = () => m(Z, "$definition", i), n = () => m(x, "$isReordering", i), l = () => m(M, "$isResizing", i), [i, w] = ot(), p = z(), S = z(), I = z(), _ = z(), g = z(), h = z(), v = z(), $ = z(), k = z();
  let f = N(t, "column", 8), C = N(t, "idx", 8);
  const {
    reorder: L,
    isReordering: x,
    isResizing: M,
    sort: E,
    scrollableColumns: y,
    dispatch: T,
    subscribe: B,
    config: te,
    ui: j,
    definition: Z,
    datasource: le,
    schema: oe,
    focusedCellId: ue,
    filter: ce,
    inlineFilters: xe,
    keyboardBlocked: _e
  } = Je("grid"), we = [
    $t.STRING,
    $t.OPTIONS,
    $t.NUMBER,
    $t.BIGINT,
    $t.ARRAY,
    $t.LONGFORM
  ];
  let pe = z(), K = z(!1), ae = z(!1), J, A = z(), D = z(), V = z();
  const Y = () => {
    R(K, !1), R(ae, !1);
  }, W = (X) => {
    if (X.calculationType)
      return { ascending: "low-high", descending: "high-low" };
    let Ce = X.schema?.type;
    switch (zs(X.schema) && (Ce = X.schema.responseType), Ce) {
      case $t.NUMBER:
      case $t.BIGINT:
        return { ascending: "low-high", descending: "high-low" };
      case $t.DATETIME:
        return { ascending: "old-new", descending: "new-old" };
      default:
        return { ascending: "A-Z", descending: "Z-A" };
    }
  }, F = (X) => {
    R(D, u()?.find((Ce) => Ce.id === `inline-${X}`)?.value);
  }, G = (X) => {
    const { type: Ce, formulaType: ye } = X.schema;
    return we.includes(Ce) || Ce === $t.FORMULA && ye === Ns.STATIC || Ce === $t.AI;
  }, ie = async () => {
    R(ae, !0), await Zt(), T("edit-column", f().schema);
  }, $e = (X) => {
    j.actions.blur(), (X.touches?.length || X.button === 0) && e($) && (J = setTimeout(
      () => {
        L.actions.startReordering(f().name, X);
      },
      200
    ));
  }, se = () => {
    J && (clearTimeout(J), J = null);
  }, Q = (X) => {
    X.preventDefault(), setTimeout(
      () => {
        j.actions.blur(), R(K, !e(K));
      },
      10
    );
  }, ee = () => {
    E.set([{ column: f().name, order: St.ASCENDING }]), R(K, !1);
  }, Ie = () => {
    E.set([{ column: f().name, order: St.DESCENDING }]), R(K, !1);
  }, be = () => {
    L.actions.moveColumnLeft(f().name), R(K, !1);
  }, ke = () => {
    L.actions.moveColumnRight(f().name), R(K, !1);
  }, Ee = () => {
    le.actions.changePrimaryDisplay(f().name), R(K, !1);
  }, Pe = () => {
    const { related: X } = f(), Ce = { visible: !1 };
    X ? le.actions.addSubSchemaMutation(X.subField, X.field, Ce) : le.actions.addSchemaMutation(f().name, Ce), le.actions.saveSchemaMutations(), R(K, !1);
  }, Ve = async () => {
    R(K, !1);
    let X = `${f().name} copy`, Ce = 2;
    for (; a()[X]; )
      X = `${f().name} copy ${Ce++}`;
    const ye = a()[f().name];
    await le.actions.saveDefinition({
      ...s(),
      schema: {
        ...a(),
        [X]: {
          ...ye,
          name: X,
          schema: { ...ye.schema }
        }
      }
    });
  }, De = () => {
    e(A).show(), R(K, !1);
  }, Ue = async () => {
    et(ue, null), R(D, ""), await Zt(), e(V)?.focus();
  }, Lt = (X) => {
    X.key === "Enter" ? Ae() : X.key === "Escape" && e(V)?.blur();
  }, Pt = () => {
    R(D, null), Ae();
  }, ze = () => {
    e(D) === "" && R(D, null), Ae();
  }, Ae = () => {
    ce.actions.addInlineFilter(f(), e(D));
  }, wt = Zo(Ae, 250), Xe = () => {
    !e(k) || e(v) || (R(K, !0), ie());
  };
  Ot(() => B("close-edit-column", Y)), q(() => (o(), O(f())), () => {
    R(p, o().find((X) => X.column === f().name));
  }), q(() => e(p), () => {
    R(S, !!e(p));
  }), q(() => O(f()), () => {
    R($, !f().primaryDisplay);
  }), q(() => (e($), O(C())), () => {
    R(I, e($) && C() > 0);
  }), q(
    () => (e($), O(C()), r()),
    () => {
      R(_, e($) && C() < r().length - 1);
    }
  ), q(() => O(f()), () => {
    R(g, W(f()));
  }), q(() => O(f()), () => {
    R(h, G(f()));
  }), q(() => O(f()), () => {
    F(f().name);
  }), q(() => e(D), () => {
    R(v, e(D) != null);
  }), q(() => e(D), () => {
    wt(e(D));
  }), q(() => (d(), O(f())), () => {
    R(k, d().canEditColumns && !f().schema.disabled);
  }), q(() => e(K), () => {
    _e.set(e(K));
  }), ut(), Ge();
  var Fe = Ml(), He = Se(Fe);
  Tt(
    ro(He, {
      children: (X, Ce) => {
        bl(X, {
          get column() {
            return f();
          }
        });
      },
      $$slots: { default: !0 },
      $$legacy: !0
    }),
    (X) => R(A, X),
    () => e(A)
  );
  var qe = U(He, 2);
  let ft;
  var xt = me(qe);
  Kt(xt, {
    get width() {
      return O(f()), H(() => f().width);
    },
    get left() {
      return O(f()), H(() => f().__left);
    },
    defaultHeight: !0,
    center: !0,
    $$events: {
      mousedown: $e,
      mouseup: se,
      touchstart: $e,
      touchend: se,
      touchcancel: se,
      contextmenu: Q
    },
    children: (X, Ce) => {
      var ye = xl(), Le = Se(ye);
      {
        var vt = (Ye) => {
          var Oe = _l();
          Ts(Oe), Tt(Oe, (nt) => R(V, nt), () => e(V)), Os(Oe, () => e(D), (nt) => R(D, nt)), Re("blur", Oe, ze), Re("click", Oe, () => ue.set(null)), Re("keydown", Oe, Lt), P(Ye, Oe);
        };
        ge(Le, (Ye) => {
          e(v) && Ye(vt);
        });
      }
      var pt = U(Le, 2);
      {
        var It = (Ye) => {
          var Oe = Cl(), nt = me(Oe);
          {
            let je = re(() => (O(zo), O(f()), H(() => zo(f()))));
            Dt(nt, {
              get name() {
                return e(je);
              },
              size: "M",
              color: "var(--spectrum-global-color-gray-600)",
              hoverable: !0,
              hoverColor: "var(--spectrum-global-color-gray-800)"
            });
          }
          de(Oe), P(Ye, Oe);
        };
        ge(pt, (Ye) => {
          d(), H(() => !d().quiet) && Ye(It);
        });
      }
      var at = U(pt, 2), yt = me(at);
      Dt(yt, { hoverable: !0, size: "S", name: "magnifying-glass" }), de(at);
      var st = U(at, 2), _t = Nt(st, !0), Qe = U(st, 2);
      {
        var Ct = (Ye) => {
          var Oe = yl(), nt = me(Oe);
          Dt(nt, { hoverable: !0, size: "S", name: "x" }), de(Oe), Re("click", Oe, Pt), P(Ye, Oe);
        }, it = (Ye) => {
          var Oe = Sl(), nt = Se(Oe);
          {
            var je = (Ne) => {
              var Rt = Rl(), zt = me(Rt);
              {
                let jt = re(() => (e(p), O(St), H(() => e(p)?.order === St.DESCENDING ? "sort-descending" : "sort-ascending")));
                Dt(zt, {
                  hoverable: !0,
                  size: "S",
                  get name() {
                    return e(jt);
                  }
                });
              }
              de(Rt), P(Ne, Rt);
            };
            ge(nt, (Ne) => {
              e(S) && Ne(je);
            });
          }
          var rt = U(nt, 2), ct = me(rt);
          Dt(ct, { hoverable: !0, size: "S", name: "dots-three-vertical" }), de(rt), Re("click", rt, () => R(K, !0)), P(Ye, Oe);
        };
        ge(Qe, (Ye) => {
          e(v) ? Ye(Ct) : Ye(it, -1);
        });
      }
      Me(() => dt(_t, (O(f()), H(() => f().label)))), Re("click", at, Ue), P(X, ye);
    },
    $$slots: { default: !0 }
  }), de(qe), Tt(qe, (X) => R(pe, X), () => e(pe));
  var he = U(qe, 2);
  {
    var fe = (X) => {
      Ao(X, {
        get anchor() {
          return e(pe);
        },
        align: "left",
        maxHeight: null,
        resizable: !0,
        $$events: { close: Y },
        children: (Ce, ye) => {
          var Le = mt(), vt = Se(Le);
          {
            var pt = (at) => {
              var yt = Il(), st = me(yt);
              bt(st, t, "default", {}, null), de(yt), P(at, yt);
            }, It = (at) => {
              ss(at, {
                children: (yt, st) => {
                  var _t = Vo(), Qe = Se(_t);
                  {
                    var Ct = (je) => {
                      var rt = kl(), ct = Se(rt);
                      {
                        let zt = re(() => !e(k));
                        lt(ct, {
                          icon: "pencil",
                          get disabled() {
                            return e(zt);
                          },
                          $$events: { click: ie },
                          children: (jt, kt) => {
                            Be();
                            var ht = Ze("Edit column");
                            P(jt, ht);
                          },
                          $$slots: { default: !0 }
                        });
                      }
                      var Ne = U(ct, 2);
                      lt(Ne, {
                        icon: "copy",
                        $$events: { click: Ve },
                        children: (zt, jt) => {
                          Be();
                          var kt = Ze("Duplicate column");
                          P(zt, kt);
                        },
                        $$slots: { default: !0 }
                      });
                      var Rt = U(Ne, 2);
                      {
                        let zt = re(() => (d(), O(f()), O(Oo), H(() => !d().canEditColumns || f().primaryDisplay || !Oo(f().schema))));
                        lt(Rt, {
                          icon: "tag",
                          get disabled() {
                            return e(zt);
                          },
                          $$events: { click: Ee },
                          children: (jt, kt) => {
                            Be();
                            var ht = Ze("Use as display column");
                            P(jt, ht);
                          },
                          $$slots: { default: !0 }
                        });
                      }
                      P(je, rt);
                    };
                    ge(Qe, (je) => {
                      d(), H(() => d().canEditColumns) && je(Ct);
                    });
                  }
                  var it = U(Qe, 2);
                  {
                    let je = re(() => (O(io), O(f()), e(p), O(St), H(() => !io(f().schema) || e(p)?.order === St.ASCENDING)));
                    lt(it, {
                      icon: "sort-ascending",
                      get disabled() {
                        return e(je);
                      },
                      $$events: { click: ee },
                      children: (rt, ct) => {
                        Be();
                        var Ne = Ze();
                        Me(() => dt(Ne, `Sort ${e(g), H(() => e(g).ascending) ?? ""}`)), P(rt, Ne);
                      },
                      $$slots: { default: !0 }
                    });
                  }
                  var Ye = U(it, 2);
                  {
                    let je = re(() => (O(io), O(f()), e(p), O(St), H(() => !io(f().schema) || e(p)?.order === St.DESCENDING)));
                    lt(Ye, {
                      icon: "sort-descending",
                      get disabled() {
                        return e(je);
                      },
                      $$events: { click: Ie },
                      children: (rt, ct) => {
                        Be();
                        var Ne = Ze();
                        Me(() => dt(Ne, `Sort ${e(g), H(() => e(g).descending) ?? ""}`)), P(rt, Ne);
                      },
                      $$slots: { default: !0 }
                    });
                  }
                  var Oe = U(Ye, 2);
                  {
                    var nt = (je) => {
                      var rt = Vo(), ct = Se(rt);
                      {
                        let kt = re(() => !e(I));
                        lt(ct, {
                          get disabled() {
                            return e(kt);
                          },
                          icon: "caret-left",
                          $$events: { click: be },
                          children: (ht, Wt) => {
                            Be();
                            var Xt = Ze("Move left");
                            P(ht, Xt);
                          },
                          $$slots: { default: !0 }
                        });
                      }
                      var Ne = U(ct, 2);
                      {
                        let kt = re(() => !e(_));
                        lt(Ne, {
                          get disabled() {
                            return e(kt);
                          },
                          icon: "caret-right",
                          $$events: { click: ke },
                          children: (ht, Wt) => {
                            Be();
                            var Xt = Ze("Move right");
                            P(ht, Xt);
                          },
                          $$slots: { default: !0 }
                        });
                      }
                      var Rt = U(Ne, 2);
                      {
                        let kt = re(() => (d(), O(f()), H(() => !d().canEditColumns || f().primaryDisplay || !d().canHideColumns)));
                        lt(Rt, {
                          get disabled() {
                            return e(kt);
                          },
                          icon: "eye-slash",
                          $$events: { click: Pe },
                          children: (ht, Wt) => {
                            Be();
                            var Xt = Ze("Hide column");
                            P(ht, Xt);
                          },
                          $$slots: { default: !0 }
                        });
                      }
                      var zt = U(Rt, 2);
                      {
                        var jt = (kt) => {
                          lt(kt, {
                            icon: "user",
                            $$events: { click: De },
                            children: (ht, Wt) => {
                              Be();
                              var Xt = Ze("Migrate to user column");
                              P(ht, Xt);
                            },
                            $$slots: { default: !0 }
                          });
                        };
                        ge(zt, (kt) => {
                          d(), O(f()), O(Po), H(() => d().canEditColumns && f().schema.type === "link" && f().schema.tableId === Po.USERS && !f().schema.autocolumn) && kt(jt);
                        });
                      }
                      P(je, rt);
                    };
                    ge(Oe, (je) => {
                      d(), H(() => d().canEditColumns) && je(nt);
                    });
                  }
                  P(yt, _t);
                },
                $$slots: { default: !0 }
              });
            };
            ge(vt, (at) => {
              e(ae) ? at(pt) : at(It, -1);
            });
          }
          P(Ce, Le);
        },
        $$slots: { default: !0 }
      });
    };
    ge(he, (X) => {
      e(K) && X(fe);
    });
  }
  Me(() => {
    ft = tt(qe, 1, "header-cell svelte-16y79dd", null, ft, {
      open: e(K),
      searchable: e(h),
      searching: e(v),
      disabled: n() || l(),
      sticky: C() === "sticky"
    }), At(qe, `flex: 0 0 ${O(f()), H(() => f().width) ?? ""}px;`);
  }), Re("dblclick", qe, Xe), P(c, Fe), Ke(), w();
}
var Al = ne('<div class="row svelte-faf6sa"></div>'), Ll = ne('<div class="header svelte-faf6sa"><!> <!></div>');
function Pl(c, t) {
  We(t, !1);
  const o = () => m(l, "$scrollableColumns", s), r = () => m(i, "$config", s), d = () => m(p, "$datasource", s), u = () => m(w, "$hasNonAutoColumn", s), a = () => m(S, "$loading", s), [s, n] = ot(), {
    scrollableColumns: l,
    config: i,
    hasNonAutoColumn: w,
    datasource: p,
    loading: S
  } = Je("grid");
  Ge();
  var I = Ll(), _ = me(I);
  so(_, {
    scrollHorizontally: !0,
    children: (v, $) => {
      var k = Al();
      Ft(k, 5, o, Ht, (f, C, L) => {
        as(f, {
          get column() {
            return e(C);
          },
          idx: L,
          children: (x, M) => {
            var E = mt(), y = Se(E);
            bt(y, t, "edit-column", {}, null), P(x, E);
          },
          $$slots: { default: !0 }
        });
      }), de(k), P(v, k);
    },
    $$slots: { default: !0 }
  });
  var g = U(_, 2);
  {
    var h = (v) => {
      var $ = mt(), k = Se($);
      es(k, d, (f) => {
        {
          let C = re(() => !u() && !a());
          ns(f, {
            text: "Click here to create your first column",
            get type() {
              return xo.Info;
            },
            get condition() {
              return e(C);
            },
            children: (L, x) => {
              pl(L, {
                children: (M, E) => {
                  var y = mt(), T = Se(y);
                  bt(T, t, "add-column", {}, null), P(M, y);
                },
                $$slots: { default: !0 }
              });
            },
            $$slots: { default: !0 }
          });
        }
      }), P(v, $);
    };
    ge(g, (v) => {
      r().canEditColumns && v(h);
    });
  }
  de(I), P(c, I), Ke(), n();
}
var Uo = ne("<div></div>"), El = ne("<!> <!>", 1);
function Dl(c, t) {
  We(t, !1);
  const o = () => m(oe, "$height", I), r = () => m(M, "$contentHeight", I), d = () => m(le, "$scrollTop", I), u = () => m(E, "$maxScrollTop", I), a = () => m(B, "$screenWidth", I), s = () => m(y, "$contentWidth", I), n = () => m(Z, "$scrollLeft", I), l = () => m(T, "$maxScrollLeft", I), i = () => m(ce, "$menu", I), w = () => m(xe, "$focusedCellAPI", I), p = () => m(j, "$showVScrollbar", I), S = () => m(te, "$showHScrollbar", I), [I, _] = ot(), g = z(), h = z(), v = z(), $ = z(), k = z(), f = z(), C = z(), L = z(), {
    scroll: x,
    contentHeight: M,
    maxScrollTop: E,
    contentWidth: y,
    maxScrollLeft: T,
    screenWidth: B,
    showHScrollbar: te,
    showVScrollbar: j,
    scrollLeft: Z,
    scrollTop: le,
    height: oe,
    isDragging: ue,
    menu: ce,
    focusedCellAPI: xe
  } = Je("grid");
  let _e, we, pe = z(!1), K = z(!1);
  const ae = () => {
    i().visible && ce.actions.close(), w()?.blur();
  }, J = (Q) => {
    Q.preventDefault(), _e = Yt(Q).y, we = d(), document.addEventListener("mousemove", A), document.addEventListener("touchmove", A), document.addEventListener("mouseup", D), document.addEventListener("touchend", D), R(pe, !0), ae();
  }, A = Ro((Q) => {
    const Ie = (Yt(Q).y - _e) / e(v), be = we + Ie * u();
    x.update((ke) => ({
      ...ke,
      top: Math.max(0, Math.min(be, u()))
    }));
  }), D = () => {
    document.removeEventListener("mousemove", A), document.removeEventListener("touchmove", A), document.removeEventListener("mouseup", D), document.removeEventListener("touchend", D), R(pe, !1);
  }, V = (Q) => {
    Q.preventDefault(), _e = Yt(Q).x, we = n(), document.addEventListener("mousemove", Y), document.addEventListener("touchmove", Y), document.addEventListener("mouseup", W), document.addEventListener("touchend", W), R(K, !0), ae();
  }, Y = Ro((Q) => {
    const Ie = (Yt(Q).x - _e) / e(C), be = we + Ie * l();
    x.update((ke) => ({
      ...ke,
      left: Math.max(0, Math.min(be, l()))
    }));
  }), W = () => {
    document.removeEventListener("mousemove", Y), document.removeEventListener("touchmove", Y), document.removeEventListener("mouseup", W), document.removeEventListener("touchend", W), R(K, !1);
  };
  q(() => (e(pe), e(K)), () => {
    ue.set(e(pe) || e(K));
  }), q(() => (o(), Gt), () => {
    R(g, o() - 2 * Gt);
  }), q(() => (o(), r(), e(g)), () => {
    R(h, Math.max(50, o() / r() * e(g)));
  }), q(() => (e(g), e(h)), () => {
    R(v, e(g) - e(h));
  }), q(
    () => (e(v), d(), u()),
    () => {
      R($, Gt + qt + e(v) * (d() / u()));
    }
  ), q(() => (a(), Gt), () => {
    R(k, a() - 2 * Gt);
  }), q(() => (a(), s(), e(k)), () => {
    R(f, Math.max(50, a() / s() * e(k)));
  }), q(() => (e(k), e(f)), () => {
    R(C, e(k) - e(f));
  }), q(
    () => (e(C), n(), l()),
    () => {
      R(L, Gt + e(C) * (n() / l()));
    }
  ), ut(), Ge();
  var F = El(), G = Se(F);
  {
    var ie = (Q) => {
      var ee = Uo();
      let Ie;
      Me(() => {
        Ie = tt(ee, 1, "v-scrollbar svelte-vcympb", null, Ie, { dragging: e(pe) }), At(ee, `top:${e($) ?? ""}px; height:${e(h) ?? ""}px;`);
      }), Re("mousedown", ee, J), Re("touchstart", ee, J), P(Q, ee);
    };
    ge(G, (Q) => {
      p() && Q(ie);
    });
  }
  var $e = U(G, 2);
  {
    var se = (Q) => {
      var ee = Uo();
      let Ie;
      Me(() => {
        Ie = tt(ee, 1, "h-scrollbar svelte-vcympb", null, Ie, { dragging: e(K) }), At(ee, `left:${e(L) ?? ""}px; width:${e(f) ?? ""}px;`);
      }), Re("mousedown", ee, V), Re("touchstart", ee, V), P(Q, ee);
    };
    ge($e, (Q) => {
      S() && Q(se);
    });
  }
  P(c, F), Ke(), _();
}
var Tl = ne("<!> <!>", 1), Ol = ne("<!> <!> <!>", 1), zl = ne("<!> <!> <!> <!> <!> <!> <!> <!>", 1), Nl = ne('<div class="menu-anchor svelte-16xtmtp"></div> <!>', 1);
function Fl(c, t) {
  We(t, !1);
  const o = () => m($, "$menu", S), r = () => m(L, "$focusedRowId", S), d = () => m(te, "$visibleColumns", S), u = () => m(v, "$focusedRow", S), a = () => m(x, "$notifications", S), s = () => m(f, "$config", S), n = () => m(E, "$selectedRowCount", S), l = () => m(y, "$copyAllowed", S), i = () => m(T, "$pasteAllowed", S), w = () => m(B, "$selectedCellCount", S), p = () => m(M, "$hasBudibaseIdentifiers", S), [S, I] = ot(), _ = z(), g = z(), h = z(), {
    focusedRow: v,
    menu: $,
    rows: k,
    config: f,
    dispatch: C,
    focusedRowId: L,
    notifications: x,
    hasBudibaseIdentifiers: M,
    selectedRowCount: E,
    copyAllowed: y,
    pasteAllowed: T,
    selectedCellCount: B,
    visibleColumns: te,
    selectedCells: j
  } = Je("grid");
  let Z = z();
  const le = (ae) => `left:${ae.left}px; top:${ae.top}px;`, oe = () => {
    $.actions.close(), k.actions.deleteRows([u()]), a().success("Deleted 1 row");
  }, ue = async () => {
    $.actions.close();
    const ae = await k.actions.duplicateRow(u());
    if (ae) {
      const J = d()[0], A = d()[d().length - 1], D = gt(ae._id, J.name), V = gt(ae._id, A.name);
      j.actions.selectRange(D, V);
    }
  }, ce = async (ae) => {
    await Jo(ae), a().success("Copied to clipboard");
  }, xe = async () => {
    $.actions.close(), await k.actions.applyRowChanges({ rowId: r() }), a().success("Generated AI columns");
  };
  q(() => o(), () => {
    R(_, le(o()));
  }), q(() => (r(), Mt), () => {
    R(g, r() === Mt);
  }), q(() => (d(), $t), () => {
    R(h, d().some((ae) => ae.schema.type === $t.AI));
  }), ut(), Ge();
  var _e = Nl(), we = Se(_e);
  Tt(we, (ae) => R(Z, ae), () => e(Z));
  var pe = U(we, 2);
  {
    var K = (ae) => {
      var J = mt(), A = Se(J);
      es(A, () => e(_), (D) => {
        Ao(D, {
          get anchor() {
            return e(Z);
          },
          maxHeight: null,
          $$events: {
            close: function(...V) {
              $.actions.close?.apply(this, V);
            }
          },
          children: (V, Y) => {
            ss(V, {
              children: (W, F) => {
                var G = mt(), ie = Se(G);
                {
                  var $e = (ee) => {
                    var Ie = Tl(), be = Se(Ie);
                    {
                      let Ee = re(() => (s(), n(), H(() => !s().canAddRows || n() > 50)));
                      lt(be, {
                        icon: "copy",
                        get disabled() {
                          return e(Ee);
                        },
                        $$events: {
                          click: [
                            () => C("request-bulk-duplicate"),
                            function(...Pe) {
                              $.actions.close?.apply(this, Pe);
                            }
                          ]
                        },
                        children: (Pe, Ve) => {
                          Be();
                          var De = Ze();
                          Me(() => dt(De, `Duplicate ${n() ?? ""} rows`)), P(Pe, De);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                    var ke = U(be, 2);
                    {
                      let Ee = re(() => (s(), H(() => !s().canDeleteRows)));
                      lt(ke, {
                        icon: "trash",
                        get disabled() {
                          return e(Ee);
                        },
                        $$events: {
                          click: [
                            () => C("request-bulk-delete"),
                            function(...Pe) {
                              $.actions.close?.apply(this, Pe);
                            }
                          ]
                        },
                        children: (Pe, Ve) => {
                          Be();
                          var De = Ze();
                          Me(() => dt(De, `Delete ${n() ?? ""} rows`)), P(Pe, De);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                    P(ee, Ie);
                  }, se = (ee) => {
                    var Ie = Ol(), be = Se(Ie);
                    {
                      let Pe = re(() => !l());
                      lt(be, {
                        icon: "copy",
                        get disabled() {
                          return e(Pe);
                        },
                        $$events: {
                          click: [
                            () => C("copy"),
                            function(...Ve) {
                              $.actions.close?.apply(this, Ve);
                            }
                          ]
                        },
                        children: (Ve, De) => {
                          Be();
                          var Ue = Ze("Copy");
                          P(Ve, Ue);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                    var ke = U(be, 2);
                    {
                      let Pe = re(() => !i());
                      lt(ke, {
                        icon: "clipboard-text",
                        get disabled() {
                          return e(Pe);
                        },
                        $$events: {
                          click: [
                            () => C("paste"),
                            function(...Ve) {
                              $.actions.close?.apply(this, Ve);
                            }
                          ]
                        },
                        children: (Ve, De) => {
                          Be();
                          var Ue = Ze("Paste");
                          P(Ve, Ue);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                    var Ee = U(ke, 2);
                    {
                      let Pe = re(() => (s(), H(() => !s().canEditRows)));
                      lt(Ee, {
                        icon: "trash",
                        get disabled() {
                          return e(Pe);
                        },
                        $$events: { click: () => C("request-bulk-delete") },
                        children: (Ve, De) => {
                          Be();
                          var Ue = Ze();
                          Me(() => dt(Ue, `Delete ${w() ?? ""} cells`)), P(Ve, Ue);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                    P(ee, Ie);
                  }, Q = (ee) => {
                    var Ie = zl(), be = Se(Ie);
                    {
                      let ze = re(() => !l());
                      lt(be, {
                        icon: "copy",
                        get disabled() {
                          return e(ze);
                        },
                        $$events: {
                          click: [
                            () => C("copy"),
                            function(...Ae) {
                              $.actions.close?.apply(this, Ae);
                            }
                          ]
                        },
                        children: (Ae, wt) => {
                          Be();
                          var Xe = Ze("Copy");
                          P(Ae, Xe);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                    var ke = U(be, 2);
                    {
                      let ze = re(() => !i());
                      lt(ke, {
                        icon: "clipboard-text",
                        get disabled() {
                          return e(ze);
                        },
                        $$events: {
                          click: [
                            () => C("paste"),
                            function(...Ae) {
                              $.actions.close?.apply(this, Ae);
                            }
                          ]
                        },
                        children: (Ae, wt) => {
                          Be();
                          var Xe = Ze("Paste");
                          P(Ae, Xe);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                    var Ee = U(ke, 2);
                    {
                      let ze = re(() => (e(g), s(), H(() => e(g) || !s().canEditRows || !s().canExpandRows)));
                      lt(Ee, {
                        icon: "arrows-out-simple",
                        get disabled() {
                          return e(ze);
                        },
                        $$events: {
                          click: [
                            () => C("edit-row", u()),
                            function(...Ae) {
                              $.actions.close?.apply(this, Ae);
                            }
                          ]
                        },
                        children: (Ae, wt) => {
                          Be();
                          var Xe = Ze("Edit row in modal");
                          P(Ae, Xe);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                    var Pe = U(Ee, 2);
                    {
                      let ze = re(() => (e(g), u(), p(), H(() => e(g) || !u()?._id || !p())));
                      lt(Pe, {
                        icon: "copy",
                        get disabled() {
                          return e(ze);
                        },
                        $$events: {
                          click: [
                            () => ce(u()?._id),
                            function(...Ae) {
                              $.actions.close?.apply(this, Ae);
                            }
                          ]
                        },
                        children: (Ae, wt) => {
                          Be();
                          var Xe = Ze("Copy row _id");
                          P(Ae, Xe);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                    var Ve = U(Pe, 2);
                    {
                      let ze = re(() => (e(g), u(), p(), H(() => e(g) || !u()?._rev || !p())));
                      lt(Ve, {
                        icon: "copy",
                        get disabled() {
                          return e(ze);
                        },
                        $$events: {
                          click: [
                            () => ce(u()?._rev),
                            function(...Ae) {
                              $.actions.close?.apply(this, Ae);
                            }
                          ]
                        },
                        children: (Ae, wt) => {
                          Be();
                          var Xe = Ze("Copy row _rev");
                          P(Ae, Xe);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                    var De = U(Ve, 2);
                    {
                      let ze = re(() => (e(g), s(), H(() => e(g) || !s().canAddRows)));
                      lt(De, {
                        icon: "copy",
                        get disabled() {
                          return e(ze);
                        },
                        $$events: { click: ue },
                        children: (Ae, wt) => {
                          Be();
                          var Xe = Ze("Duplicate row");
                          P(Ae, Xe);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                    var Ue = U(De, 2);
                    {
                      let ze = re(() => (e(g), s(), H(() => e(g) || !s().canDeleteRows)));
                      lt(Ue, {
                        icon: "trash",
                        get disabled() {
                          return e(ze);
                        },
                        $$events: { click: oe },
                        children: (Ae, wt) => {
                          Be();
                          var Xe = Ze("Delete row");
                          P(Ae, Xe);
                        },
                        $$slots: { default: !0 }
                      });
                    }
                    var Lt = U(Ue, 2);
                    {
                      var Pt = (ze) => {
                        {
                          let Ae = re(() => e(g) || !e(h));
                          lt(ze, {
                            icon: "magic-wand",
                            get disabled() {
                              return e(Ae);
                            },
                            $$events: { click: xe },
                            children: (wt, Xe) => {
                              Be();
                              var Fe = Ze("Generate AI Columns");
                              P(wt, Fe);
                            },
                            $$slots: { default: !0 }
                          });
                        }
                      };
                      ge(Lt, (ze) => {
                        s(), H(() => s().aiEnabled) && ze(Pt);
                      });
                    }
                    P(ee, Ie);
                  };
                  ge(ie, (ee) => {
                    o(), H(() => o().multiRowMode) ? ee($e) : (o(), H(() => o().multiCellMode) ? ee(se, 1) : ee(Q, -1));
                  });
                }
                P(W, G);
              },
              $$slots: { default: !0 }
            });
          },
          $$slots: { default: !0 }
        });
      }), P(ae, J);
    };
    ge(pe, (ae) => {
      o(), H(() => o().visible) && ae(K);
    });
  }
  Me(() => At(we, e(_))), P(c, _e), Ke(), I();
}
var Hl = ne("<div> </div>"), jl = ne("<div><!></div> <!>", 1), Bl = ne('<div class="delete svelte-2znkzf"><!></div>'), Vl = ne("<div><!></div>"), Ul = ne("<div><!> <!></div>");
function fo(c, t) {
  const o = ko(t);
  We(t, !1);
  const r = () => m(I, "$config", d), [d, u] = ot();
  let a = N(t, "row", 8), s = N(t, "rowFocused", 8, !1), n = N(t, "rowHovered", 8, !1), l = N(t, "rowSelected", 8, !1), i = N(t, "expandable", 8, !1), w = N(t, "disableNumber", 8, !1), p = N(t, "defaultHeight", 8, !1), S = N(t, "disabled", 8, !1);
  const { config: I, dispatch: _, selectedRows: g } = Je("grid"), h = Wo(), v = (f) => {
    f.stopPropagation(), h("select");
    const C = a()?._id;
    C && (f.shiftKey ? l() ? f.preventDefault() : g.actions.bulkSelectRows(C) : g.actions.toggleRow(C));
  }, $ = (f) => {
    f.stopPropagation(), _("request-bulk-delete");
  }, k = (f) => {
    f.stopPropagation(), h("expand");
  };
  Ge();
  {
    let f = re(() => s() || n()), C = re(() => (O(a()), H(() => a()?.__idx))), L = re(() => (O(a()), H(() => a()?.__metadata?.row)));
    Kt(c, {
      get width() {
        return Qt;
      },
      get highlighted() {
        return e(f);
      },
      get selected() {
        return l();
      },
      get defaultHeight() {
        return p();
      },
      get rowIdx() {
        return e(C);
      },
      get metadata() {
        return e(L);
      },
      children: (x, M) => {
        var E = Ul();
        let y;
        var T = me(E);
        {
          var B = (oe) => {
            var ue = mt(), ce = Se(ue);
            bt(ce, t, "default", {}, null), P(oe, ue);
          }, te = (oe) => {
            var ue = jl(), ce = Se(ue);
            let xe;
            var _e = me(ce);
            Fs(_e, {
              get value() {
                return l();
              },
              get disabled() {
                return S();
              }
            }), de(ce);
            var we = U(ce, 2);
            {
              var pe = (K) => {
                var ae = Hl();
                let J;
                var A = Nt(ae, !0);
                Me(() => {
                  J = tt(ae, 1, "number svelte-2znkzf", null, J, { visible: !(l() || n() || s()) }), dt(A, (O(a()), H(() => a().__idx + 1)));
                }), P(K, ae);
              };
              ge(we, (K) => {
                w() || K(pe);
              });
            }
            Me(() => xe = tt(ce, 1, "checkbox svelte-2znkzf", null, xe, {
              visible: w() || l() || n() || s()
            })), Re("click", ce, v), P(oe, ue);
          };
          ge(T, (oe) => {
            H(() => o.default) ? oe(B) : oe(te, -1);
          });
        }
        var j = U(T, 2);
        {
          var Z = (oe) => {
            var ue = Bl(), ce = me(ue);
            Dt(ce, {
              name: "trash",
              size: "S",
              color: "var(--spectrum-global-color-red-400)"
            }), de(ue), Re("click", ue, $), P(oe, ue);
          }, le = (oe) => {
            var ue = Vl();
            let ce;
            var xe = me(ue);
            Dt(xe, {
              size: "S",
              name: "arrows-out-simple",
              hoverable: !0,
              $$events: { click: k }
            }), de(ue), Me(() => ce = tt(ue, 1, "expand svelte-2znkzf", null, ce, { visible: r().canExpandRows && i() })), P(oe, ue);
          };
          ge(j, (oe) => {
            O(l()), r(), H(() => l() && r().canDeleteRows) ? oe(Z) : oe(le, -1);
          });
        }
        de(E), Me(() => y = tt(E, 1, "gutter svelte-2znkzf", null, y, { selectable: r().canSelectRows })), P(x, E);
      },
      $$slots: { default: !0 }
    });
  }
  Ke(), u();
}
var ql = ne('<div class="key svelte-1l9ya9s"> </div>'), Wl = ne("<div></div>");
function Io(c, t) {
  We(t, !1);
  const o = z();
  let r = N(t, "keybind", 8), d = N(t, "padded", 8, !1), u = N(t, "overlay", 8, !1);
  const a = (l) => l?.split("+").map((i) => i.toLowerCase() === "ctrl" ? navigator.platform.startsWith("Mac") ? "⌘" : i : i.toLowerCase() === "enter" ? "↵" : i);
  q(() => O(r()), () => {
    R(o, a(r()));
  }), ut(), Ge();
  var s = Wl();
  let n;
  Ft(s, 5, () => e(o), Ht, (l, i) => {
    var w = ql(), p = Nt(w, !0);
    Me(() => dt(p, e(i))), P(l, w);
  }), de(s), Me(() => n = tt(s, 1, "keys svelte-1l9ya9s", null, n, { padded: d(), overlay: u() })), P(c, s), Ke();
}
var Gl = ne('<div class="row svelte-4ow95q"><!> <!></div>'), Kl = ne('<div class="row blank svelte-4ow95q"><!> <!></div>'), Xl = ne("<!> <!>", 1), Yl = ne('<div><div class="header row svelte-4ow95q"><!> <!></div>  <!></div>');
function Jl(c, t) {
  We(t, !1);
  const o = () => m(C, "$rows", h), r = () => m(L, "$selectedRows", h), d = () => m(x, "$displayColumn", h), u = () => m(Z, "$scrollLeft", h), a = () => m(M, "$renderedRows", h), s = () => m(y, "$hoveredRowId", h), n = () => m(xe, "$selectedCellCount", h), l = () => m(ce, "$isSelectingCells", h), i = () => m(j, "$focusedRow", h), w = () => m(ue, "$isDragging", h), p = () => m(B, "$selectedCellMap", h), S = () => m(E, "$focusedCellId", h), I = () => m(te, "$userCellMap", h), _ = () => m(oe, "$contentLines", h), g = () => m(T, "$config", h), [h, v] = ot(), $ = z(), k = z(), f = z(), {
    rows: C,
    selectedRows: L,
    displayColumn: x,
    renderedRows: M,
    focusedCellId: E,
    hoveredRowId: y,
    config: T,
    selectedCellMap: B,
    userCellMap: te,
    focusedRow: j,
    scrollLeft: Z,
    dispatch: le,
    contentLines: oe,
    isDragging: ue,
    isSelectingCells: ce,
    selectedCellCount: xe
  } = Je("grid"), _e = () => {
    if (e(k) === e($))
      et(L, {});
    else {
      let Y = {};
      o().forEach((W) => {
        Y[W._id] = !0;
      }), et(L, Y);
    }
  };
  q(() => o(), () => {
    R($, o().length);
  }), q(() => r(), () => {
    R(k, Object.values(r()).length);
  }), q(() => d(), () => {
    R(f, Qt + (d()?.width || 0));
  }), ut(), Ge();
  var we = Yl();
  let pe;
  var K = me(we), ae = me(K);
  {
    let V = re(() => e(k) && e(k) === e($)), Y = re(() => (a(), H(() => !a().length)));
    fo(ae, {
      disableNumber: !0,
      defaultHeight: !0,
      get rowSelected() {
        return e(V);
      },
      get disabled() {
        return e(Y);
      },
      $$events: { select: _e }
    });
  }
  var J = U(ae, 2);
  {
    var A = (V) => {
      as(V, {
        get column() {
          return d();
        },
        orderable: !1,
        idx: "sticky",
        children: (Y, W) => {
          var F = mt(), G = Se(F);
          bt(G, t, "edit-column", {}, null), P(Y, F);
        },
        $$slots: { default: !0 }
      });
    };
    ge(J, (V) => {
      d() && V(A);
    });
  }
  de(K);
  var D = U(K, 2);
  so(D, {
    scrollVertically: !0,
    attachHandlers: !0,
    children: (V, Y) => {
      var W = Xl(), F = Se(W);
      Ft(F, 1, a, Ht, ($e, se, Q) => {
        const ee = re(() => (r(), e(se), H(() => !!r()[e(se)._id]))), Ie = re(() => (s(), e(se), n(), l(), H(() => s() === e(se)._id && (!n() || !l())))), be = re(() => (i(), e(se), H(() => i()?._id === e(se)._id))), ke = re(() => (O(gt), e(se), d(), H(() => gt(e(se)._id, d()?.name))));
        var Ee = Gl(), Pe = me(Ee);
        fo(Pe, {
          get row() {
            return e(se);
          },
          get rowFocused() {
            return e(be);
          },
          get rowHovered() {
            return e(Ie);
          },
          get rowSelected() {
            return e(ee);
          }
        });
        var Ve = U(Pe, 2);
        {
          var De = (Ue) => {
            {
              let Lt = re(() => e(Ie) || e(be)), Pt = re(() => S() === e(ke));
              wo(Ue, {
                get row() {
                  return e(se);
                },
                get cellId() {
                  return e(ke);
                },
                get rowFocused() {
                  return e(be);
                },
                get rowSelected() {
                  return e(ee);
                },
                get cellSelected() {
                  return p(), O(e(ke)), H(() => p()[e(ke)]);
                },
                get highlighted() {
                  return e(Lt);
                },
                get rowIdx() {
                  return e(se), H(() => e(se).__idx);
                },
                topRow: Q === 0,
                get focused() {
                  return e(Pt);
                },
                get selectedUser() {
                  return I(), O(e(ke)), H(() => I()[e(ke)]);
                },
                get width() {
                  return d(), H(() => d().width);
                },
                get column() {
                  return d();
                },
                get contentLines() {
                  return _();
                },
                get isSelectingCells() {
                  return l();
                }
              });
            }
          };
          ge(Ve, (Ue) => {
            d() && Ue(De);
          });
        }
        de(Ee), Re("mouseenter", Ee, function(...Ue) {
          (w() ? null : () => et(y, e(se)._id))?.apply(this, Ue);
        }), Re("mouseleave", Ee, function(...Ue) {
          (w() ? null : () => et(y, null))?.apply(this, Ue);
        }), Re("click", Ee, () => le("rowclick", C.actions.cleanRow(e(se)))), P($e, Ee);
      });
      var G = U(F, 2);
      {
        var ie = ($e) => {
          var se = Kl(), Q = me(se);
          {
            let be = re(() => s() === Jt);
            fo(Q, {
              get rowHovered() {
                return e(be);
              },
              children: (ke, Ee) => {
                Dt(ke, { name: "plus", color: "var(--spectrum-global-color-gray-500)" });
              },
              $$slots: { default: !0 }
            });
          }
          var ee = U(Q, 2);
          {
            var Ie = (be) => {
              {
                let ke = re(() => s() === Jt);
                Kt(be, {
                  get width() {
                    return d(), H(() => d().width);
                  },
                  get highlighted() {
                    return e(ke);
                  },
                  children: (Ee, Pe) => {
                    Io(Ee, { padded: !0, keybind: "Ctrl+Enter" });
                  },
                  $$slots: { default: !0 }
                });
              }
            };
            ge(ee, (be) => {
              d() && be(Ie);
            });
          }
          de(se), Re("mouseenter", se, function(...be) {
            (w() ? null : () => et(y, Jt))?.apply(this, be);
          }), Re("mouseleave", se, function(...be) {
            (w() ? null : () => et(y, null))?.apply(this, be);
          }), Re("click", se, () => le("add-row-inline")), P($e, se);
        };
        ge(G, ($e) => {
          g(), H(() => g().canAddRows) && $e(ie);
        });
      }
      P(V, W);
    },
    $$slots: { default: !0 }
  }), de(we), Me(() => {
    pe = tt(we, 1, "sticky-column svelte-4ow95q", null, pe, { scrolled: u() > 0 }), At(we, `flex: 0 0 ${e(f) ?? ""}px`);
  }), P(c, we), Ke(), v();
}
var Ql = ne('<div class="users svelte-hpmhfu"></div>');
function Zl(c, t) {
  We(t, !1);
  const o = () => m(a, "$users", r), [r, d] = ot(), u = z(), { users: a } = Je("grid"), s = (l) => {
    let i = {};
    return l?.forEach((w) => {
      i[w.email] = w;
    }), Object.values(i);
  };
  q(() => o(), () => {
    R(u, s(o()));
  }), ut(), Ge();
  var n = Ql();
  Ft(n, 5, () => e(u), Ht, (l, i) => {
    tn(l, {
      get user() {
        return e(i);
      }
    });
  }), de(n), P(c, n), Ke(), d();
}
function ea(c, t) {
  We(t, !1);
  const o = () => m(E, "$gridFocused", _), r = () => m(y, "$keyboardBlocked", _), d = () => m(x, "$config", _), u = () => m(T, "$selectedCellCount", _), a = () => m(v, "$focusedCellId", _), s = () => m(L, "$selectedRowCount", _), n = () => m(f, "$focusedCellAPI", _), l = () => m(h, "$rows", _), i = () => m($, "$visibleColumns", _), w = () => m(te, "$cellSelection", _), p = () => m(j, "$columnLookupMap", _), S = () => m(Z, "$focusedRowId", _), I = () => m(k, "$rowLookupMap", _), [_, g] = ot(), {
    rows: h,
    focusedCellId: v,
    visibleColumns: $,
    rowLookupMap: k,
    focusedCellAPI: f,
    dispatch: C,
    selectedRowCount: L,
    config: x,
    menu: M,
    gridFocused: E,
    keyboardBlocked: y,
    selectedCellCount: T,
    selectedCells: B,
    cellSelection: te,
    columnLookupMap: j,
    focusedRowId: Z
  } = Je("grid"), le = [
    ".spectrum-Modal",
    ".date-time-popover",
    "#builder-side-panel-container",
    "[data-grid-ignore]"
  ], oe = (J) => {
    if (!o() || r())
      return;
    if (J.target?.closest) {
      for (let V of le)
        if (J.target.closest(V))
          return;
    }
    if (J.key === "Enter" && J.isComposing)
      return;
    const A = (V) => {
      J.preventDefault(), V();
    };
    if (J.metaKey || J.ctrlKey)
      switch (J.key) {
        case "c":
          return A(() => C("copy"));
        case "v":
          return C("paste");
        case "Enter":
          return A(() => {
            d().canAddRows && C("add-row-inline");
          });
      }
    if (u())
      switch (J.key) {
        case "Escape":
          return A(B.actions.clear);
        case "Delete":
        case "Backspace":
          return A(() => C("request-bulk-delete"));
      }
    if (!a()) {
      J.key === "Tab" || J.key?.startsWith("Arrow") ? A(ue) : (J.key === "Delete" || J.key === "Backspace") && A(() => {
        s() && d().canDeleteRows && C("request-bulk-delete");
      });
      return;
    }
    const D = n();
    if (J.key === "Escape")
      return A(() => {
        D?.isActive() ? setTimeout(D?.blur, 10) : et(v, null), M.actions.close();
      });
    if (J.key === "Tab")
      return A(() => {
        D?.blur?.(), ce(1);
      });
    if (!(!D?.isReadonly() && D?.onKeyDown?.(J)) && !(J.metaKey || J.ctrlKey))
      switch (J.key) {
        case "ArrowLeft":
          return A(() => ce(-1, J.shiftKey));
        case "ArrowRight":
          return A(() => ce(1, J.shiftKey));
        case "ArrowUp":
          return A(() => xe(-1, J.shiftKey));
        case "ArrowDown":
          return A(() => xe(1, J.shiftKey));
        case "Delete":
        case "Backspace":
          return A(() => {
            s() && d().canDeleteRows ? C("request-bulk-delete") : _e();
          });
        case "Enter":
          return A(we);
        default:
          return A(() => ae(J.key, J.which));
      }
  }, ue = () => {
    const J = l()[0];
    if (!J)
      return;
    const A = i()[0];
    A && v.set(gt(J._id, A.name));
  }, ce = (J, A) => {
    let D = a();
    if (A && u() && (D = w().targetCellId), !D)
      return;
    const { rowId: V, field: Y } = Et(D), W = p()[Y].__idx, F = i()[W + J];
    if (!F)
      return;
    const G = gt(V, F.name);
    A ? u() ? (B.actions.updateTarget(G), u() || v.set(G)) : B.actions.selectRange(D, G) : v.set(G);
  }, xe = (J, A) => {
    if (S() === Mt)
      return;
    let D = a();
    if (A && u() && (D = w().targetCellId), !D)
      return;
    const { rowId: V, field: Y } = Et(D), W = I()[V].__idx, F = l()[W + J];
    if (!F)
      return;
    const G = gt(F._id, Y);
    A ? u() ? (B.actions.updateTarget(G), u() || v.set(G)) : B.actions.selectRange(D, G) : v.set(G);
  }, _e = Zo(
    () => {
      n()?.isReadonly() || n().setValue(null);
    },
    100
  ), we = () => {
    n()?.isReadonly() || n()?.focus?.();
  }, pe = (J) => J >= 48 && J <= 57, K = (J) => J >= 65 && J <= 90, ae = (J, A) => {
    if (n() && !n().isReadonly()) {
      const D = n().getType();
      D === "number" && pe(A) ? (n().setValue(parseInt(J), { apply: !1 }), n().focus()) : ["string", "barcodeqr", "longform"].includes(D) && (K(A) || pe(A)) && (n().setValue(J, { apply: !1 }), n().focus());
    }
  };
  Ot(() => (document.addEventListener("keydown", oe), () => {
    document.removeEventListener("keydown", oe);
  })), Ge(), Ke(), g();
}
var ta = ne("<div><!></div>"), _o = ne('<div class="loading-overlay svelte-enf801"></div>'), uo = ne("<!> <!>", 1), qo = ne(`<div class="readonly-overlay svelte-enf801">Can't edit auto column</div>`), oa = ne('<div class="row svelte-enf801"></div>'), sa = ne('<div class="button-with-keys svelte-enf801">Save <!></div>'), na = ne('<div class="button-with-keys svelte-enf801">Cancel <!></div>'), ra = ne('<div><div class="underlay sticky svelte-enf801"></div> <div class="underlay svelte-enf801"></div> <div class="sticky-column svelte-enf801"><div class="row svelte-enf801"><!> <!></div></div> <div class="normal-columns svelte-enf801"><!></div> <div><!> <!></div></div>');
function la(c, t) {
  We(t, !1);
  const o = () => m($e, "$visibleColumns", C), r = () => m(le, "$displayColumn", C), d = () => m(_e, "$datasource", C), u = () => m(D, "$selectedRows", C), a = () => m(ce, "$rows", C), s = () => m(pe, "$renderedRows", C), n = () => m(J, "$hasNextPage", C), l = () => m(ae, "$rowHeight", C), i = () => m(se, "$scrollTop", C), w = () => m(Q, "$height", C), p = () => m(Z, "$focusedCellId", C), S = () => m(A, "$maxScrollTop", C), I = () => m(xe, "$focusedCellAPI", C), _ = () => m(V, "$loaded", C), g = () => m(F, "$filter", C), h = () => m(G, "$inlineFilters", C), v = () => m(Y, "$refreshing", C), $ = () => m(W, "$config", C), k = () => m(K, "$scrollableColumns", C), f = () => m(ie, "$columnRenderMap", C), [C, L] = ot(), x = z(), M = z(), E = z(), y = z(), T = z(), B = z(), te = z(), {
    hoveredRowId: j,
    focusedCellId: Z,
    displayColumn: le,
    scroll: oe,
    dispatch: ue,
    rows: ce,
    focusedCellAPI: xe,
    datasource: _e,
    subscribe: we,
    renderedRows: pe,
    scrollableColumns: K,
    rowHeight: ae,
    hasNextPage: J,
    maxScrollTop: A,
    selectedRows: D,
    loaded: V,
    refreshing: Y,
    config: W,
    filter: F,
    inlineFilters: G,
    columnRenderMap: ie,
    visibleColumns: $e,
    scrollTop: se,
    height: Q
  } = Je("grid");
  let ee = z(!1), Ie = z(!1), be = z(), ke = z(0);
  const Ee = (Fe, He, qe, ft) => Fe ? 0 : (R(ke, He * qe - ft % qe), He !== 0 && R(ke, e(ke) - 1), e(ke)), Pe = async () => {
    R(Ie, !0), et(Z, null), await Zt();
    const Fe = e(ke) ? void 0 : 0;
    let He = { ...e(be) };
    delete He._isNewRow;
    const qe = await ce.actions.addRow({ row: He, idx: Fe });
    qe && (Ve(), e(x) && et(Z, gt(qe._id, e(x).name))), R(Ie, !1);
  }, Ve = () => {
    R(Ie, !1), R(ee, !1), et(Z, null), et(j, null), document.removeEventListener("keydown", Pt);
  }, De = async () => {
    if (e(ee) && !e(Ie)) {
      await Pe();
      return;
    }
    e(ee) || !e(x) || (n() || oe.update((Fe) => ({ ...Fe, top: S() })), R(be, { _isNewRow: !0 }), R(ee, !0), et(j, Mt), e(x) && et(Z, gt(Mt, e(x).name)), document.addEventListener("keydown", Pt));
  }, Ue = ({ column: Fe, value: He }) => {
    Hs(be, e(be)[Fe] = He);
  }, Lt = () => {
    Ve(), ue("add-row");
  }, Pt = (Fe) => {
    e(ee) && Fe.key === "Escape" && (I()?.isActive() || (Fe.preventDefault(), Ve()));
  };
  Ot(() => we("add-row-inline", De)), Mo(() => {
    document.removeEventListener("keydown", Pt);
  }), q(() => o(), () => {
    R(x, o()[0]);
  }), q(() => r(), () => {
    R(M, Qt + (r()?.width || 0));
  }), q(() => d(), () => {
    d(), R(ee, !1);
  }), q(() => u(), () => {
    R(E, Object.values(u()).length);
  }), q(() => a(), () => {
    R(y, !a().length);
  }), q(() => s(), () => {
    R(T, s().length);
  }), q(
    () => (n(), e(T), l(), i()),
    () => {
      R(ke, Ee(n(), e(T), l(), i()));
    }
  ), q(() => (w(), e(ke), l()), () => {
    R(B, w() - e(ke) - l());
  }), q(() => (e(B), qt), () => {
    R(te, e(B) < 36 + qt);
  }), ut(), Ge();
  var ze = uo(), Ae = Se(ze);
  {
    let Fe = re(() => (e(y), _(), g(), h(), v(), H(() => e(y) && _() && !g()?.length && !h()?.length && !v())));
    ns(Ae, {
      text: "Click here to create your first row",
      get condition() {
        return e(Fe);
      },
      get type() {
        return O(xo), H(() => xo.Info);
      },
      children: (He, qe) => {
        var ft = mt(), xt = Se(ft);
        {
          var he = (fe) => {
            var X = ta();
            let Ce;
            var ye = me(X);
            Dt(ye, { name: "plus", size: "S" }), de(X), Me(() => Ce = tt(X, 1, "new-row-fab svelte-enf801", null, Ce, { offset: !r() })), Re("click", X, () => ue("add-row-inline")), Vt(3, X, () => Ut, () => ({ duration: 130 })), P(fe, X);
          };
          ge(xt, (fe) => {
            e(ee), e(E), $(), H(() => !e(ee) && !e(E) && $().canAddRows) && fe(he);
          });
        }
        P(He, ft);
      },
      $$slots: { default: !0 }
    });
  }
  var wt = U(Ae, 2);
  {
    var Xe = (Fe) => {
      var He = ra();
      let qe;
      var ft = me(He), xt = U(ft, 2), he = U(xt, 2), fe = me(he), X = me(fe);
      fo(X, {
        expandable: !0,
        rowHovered: !0,
        $$events: { expand: Lt },
        children: (st, _t) => {
          var Qe = uo(), Ct = Se(Qe);
          Dt(Ct, { name: "plus", color: "var(--spectrum-global-color-gray-500)" });
          var it = U(Ct, 2);
          {
            var Ye = (Oe) => {
              var nt = _o();
              Vt(1, nt, () => Ut, () => ({ duration: 130 })), P(Oe, nt);
            };
            ge(it, (Oe) => {
              e(Ie) && Oe(Ye);
            });
          }
          P(st, Qe);
        },
        $$slots: { default: !0 }
      });
      var Ce = U(X, 2);
      {
        var ye = (st) => {
          const _t = re(() => (O(gt), O(Mt), r(), H(() => gt(Mt, r().name))));
          {
            let Qe = re(() => p() === e(_t)), Ct = re(() => e(ke) === 0);
            wo(st, {
              get cellId() {
                return e(_t);
              },
              rowFocused: !0,
              get column() {
                return r();
              },
              get row() {
                return e(be);
              },
              get focused() {
                return e(Qe);
              },
              get width() {
                return r(), H(() => r().width);
              },
              updateValue: Ue,
              get topRow() {
                return e(Ct);
              },
              children: (it, Ye) => {
                var Oe = uo(), nt = Se(Oe);
                {
                  var je = (Ne) => {
                    var Rt = qo();
                    P(Ne, Rt);
                  };
                  ge(nt, (Ne) => {
                    r(), H(() => r()?.schema?.autocolumn) && Ne(je);
                  });
                }
                var rt = U(nt, 2);
                {
                  var ct = (Ne) => {
                    var Rt = _o();
                    Vt(1, Rt, () => Ut, () => ({ duration: 130 })), P(Ne, Rt);
                  };
                  ge(rt, (Ne) => {
                    e(Ie) && Ne(ct);
                  });
                }
                P(it, Oe);
              },
              $$slots: { default: !0 }
            });
          }
        };
        ge(Ce, (st) => {
          r() && st(ye);
        });
      }
      de(fe), de(he);
      var Le = U(he, 2), vt = me(Le);
      so(vt, {
        scrollHorizontally: !0,
        attachHandlers: !0,
        children: (st, _t) => {
          var Qe = oa();
          Ft(Qe, 5, k, Ht, (Ct, it) => {
            const Ye = re(() => (O(gt), O(Mt), e(it), H(() => gt(Mt, e(it).name))));
            {
              let Oe = re(() => p() === e(Ye)), nt = re(() => e(ke) === 0), je = re(() => (f(), e(it), H(() => !f()[e(it).name])));
              wo(Ct, {
                get cellId() {
                  return e(Ye);
                },
                get column() {
                  return e(it);
                },
                updateValue: Ue,
                rowFocused: !0,
                get row() {
                  return e(be);
                },
                get focused() {
                  return e(Oe);
                },
                get width() {
                  return e(it), H(() => e(it).width);
                },
                get topRow() {
                  return e(nt);
                },
                get hidden() {
                  return e(je);
                },
                children: (rt, ct) => {
                  var Ne = uo(), Rt = Se(Ne);
                  {
                    var zt = (ht) => {
                      var Wt = qo();
                      P(ht, Wt);
                    };
                    ge(Rt, (ht) => {
                      e(it), H(() => e(it)?.schema?.autocolumn) && ht(zt);
                    });
                  }
                  var jt = U(Rt, 2);
                  {
                    var kt = (ht) => {
                      var Wt = _o();
                      Vt(1, Wt, () => Ut, () => ({ duration: 130 })), P(ht, Wt);
                    };
                    ge(jt, (ht) => {
                      e(Ie) && ht(kt);
                    });
                  }
                  P(rt, Ne);
                },
                $$slots: { default: !0 }
              });
            }
          }), de(Qe), P(st, Qe);
        },
        $$slots: { default: !0 }
      }), de(Le);
      var pt = U(Le, 2);
      let It;
      var at = me(pt);
      vo(at, {
        size: "M",
        cta: !0,
        get disabled() {
          return e(Ie);
        },
        $$events: { click: Pe },
        children: (st, _t) => {
          var Qe = sa(), Ct = U(me(Qe));
          Io(Ct, { overlay: !0, keybind: "Ctrl+Enter" }), de(Qe), P(st, Qe);
        },
        $$slots: { default: !0 }
      });
      var yt = U(at, 2);
      vo(yt, {
        size: "M",
        secondary: !0,
        newStyles: !0,
        $$events: { click: Ve },
        children: (st, _t) => {
          var Qe = na(), Ct = U(me(Qe));
          Io(Ct, { keybind: "Esc" }), de(Qe), P(st, Qe);
        },
        $$slots: { default: !0 }
      }), de(pt), de(He), Me(() => {
        qe = tt(He, 1, "new-row svelte-enf801", null, qe, { floating: e(ke) > 0 }), At(He, `--offset:${e(ke) ?? ""}px; --sticky-width:${e(M) ?? ""}px;`), It = tt(pt, 1, "buttons svelte-enf801", null, It, { flip: e(te) });
      }), Vt(3, ft, () => Ut, () => ({ duration: 130 })), Vt(3, xt, () => Ut, () => ({ duration: 130 })), Vt(3, he, () => Ut, () => ({ duration: 130 })), Vt(3, Le, () => Ut, () => ({ duration: 130 })), Vt(3, pt, () => Ut, () => ({ duration: 130 })), P(Fe, He);
    };
    ge(wt, (Fe) => {
      e(ee) && Fe(Xe);
    });
  }
  P(c, ze), Ke(), L();
}
const aa = (c) => {
  const { rows: t, datasource: o, users: r, focusedCellId: d, definition: u, API: a } = c, s = js("/socket/grid"), n = (l) => {
    if (!s.connected)
      return;
    const i = a.getAppID();
    s.emit(
      no.SelectDatasource,
      {
        datasource: l,
        appId: i
      },
      ({ users: w }) => {
        r.set(w);
      }
    );
  };
  return s.on("connect", () => {
    n(b(o));
  }), s.on("connect_error", (l) => {
    console.error("Failed to connect to grid websocket:", l.message);
  }), s.onOther(Eo.UserUpdate, ({ user: l }) => {
    r.actions.updateUser(l);
  }), s.onOther(Eo.UserDisconnect, ({ sessionId: l }) => {
    r.actions.removeUser(l);
  }), s.onOther(no.RowChange, async ({ id: l, row: i }) => {
    l ? t.actions.replaceRow(l, i) : i.id && await t.actions.refreshRow(i.id);
  }), s.onOther(
    no.DatasourceChange,
    ({ datasource: l }) => {
      l && u.set(l);
    }
  ), s.on(
    no.DatasourceChange,
    ({ datasource: l }) => {
      l?.name !== b(u)?.name && u.set(l);
    }
  ), o.subscribe(n), d.subscribe((l) => {
    s.emit(no.SelectCell, { cellId: l });
  }), () => s?.disconnect();
};
var ia = ne('<div class="controls svelte-waj8o3"><div class="controls-left svelte-waj8o3"><!></div> <div class="controls-right svelte-waj8o3"><!> <!></div></div>'), ca = ne('<div class="grid-error svelte-waj8o3"><div class="grid-error-title svelte-waj8o3">There was a problem loading your grid</div> <div class="grid-error-subtitle svelte-waj8o3"> </div></div>'), da = ne('<div class="grid-data-outer svelte-waj8o3"><div class="grid-data-inner svelte-waj8o3"><!> <div class="grid-data-content svelte-waj8o3"><!> <!></div> <!> <div class="overlays svelte-waj8o3"><!> <!> <!> <!> <!></div></div></div>'), ua = ne('<div class="grid-loading svelte-waj8o3"><!></div>'), fa = ne("<div><!> <!> <!> <!> <!> <!> <!> <!></div>");
function va(c, t) {
  const o = ko(t), r = Bs(t, ["children", "$$slots", "$$events", "$$legacy"]);
  We(t, !1);
  const d = () => m(be, "$definitionMissing", I), u = () => m(W, "$isResizing", I), a = () => m(F, "$isReordering", I), s = () => m(se, "$rowHeight", I), n = () => m(Q, "$contentLines", I), l = () => m(Ee, "$minHeight", I), i = () => m(Ie, "$error", I), w = () => m(ie, "$loaded", I), p = () => m(Y, "$config", I), S = () => m($e, "$loading", I), [I, _] = ot();
  let g = N(t, "API", 8, null), h = N(t, "datasource", 8, null), v = N(t, "schemaOverrides", 8, null), $ = N(t, "canAddRows", 8, !0), k = N(t, "canExpandRows", 8, !0), f = N(t, "canEditRows", 8, !0), C = N(t, "canDeleteRows", 8, !0), L = N(t, "canSelectRows", 8, !0), x = N(t, "canEditColumns", 8, !0), M = N(t, "canSaveSchema", 8, !0), E = N(t, "stripeRows", 8, !1), y = N(t, "quiet", 8, !1), T = N(t, "collaboration", 8, !0), B = N(t, "showAvatars", 8, !0), te = N(t, "initialFilter", 8, null), j = N(t, "initialSortColumn", 8, null), Z = N(t, "initialSortOrder", 8, null), le = N(t, "fixedRowHeight", 8, null), oe = N(t, "notifySuccess", 8, null), ue = N(t, "notifyError", 8, null), ce = N(t, "buttons", 8, null), xe = N(t, "buttonsCollapsed", 8, !1), _e = N(t, "buttonsCollapsedText", 8, null), we = N(t, "darkMode", 8, !1), pe = N(t, "isCloud", 8, null), K = N(t, "aiEnabled", 8, !1), ae = N(t, "canHideColumns", 8, !0), J = N(t, "externalClipboard", 24, () => {
  });
  const A = `grid-${Math.random().toString().slice(2)}`, D = Te(r);
  let V = jr({
    API: g() || Vs(),
    Constants: eo,
    gridID: A,
    props: D,
    ...un()
  });
  const {
    config: Y,
    isResizing: W,
    isReordering: F,
    ui: G,
    loaded: ie,
    loading: $e,
    rowHeight: se,
    contentLines: Q,
    gridFocused: ee,
    error: Ie,
    definitionMissing: be,
    dispatch: ke
  } = V, Ee = ve(se, (ye) => {
    const Le = o.controls ? Do : 0;
    return Yo + qs + ye + Le;
  });
  V = { ...V, minHeight: Ee }, Us("grid", V);
  const Pe = () => V;
  Ot(() => {
    if (T())
      return aa(V);
  }), q(
    () => (O(h()), O(v()), O($()), O(k()), O(f()), O(C()), O(L()), O(x()), O(M()), O(E()), O(y()), O(T()), O(B()), O(te()), O(j()), O(Z()), O(le()), O(oe()), O(ue()), O(ce()), O(xe()), O(_e()), O(we()), O(pe()), O(K()), O(ae()), O(J())),
    () => {
      D.set({
        datasource: h(),
        schemaOverrides: v(),
        canAddRows: $(),
        canExpandRows: k(),
        canEditRows: f(),
        canDeleteRows: C(),
        canSelectRows: L(),
        canEditColumns: x(),
        canSaveSchema: M(),
        stripeRows: E(),
        quiet: y(),
        collaboration: T(),
        showAvatars: B(),
        initialFilter: te(),
        initialSortColumn: j(),
        initialSortOrder: Z(),
        fixedRowHeight: le(),
        notifySuccess: oe(),
        notifyError: ue(),
        buttons: ce(),
        buttonsCollapsed: xe(),
        buttonsCollapsedText: _e(),
        darkMode: we(),
        isCloud: pe(),
        aiEnabled: K(),
        canHideColumns: ae(),
        externalClipboard: J()
      });
    }
  ), q(() => (d(), O(h())), () => {
    d() && ke("definitionMissing", { datasource: h() });
  }), ut();
  var Ve = { getContext: Pe };
  Ge();
  var De = fa();
  let Ue;
  var Lt = me(De);
  {
    var Pt = (ye) => {
      var Le = ia(), vt = me(Le), pt = me(vt);
      bt(pt, t, "controls", {}, null), de(vt);
      var It = U(vt, 2), at = me(It);
      bt(at, t, "controls-right", {}, null);
      var yt = U(at, 2);
      {
        var st = (_t) => {
          Zl(_t, {});
        };
        ge(yt, (_t) => {
          B() && _t(st);
        });
      }
      de(It), de(Le), P(ye, Le);
    };
    ge(Lt, (ye) => {
      H(() => o.controls) && ye(Pt);
    });
  }
  var ze = U(Lt, 2);
  {
    var Ae = (ye) => {
      var Le = ca(), vt = U(me(Le), 2), pt = Nt(vt, !0);
      de(Le), Me(() => dt(pt, i())), P(ye, Le);
    }, wt = (ye) => {
      var Le = da(), vt = me(Le), pt = me(vt);
      Jl(pt, {
        $$slots: {
          "edit-column": (je, rt) => {
            var ct = mt(), Ne = Se(ct);
            bt(Ne, t, "edit-column", {}, null), P(je, ct);
          }
        }
      });
      var It = U(pt, 2), at = me(It);
      Pl(at, {
        $$slots: {
          "add-column": (je, rt) => {
            var ct = mt(), Ne = Se(ct);
            bt(Ne, t, "add-column", {}, null), P(je, ct);
          },
          "edit-column": (je, rt) => {
            var ct = mt(), Ne = Se(ct);
            bt(Ne, t, "edit-column", {}, null), P(je, ct);
          }
        }
      });
      var yt = U(at, 2);
      il(yt, {}), de(It);
      var st = U(It, 2);
      {
        var _t = (je) => {
          la(je, {});
        };
        ge(st, (je) => {
          p(), H(() => p().canAddRows) && je(_t);
        });
      }
      var Qe = U(st, 2), Ct = me(Qe);
      dl(Ct, {});
      var it = U(Ct, 2);
      vl(it, {});
      var Ye = U(it, 2);
      Dl(Ye, {});
      var Oe = U(Ye, 2);
      Fl(Oe, {});
      var nt = U(Oe, 2);
      hl(nt), de(Qe), de(vt), de(Le), os(Le, (je, rt) => Gs?.(je, rt), () => G.actions.blur), P(ye, Le);
    };
    ge(ze, (ye) => {
      i() ? ye(Ae) : w() && ye(wt, 1);
    });
  }
  var Xe = U(ze, 2);
  {
    var Fe = (ye) => {
      var Le = ua(), vt = me(Le);
      Ks(vt, {}), de(Le), Vt(1, Le, () => Ut, () => ({ duration: 130 })), P(ye, Le);
    };
    ge(Xe, (ye) => {
      S() && !i() && ye(Fe);
    });
  }
  var He = U(Xe, 2);
  {
    var qe = (ye) => {
      Ur(ye, {});
    };
    ge(He, (ye) => {
      p(), H(() => p().canAddRows) && ye(qe);
    });
  }
  var ft = U(He, 2);
  Br(ft, {});
  var xt = U(ft, 2);
  Wr(xt, {});
  var he = U(xt, 2);
  ea(he, {});
  var fe = U(he, 2);
  {
    var X = (ye) => {
      var Le = mt(), vt = Se(Le);
      bt(vt, t, "default", {}, null), P(ye, Le);
    };
    ge(fe, (ye) => {
      w() && ye(X);
    });
  }
  de(De), Me(() => {
    Ue = tt(De, 1, "grid svelte-waj8o3", null, Ue, {
      "is-resizing": u(),
      "is-reordering": a(),
      stripe: E(),
      quiet: y()
    }), go(De, "id", A), At(De, `--row-height:${s() ?? ""}px; --default-row-height:${O(eo), H(() => qt) ?? ""}px; --gutter-width:${O(eo), H(() => Qt) ?? ""}px; --max-cell-render-overflow:${O(eo), H(() => Ws) ?? ""}px; --content-lines:${n() ?? ""}; --min-height:${l() ?? ""}px; --controls-height:${O(eo), H(() => Do) ?? ""}px; --scroll-bar-size:${O(eo), H(() => Gt) ?? ""}px;`);
  }), Re("mouseenter", De, () => ee.set(!0)), Re("mouseleave", De, () => ee.set(!1)), P(c, De), ts(t, "getContext", Pe);
  var Ce = Ke(Ve);
  return _(), Ce;
}
var ga = ne("<div><!></div> <!>", 1);
function _a(c, t) {
  We(t, !1);
  const o = () => m(ae, "$component", l), r = () => m(K, "$context", l), d = () => m(e(h), "$selectedRows", l), u = () => m(e($), "$rowMap", l), a = () => m(V, "$builderStore", l), s = () => m(J, "$environmentStore", l), n = () => m(Xs, "$featuresStore", l), [l, i] = ot(), w = z(), p = z(), S = z(), I = z(), _ = z(), g = z(), h = z(), v = z(), $ = z(), k = z(), f = z(), C = z(), L = z();
  let x = N(t, "table", 8), M = N(t, "allowAddRows", 8, !0), E = N(t, "allowEditRows", 8, !0), y = N(t, "allowDeleteRows", 8, !0), T = N(t, "allowRowSelection", 8, !0), B = N(t, "stripeRows", 8, !1), te = N(t, "quiet", 8, !1), j = N(t, "initialFilter", 8, null), Z = N(t, "initialSortColumn", 8, null), le = N(t, "initialSortOrder", 8, null), oe = N(t, "fixedRowHeight", 8, null), ue = N(t, "columns", 8, null), ce = N(t, "onRowClick", 8, null), xe = N(t, "buttons", 8, null), _e = N(t, "buttonsCollapsed", 8, !1), we = N(t, "buttonsCollapsedText", 8, null), pe = N(t, "autoRefresh", 8, null);
  const K = Je("context"), ae = Je("component"), { environmentStore: J } = Je("sdk"), {
    styleable: A,
    API: D,
    builderStore: V,
    notificationStore: Y,
    enrichButtonActions: W,
    ActionTypes: F,
    createContextStore: G,
    Provider: ie,
    generateGoldenSample: $e
  } = Je("sdk");
  let se = z(), Q = z();
  const ee = Zs();
  let Ie = z(0), be = z({});
  const ke = (he, fe) => {
    !he || !fe || R(be, { ...e(be), [he]: fe });
  }, Ee = (he) => {
    if (!he)
      return;
    const { [he]: fe, ...X } = e(be);
    R(be, { ...X });
  }, Pe = (he, fe) => Object.keys(fe || {}).length ? {
    groups: (he ? [he] : []).concat(Object.values(fe)),
    logicalOperator: yo.ALL,
    onEmptyFilter: Js.RETURN_NONE
  } : he, Ve = () => {
    const he = e(se)?.getContext(), fe = b(he?.rows) || [], X = he?.rows.actions.cleanRow || ((Le) => Le), Ce = fe.map(X), ye = $e(Ce);
    return {
      // Not sure what this one is for...
      [e(w)]: ye,
      // For row conditions context
      row: ye,
      // For button action context
      eventContext: { row: ye }
    };
  }, De = (he) => he?.length ? he[0].active !== void 0 ? he : he.map((fe) => ({
    label: fe.displayName || fe.name,
    field: fe.name,
    active: !0
  })) : [], Ue = (he, fe) => {
    let X = {};
    return he.forEach((Ce, ye) => {
      X[Ce.field] = {
        displayName: Ce.label,
        order: ye,
        visible: !!Ce.active,
        conditions: To(Ce.conditions, fe),
        format: Lt(Ce, fe),
        // Small hack to ensure we react to all changes, as our
        // memoization cannot compare differences in functions
        rand: Ce.conditions?.length ? Math.random() : null
      }, Ce.width && (X[Ce.field].width = Ce.width);
    }), X;
  }, Lt = (he, fe) => {
    if (typeof he.format != "string" || !he.format.trim().length)
      return null;
    const X = fe?.snippets;
    return (Ce) => Qs(he.format, { [e(w)]: Ce, snippets: X });
  }, Pt = (he) => he?.length ? he.map((fe) => {
    const X = b(ae).id;
    return {
      size: "M",
      text: fe.text,
      type: fe.type,
      icon: fe.icon,
      getRowConditions: (Ce) => To(fe.conditions, { ...r(), [X]: Ce }),
      conditions: fe.conditions,
      onClick: async (Ce) => {
        const ye = G(K);
        return ye.actions.provideData(X, Ce), await W(fe.onClick, b(ye))?.({ row: Ce });
      }
    };
  }) : null, ze = (he) => he ? ve([he.selectedRows, he.rowLookupMap], ([fe, X]) => Object.entries(fe || {}).filter(([Ce, ye]) => ye).map(([Ce]) => he.rows.actions.cleanRow(X[Ce]))) : Ys([]), Ae = (he, fe) => ({
    ...he,
    normal: { ...he?.normal, "min-height": `${fe}px` }
  });
  Ot(() => {
    R(Q, e(se).getContext()), e(Q).minHeight.subscribe((he) => R(Ie, he));
  }), Mo(() => {
    ee.clear();
  }), q(() => o(), () => {
    R(w, o().id);
  }), q(() => r(), () => {
    R(p, r()?.device?.theme);
  }), q(() => e(p), () => {
    R(S, !e(p)?.includes("light"));
  }), q(() => O(ue()), () => {
    R(I, De(ue()));
  }), q(() => O(xe()), () => {
    R(_, Pt(xe()));
  }), q(() => (e(I), r()), () => {
    R(g, Ue(e(I), r()));
  }), q(() => e(Q), () => {
    So(R(h, ze(e(Q))), "$selectedRows", l);
  }), q(() => (o(), e(Ie)), () => {
    R(v, Ae(o().styles, e(Ie)));
  }), q(() => e(Q), () => {
    So(R($, e(Q)?.rowLookupMap), "$rowMap", l);
  }), q(
    () => (d(), O(x()), o(), u()),
    () => {
      R(k, {
        selectedRows: d(),
        embeddedData: {
          dataSource: x(),
          componentId: o().id,
          loaded: !!u()
        }
      });
    }
  ), q(() => (e(Q), O(x())), () => {
    R(f, [
      {
        type: F.RefreshDatasource,
        callback: () => e(Q)?.rows.actions.refreshData(),
        metadata: { dataSource: x() }
      },
      {
        type: F.AddDataProviderFilterExtension,
        callback: ke
      },
      {
        type: F.ClearRowSelection,
        callback: () => e(Q)?.selectedRows?.set?.({})
      },
      {
        type: F.RemoveDataProviderFilterExtension,
        callback: Ee
      }
    ]);
  }), q(() => (O(j()), e(be)), () => {
    R(C, Pe(j(), e(be)));
  }), q(() => a(), () => {
    R(L, !a().inBuilder || !a().selectedComponentId);
  }), q(
    () => (e(L), O(pe()), e(Q)),
    () => {
      ee.setUp(e(L) ? pe() : null, e(Q)?.rows?.actions?.refreshData);
    }
  ), q(
    () => (O(T()), O(y()), e(Q)),
    () => {
      !T() && !y() && e(Q)?.selectedRows?.set?.({});
    }
  ), ut();
  var wt = { getAdditionalDataContext: Ve };
  Ge();
  var Xe = ga(), Fe = Se(Xe);
  let He;
  var qe = me(Fe);
  {
    let he = re(() => T() || y());
    Tt(
      va(qe, {
        get datasource() {
          return x();
        },
        get API() {
          return D;
        },
        get stripeRows() {
          return B();
        },
        get quiet() {
          return te();
        },
        get darkMode() {
          return e(S);
        },
        get initialFilter() {
          return e(C);
        },
        get initialSortColumn() {
          return Z();
        },
        get initialSortOrder() {
          return le();
        },
        get fixedRowHeight() {
          return oe();
        },
        get schemaOverrides() {
          return e(g);
        },
        get canAddRows() {
          return M();
        },
        get canEditRows() {
          return E();
        },
        get canDeleteRows() {
          return y();
        },
        get canSelectRows() {
          return e(he);
        },
        canEditColumns: !1,
        canExpandRows: !1,
        canSaveSchema: !1,
        get notifySuccess() {
          return H(() => Y.actions.success);
        },
        get notifyError() {
          return H(() => Y.actions.error);
        },
        get buttons() {
          return e(_);
        },
        get buttonsCollapsed() {
          return _e();
        },
        get buttonsCollapsedText() {
          return we();
        },
        get isCloud() {
          return s(), H(() => s().cloud);
        },
        get aiEnabled() {
          return n(), H(() => n().aiEnabled);
        },
        $$events: { rowclick: (fe) => ce()?.({ row: fe.detail }) },
        $$legacy: !0
      }),
      (fe) => R(se, fe),
      () => e(se)
    );
  }
  de(Fe), os(Fe, (he, fe) => A?.(he, fe), () => e(v));
  var ft = U(Fe, 2);
  ie(ft, {
    get data() {
      return e(k);
    },
    get actions() {
      return e(f);
    }
  }), Me(() => He = tt(Fe, 1, "svelte-zs21rp", null, He, { "in-builder": a().inBuilder })), P(c, Xe), ts(t, "getAdditionalDataContext", Ve);
  var xt = Ke(wt);
  return i(), xt;
}
export {
  _a as default
};

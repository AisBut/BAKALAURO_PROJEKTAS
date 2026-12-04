import { g as Ze, p as c, ba as G, h as $e, cn as et, a1 as tt, l as i, j as u, k as e, m as rt, n as at, q as be, u as we, v as lt, d as Oe, C as a, x as st, y as Ee, z as it, A as o, bC as nt, cL as ot, J as P, B as V, E as ct, cM as dt, cH as ut, H as ft, aG as j, bJ as pt, bq as yt, G as Se, br as ee, bK as gt } from "./index-DwUFKeC2.js";
import { M as ht } from "./Multiselect-qHww9r37.js";
import { F as _t } from "./Field-BPkJ1gq2.js";
function Ot(Ie, n) {
  Ze(n, !1);
  const te = () => Ee(Ce, "$appStore", q), w = () => Ee(e(K), "$fetch", q), [q, ke] = it(), _ = o(), v = o(), A = o(), m = o(), F = o(), J = o(), h = o(), K = o(), R = o(), g = o(), re = o(), O = o(), T = o(), ae = o(), H = o(), le = o();
  let ve = c(n, "field", 24, () => {
  }), Ae = c(n, "label", 24, () => {
  }), Fe = c(n, "placeholder", 24, () => {
  }), z = c(n, "disabled", 8, !1), Q = c(n, "readonly", 8, !1), Re = c(n, "validation", 24, () => {
  }), Te = c(n, "autocomplete", 8, !0), se = c(n, "defaultValue", 24, () => {
  }), ie = c(n, "onChange", 8), x = c(n, "filter", 24, () => {
  }), W = c(n, "datasourceType", 8, "table"), ne = c(n, "primaryDisplay", 24, () => {
  }), De = c(n, "span", 24, () => {
  }), Ne = c(n, "helpText", 24, () => {
  }), Le = c(n, "wrapText", 8, !1), D = c(n, "type", 24, () => G.LINK), oe = c(n, "multi", 24, () => {
  }), ce = c(n, "tableId", 24, () => {
  }), de = c(n, "defaultRows", 24, () => []);
  const Be = $e("sdk") ?? {}, { API: ue, appStore: Ce } = Be, fe = et("picker");
  let N = c(n, "workspaceUsersOnly", 8, !1), E = c(n, "userGroups", 24, () => {
  }), S = c(n, "workspaceRole", 24, () => {
  });
  const Ge = tt();
  let y = o(), L = o(), I = o(), U = o(), pe = o(!1), B = o([]), d = o({}), X = !1, ye;
  const xe = (t, r) => r ? me(t) : me(t)[0], Ue = ({
    writable: t,
    dsType: r,
    filter: l,
    linkedTableId: s,
    workspaceUsersOnly: f,
    workspaceId: p,
    userGroups: C,
    workspaceRole: M
  }) => {
    let k;
    const $ = !!C?.length || !!M;
    return r === "table" ? k = { type: r, tableId: s } : f && !$ ? k = { type: "table", tableId: ut.USER_METADATA } : k = {
      type: r,
      workspaceId: f ? p : void 0,
      groupIds: C,
      workspaceRoleId: M
    }, ft({
      API: ue,
      datasource: k,
      options: { filter: l, limit: t ? 100 : 1 }
    });
  }, Me = (t) => t ? Array.isArray(t) ? t : [t] : [], Pe = (t, r, l) => {
    if (t) {
      const s = Array.isArray(t) ? t : [t];
      for (let f of s) {
        const p = Z(f, l);
        p && j(d, e(d)[p._id] = p);
      }
    }
    for (let s of r) {
      const f = Z(s, l);
      f && j(d, e(d)[f._id] = f);
    }
    a(d, e(d));
  }, Y = (t) => W() === "user" && N() ? t.replace(`ro_${gt.USERS}_`, "") : t, Z = (t, r) => typeof t == "string" && e(d)[t] ? e(d)[t] : !t || typeof t != "object" || !t?._id ? null : Object.keys(t).length === 2 && "primaryDisplay" in t ? {
    _id: Y(t._id),
    primaryDisplay: _e(t.primaryDisplay)
  } : r ? {
    _id: Y(t._id),
    primaryDisplay: _e(t[r])
  } : { _id: Y(t._id), primaryDisplay: t._id }, Ve = async (t, r, l) => {
    if (!(X || !t.length || !r || !l)) {
      X = !0;
      try {
        const s = await ue.searchTable(r, { query: { oneOf: { _id: t } } });
        for (let f of s.rows) {
          const p = Z(f, l);
          p && j(d, e(d)[p._id] = p);
        }
        a(d, e(d)), ge(e(d));
      } catch (s) {
        console.error("Error loading missing row IDs", s);
      } finally {
        for (let s of t)
          e(d)[s] || j(d, e(d)[s] = { _id: s, primaryDisplay: s });
        X = !1;
      }
    }
  }, ge = (t) => {
    let r = Object.values(t);
    r.length !== e(B).length && (a(B, r), he(e(m)));
  }, he = (t) => {
    const r = t.reduce((l, s) => ({ ...l, [s]: !0 }), {});
    a(B, [...e(B)].sort((l, s) => {
      const f = !!r[l._id], p = !!r[s._id];
      return f === p ? l.primaryDisplay < s.primaryDisplay ? -1 : 1 : f ? -1 : 1;
    }));
  }, _e = (t) => typeof t == "string" ? t : JSON.stringify(t), je = (t) => !t || typeof t != "string" ? t : t.includes(",") ? t.split(",") : t, qe = (t) => Array.isArray(t) ? dt(t) : t, Je = (t) => {
    const r = JSON.stringify(t), l = ye;
    ye = r, !(!l || r === l) && e(L) && e(m).length && e(L).setValue(D() === G.BB_REFERENCE_SINGLE ? null : []);
  };
  async function Ke(t, r) {
    if (!r)
      return;
    let l, s = {
      logicalOperator: ee.ALL,
      filters: [
        {
          field: r,
          operator: yt.STRING,
          value: t
        }
      ]
    };
    t && e(h) ? l = {
      logicalOperator: ee.ALL,
      groups: [s, e(h)],
      onEmptyFilter: Se.RETURN_NONE
    } : t ? l = {
      logicalOperator: ee.ALL,
      groups: [s],
      onEmptyFilter: Se.RETURN_NONE
    } : l = e(h), await e(K)?.update({ filter: l });
  }
  const He = pt(Ke, 250), me = (t) => t ? (Array.isArray(t) || (t = [t]), t = t.map((r) => typeof r == "object" ? r._id : r), t) : [], ze = (t) => {
    let r = t.detail;
    e(_) || (r = r == null ? [] : [r]), D() === G.BB_REFERENCE_SINGLE && r && Array.isArray(r) && (r = r[0] || null);
    const l = e(L).setValue(r);
    ie() && l && ie()({ value: r });
  };
  i(
    () => (u(x()), u(N()), u(E()), u(S())),
    () => {
      x(), N(), E(), S(), a(d, {});
    }
  ), i(() => u(x()), () => {
    a(h, qe(x()));
  }), i(
    () => (e(h), u(E()), u(S())),
    () => {
      Je({
        filter: e(h),
        userGroups: E(),
        workspaceRole: S()
      });
    }
  ), i(
    () => (u(oe()), u(D()), e(I)),
    () => {
      a(_, oe() ?? ([G.LINK, G.BB_REFERENCE].includes(D()) && e(I)?.relationshipType !== "one-to-many"));
    }
  ), i(() => e(y), () => {
    a(v, e(y)?.value);
  }), i(() => (e(v), e(_)), () => {
    a(A, xe(e(v), e(_)));
  }), i(() => e(A), () => {
    a(m, Me(e(A)));
  }), i(() => (u(ce()), e(I)), () => {
    a(F, ce() ?? e(I)?.tableId);
  }), i(() => (u(z()), u(Q())), () => {
    a(J, !z() && !Q());
  }), i(
    () => (e(J), u(W()), e(h), e(F), u(N()), te(), u(E()), u(S())),
    () => {
      ct(
        a(K, Ue({
          writable: e(J),
          dsType: W(),
          filter: e(h),
          linkedTableId: e(F),
          workspaceUsersOnly: N(),
          workspaceId: te()?.appId,
          userGroups: E(),
          workspaceRole: S()
        })),
        "$fetch",
        q
      );
    }
  ), i(() => w(), () => {
    a(R, w()?.definition);
  }), i(() => (u(ne()), e(R)), () => {
    a(g, ne() || (e(R) && "primaryDisplay" in e(R) ? e(R).primaryDisplay : void 0));
  }), i(() => e(g), () => {
    a(re, e(g) ? fe.searchByFieldPlaceholder.replace("{field}", e(g)) : fe.searchPlaceholder);
  }), i(() => w(), () => {
    a(O, w()?.rows || []);
  }), i(() => e(O), () => {
    e(O) && Ge("rows", e(O));
  }), i(
    () => (e(v), e(O), u(de()), e(g)),
    () => {
      Pe(e(v), [...e(O), ...de() || []], e(g));
    }
  ), i(() => (e(m), e(d)), () => {
    a(T, e(m).filter((t) => !e(d)[t]));
  }), i(
    () => (e(T), e(F), e(g)),
    () => {
      Ve(e(T), e(F), e(g));
    }
  ), i(() => e(d), () => {
    ge(e(d));
  }), i(() => e(m), () => {
    he(e(m));
  }), i(() => (e(U), e(g)), () => {
    He(e(U) || "", e(g));
  }), i(() => u(se()), () => {
    a(ae, je(se()));
  }), i(() => e(_), () => {
    a(H, e(_) ? [] : void 0);
  }), i(() => (e(T), e(H), e(A)), () => {
    a(le, e(T).length ? e(H) : e(A));
  }), rt(), at(), _t(Ie, {
    get label() {
      return Ae();
    },
    get field() {
      return ve();
    },
    get disabled() {
      return z();
    },
    get readonly() {
      return Q();
    },
    get validation() {
      return Re();
    },
    get type() {
      return D();
    },
    get span() {
      return De();
    },
    get helpText() {
      return Ne();
    },
    get defaultValue() {
      return e(ae);
    },
    get fieldState() {
      return e(y);
    },
    set fieldState(t) {
      a(y, t);
    },
    get fieldApi() {
      return e(L);
    },
    set fieldApi(t) {
      a(L, t);
    },
    get fieldSchema() {
      return e(I);
    },
    set fieldSchema(t) {
      a(I, t);
    },
    children: (t, r) => {
      var l = be(), s = we(l);
      {
        var f = (p) => {
          var C = be(), M = we(C);
          {
            let k = P(() => (e(y), V(() => e(y)?.fieldId))), $ = P(() => (e(y), V(() => e(y)?.disabled))), Qe = P(() => (e(y), V(() => e(y)?.readonly))), We = P(() => (w(), V(() => !!w()?.loading)));
            nt(M, () => e(_) ? ht : ot, (Xe, Ye) => {
              Ye(Xe, {
                get value() {
                  return e(le);
                },
                get id() {
                  return e(k);
                },
                get disabled() {
                  return e($);
                },
                get readonly() {
                  return e(Qe);
                },
                get loading() {
                  return e(We);
                },
                getOptionLabel: (b) => b.primaryDisplay,
                getOptionValue: (b) => b._id,
                get options() {
                  return e(B);
                },
                get placeholder() {
                  return Fe();
                },
                get autocomplete() {
                  return Te();
                },
                get searchPlaceholder() {
                  return e(re);
                },
                get wrapText() {
                  return Le();
                },
                get searchTerm() {
                  return e(U);
                },
                set searchTerm(b) {
                  a(U, b);
                },
                get open() {
                  return e(pe);
                },
                set open(b) {
                  a(pe, b);
                },
                $$events: { change: ze },
                $$legacy: !0
              });
            });
          }
          Oe(p, C);
        };
        lt(s, (p) => {
          e(y) && p(f);
        });
      }
      Oe(t, l);
    },
    $$slots: { default: !0 },
    $$legacy: !0
  }), st(), ke();
}
export {
  Ot as default
};

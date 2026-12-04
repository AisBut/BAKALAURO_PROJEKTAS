import { g as Y, p as n, a1 as Z, l as c, j as f, k as t, m as $, n as ee, cN as te, _ as le, x as ne, A as u, J as re, B as oe, C as g } from "./index-DwUFKeC2.js";
function se(L, l) {
  Y(l, !1);
  const o = u(), m = u(), A = u(), p = u(), S = u(), T = u(), _ = u(), M = u(), x = u();
  let O = n(l, "value", 24, () => []), w = n(l, "id", 24, () => {
  }), b = n(l, "placeholder", 8, null), W = n(l, "disabled", 8, !1), s = n(l, "options", 24, () => []), k = n(l, "getOptionLabel", 8, (e, r) => e), h = n(l, "getOptionValue", 8, (e, r) => e), V = n(l, "readonly", 8, !1), E = n(l, "autocomplete", 8, !1), H = n(l, "sort", 8, !1), j = n(l, "autoWidth", 8, !1), C = n(l, "popoverAutoWidth", 8, !1), v = n(l, "searchTerm", 12, null), q = n(l, "customPopoverHeight", 24, () => {
  }), P = n(l, "open", 12, !1), B = n(l, "loading", 8, !1), D = n(l, "onOptionMouseenter", 8, () => {
  }), F = n(l, "onOptionMouseleave", 8, () => {
  }), J = n(l, "searchPlaceholder", 8, "Search"), N = n(l, "showSelectAll", 8, !1), z = n(l, "selectAllText", 8, "Select all"), G = n(l, "wrapText", 8, !1);
  const y = Z(), I = (e, r, a) => {
    if (Array.isArray(e) && e.length > 0) {
      if (!r)
        return "";
      const d = e.map((i) => {
        const X = typeof i == "string" ? i : i.toString();
        return r[X] || i;
      }).join(", ");
      return `(${e.length}) ${d}`;
    } else
      return a || "Choose some options";
  }, K = (e) => {
    const r = {};
    return Array.isArray(e) && e.length > 0 && e.forEach((a) => {
      if (a) {
        const d = typeof a == "string" ? a : a.toString();
        r[d] = !0;
      }
    }), r;
  }, Q = (e) => {
    if (!e?.length)
      return null;
    const r = {};
    return e.forEach((a, d) => {
      const i = h()(a, d);
      i != null && (r[i] = k()(a, d) || "");
    }), r;
  }, R = (e, r) => (a) => {
    if (e[a]) {
      const d = r.filter((i) => i.toString() !== a.toString());
      y("change", d);
    } else
      y("change", [...r, a]);
  }, U = () => {
    if (t(p))
      y("change", []);
    else {
      const e = s().map((r) => h()(r));
      y("change", e);
    }
  };
  c(() => f(O()), () => {
    g(o, Array.isArray(O()) ? O() : [O()].filter((e) => !!e));
  }), c(() => t(o), () => {
    g(m, K(t(o)));
  }), c(() => f(s()), () => {
    g(A, Q(s()));
  }), c(
    () => (f(s()), t(o), f(h())),
    () => {
      g(p, s().length > 0 && s().every((e) => t(o).includes(h()(e))));
    }
  ), c(
    () => (f(s()), t(o), f(h())),
    () => {
      g(S, s().length === 0 || s().every((e) => !t(o).includes(h()(e))));
    }
  ), c(() => (t(p), t(S)), () => {
    g(T, !t(p) && !t(S));
  }), c(
    () => (t(o), t(A), f(b())),
    () => {
      g(_, I(t(o), t(A), b()));
    }
  ), c(() => t(m), () => {
    g(M, (e) => t(m)[e] === !0);
  }), c(() => (t(m), t(o)), () => {
    g(x, R(t(m), t(o)));
  }), $(), ee();
  {
    let e = re(() => (t(o), oe(() => !t(o).length)));
    te(L, {
      get id() {
        return w();
      },
      get disabled() {
        return W();
      },
      get readonly() {
        return V();
      },
      get fieldText() {
        return t(_);
      },
      get options() {
        return s();
      },
      get isPlaceholder() {
        return t(e);
      },
      get autocomplete() {
        return E();
      },
      get isOptionSelected() {
        return t(M);
      },
      get getOptionLabel() {
        return k();
      },
      get getOptionValue() {
        return h();
      },
      get onSelectOption() {
        return t(x);
      },
      get sort() {
        return H();
      },
      get autoWidth() {
        return j();
      },
      get popoverAutoWidth() {
        return C();
      },
      get customPopoverHeight() {
        return q();
      },
      get loading() {
        return B();
      },
      get onOptionMouseenter() {
        return D();
      },
      get onOptionMouseleave() {
        return F();
      },
      get searchPlaceholder() {
        return J();
      },
      get showSelectAll() {
        return N();
      },
      get selectAllText() {
        return z();
      },
      get indeterminate() {
        return t(T);
      },
      get allSelected() {
        return t(p);
      },
      toggleSelectAll: U,
      get wrapText() {
        return G();
      },
      get searchTerm() {
        return v();
      },
      set searchTerm(r) {
        v(r);
      },
      get open() {
        return P();
      },
      set open(r) {
        P(r);
      },
      $$events: {
        loadMore: function(r) {
          le.call(this, l, r);
        }
      },
      $$legacy: !0
    });
  }
  ne();
}
export {
  se as M
};

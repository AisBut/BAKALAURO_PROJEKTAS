import { g as Pe, z as qe, p as v, h as re, cn as ze, ab as z, aY as o, $ as ae, l as _, E as D, C as b, k as s, aa as B, j as le, m as Be, n as Me, q as Ge, u as Ne, v as Re, d as M, x as Ye, y as A, A as y, co as Le, cO as se, cP as Qe, cQ as We, aW as $e, c as ne, F as ie, r as oe, w as ce, t as de, a as ue, aM as fe, ba as He, f as Je } from "./index-DwUFKeC2.js";
var me = Je("<div><!></div>");
function Xe(ve, u) {
  Pe(u, !1);
  const E = () => A(s(L), "$errors", p), k = () => A(s(Y), "$values", p), U = () => A(S(), "$currentStep", p), G = () => A(s(Q), "$enrichments", p), N = () => A(s(W), "$currentStepValid", p), R = () => A(Fe, "$component", p), [p, pe] = qe(), Y = y(), L = y(), Q = y(), I = y(), W = y(), w = y(), $ = y();
  let Se = v(u, "dataSource", 24, () => {
  }), H = v(u, "disabled", 8, !1), he = v(u, "readonly", 8, !1), O = v(u, "initialValues", 24, () => {
  }), J = v(u, "size", 24, () => {
  }), F = v(u, "schema", 24, () => {
  }), be = v(u, "definition", 24, () => {
  }), _e = v(u, "disableSchemaValidation", 8, !1), ye = v(u, "editAutoColumns", 8, !1), ge = v(u, "provideContext", 8, !0), S = v(u, "currentStep", 8);
  const Fe = re("component"), { styleable: K, Provider: Ve, ActionTypes: C } = re("sdk"), Ae = ze("validation");
  let c = y([]);
  const X = z({
    values: {},
    errors: {},
    valid: !0,
    currentStep: o(S())
  }), Z = (e, t) => B(e, (r) => r.reduce((a, i) => ({ ...a, [i.name]: t(i) }), {})), Ie = (e) => B(e, (t) => {
    const r = {};
    return t.forEach((a) => {
      if (a.type === "attachment") {
        const i = a.fieldState.value;
        let l = null;
        Array.isArray(i) && i[0] != null && (l = i[0].url), r[`${a.name}_first`] = l;
      }
    }), r;
  }), Ce = (e, t, r) => {
    let a = Le(e || {});
    return Object.entries(t || {}).map(([l, n]) => {
      const f = h(l);
      return {
        key: l,
        value: n,
        lastUpdate: o(f).fieldState?.lastUpdate || 0
      };
    }).sort((l, n) => l.lastUpdate - n.lastUpdate).forEach(({ key: l, value: n }) => {
      se(a, l, n);
    }), Object.entries(r || {}).forEach(([l, n]) => {
      se(a, l, n);
    }), a;
  }, h = (e) => s(c).find((t) => o(t).name === e), xe = (e, t, r) => {
    if (Array.isArray(e) && r === He.ARRAY && t) {
      const a = t?.constraints?.inclusion || [];
      return e.map((l) => String(l)).filter((l) => a.includes(l));
    }
    return e;
  }, V = {
    registerField: (e, t, r = null, a = !1, i = !1, l, n = 1) => {
      if (!e)
        return;
      const f = _e() ? null : F()?.[e]?.constraints, d = Qe(f, l, e, be(), Ae.required);
      r = xe(r, F()?.[e], t);
      let x = We(O(), e) ?? r, j = null, g = `id-${$e()}`;
      const T = h(e), Oe = (m, q) => m == null || m === "" || m === q ? !1 : Array.isArray(m) ? m.length > 0 : !0;
      if (T) {
        const { fieldState: m } = o(T);
        g = m.fieldId, x = Oe(m.value, m.defaultValue) ? m.value : r, m.error && (j = d?.(x));
      }
      const Te = !!F()?.[e]?.autocolumn, P = z({
        name: e,
        type: t,
        step: n || 1,
        fieldState: {
          fieldId: g,
          value: x,
          error: j,
          disabled: H() || a || Te && !ye(),
          readonly: he() || i || F()?.[e]?.readonly,
          defaultValue: r,
          validator: d,
          lastUpdate: Date.now()
        },
        fieldApi: Ee(e),
        fieldSchema: F()?.[e] ?? {}
      });
      if (T) {
        const m = s(c).filter((q) => o(q).name !== e);
        b(c, [...m, P]);
      } else
        b(c, [...s(c), P]);
      return P;
    },
    validate: () => {
      const e = s(c).filter((a) => o(a).step === o(S()));
      let t = !0, r = !1;
      return e.forEach((a) => {
        const i = o(a).fieldApi.validate();
        t = t && i, !t && !r && (ee({ field: o(a) }), r = !0);
      }), t;
    },
    reset: () => {
      s(c).forEach((e) => {
        o(e).fieldApi.reset();
      });
    },
    changeStep: ({ type: e, number: t }) => {
      e === "next" ? S().update((r) => r + 1) : e === "prev" ? S().update((r) => Math.max(1, r - 1)) : e === "first" ? S().set(1) : e === "specific" && t && !isNaN(t) && S().set(parseInt(t));
    },
    setStep: (e) => {
      e && S().set(e);
    },
    setFieldValue: (e, t) => {
      const r = h(e);
      if (!r)
        return;
      const { fieldApi: a } = o(r);
      a.setValue(t);
    },
    resetField: (e) => {
      const t = h(e);
      if (!t)
        return;
      const { fieldApi: r } = o(t);
      r.reset();
    }
  }, Ee = (e) => {
    const t = (l, n = !1) => {
      const f = h(e), { fieldState: d } = o(f), { validator: x } = d;
      if (!n && d.value === l)
        return !1;
      const j = x?.(l);
      return f.update((g) => (g.fieldState.value = l, g.fieldState.error = j, g.fieldState.lastUpdate = Date.now(), g)), !0;
    };
    return {
      setValue: t,
      reset: () => {
        const l = h(e), { fieldState: n } = o(l), f = n.defaultValue;
        l.update((d) => (d.fieldState.value = f, d.fieldState.error = null, d.fieldState.lastUpdate = Date.now(), d));
      },
      setDisabled: (l) => {
        const n = h(e), f = !!F()?.[e]?.autocolumn;
        n.update((d) => (d.fieldState.disabled = H() || l || f, d));
      },
      deregister: () => {
        h(e).update((n) => (n.fieldState.validator = null, n.fieldState.error = null, n));
      },
      validate: () => {
        const l = h(e);
        return t(o(l).fieldState.value, !0), !o(l).fieldState.error;
      }
    };
  };
  ae("form", {
    formState: X,
    formApi: V,
    // Datasource is needed by attachment fields to be able to upload files
    // to the correct table ID
    dataSource: Se()
  }), ae("form-step", z(1));
  const ke = ({
    type: e,
    fields: t,
    fieldValues: r,
    // Legacy single-field format - coerce for backwards compatibility
    field: a,
    value: i
  }) => {
    const l = t ?? (a ? [a] : []), n = r ?? (a !== void 0 ? { [a]: i } : {});
    e === "set" && Object.keys(n).length > 0 ? Object.entries(n).forEach(([f, d]) => {
      V.setFieldValue(f, d);
    }) : e === "reset" && Array.isArray(l) && l.length > 0 && l.forEach((f) => {
      V.resetField(f);
    });
  }, ee = (e) => {
    let t;
    typeof e.field == "string" ? t = o(h(e.field)) : t = e.field;
    const r = t.fieldState.fieldId, a = document.getElementById(r);
    a && a.focus({ preventScroll: !0 });
    const i = document.querySelector(`label[for="${r}"]`);
    i && (i.style.scrollMargin = "100px", i.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }, Ue = [
    { type: C.ValidateForm, callback: V.validate },
    { type: C.ClearForm, callback: V.reset },
    {
      type: C.ChangeFormStep,
      callback: V.changeStep
    },
    {
      type: C.UpdateFieldValue,
      callback: ke
    },
    { type: C.ScrollTo, callback: ee }
  ];
  _(() => s(c), () => {
    D(b(Y, Z(s(c), (e) => e.fieldState.value)), "$values", p);
  }), _(() => s(c), () => {
    D(b(L, Z(s(c), (e) => e.fieldState.error)), "$errors", p);
  }), _(() => s(c), () => {
    D(b(Q, Ie(s(c))), "$enrichments", p);
  }), _(() => E(), () => {
    b(I, !Object.values(E()).some((e) => e != null));
  }), _(() => (le(S()), s(c)), () => {
    D(
      b(W, B([S(), ...s(c)], ([e, ...t]) => !t.filter((r) => r.step === e).some((r) => r.fieldState.error != null))),
      "$currentStepValid",
      p
    );
  }), _(() => (k(), E(), s(I), U()), () => {
    X.set({
      values: k(),
      errors: E(),
      valid: s(I),
      currentStep: U()
    });
  }), _(
    () => (le(O()), k(), G()),
    () => {
      b(w, Ce(O(), k(), G()));
    }
  ), _(
    () => (s(w), s(I), U(), N()),
    () => {
      b($, {
        ...s(w),
        __value: s(w),
        __valid: s(I),
        __currentStep: U(),
        __currentStepValid: N()
      });
    }
  ), Be(), Me();
  var te = Ge(), we = Ne(te);
  {
    var je = (e) => {
      Ve(e, {
        get actions() {
          return Ue;
        },
        get data() {
          return s($);
        },
        children: (t, r) => {
          var a = me(), i = ne(a);
          ie(i, u, "default", {}, null), oe(a), ce(a, (l, n) => K?.(l, n), () => R().styles), de(() => ue(a, 1, fe(J()))), M(t, a);
        },
        $$slots: { default: !0 }
      });
    }, De = (e) => {
      var t = me(), r = ne(t);
      ie(r, u, "default", {}, null), oe(t), ce(t, (a, i) => K?.(a, i), () => R().styles), de(() => ue(t, 1, fe(J()))), M(e, t);
    };
    Re(we, (e) => {
      ge() ? e(je) : e(De, -1);
    });
  }
  M(ve, te), Ye(), pe();
}
export {
  Xe as I
};

import { g as Y, p as r, h as p, ab as Z, l as y, j as d, k as a, m as $, n as ee, q as I, u as V, v as te, d as F, x as ae, y as D, z as ne, A as l, C as i, d5 as re, ar as se, F as ie } from "./index-DwUFKeC2.js";
import { I as oe } from "./InnerForm-Cr6q2lCE.js";
function ue(K, n) {
  Y(n, !1);
  const w = () => D(R, "$component", k), C = () => D(P, "$context", k), [k, N] = ne(), h = l(), f = l(), x = l();
  let c = r(n, "dataSource", 8), T = r(n, "size", 8), _ = r(n, "disabled", 8, !1), b = r(n, "readonly", 8, !1), z = r(n, "actionType", 8, "Create"), O = r(n, "initialFormStep", 8, 1), q = r(n, "disableSchemaValidation", 8, !1), J = r(n, "editAutoColumns", 8, !1);
  const P = p("context"), R = p("component"), { fetchDatasourceSchema: U, fetchDatasourceDefinition: B } = p("sdk"), E = () => {
    const e = parseInt(O().toString());
    return isNaN(e) ? 1 : e;
  };
  let v = l(), m = l(), S = l(!1), G = p("current-step") || Z(E());
  const H = (e, t, s, o) => {
    if (e !== "Update")
      return {};
    const g = t?.type;
    if (g !== "table" && g !== "viewV2")
      return {};
    for (let u of s.toReversed().slice(1))
      if (t.type === "viewV2" && o[u]?._viewId === t.id || t.type === "table" && o[u]?.tableId === t.tableId)
        return o[u];
    return {};
  }, L = async (e) => {
    try {
      i(v, await B(e));
    } catch {
      i(v, void 0);
    }
    const t = await U(e);
    i(m, t || {}), a(S) || i(S, !0);
  }, M = (e) => {
    if (!e)
      return null;
    const t = Object.keys(e);
    return t.sort(), t.map((s) => `${s}:${e[s].type}`).join("-");
  };
  y(() => d(c()), () => {
    L(c());
  }), y(() => a(m), () => {
    i(h, M(a(m)));
  }), y(
    () => (d(z()), d(c()), w(), C()),
    () => {
      i(f, H(z(), c(), w().path, C()));
    }
  ), y(
    () => (a(h), a(f), d(_()), d(b())),
    () => {
      i(x, re(a(h) + JSON.stringify(a(f)) + _() + b()));
    }
  ), $(), ee();
  var A = I(), Q = V(A);
  {
    var W = (e) => {
      var t = I(), s = V(t);
      se(s, () => a(x), (o) => {
        oe(o, {
          get dataSource() {
            return c();
          },
          get size() {
            return T();
          },
          get disabled() {
            return _();
          },
          get readonly() {
            return b();
          },
          get schema() {
            return a(m);
          },
          get definition() {
            return a(v);
          },
          get initialValues() {
            return a(f);
          },
          get disableSchemaValidation() {
            return q();
          },
          get editAutoColumns() {
            return J();
          },
          get currentStep() {
            return G;
          },
          children: (g, u) => {
            var j = I(), X = V(j);
            ie(X, n, "default", {}, null), F(g, j);
          },
          $$slots: { default: !0 }
        });
      }), F(e, t);
    };
    te(Q, (e) => {
      a(S) && e(W);
    });
  }
  F(K, A), ae(), N();
}
export {
  ue as default
};

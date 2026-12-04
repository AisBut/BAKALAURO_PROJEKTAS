import { bQ as B, g as D, p as a, ba as h, l as n, j as i, m as w, n as E, cB as F, _ as V, k as o, x as A, A as f, C as c } from "./index-DwUFKeC2.js";
import I from "./RelationshipField-BuD6nJ1r.js";
import { c as U, g as d } from "./users-9FEI3KeN.js";
function j(p, t) {
  const s = B(t, ["children", "$$slots", "$$events", "$$legacy"]);
  D(t, !1);
  const r = f(), l = f();
  let u = a(t, "defaultValue", 8), _ = a(t, "type", 24, () => h.BB_REFERENCE), m = a(t, "multi", 24, () => {
  }), y = a(t, "defaultRows", 24, () => []);
  function g(e) {
    return Array.isArray(e) ? e.map((b) => d(b)) : d(e);
  }
  function R(e) {
    return U(e) ? g(e) : e;
  }
  n(() => i(u()), () => {
    c(r, R(u()));
  }), n(() => i(s), () => {
    c(l, s);
  }), w(), E(), I(p, F(() => o(l), {
    get type() {
      return _();
    },
    datasourceType: "user",
    primaryDisplay: "email",
    get defaultValue() {
      return o(r);
    },
    get defaultRows() {
      return y();
    },
    get multi() {
      return m();
    },
    $$events: {
      rows: function(e) {
        V.call(this, t, e);
      }
    }
  })), A();
}
export {
  j as default
};

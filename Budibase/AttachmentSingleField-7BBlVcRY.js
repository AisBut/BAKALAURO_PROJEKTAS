import { bQ as s, g as l, n as o, cB as d, j as c, ba as a, B as m, x as f } from "./index-DwUFKeC2.js";
import u from "./AttachmentField-lZmFOay6.js";
function g(r, t) {
  const p = s(t, ["children", "$$slots", "$$events", "$$legacy"]), i = s(p, []);
  l(t, !1);
  const n = {
    get: (e) => (!Array.isArray(e) && e ? [e] : e) || [],
    set: (e) => e[0] || null
  };
  o(), u(r, d(() => i, {
    get type() {
      return c(a), m(() => a.ATTACHMENT_SINGLE);
    },
    maximum: 1,
    defaultValue: null,
    get fieldApiMapper() {
      return n;
    }
  })), f();
}
export {
  g as default
};

import { g as k, p as w, h as i, n as _, v as y, w as $, d as x, x as S, y as l, z as B, f as M, c as V, r as z, B as C, ci as P } from "./index-DwUFKeC2.js";
import j from "./Placeholder-COkd2zSG.js";
var q = M("<div><!></div>");
function E(c, o) {
  k(o, !1);
  const s = () => l(p, "$component", r), a = () => l(u, "$builderStore", r), [r, d] = B();
  let n = w(o, "value", 8);
  const p = i("component"), { builderStore: u, styleable: v } = i("sdk"), h = s().styles?.normal?.height;
  _();
  var t = q(), m = V(t);
  {
    var f = (e) => {
      P(e, {
        get value() {
          return n();
        },
        get height() {
          return h;
        }
      });
    }, g = (e) => {
      j(e, {});
    };
    y(m, (e) => {
      n() ? e(f) : (a(), C(() => a().inBuilder) && e(g, 1));
    });
  }
  z(t), $(t, (e, b) => v?.(e, b), () => s().styles), x(c, t), S(), d();
}
export {
  E as default
};

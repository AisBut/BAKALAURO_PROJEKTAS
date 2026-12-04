import { g as U, p as a, ba as W, h, n as X, q as Z, u as $, v as ee, d as te, C as T, k as l, x as ae, z as le, A as v, db as ne, B as d, J as g, j as re, y as ie } from "./index-DwUFKeC2.js";
import { F as de } from "./Field-BPkJ1gq2.js";
function ue(y, e) {
  U(e, !1);
  const f = () => ie(N, "$environmentStore", b), [b, S] = le();
  let _ = a(e, "field", 8), A = a(e, "label", 8), F = a(e, "disabled", 8, !1), p = a(e, "readonly", 8, !1), k = a(e, "compact", 8, !1), C = a(e, "validation", 8), w = a(e, "extensions", 8), m = a(e, "onChange", 8), M = a(e, "maximum", 8, void 0), V = a(e, "span", 8), B = a(e, "helpText", 8, null), I = a(e, "titleText", 8), P = a(e, "clickText", 8), q = a(e, "addText", 8), z = a(e, "type", 24, () => W.ATTACHMENTS), s = a(e, "fieldApiMapper", 24, () => ({ get: (t) => t, set: (t) => t })), D = a(e, "defaultValue", 24, () => []), r = v(), o = v();
  const { API: E, notificationStore: x, environmentStore: N } = h("sdk"), u = h("form"), j = 1e6, H = (t) => {
    x.actions.warning(`Files cannot exceed ${t / j} MB. Please try again with smaller files.`);
  }, J = (t) => {
    x.actions.warning(`Please select a maximum of ${t} files.`);
  }, L = async (t) => {
    let i = new FormData();
    for (let n = 0; n < t.length; n++)
      i.append("file", t[n]);
    try {
      let n = u?.dataSource?.tableId;
      return u?.dataSource?.type === "viewV2" && (n = u.dataSource.id), await E.uploadAttachment(n, i);
    } catch {
      return [];
    }
  }, Y = (t) => {
    const i = s().set(t.detail), n = l(o).setValue(i);
    m() && n && m()({ value: i });
  };
  X(), de(y, {
    get label() {
      return A();
    },
    get field() {
      return _();
    },
    get disabled() {
      return F();
    },
    get readonly() {
      return p();
    },
    get validation() {
      return C();
    },
    get span() {
      return V();
    },
    get helpText() {
      return B();
    },
    get type() {
      return z();
    },
    get defaultValue() {
      return D();
    },
    get fieldState() {
      return l(r);
    },
    set fieldState(t) {
      T(r, t);
    },
    get fieldApi() {
      return l(o);
    },
    set fieldApi(t) {
      T(o, t);
    },
    children: (t, i) => {
      var n = Z(), G = $(n);
      {
        var K = (c) => {
          {
            let O = g(() => (re(s()), l(r), d(() => s().get(l(r).value)))), Q = g(() => (l(r), d(() => l(r).disabled || l(r).readonly))), R = g(() => (f(), d(() => f().cloud ? H : null)));
            ne(c, {
              get value() {
                return l(O);
              },
              get disabled() {
                return l(Q);
              },
              get error() {
                return l(r), d(() => l(r).error);
              },
              processFiles: L,
              get handleFileTooLarge() {
                return l(R);
              },
              handleTooManyFiles: J,
              get maximum() {
                return M();
              },
              get extensions() {
                return w();
              },
              get compact() {
                return k();
              },
              get titleText() {
                return I();
              },
              get clickText() {
                return P();
              },
              get addText() {
                return q();
              },
              $$events: { change: Y }
            });
          }
        };
        ee(G, (c) => {
          l(r) && c(K);
        });
      }
      te(t, n);
    },
    $$slots: { default: !0 },
    $$legacy: !0
  }), ae(), S();
}
export {
  ue as default
};

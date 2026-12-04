import { g as ie, p as l, h as _, Y as oe, i as ce, l as de, k as e, m as ue, n as fe, v as w, t as ge, d as A, C as c, x as ve, y as v, z as me, A as m, bZ as pe, s as C, c as I, f as U, aq as he, r as P, a as xe, db as ye, B as q, u as _e, P as be, ap as Se, co as ke, J as Fe } from "./index-DwUFKeC2.js";
import { F as Te } from "./Field-BPkJ1gq2.js";
var we = U('<div class="overlay svelte-niqlvh"></div> <div class="loading svelte-niqlvh"><!></div>', 1), Ae = U("<div><!> <!></div>");
function Pe(z, t) {
  ie(t, !1);
  const b = () => v(Se, "$builderStore", f), B = () => v(N, "$context", f), p = () => v(Q, "$component", f), D = () => v(he, "$screenStore", f), [f, E] = me();
  let L = l(t, "datasourceId", 8), M = l(t, "bucket", 8), R = l(t, "key", 8), V = l(t, "field", 8), W = l(t, "label", 8), G = l(t, "disabled", 8, !1), J = l(t, "compact", 8, !1), K = l(t, "extensions", 8), Y = l(t, "titleText", 8), Z = l(t, "clickText", 8), j = l(t, "addText", 8), H = l(t, "validation", 8), S = l(t, "onChange", 8);
  const N = _("context");
  let r = m(), h = m(), x = m([]);
  const { API: O, notificationStore: y, uploadStore: k } = _("sdk"), Q = _("component"), X = 1e9 * 5;
  let i, d = m(!1);
  const $ = () => {
    y.actions.warning("Files cannot exceed 5GB. Please try again with a smaller file.");
  }, ee = async (a) => b().inBuilder ? [] : await new Promise((s) => {
    if (!a?.length)
      return [];
    i = a[0], i.type?.startsWith("image") || s([{ name: i.name, type: i.type }]);
    const n = new FileReader();
    n.addEventListener(
      "load",
      () => {
        s([{ url: n.result, name: i.name, type: i.type }]);
      },
      !1
    ), n.readAsDataURL(a[0]);
  }), te = async () => {
    const a = pe(R(), B());
    c(d, !0);
    try {
      const s = await O.externalUpload({
        datasourceId: L(),
        bucket: M(),
        key: a,
        data: i,
        componentId: p().id,
        screenId: D().activeScreen._id
      });
      return y.actions.success("File uploaded successfully"), c(d, !1), s;
    } catch (s) {
      y.actions.error(`Error uploading file: ${s?.message || s}`), c(d, !1);
    }
  }, ae = (a) => {
    c(x, a.detail);
    let s = ke(a.detail) || [];
    s.forEach((u) => {
      u.type?.startsWith("image") && delete u.url;
    });
    const n = e(h).setValue(s);
    S() && n && S()({ value: s });
  };
  oe(() => {
    k.actions.registerFileUpload(p().id, te);
  }), ce(() => {
    k.actions.unregisterFileUpload(p().id);
  }), de(() => e(r), () => {
    e(r)?.value?.length || c(x, []);
  }), ue(), fe(), Te(z, {
    get label() {
      return W();
    },
    get field() {
      return V();
    },
    get disabled() {
      return G();
    },
    get validation() {
      return H();
    },
    type: "s3upload",
    defaultValue: [],
    get fieldState() {
      return e(r);
    },
    set fieldState(a) {
      c(r, a);
    },
    get fieldApi() {
      return e(h);
    },
    set fieldApi(a) {
      c(h, a);
    },
    children: (a, s) => {
      var n = Ae();
      let u;
      var F = I(n);
      {
        var le = (o) => {
          {
            let g = Fe(() => (e(d), e(r), q(() => e(d) || e(r).disabled)));
            ye(o, {
              get value() {
                return e(x);
              },
              get disabled() {
                return e(g);
              },
              get error() {
                return e(r), q(() => e(r).error);
              },
              processFiles: ee,
              handleFileTooLarge: $,
              get compact() {
                return J();
              },
              get extensions() {
                return K();
              },
              get titleText() {
                return Y();
              },
              get clickText() {
                return Z();
              },
              get addText() {
                return j();
              },
              maximum: 1,
              fileSizeLimit: X,
              $$events: { change: ae }
            });
          }
        };
        w(F, (o) => {
          e(r) && o(le);
        });
      }
      var se = C(F, 2);
      {
        var ne = (o) => {
          var g = we(), T = C(_e(g), 2), re = I(T);
          be(re, {}), P(T), A(o, g);
        };
        w(se, (o) => {
          e(d) && o(ne);
        });
      }
      P(n), ge(() => u = xe(n, 1, "content svelte-niqlvh", null, u, { builder: b().inBuilder })), A(a, n);
    },
    $$slots: { default: !0 },
    $$legacy: !0
  }), ve(), E();
}
export {
  Pe as default
};

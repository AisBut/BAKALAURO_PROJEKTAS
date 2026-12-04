import { g as he, p as o, Y as Ee, k as e, i as ke, l as z, C as b, j as N, m as fe, n as me, u as $, c as ce, Z as Se, r as ue, s as Ae, ar as Te, d9 as Be, B as m, t as Me, au as Ce, a as Ne, a4 as Pe, d as Z, x as be, A as x, f as _e, aX as De, a1 as Ie, q as de, J as ge, _ as Ve, h as se, ab as qe, $ as Fe, v as pe, y as ie, z as Re } from "./index-DwUFKeC2.js";
import { T as je } from "./TextArea-pudRpvTr.js";
import { F as ze } from "./Field-BPkJ1gq2.js";
const He = {
  bold: "text-b",
  italic: "text-italic",
  strikethrough: "text-strikethrough",
  heading: "text-h",
  "heading-smaller": "text-h",
  "heading-bigger": "text-h",
  "heading-1": "text-h",
  "heading-2": "text-h",
  "heading-3": "text-h",
  code: "code",
  quote: "quotes",
  "unordered-list": "list-bullets",
  "ordered-list": "list-numbers",
  "clean-block": "eraser",
  link: "link",
  image: "image",
  "upload-image": "image",
  table: "table",
  "horizontal-rule": "minus",
  "text-color": "text-aa",
  "text-highlight": "highlighter",
  preview: "eye",
  "side-by-side": "columns",
  fullscreen: "arrows-out",
  guide: "question",
  undo: "arrow-counter-clockwise",
  redo: "arrow-clockwise"
}, Le = (v) => Array.isArray(v?.toolbar) ? new Set(
  v.toolbar.flatMap((l) => typeof l == "object" && l !== null && typeof l.name == "string" && (l.className !== void 0 || l.icon !== void 0 || l.text !== void 0) ? [l.name] : [])
) : /* @__PURE__ */ new Set(), Xe = (v, l) => {
  for (const [u, f] of Object.entries(He)) {
    if (l.has(u))
      continue;
    const y = v.toolbarElements?.[u]?.querySelector("i");
    y && (y.className = `ph ph-bold ph-${f}`);
  }
};
var Ye = _e('<div><textarea disabled=""></textarea></div> <div class="budibase-color-picker-anchor svelte-gyxjiz"><!></div>', 1);
function Je(v, l) {
  he(l, !1);
  const u = x();
  let f = o(l, "height", 12, null), y = o(l, "scroll", 8, !0), _ = o(l, "easyMDEOptions", 8, null), i = o(l, "mde", 12, null), S = o(l, "id", 8, null), w = o(l, "fullScreenOffset", 8, null), P = o(l, "disabled", 8, !1), C = x(void 0), O = x(void 0), d = x(0), E = x(0), I = x(0), A = x("text"), B = x({ text: "#d73f09", highlight: "#fff59d" }), M = null, n = null, g = null;
  const c = {
    text: {
      toolbarButtonName: "text-color",
      wrapperTag: "span",
      stylePrefix: "color",
      className: "fa fa-font",
      title: "Text Color"
    },
    highlight: {
      toolbarButtonName: "text-highlight",
      wrapperTag: "mark",
      stylePrefix: "background-color",
      className: "fa fa-paint-brush",
      title: "Highlight Color"
    }
  }, R = (t) => t.map((r) => ({ anchor: { ...r.anchor }, head: { ...r.head } })), G = (t) => t.codemirror.getSelections().some((r) => r.length > 0), Q = (t) => R(t.codemirror.listSelections()), H = (t, r) => {
    const a = t.trim();
    if (!a)
      return null;
    const s = c[r].stylePrefix;
    return typeof CSS > "u" || typeof CSS.supports != "function" || !CSS.supports(s, a) ? null : a;
  }, V = (t, r) => {
    const a = new RegExp(`${c[r].stylePrefix}\\s*:\\s*([^;"']+)`, "i"), s = t.match(a);
    return s?.[1] ? H(s[1], r) : null;
  }, U = (t) => {
    const r = { text: [], highlight: [] }, a = /<(\/?)(span|mark)\b[^>]*>/gi;
    for (const s of t.matchAll(a)) {
      const k = s[0], T = s[1] === "/", h = s[2].toLowerCase() === "mark" ? "highlight" : "text";
      if (T) {
        r[h].pop();
        continue;
      }
      const q = V(k, h);
      q && r[h].push(q);
    }
    return {
      text: r.text.length ? r.text[r.text.length - 1] : null,
      highlight: r.highlight.length ? r.highlight[r.highlight.length - 1] : null
    };
  }, p = (t, r) => {
    const a = { text: null, highlight: null }, s = t.lastIndexOf("<", r);
    if (s < 0 || t.lastIndexOf(">", r - 1) > s)
      return a;
    const T = t.indexOf(">", s);
    if (T < 0)
      return a;
    const h = t.slice(s, T + 1);
    return /^<span\b/i.test(h) && (a.text = V(h, "text")), /^<mark\b/i.test(h) && (a.highlight = V(h, "highlight")), a;
  }, L = (t, r, a) => {
    const k = t.toolbarElements?.[c[r].toolbarButtonName]?.querySelector("i");
    if (k) {
      if (!a) {
        k.style.removeProperty("color");
        return;
      }
      k.style.color = a;
    }
  }, j = (t) => {
    const r = t.codemirror.getCursor("head"), a = t.codemirror.indexFromPos(r), s = t.codemirror.getValue(), k = s.slice(0, a), T = U(k), h = p(s, a), q = h.text || T.text, F = h.highlight || T.highlight;
    L(t, "text", q), L(t, "highlight", F);
  }, ee = () => {
    !i() || !G(i()) || (n = Q(i()));
  }, X = () => {
    i() && (ee(), j(i()));
  }, Y = (t) => {
    g !== t && (g && g.codemirror.off("cursorActivity", X), t.codemirror.on("cursorActivity", X), g = t);
  }, J = async (t, r) => {
    const a = t, s = Q(a), k = G(a) ? s : n || s;
    M = R(k), b(A, r);
    const T = c[r].toolbarButtonName, h = a.toolbarElements?.[T];
    if (h) {
      const F = h.getBoundingClientRect();
      b(d, Math.round(F.left + F.width / 2)), b(E, Math.round(F.bottom));
    }
    b(I, e(I) + 1), await De(), e(O)?.querySelector(".preview")?.click();
  }, te = (t, r) => {
    if (!M || !i())
      return;
    const a = H(t, r);
    if (!a)
      return;
    i().codemirror.focus(), i().codemirror.setSelections(M);
    const s = i().codemirror.getSelections(), k = s?.some((ae) => ae.length > 0);
    if (!s?.length || !k) {
      M = null;
      return;
    }
    const { wrapperTag: T, stylePrefix: h } = c[r], q = `${h}: ${a};`, F = s.map((ae) => `<${T} style="${q}">${ae}</${T}>`);
    i().codemirror.replaceSelections(F), M = null;
  }, le = (t) => {
    const r = t.detail?.trim();
    r && (b(B, { ...e(B), [e(A)]: r }), te(r, e(A)), i() && j(i()));
  }, re = {
    name: c.text.toolbarButtonName,
    action: (t) => J(t, "text"),
    className: c.text.className,
    title: c.text.title
  }, D = {
    name: c.highlight.toolbarButtonName,
    action: (t) => J(t, "highlight"),
    className: c.highlight.className,
    title: c.highlight.title
  }, oe = [
    "bold",
    "italic",
    "heading",
    "|",
    "quote",
    "unordered-list",
    "ordered-list",
    "|",
    "link",
    "image",
    "table",
    "|",
    re,
    D,
    "|",
    "preview",
    "side-by-side",
    "fullscreen",
    "|",
    "guide"
  ], ne = (t) => t?.toolbar !== void 0 ? t.toolbar : oe;
  Ee(async () => {
    f(f() || "200px");
    const { default: t } = await import("./easymde-CSpRx68B.js").then((r) => r.e);
    i(new t({
      element: e(C),
      spellChecker: !1,
      status: !1,
      unorderedListStyle: "-",
      maxHeight: y() ? f() : void 0,
      minHeight: y() ? void 0 : f(),
      ..._(),
      autoDownloadFontAwesome: !1,
      toolbar: ne(_())
    })), Xe(i(), Le(_())), Y(i()), j(i());
  }), ke(() => {
    g && g.codemirror.off("cursorActivity", X), i()?.toTextArea();
  });
  const we = (t) => {
    let r = "";
    return r += `--fullscreen-offset-x:${t?.x || "0px"};`, r += `--fullscreen-offset-y:${t?.y || "0px"};`, r;
  };
  z(() => N(w()), () => {
    b(u, we(w()));
  }), fe(), me();
  var xe = Ye(), K = $(xe);
  let ye;
  var ve = ce(K);
  Se(ve, (t) => b(C, t), () => e(C)), ue(K);
  var W = Ae(K, 2), Oe = ce(W);
  Te(Oe, () => e(I), (t) => {
    Be(t, {
      get value() {
        return e(B), e(A), m(() => e(B)[e(A)]);
      },
      size: "S",
      $$events: { change: le }
    });
  }), ue(W), Se(W, (t) => b(O, t), () => e(O)), Me(() => {
    Ce(K, e(u)), ye = Ne(K, 1, "svelte-gyxjiz", null, ye, { disabled: P() }), Pe(ve, "id", S()), Ce(W, `left:${e(d)}px;top:${e(E)}px;`);
  }), Z(v, xe), be();
}
function Ke(v, l) {
  he(l, !1);
  let u = o(l, "value", 8, null), f = o(l, "height", 8, null), y = o(l, "placeholder", 8, null), _ = o(l, "id", 8, null), i = o(l, "fullScreenOffset", 8, null), S = o(l, "disabled", 8, !1), w = o(l, "readonly", 8, !1), P = o(l, "easyMDEOptions", 24, () => ({}));
  const C = Ie();
  let O, d = x(null), E = null;
  const I = (g) => {
    E !== g && (E && E.codemirror.off("blur", B), g.codemirror.on("blur", B), E = g);
  }, A = (g, c) => {
    g && c !== O && g.value(c ?? "");
  }, B = () => {
    e(d) && (O = e(d).value(), C("change", O));
  };
  ke(() => {
    E && E.codemirror.off("blur", B);
  }), z(() => (e(d), N(u())), () => {
    A(e(d), u());
  }), z(() => e(d), () => {
    e(d) && I(e(d));
  }), z(
    () => (N(w()), N(S()), e(d)),
    () => {
      (w() || S()) && e(d) && e(d).togglePreview?.();
    }
  ), fe(), me();
  var M = de(), n = $(M);
  Te(n, f, (g) => {
    {
      let c = ge(() => (N(u()), N(y()), N(P()), N(S()), N(w()), m(() => ({
        initialValue: u(),
        placeholder: y(),
        ...P(),
        toolbar: S() || w() ? !1 : P()?.toolbar
      }))));
      Je(g, {
        scroll: !0,
        get height() {
          return f();
        },
        get id() {
          return _();
        },
        get fullScreenOffset() {
          return i();
        },
        get disabled() {
          return S();
        },
        get easyMDEOptions() {
          return e(c);
        },
        get mde() {
          return e(d);
        },
        set mde(R) {
          b(d, R);
        },
        $$legacy: !0
      });
    }
  }), Z(v, M), be();
}
var Ze = _e("<div><!></div>");
function Ge(v, l) {
  let u = o(l, "value", 8, ""), f = o(l, "placeholder", 8, null), y = o(l, "disabled", 8, !1), _ = o(l, "readonly", 8, !1), i = o(l, "height", 8, null), S = o(l, "id", 8, null), w = o(l, "fullScreenOffset", 8, null), P = o(l, "easyMDEOptions", 8, null);
  var C = Ze(), O = ce(C);
  Ke(O, {
    get value() {
      return u();
    },
    get placeholder() {
      return f();
    },
    get height() {
      return i();
    },
    get id() {
      return S();
    },
    get fullScreenOffset() {
      return w();
    },
    get disabled() {
      return y();
    },
    get easyMDEOptions() {
      return P();
    },
    get readonly() {
      return _();
    },
    $$events: {
      change: function(d) {
        Ve.call(this, l, d);
      }
    }
  }), ue(C), Z(v, C);
}
function $e(v, l) {
  he(l, !1);
  const u = () => ie(G, "$component", _), f = () => ie(Q, "$layout", _), y = () => ie(R, "$context", _), [_, i] = Re(), S = x();
  let w = o(l, "field", 8), P = o(l, "label", 8), C = o(l, "placeholder", 8), O = o(l, "disabled", 8, !1), d = o(l, "readonly", 8, !1), E = o(l, "validation", 8), I = o(l, "defaultValue", 8, ""), A = o(l, "format", 8, "auto"), B = o(l, "onChange", 8), M = o(l, "helpText", 8, null), n = x(), g = x(), c = x();
  const R = se("context"), G = se("component"), Q = se("layout"), H = qe(u());
  Fe("component", H);
  let V = x();
  const U = (p) => {
    const L = e(g).setValue(p.detail);
    B() && L && B()({ value: p.detail });
  };
  z(() => (N(A()), e(c)), () => {
    b(S, A() === "rich" || A() !== "plain" && e(c)?.useRichText);
  }), z(() => u(), () => {
    b(V, u().styles?.normal?.height || "150px"), H.set({
      ...u(),
      styles: {
        ...u().styles,
        normal: { ...u().styles.normal, height: void 0 }
      }
    });
  }), fe(), me(), ze(v, {
    get label() {
      return P();
    },
    get field() {
      return w();
    },
    get disabled() {
      return O();
    },
    get readonly() {
      return d();
    },
    get validation() {
      return E();
    },
    get defaultValue() {
      return I();
    },
    get helpText() {
      return M();
    },
    type: "longform",
    get fieldState() {
      return e(n);
    },
    set fieldState(p) {
      b(n, p);
    },
    get fieldApi() {
      return e(g);
    },
    set fieldApi(p) {
      b(g, p);
    },
    get fieldSchema() {
      return e(c);
    },
    set fieldSchema(p) {
      b(c, p);
    },
    children: (p, L) => {
      var j = de(), ee = $(j);
      {
        var X = (Y) => {
          var J = de(), te = $(J);
          {
            var le = (D) => {
              {
                let oe = ge(() => (f(), m(() => ({ x: f().screenXOffset, y: f().screenYOffset })))), ne = ge(() => (y(), m(() => ({
                  hideIcons: y().device.mobile ? ["side-by-side", "guide"] : []
                }))));
                Ge(D, {
                  get value() {
                    return e(n), m(() => e(n).value);
                  },
                  get disabled() {
                    return e(n), m(() => e(n).disabled);
                  },
                  get readonly() {
                    return e(n), m(() => e(n).readonly);
                  },
                  get error() {
                    return e(n), m(() => e(n).error);
                  },
                  get id() {
                    return e(n), m(() => e(n).fieldId);
                  },
                  get placeholder() {
                    return C();
                  },
                  get height() {
                    return e(V);
                  },
                  get fullScreenOffset() {
                    return e(oe);
                  },
                  get easyMDEOptions() {
                    return e(ne);
                  },
                  $$events: { change: U }
                });
              }
            }, re = (D) => {
              je(D, {
                get value() {
                  return e(n), m(() => e(n).value);
                },
                get disabled() {
                  return e(n), m(() => e(n).disabled);
                },
                get readonly() {
                  return e(n), m(() => e(n).readonly);
                },
                get error() {
                  return e(n), m(() => e(n).error);
                },
                get id() {
                  return e(n), m(() => e(n).fieldId);
                },
                get placeholder() {
                  return C();
                },
                get minHeight() {
                  return e(V);
                },
                $$events: { change: U }
              });
            };
            pe(te, (D) => {
              e(S) ? D(le) : D(re, -1);
            });
          }
          Z(Y, J);
        };
        pe(ee, (Y) => {
          e(n) && Y(X);
        });
      }
      Z(p, j);
    },
    $$slots: { default: !0 },
    $$legacy: !0
  }), be(), i();
}
export {
  $e as default
};

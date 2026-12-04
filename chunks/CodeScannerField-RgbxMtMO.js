import { g as Ce, p as r, a1 as ze, l as pe, k as t, m as Se, n as qe, u as fe, c, v as S, s as p, r as u, Z as ye, C as y, aw as He, aj as Ie, aH as be, a5 as I, a6 as $, d as s, I as Qe, dc as Q, t as ee, b as te, az as ve, j, B as V, x as Te, A as F, al as Le, cZ as xe, f as q, q as Xe, J as De } from "./index-DwUFKeC2.js";
import { F as Ge } from "./Field-BPkJ1gq2.js";
var Je = q('<div class="scanner-value field-display svelte-1ieu6jx"><!> </div>'), Ne = q('<div class="manual-input svelte-1ieu6jx"><!></div>'), Ue = q("<div>Your camera is disabled.</div>"), we = q('<div class="scanner-value svelte-1ieu6jx"><!> </div>'), Ye = q('<div class="scanner-value svelte-1ieu6jx"><!> Searching for code...</div>'), Ke = q('<div class="code-wrap"><!></div>'), We = q('<div id="reader" class="container svelte-1ieu6jx"><div class="camera-placeholder svelte-1ieu6jx"><!> <!></div></div> <!>', 1), $e = q('<div slot="footer"><div class="footer-buttons svelte-1ieu6jx"><!> <!></div></div>'), et = q('<div class="scanner-video-wrapper"><!> <!> <!></div> <div class="modal-wrap"><!></div>', 1);
function tt(ae, a) {
  Ce(a, !1);
  let l = r(a, "value", 12), L = r(a, "disabled", 8, !1), X = r(a, "allowManualEntry", 8, !1), re = r(a, "autoConfirm", 8, !1), D = r(a, "scanButtonText", 8, "Scan code"), ne = r(a, "beepOnScan", 8, !1), G = r(a, "beepFrequency", 8, 2637), le = r(a, "customFrequency", 8, 1046), J = r(a, "preferredCamera", 8, "environment"), N = r(a, "defaultZoom", 8, 1), b = r(a, "validator", 8);
  const A = ze();
  let E = F(), x = F(), O = F(!1), T = F(), Z = F(!1), _, d = { facingMode: J() }, R = { fps: 25, qrbox: { width: 250, height: 250 } };
  const M = new (window.AudioContext || window.webkitAudioContext)(), h = (e) => {
    l() != e && (ne() && oe(), A("change", e), re() && !b()?.(e) && t(x)?.hide());
  }, U = async () => {
    _ && _.stop();
    const { Html5Qrcode: e } = await import("./index-mvpmcmum.js");
    return _ = new e("reader"), new Promise((n) => {
      _.start(d, R, h).then(() => {
        if (N() > 1) {
          const o = _.getRunningTrackCameraCapabilities().zoomFeature();
          o.isSupported() && o.apply(N());
        }
        n({ initialised: !0 });
      }).catch((i) => {
        console.error("There was a problem scanning the image", i), n({ initialised: !1 });
      });
    });
  }, Y = async () => {
    const { Html5Qrcode: e } = await import("./index-mvpmcmum.js");
    return new Promise((n) => {
      e.getCameras().then((i) => {
        i && i.length && n({ enabled: !0 });
      }).catch((i) => {
        console.error(i), n({ enabled: !1 });
      });
    });
  }, ie = async () => {
    const e = await U();
    y(Z, e.initialised);
  }, se = async () => {
    t(x).show();
    const e = await Y();
    y(T, e.enabled);
  }, z = async () => {
    y(T, void 0), y(Z, !1), _ && (await _.stop(), _ = void 0), t(x).hide();
  }, oe = () => {
    const e = M.createOscillator(), n = M.createGain();
    e.connect(n), n.connect(M.destination);
    const i = G() === "custom" ? le() : G();
    e.frequency.value = i, e.type = "square";
    const v = M.currentTime + 420 / 1e3;
    n.gain.setValueAtTime(1, M.currentTime), n.gain.exponentialRampToValueAtTime(1e-3, v), e.start(), e.stop(v);
  };
  pe(() => (t(T), t(E), t(Z)), () => {
    t(T) && t(E) && !t(Z) && ie();
  }), Se(), qe();
  var me = et(), de = fe(me), ge = c(de);
  {
    var Fe = (e) => {
      var n = Je(), i = c(n);
      {
        var o = (f) => {
          Q(f, { negative: !0 });
        }, v = ve(() => (j(b()), j(l()), V(() => b()?.(l())))), w = (f) => {
          Q(f, { positive: !0 });
        };
        S(i, (f) => {
          t(v) ? f(o) : f(w, -1);
        });
      }
      var k = p(i);
      u(n), ee(() => te(k, ` ${l() ?? ""}`)), s(e, n);
    };
    S(ge, (e) => {
      l() && !t(O) && e(Fe);
    });
  }
  var _e = p(ge, 2);
  {
    var Me = (e) => {
      var n = Ne(), i = c(n);
      Le(i, {
        updateOnChange: !1,
        get value() {
          return l();
        },
        set value(o) {
          l(o);
        },
        $$events: {
          change: () => {
            A("change", l());
          }
        },
        $$legacy: !0
      }), u(n), s(e, n);
    };
    S(_e, (e) => {
      X() && t(O) && e(Me);
    });
  }
  var ke = p(_e, 2);
  {
    var Be = (e) => {
      xe(e, {
        get disabled() {
          return L();
        },
        $$events: {
          click: () => {
            A("change", "");
          }
        },
        children: (n, i) => {
          I();
          var o = $("Clear");
          s(n, o);
        },
        $$slots: { default: !0 }
      });
    }, Pe = (e) => {
      xe(e, {
        icon: "camera",
        get disabled() {
          return L();
        },
        $$events: {
          click: () => {
            se();
          }
        },
        children: (n, i) => {
          I();
          var o = $();
          ee(() => te(o, D())), s(n, o);
        },
        $$slots: { default: !0 }
      });
    };
    S(ke, (e) => {
      l() ? e(Be) : e(Pe, -1);
    });
  }
  u(de);
  var he = p(de, 2), je = c(he);
  ye(
    He(je, {
      $$events: { hide: z },
      children: (e, n) => {
        Ie(e, {
          get title() {
            return D();
          },
          showConfirmButton: !1,
          showCancelButton: !1,
          children: (i, o) => {
            var v = We(), w = fe(v), k = c(w), f = c(k);
            Qe(f, { size: "XXL", name: "camera" });
            var ce = p(f, 2);
            {
              var B = (m) => {
                var H = Ue();
                s(m, H);
              };
              S(ce, (m) => {
                t(T) === !1 && m(B);
              });
            }
            u(k), u(w), ye(w, (m) => y(E, m), () => t(E));
            var K = p(w, 2);
            {
              var W = (m) => {
                var H = Ke(), Ae = c(H);
                {
                  var Ee = (C) => {
                    var g = we(), P = c(g);
                    Q(P, { positive: !0 });
                    var ue = p(P);
                    u(g), ee(() => te(ue, ` ${l() ?? ""}`)), s(C, g);
                  }, Oe = ve(() => (j(l()), j(b()), V(() => l() && !b()?.(l())))), Ze = (C) => {
                    var g = we(), P = c(g);
                    Q(P, { negative: !0 });
                    var ue = p(P);
                    u(g), ee(() => te(ue, ` ${l() ?? ""}`)), s(C, g);
                  }, Ve = ve(() => (j(l()), j(b()), V(() => l() && b()?.(l())))), Re = (C) => {
                    var g = Ye(), P = c(g);
                    Q(P, { neutral: !0 }), I(), u(g), s(C, g);
                  };
                  S(Ae, (C) => {
                    t(Oe) ? C(Ee) : t(Ve) ? C(Ze, 1) : C(Re, -1);
                  });
                }
                u(H), s(m, H);
              };
              S(K, (m) => {
                t(T) === !0 && m(W);
              });
            }
            s(i, v);
          },
          $$slots: {
            default: !0,
            footer: (i, o) => {
              var v = $e(), w = c(v), k = c(w);
              {
                var f = (B) => {
                  be(B, {
                    group: !0,
                    secondary: !0,
                    newStyles: !0,
                    $$events: {
                      click: () => {
                        y(O, !0), t(x).hide();
                      }
                    },
                    children: (K, W) => {
                      I();
                      var m = $("Enter manually");
                      s(K, m);
                    },
                    $$slots: { default: !0 }
                  });
                };
                S(k, (B) => {
                  X() && !t(O) && B(f);
                });
              }
              var ce = p(k, 2);
              be(ce, {
                group: !0,
                cta: !0,
                $$events: {
                  click: () => {
                    t(x).hide();
                  }
                },
                children: (B, K) => {
                  I();
                  var W = $("Confirm");
                  s(B, W);
                },
                $$slots: { default: !0 }
              }), u(w), u(v), s(i, v);
            }
          }
        });
      },
      $$slots: { default: !0 },
      $$legacy: !0
    }),
    (e) => y(x, e),
    () => t(x)
  ), u(he), s(ae, me), Te();
}
function nt(ae, a) {
  Ce(a, !1);
  const l = F();
  let L = r(a, "field", 8), X = r(a, "label", 8), re = r(a, "type", 8, "barcodeqr"), D = r(a, "disabled", 8, !1), ne = r(a, "readonly", 8, !1), G = r(a, "validation", 8), le = r(a, "defaultValue", 8, ""), J = r(a, "onChange", 8), N = r(a, "allowManualEntry", 8), b = r(a, "autoConfirm", 8), A = r(a, "scanButtonText", 8), E = r(a, "beepOnScan", 8), x = r(a, "beepFrequency", 8), O = r(a, "customFrequency", 8), T = r(a, "preferredCamera", 8), Z = r(a, "defaultZoom", 8), _ = r(a, "helpText", 8, null), d = F(), R = F();
  const M = (h) => {
    const U = t(R).setValue(h.detail);
    J() && U && J()({ value: h.detail });
  };
  pe(() => j(A()), () => {
    y(l, A() || "Scan code");
  }), Se(), qe(), Ge(ae, {
    get label() {
      return X();
    },
    get field() {
      return L();
    },
    get disabled() {
      return D();
    },
    get readonly() {
      return ne();
    },
    get validation() {
      return G();
    },
    get defaultValue() {
      return le();
    },
    get type() {
      return re();
    },
    get helpText() {
      return _();
    },
    get fieldState() {
      return t(d);
    },
    set fieldState(h) {
      y(d, h);
    },
    get fieldApi() {
      return t(R);
    },
    set fieldApi(h) {
      y(R, h);
    },
    children: (h, U) => {
      var Y = Xe(), ie = fe(Y);
      {
        var se = (z) => {
          {
            let oe = De(() => (t(d), V(() => t(d).disabled || t(d).readonly)));
            tt(z, {
              get value() {
                return t(d), V(() => t(d).value);
              },
              get disabled() {
                return t(oe);
              },
              get allowManualEntry() {
                return N();
              },
              get autoConfirm() {
                return b();
              },
              get scanButtonText() {
                return t(l);
              },
              get beepOnScan() {
                return E();
              },
              get beepFrequency() {
                return x();
              },
              get customFrequency() {
                return O();
              },
              get preferredCamera() {
                return T();
              },
              get defaultZoom() {
                return Z();
              },
              get validator() {
                return t(d), V(() => t(d).validator);
              },
              $$events: { change: M }
            });
          }
        };
        S(ie, (z) => {
          t(d) && z(se);
        });
      }
      s(h, Y);
    },
    $$slots: { default: !0 },
    $$legacy: !0
  }), Te();
}
export {
  nt as default
};

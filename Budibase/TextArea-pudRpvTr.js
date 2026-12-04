import { g as I, p as l, a1 as J, l as g, j as E, k as a, m as K, n as L, c as M, da as Q, Z as R, C as n, s as U, F as W, r as X, t as Y, au as F, a as $, a4 as N, a3 as ee, e as d, _ as P, d as te, a0 as _, x as ae, A as u, f as se } from "./index-DwUFKeC2.js";
var le = se('<div><textarea class="spectrum-Textfield-input svelte-1xssmuf"></textarea> <!></div>');
function ne(j, e) {
  I(e, !1);
  const m = u(), v = u();
  let B = l(e, "value", 8, ""), D = l(e, "placeholder", 24, () => {
  }), o = l(e, "disabled", 8, !1), b = l(e, "readonly", 8, !1), V = l(e, "id", 24, () => {
  }), x = l(e, "height", 24, () => {
  }), y = l(e, "minHeight", 24, () => {
  }), C = l(e, "align", 8, null), Z = l(e, "updateOnChange", 8, !1);
  const H = () => ({
    start: a(s).selectionStart,
    end: a(s).selectionEnd
  }), S = J();
  let f = u(!1), s = u(), h = u(!1);
  function T() {
    a(s).focus();
  }
  function p() {
    return a(s).value;
  }
  const q = () => {
    n(f, !1), O();
  }, w = () => {
    n(h, a(s).clientHeight < a(s).scrollHeight), Z() && O();
  }, O = () => {
    b() || o() || S("change", a(s).value);
  }, k = (i, c) => c == null ? "" : typeof c != "number" || isNaN(c) ? `${i}:${c};` : `${i}:${c}px;`;
  g(() => E(x()), () => {
    n(m, k("height", x()));
  }), g(() => E(y()), () => {
    n(v, k("min-height", y()));
  }), g(() => a(h), () => {
    S("scrollable", a(h));
  }), K();
  var z = { getCaretPosition: H, focus: T, contents: p };
  L();
  var r = le();
  let A;
  var t = M(r);
  Q(t), R(t, (i) => n(s, i), () => a(s));
  var G = U(t, 2);
  return W(G, e, "default", {}, null), X(r), Y(() => {
    F(r, `${a(m)}${a(v)}`), A = $(r, 1, "spectrum-Textfield spectrum-Textfield--multiline svelte-1xssmuf", null, A, { "is-disabled": o(), "is-focused": a(f) }), N(t, "placeholder", D() || ""), F(t, C() ? `text-align: ${C()}` : ""), t.disabled = o(), t.readOnly = b(), N(t, "id", V()), ee(t, B() || "");
  }), d("input", t, w), d("focus", t, () => n(f, !0)), d("blur", t, q), d("blur", t, function(i) {
    P.call(this, e, i);
  }), d("keypress", t, function(i) {
    P.call(this, e, i);
  }), te(j, r), _(e, "getCaretPosition", H), _(e, "focus", T), _(e, "contents", p), ae(z);
}
export {
  ne as T
};

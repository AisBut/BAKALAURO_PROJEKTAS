import { aQ as Yo, aR as Ds, aS as Ls, aT as Ts, aU as ks, aV as Fs, g as Ms, p as Nt, h as bo, aW as Zs, k as z, A as Ye, Y as Ps, i as Ns, l as de, j as Qt, m as Qs, n as Ws, v as wo, Z as Gs, w as Ks, t as Io, d as wi, x as Rs, z as Os, C as Te, s as Cn, f as Fn, c as Co, r as Bo, a4 as Ys, y as zs, o as Hs, b as Js, aH as So, a5 as Eo, a6 as Do } from "./index-DwUFKeC2.js";
var Ii = { exports: {} };
var Us = Ii.exports, Lo;
function Vs() {
  return Lo || (Lo = 1, (function(s, o) {
    (function(a, A) {
      A(o);
    })(Us, function(a) {
      function A(t) {
        for (var e, i, n = 1, r = arguments.length; n < r; n++) for (e in i = arguments[n]) t[e] = i[e];
        return t;
      }
      var u = Object.create || function(t) {
        return _.prototype = t, new _();
      };
      function _() {
      }
      function x(t, e) {
        var i, n = Array.prototype.slice;
        return t.bind ? t.bind.apply(t, n.call(arguments, 1)) : (i = n.call(arguments, 2), function() {
          return t.apply(e, i.length ? i.concat(n.call(arguments)) : arguments);
        });
      }
      var Q = 0;
      function E(t) {
        return "_leaflet_id" in t || (t._leaflet_id = ++Q), t._leaflet_id;
      }
      function st(t, e, i) {
        var n, r, h = function() {
          n = !1, r && (c.apply(i, r), r = !1);
        }, c = function() {
          n ? r = arguments : (t.apply(i, arguments), setTimeout(h, e), n = !0);
        };
        return c;
      }
      function vt(t, r, i) {
        var n = r[1], r = r[0], h = n - r;
        return t === n && i ? t : ((t - r) % h + h) % h + r;
      }
      function et() {
        return !1;
      }
      function ht(t, e) {
        return e === !1 ? t : (e = Math.pow(10, e === void 0 ? 6 : e), Math.round(t * e) / e);
      }
      function xt(t) {
        return t.trim ? t.trim() : t.replace(/^\s+|\s+$/g, "");
      }
      function Gt(t) {
        return xt(t).split(/\s+/);
      }
      function it(t, e) {
        for (var i in Object.prototype.hasOwnProperty.call(t, "options") || (t.options = t.options ? u(t.options) : {}), e) t.options[i] = e[i];
        return t.options;
      }
      function Ie(t, e, i) {
        var n, r = [];
        for (n in t) r.push(encodeURIComponent(i ? n.toUpperCase() : n) + "=" + encodeURIComponent(t[n]));
        return (e && e.indexOf("?") !== -1 ? "&" : "?") + r.join("&");
      }
      var He = /\{ *([\w_ -]+) *\}/g;
      function Fe(t, e) {
        return t.replace(He, function(i, n) {
          if (n = e[n], n === void 0) throw new Error("No value provided for variable " + i);
          return n = typeof n == "function" ? n(e) : n;
        });
      }
      var Bt = Array.isArray || function(t) {
        return Object.prototype.toString.call(t) === "[object Array]";
      };
      function pe(t, e) {
        for (var i = 0; i < t.length; i++) if (t[i] === e) return i;
        return -1;
      }
      var Ht = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
      function Ce(t) {
        return window["webkit" + t] || window["moz" + t] || window["ms" + t];
      }
      var O = 0;
      function m(t) {
        var e = +/* @__PURE__ */ new Date(), i = Math.max(0, 16 - (e - O));
        return O = e + i, window.setTimeout(t, i);
      }
      var X = window.requestAnimationFrame || Ce("RequestAnimationFrame") || m, bt = window.cancelAnimationFrame || Ce("CancelAnimationFrame") || Ce("CancelRequestAnimationFrame") || function(t) {
        window.clearTimeout(t);
      };
      function J(t, e, i) {
        if (!i || X !== m) return X.call(window, x(t, e));
        t.call(e);
      }
      function S(t) {
        t && bt.call(window, t);
      }
      var Tt = { __proto__: null, extend: A, create: u, bind: x, get lastId() {
        return Q;
      }, stamp: E, throttle: st, wrapNum: vt, falseFn: et, formatNum: ht, trim: xt, splitWords: Gt, setOptions: it, getParamString: Ie, template: Fe, isArray: Bt, indexOf: pe, emptyImageUrl: Ht, requestFn: X, cancelFn: bt, requestAnimFrame: J, cancelAnimFrame: S };
      function Kt() {
      }
      Kt.extend = function(t) {
        function e() {
          it(this), this.initialize && this.initialize.apply(this, arguments), this.callInitHooks();
        }
        var i, n = e.__super__ = this.prototype, r = u(n);
        for (i in (r.constructor = e).prototype = r, this) Object.prototype.hasOwnProperty.call(this, i) && i !== "prototype" && i !== "__super__" && (e[i] = this[i]);
        if (t.statics && A(e, t.statics), t.includes) {
          var h = t.includes;
          if (typeof L < "u" && L && L.Mixin) {
            h = Bt(h) ? h : [h];
            for (var c = 0; c < h.length; c++) h[c] === L.Mixin.Events && console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.", new Error().stack);
          }
          A.apply(null, [r].concat(t.includes));
        }
        return A(r, t), delete r.statics, delete r.includes, r.options && (r.options = n.options ? u(n.options) : {}, A(r.options, t.options)), r._initHooks = [], r.callInitHooks = function() {
          if (!this._initHooksCalled) {
            n.callInitHooks && n.callInitHooks.call(this), this._initHooksCalled = !0;
            for (var l = 0, p = r._initHooks.length; l < p; l++) r._initHooks[l].call(this);
          }
        }, e;
      }, Kt.include = function(t) {
        var e = this.prototype.options;
        return A(this.prototype, t), t.options && (this.prototype.options = e, this.mergeOptions(t.options)), this;
      }, Kt.mergeOptions = function(t) {
        return A(this.prototype.options, t), this;
      }, Kt.addInitHook = function(t) {
        var e = Array.prototype.slice.call(arguments, 1), i = typeof t == "function" ? t : function() {
          this[t].apply(this, e);
        };
        return this.prototype._initHooks = this.prototype._initHooks || [], this.prototype._initHooks.push(i), this;
      };
      var wt = { on: function(t, e, i) {
        if (typeof t == "object") for (var n in t) this._on(n, t[n], e);
        else for (var r = 0, h = (t = Gt(t)).length; r < h; r++) this._on(t[r], e, i);
        return this;
      }, off: function(t, e, i) {
        if (arguments.length) if (typeof t == "object") for (var n in t) this._off(n, t[n], e);
        else {
          t = Gt(t);
          for (var r = arguments.length === 1, h = 0, c = t.length; h < c; h++) r ? this._off(t[h]) : this._off(t[h], e, i);
        }
        else delete this._events;
        return this;
      }, _on: function(t, e, i, n) {
        typeof e != "function" ? console.warn("wrong listener type: " + typeof e) : this._listens(t, e, i) === !1 && (e = { fn: e, ctx: i = i === this ? void 0 : i }, n && (e.once = !0), this._events = this._events || {}, this._events[t] = this._events[t] || [], this._events[t].push(e));
      }, _off: function(t, e, i) {
        var n, r, h;
        if (this._events && (n = this._events[t])) if (arguments.length === 1) {
          if (this._firingCount) for (r = 0, h = n.length; r < h; r++) n[r].fn = et;
          delete this._events[t];
        } else typeof e != "function" ? console.warn("wrong listener type: " + typeof e) : (e = this._listens(t, e, i)) !== !1 && (i = n[e], this._firingCount && (i.fn = et, this._events[t] = n = n.slice()), n.splice(e, 1));
      }, fire: function(t, e, i) {
        if (this.listens(t, i)) {
          var n = A({}, e, { type: t, target: this, sourceTarget: e && e.sourceTarget || this });
          if (this._events) {
            var r = this._events[t];
            if (r) {
              this._firingCount = this._firingCount + 1 || 1;
              for (var h = 0, c = r.length; h < c; h++) {
                var l = r[h], p = l.fn;
                l.once && this.off(t, p, l.ctx), p.call(l.ctx || this, n);
              }
              this._firingCount--;
            }
          }
          i && this._propagateEvent(n);
        }
        return this;
      }, listens: function(t, e, i, n) {
        typeof t != "string" && console.warn('"string" type argument expected');
        var r = e, h = (typeof e != "function" && (n = !!e, i = r = void 0), this._events && this._events[t]);
        if (h && h.length && this._listens(t, r, i) !== !1) return !0;
        if (n) {
          for (var c in this._eventParents) if (this._eventParents[c].listens(t, e, i, n)) return !0;
        }
        return !1;
      }, _listens: function(t, e, i) {
        if (this._events) {
          var n = this._events[t] || [];
          if (!e) return !!n.length;
          i === this && (i = void 0);
          for (var r = 0, h = n.length; r < h; r++) if (n[r].fn === e && n[r].ctx === i) return r;
        }
        return !1;
      }, once: function(t, e, i) {
        if (typeof t == "object") for (var n in t) this._on(n, t[n], e, !0);
        else for (var r = 0, h = (t = Gt(t)).length; r < h; r++) this._on(t[r], e, i, !0);
        return this;
      }, addEventParent: function(t) {
        return this._eventParents = this._eventParents || {}, this._eventParents[E(t)] = t, this;
      }, removeEventParent: function(t) {
        return this._eventParents && delete this._eventParents[E(t)], this;
      }, _propagateEvent: function(t) {
        for (var e in this._eventParents) this._eventParents[e].fire(t.type, A({ layer: t.target, propagatedFrom: t.target }, t), !0);
      } }, kt = (wt.addEventListener = wt.on, wt.removeEventListener = wt.clearAllEventListeners = wt.off, wt.addOneTimeEventListener = wt.once, wt.fireEvent = wt.fire, wt.hasEventListeners = wt.listens, Kt.extend(wt));
      function M(t, e, i) {
        this.x = i ? Math.round(t) : t, this.y = i ? Math.round(e) : e;
      }
      var lt = Math.trunc || function(t) {
        return 0 < t ? Math.floor(t) : Math.ceil(t);
      };
      function k(t, e, i) {
        return t instanceof M ? t : Bt(t) ? new M(t[0], t[1]) : t == null ? t : typeof t == "object" && "x" in t && "y" in t ? new M(t.x, t.y) : new M(t, e, i);
      }
      function tt(t, e) {
        if (t) for (var i = e ? [t, e] : t, n = 0, r = i.length; n < r; n++) this.extend(i[n]);
      }
      function dt(t, e) {
        return !t || t instanceof tt ? t : new tt(t, e);
      }
      function Z(t, e) {
        if (t) for (var i = e ? [t, e] : t, n = 0, r = i.length; n < r; n++) this.extend(i[n]);
      }
      function nt(t, e) {
        return t instanceof Z ? t : new Z(t, e);
      }
      function Y(t, e, i) {
        if (isNaN(t) || isNaN(e)) throw new Error("Invalid LatLng object: (" + t + ", " + e + ")");
        this.lat = +t, this.lng = +e, i !== void 0 && (this.alt = +i);
      }
      function F(t, e, i) {
        return t instanceof Y ? t : Bt(t) && typeof t[0] != "object" ? t.length === 3 ? new Y(t[0], t[1], t[2]) : t.length === 2 ? new Y(t[0], t[1]) : null : t == null ? t : typeof t == "object" && "lat" in t ? new Y(t.lat, "lng" in t ? t.lng : t.lon, t.alt) : e === void 0 ? null : new Y(t, e, i);
      }
      M.prototype = { clone: function() {
        return new M(this.x, this.y);
      }, add: function(t) {
        return this.clone()._add(k(t));
      }, _add: function(t) {
        return this.x += t.x, this.y += t.y, this;
      }, subtract: function(t) {
        return this.clone()._subtract(k(t));
      }, _subtract: function(t) {
        return this.x -= t.x, this.y -= t.y, this;
      }, divideBy: function(t) {
        return this.clone()._divideBy(t);
      }, _divideBy: function(t) {
        return this.x /= t, this.y /= t, this;
      }, multiplyBy: function(t) {
        return this.clone()._multiplyBy(t);
      }, _multiplyBy: function(t) {
        return this.x *= t, this.y *= t, this;
      }, scaleBy: function(t) {
        return new M(this.x * t.x, this.y * t.y);
      }, unscaleBy: function(t) {
        return new M(this.x / t.x, this.y / t.y);
      }, round: function() {
        return this.clone()._round();
      }, _round: function() {
        return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
      }, floor: function() {
        return this.clone()._floor();
      }, _floor: function() {
        return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
      }, ceil: function() {
        return this.clone()._ceil();
      }, _ceil: function() {
        return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
      }, trunc: function() {
        return this.clone()._trunc();
      }, _trunc: function() {
        return this.x = lt(this.x), this.y = lt(this.y), this;
      }, distanceTo: function(i) {
        var e = (i = k(i)).x - this.x, i = i.y - this.y;
        return Math.sqrt(e * e + i * i);
      }, equals: function(t) {
        return (t = k(t)).x === this.x && t.y === this.y;
      }, contains: function(t) {
        return t = k(t), Math.abs(t.x) <= Math.abs(this.x) && Math.abs(t.y) <= Math.abs(this.y);
      }, toString: function() {
        return "Point(" + ht(this.x) + ", " + ht(this.y) + ")";
      } }, tt.prototype = { extend: function(t) {
        var e, i;
        if (t) {
          if (t instanceof M || typeof t[0] == "number" || "x" in t) e = i = k(t);
          else if (e = (t = dt(t)).min, i = t.max, !e || !i) return this;
          this.min || this.max ? (this.min.x = Math.min(e.x, this.min.x), this.max.x = Math.max(i.x, this.max.x), this.min.y = Math.min(e.y, this.min.y), this.max.y = Math.max(i.y, this.max.y)) : (this.min = e.clone(), this.max = i.clone());
        }
        return this;
      }, getCenter: function(t) {
        return k((this.min.x + this.max.x) / 2, (this.min.y + this.max.y) / 2, t);
      }, getBottomLeft: function() {
        return k(this.min.x, this.max.y);
      }, getTopRight: function() {
        return k(this.max.x, this.min.y);
      }, getTopLeft: function() {
        return this.min;
      }, getBottomRight: function() {
        return this.max;
      }, getSize: function() {
        return this.max.subtract(this.min);
      }, contains: function(t) {
        var e, i;
        return (t = (typeof t[0] == "number" || t instanceof M ? k : dt)(t)) instanceof tt ? (e = t.min, i = t.max) : e = i = t, e.x >= this.min.x && i.x <= this.max.x && e.y >= this.min.y && i.y <= this.max.y;
      }, intersects: function(h) {
        h = dt(h);
        var e = this.min, i = this.max, n = h.min, h = h.max, r = h.x >= e.x && n.x <= i.x, h = h.y >= e.y && n.y <= i.y;
        return r && h;
      }, overlaps: function(h) {
        h = dt(h);
        var e = this.min, i = this.max, n = h.min, h = h.max, r = h.x > e.x && n.x < i.x, h = h.y > e.y && n.y < i.y;
        return r && h;
      }, isValid: function() {
        return !(!this.min || !this.max);
      }, pad: function(r) {
        var e = this.min, i = this.max, n = Math.abs(e.x - i.x) * r, r = Math.abs(e.y - i.y) * r;
        return dt(k(e.x - n, e.y - r), k(i.x + n, i.y + r));
      }, equals: function(t) {
        return !!t && (t = dt(t), this.min.equals(t.getTopLeft()) && this.max.equals(t.getBottomRight()));
      } }, Z.prototype = { extend: function(t) {
        var e, i, n = this._southWest, r = this._northEast;
        if (t instanceof Y) i = e = t;
        else {
          if (!(t instanceof Z)) return t ? this.extend(F(t) || nt(t)) : this;
          if (e = t._southWest, i = t._northEast, !e || !i) return this;
        }
        return n || r ? (n.lat = Math.min(e.lat, n.lat), n.lng = Math.min(e.lng, n.lng), r.lat = Math.max(i.lat, r.lat), r.lng = Math.max(i.lng, r.lng)) : (this._southWest = new Y(e.lat, e.lng), this._northEast = new Y(i.lat, i.lng)), this;
      }, pad: function(r) {
        var e = this._southWest, i = this._northEast, n = Math.abs(e.lat - i.lat) * r, r = Math.abs(e.lng - i.lng) * r;
        return new Z(new Y(e.lat - n, e.lng - r), new Y(i.lat + n, i.lng + r));
      }, getCenter: function() {
        return new Y((this._southWest.lat + this._northEast.lat) / 2, (this._southWest.lng + this._northEast.lng) / 2);
      }, getSouthWest: function() {
        return this._southWest;
      }, getNorthEast: function() {
        return this._northEast;
      }, getNorthWest: function() {
        return new Y(this.getNorth(), this.getWest());
      }, getSouthEast: function() {
        return new Y(this.getSouth(), this.getEast());
      }, getWest: function() {
        return this._southWest.lng;
      }, getSouth: function() {
        return this._southWest.lat;
      }, getEast: function() {
        return this._northEast.lng;
      }, getNorth: function() {
        return this._northEast.lat;
      }, contains: function(t) {
        t = (typeof t[0] == "number" || t instanceof Y || "lat" in t ? F : nt)(t);
        var e, i, n = this._southWest, r = this._northEast;
        return t instanceof Z ? (e = t.getSouthWest(), i = t.getNorthEast()) : e = i = t, e.lat >= n.lat && i.lat <= r.lat && e.lng >= n.lng && i.lng <= r.lng;
      }, intersects: function(h) {
        h = nt(h);
        var e = this._southWest, i = this._northEast, n = h.getSouthWest(), h = h.getNorthEast(), r = h.lat >= e.lat && n.lat <= i.lat, h = h.lng >= e.lng && n.lng <= i.lng;
        return r && h;
      }, overlaps: function(h) {
        h = nt(h);
        var e = this._southWest, i = this._northEast, n = h.getSouthWest(), h = h.getNorthEast(), r = h.lat > e.lat && n.lat < i.lat, h = h.lng > e.lng && n.lng < i.lng;
        return r && h;
      }, toBBoxString: function() {
        return [this.getWest(), this.getSouth(), this.getEast(), this.getNorth()].join(",");
      }, equals: function(t, e) {
        return !!t && (t = nt(t), this._southWest.equals(t.getSouthWest(), e) && this._northEast.equals(t.getNorthEast(), e));
      }, isValid: function() {
        return !(!this._southWest || !this._northEast);
      } };
      var U = { latLngToPoint: function(t, e) {
        return t = this.projection.project(t), e = this.scale(e), this.transformation._transform(t, e);
      }, pointToLatLng: function(t, e) {
        return e = this.scale(e), t = this.transformation.untransform(t, e), this.projection.unproject(t);
      }, project: function(t) {
        return this.projection.project(t);
      }, unproject: function(t) {
        return this.projection.unproject(t);
      }, scale: function(t) {
        return 256 * Math.pow(2, t);
      }, zoom: function(t) {
        return Math.log(t / 256) / Math.LN2;
      }, getProjectedBounds: function(t) {
        var e;
        return this.infinite ? null : (e = this.projection.bounds, t = this.scale(t), new tt(this.transformation.transform(e.min, t), this.transformation.transform(e.max, t)));
      }, infinite: !(Y.prototype = { equals: function(t, e) {
        return !!t && (t = F(t), Math.max(Math.abs(this.lat - t.lat), Math.abs(this.lng - t.lng)) <= (e === void 0 ? 1e-9 : e));
      }, toString: function(t) {
        return "LatLng(" + ht(this.lat, t) + ", " + ht(this.lng, t) + ")";
      }, distanceTo: function(t) {
        return St.distance(this, F(t));
      }, wrap: function() {
        return St.wrapLatLng(this);
      }, toBounds: function(e) {
        var e = 180 * e / 40075017, i = e / Math.cos(Math.PI / 180 * this.lat);
        return nt([this.lat - e, this.lng - i], [this.lat + e, this.lng + i]);
      }, clone: function() {
        return new Y(this.lat, this.lng, this.alt);
      } }), wrapLatLng: function(t) {
        var e = this.wrapLng ? vt(t.lng, this.wrapLng, !0) : t.lng;
        return new Y(this.wrapLat ? vt(t.lat, this.wrapLat, !0) : t.lat, e, t.alt);
      }, wrapLatLngBounds: function(t) {
        var n = t.getCenter(), e = this.wrapLatLng(n), i = n.lat - e.lat, n = n.lng - e.lng;
        return i == 0 && n == 0 ? t : (e = t.getSouthWest(), t = t.getNorthEast(), new Z(new Y(e.lat - i, e.lng - n), new Y(t.lat - i, t.lng - n)));
      } }, St = A({}, U, { wrapLng: [-180, 180], R: 6371e3, distance: function(c, h) {
        var l = Math.PI / 180, i = c.lat * l, n = h.lat * l, r = Math.sin((h.lat - c.lat) * l / 2), h = Math.sin((h.lng - c.lng) * l / 2), c = r * r + Math.cos(i) * Math.cos(n) * h * h, l = 2 * Math.atan2(Math.sqrt(c), Math.sqrt(1 - c));
        return this.R * l;
      } }), gt = 6378137, gt = { R: gt, MAX_LATITUDE: 85.0511287798, project: function(t) {
        var e = Math.PI / 180, i = this.MAX_LATITUDE, i = Math.max(Math.min(i, t.lat), -i), i = Math.sin(i * e);
        return new M(this.R * t.lng * e, this.R * Math.log((1 + i) / (1 - i)) / 2);
      }, unproject: function(t) {
        var e = 180 / Math.PI;
        return new Y((2 * Math.atan(Math.exp(t.y / this.R)) - Math.PI / 2) * e, t.x * e / this.R);
      }, bounds: new tt([-(gt = gt * Math.PI), -gt], [gt, gt]) };
      function Rt(t, e, i, n) {
        Bt(t) ? (this._a = t[0], this._b = t[1], this._c = t[2], this._d = t[3]) : (this._a = t, this._b = e, this._c = i, this._d = n);
      }
      function Ft(t, e, i, n) {
        return new Rt(t, e, i, n);
      }
      Rt.prototype = { transform: function(t, e) {
        return this._transform(t.clone(), e);
      }, _transform: function(t, e) {
        return t.x = (e = e || 1) * (this._a * t.x + this._b), t.y = e * (this._c * t.y + this._d), t;
      }, untransform: function(t, e) {
        return new M((t.x / (e = e || 1) - this._b) / this._a, (t.y / e - this._d) / this._c);
      } };
      var Lt = A({}, St, { code: "EPSG:3857", projection: gt, transformation: Ft(Lt = 0.5 / (Math.PI * gt.R), 0.5, -Lt, 0.5) }), te = A({}, Lt, { code: "EPSG:900913" });
      function ae(t) {
        return document.createElementNS("http://www.w3.org/2000/svg", t);
      }
      function he(t, e) {
        for (var i, n, r, h, c = "", l = 0, p = t.length; l < p; l++) {
          for (i = 0, n = (r = t[l]).length; i < n; i++) c += (i ? "L" : "M") + (h = r[i]).x + " " + h.y;
          c += e ? C.svg ? "z" : "x" : "";
        }
        return c || "M0 0";
      }
      var xe = document.documentElement.style, ee = "ActiveXObject" in window, gn = ee && !document.addEventListener, Jt = "msLaunchUri" in navigator && !("documentMode" in document), fi = Et("webkit"), ki = Et("android"), Mi = Et("android 2") || Et("android 3"), Re = parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1], 10), Re = ki && Et("Google") && Re < 537 && !("AudioNode" in window), Oe = !!window.opera, Zi = !Jt && Et("chrome"), Ae = Et("gecko") && !fi && !Oe && !ee, xn = !Zi && Et("safari"), Pi = Et("phantom"), Ot = "OTransition" in xe, ie = navigator.platform.indexOf("Win") === 0, Oi = ee && "transition" in xe, yi = "WebKitCSSMatrix" in window && "m11" in new window.WebKitCSSMatrix() && !Mi, xe = "MozPerspective" in xe, Ui = !window.L_DISABLE_3D && (Oi || yi || xe) && !Ot && !Pi, Le = typeof orientation < "u" || Et("mobile"), Vi = Le && fi, ji = Le && yi, xi = !window.PointerEvent && window.MSPointerEvent, bi = !(!window.PointerEvent && !xi), Mt = "ontouchstart" in window || !!window.TouchEvent, Me = !window.L_NO_TOUCH && (Mt || bi), ai = Le && Oe, hi = Le && Ae, Ai = 1 < (window.devicePixelRatio || window.screen.deviceXDPI / window.screen.logicalXDPI), Ze = (function() {
        var t = !1;
        try {
          var e = Object.defineProperty({}, "passive", { get: function() {
            t = !0;
          } });
          window.addEventListener("testPassiveEventSupport", et, e), window.removeEventListener("testPassiveEventSupport", et, e);
        } catch {
        }
        return t;
      })(), Je = !!document.createElement("canvas").getContext, Pe = !(!document.createElementNS || !ae("svg").createSVGRect), le = !!Pe && ((le = document.createElement("div")).innerHTML = "<svg/>", (le.firstChild && le.firstChild.namespaceURI) === "http://www.w3.org/2000/svg");
      function Et(t) {
        return 0 <= navigator.userAgent.toLowerCase().indexOf(t);
      }
      var C = { ie: ee, ielt9: gn, edge: Jt, webkit: fi, android: ki, android23: Mi, androidStock: Re, opera: Oe, chrome: Zi, gecko: Ae, safari: xn, phantom: Pi, opera12: Ot, win: ie, ie3d: Oi, webkit3d: yi, gecko3d: xe, any3d: Ui, mobile: Le, mobileWebkit: Vi, mobileWebkit3d: ji, msPointer: xi, pointer: bi, touch: Me, touchNative: Mt, mobileOpera: ai, mobileGecko: hi, retina: Ai, passiveEvents: Ze, canvas: Je, svg: Pe, vml: !Pe && (function() {
        try {
          var t = document.createElement("div"), e = (t.innerHTML = '<v:shape adj="1"/>', t.firstChild);
          return e.style.behavior = "url(#default#VML)", e && typeof e.adj == "object";
        } catch {
          return !1;
        }
      })(), inlineSvg: le, mac: navigator.platform.indexOf("Mac") === 0, linux: navigator.platform.indexOf("Linux") === 0 }, d = C.msPointer ? "MSPointerDown" : "pointerdown", y = C.msPointer ? "MSPointerMove" : "pointermove", g = C.msPointer ? "MSPointerUp" : "pointerup", w = C.msPointer ? "MSPointerCancel" : "pointercancel", v = { touchstart: d, touchmove: y, touchend: g, touchcancel: w }, I = { touchstart: function(t, e) {
        e.MSPOINTER_TYPE_TOUCH && e.pointerType === e.MSPOINTER_TYPE_TOUCH && Dt(e), H(t, e);
      }, touchmove: H, touchend: H, touchcancel: H }, ot = {}, _t = !1;
      function P(t, e, i) {
        return e !== "touchstart" || _t || (document.addEventListener(d, T, !0), document.addEventListener(y, It, !0), document.addEventListener(g, V, !0), document.addEventListener(w, V, !0), _t = !0), I[e] ? (i = I[e].bind(this, i), t.addEventListener(v[e], i, !1), i) : (console.warn("wrong event specified:", e), et);
      }
      function T(t) {
        ot[t.pointerId] = t;
      }
      function It(t) {
        ot[t.pointerId] && (ot[t.pointerId] = t);
      }
      function V(t) {
        delete ot[t.pointerId];
      }
      function H(t, e) {
        if (e.pointerType !== (e.MSPOINTER_TYPE_MOUSE || "mouse")) {
          for (var i in e.touches = [], ot) e.touches.push(ot[i]);
          e.changedTouches = [e], t(e);
        }
      }
      var ne = 200;
      function oe(t, e) {
        t.addEventListener("dblclick", e);
        var i, n = 0;
        function r(h) {
          var c;
          h.detail !== 1 ? i = h.detail : h.pointerType === "mouse" || h.sourceCapabilities && !h.sourceCapabilities.firesTouchEvents || (c = zn(h)).some(function(l) {
            return l instanceof HTMLLabelElement && l.attributes.for;
          }) && !c.some(function(l) {
            return l instanceof HTMLInputElement || l instanceof HTMLSelectElement;
          }) || ((c = Date.now()) - n <= ne ? ++i === 2 && e((function(l) {
            var p, b, B = {};
            for (b in l) p = l[b], B[b] = p && p.bind ? p.bind(l) : p;
            return (l = B).type = "dblclick", B.detail = 2, B.isTrusted = !1, B._simulated = !0, B;
          })(h)) : i = 1, n = c);
        }
        return t.addEventListener("click", r), { dblclick: e, simDblclick: r };
      }
      var Zt, Be, Se, Ue, Si, on, sn = Li(["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]), li = Li(["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]), Kn = li === "webkitTransition" || li === "OTransition" ? li + "End" : "transitionend";
      function Rn(t) {
        return typeof t == "string" ? document.getElementById(t) : t;
      }
      function ci(t, e) {
        var i = t.style[e] || t.currentStyle && t.currentStyle[e];
        return (i = i && i !== "auto" || !document.defaultView ? i : (t = document.defaultView.getComputedStyle(t, null)) ? t[e] : null) === "auto" ? null : i;
      }
      function q(t, e, i) {
        return t = document.createElement(t), t.className = e || "", i && i.appendChild(t), t;
      }
      function ct(t) {
        var e = t.parentNode;
        e && e.removeChild(t);
      }
      function Ei(t) {
        for (; t.firstChild; ) t.removeChild(t.firstChild);
      }
      function Ve(t) {
        var e = t.parentNode;
        e && e.lastChild !== t && e.appendChild(t);
      }
      function je(t) {
        var e = t.parentNode;
        e && e.firstChild !== t && e.insertBefore(t, e.firstChild);
      }
      function rn(t, e) {
        return t.classList !== void 0 ? t.classList.contains(e) : 0 < (t = Di(t)).length && new RegExp("(^|\\s)" + e + "(\\s|$)").test(t);
      }
      function R(t, e) {
        var i;
        if (t.classList !== void 0) for (var n = Gt(e), r = 0, h = n.length; r < h; r++) t.classList.add(n[r]);
        else rn(t, e) || an(t, ((i = Di(t)) ? i + " " : "") + e);
      }
      function mt(t, e) {
        t.classList !== void 0 ? t.classList.remove(e) : an(t, xt((" " + Di(t) + " ").replace(" " + e + " ", " ")));
      }
      function an(t, e) {
        t.className.baseVal === void 0 ? t.className = e : t.className.baseVal = e;
      }
      function Di(t) {
        return (t = t.correspondingElement ? t.correspondingElement : t).className.baseVal === void 0 ? t.className : t.className.baseVal;
      }
      function jt(t, e) {
        if ("opacity" in t.style) t.style.opacity = e;
        else if ("filter" in t.style) {
          var i = !1, n = "DXImageTransform.Microsoft.Alpha";
          try {
            i = t.filters.item(n);
          } catch {
            if (e === 1) return;
          }
          e = Math.round(100 * e), i ? (i.Enabled = e !== 100, i.Opacity = e) : t.style.filter += " progid:" + n + "(opacity=" + e + ")";
        }
      }
      function Li(t) {
        for (var e = document.documentElement.style, i = 0; i < t.length; i++) if (t[i] in e) return t[i];
        return !1;
      }
      function Ne(t, e, i) {
        e = e || new M(0, 0), t.style[sn] = (C.ie3d ? "translate(" + e.x + "px," + e.y + "px)" : "translate3d(" + e.x + "px," + e.y + "px,0)") + (i ? " scale(" + i + ")" : "");
      }
      function yt(t, e) {
        t._leaflet_pos = e, C.any3d ? Ne(t, e) : (t.style.left = e.x + "px", t.style.top = e.y + "px");
      }
      function Qe(t) {
        return t._leaflet_pos || new M(0, 0);
      }
      function hn() {
        W(window, "dragstart", Dt);
      }
      function An() {
        rt(window, "dragstart", Dt);
      }
      function ln(t) {
        for (; t.tabIndex === -1; ) t = t.parentNode;
        t.style && (Ti(), on = (Si = t).style.outlineStyle, t.style.outlineStyle = "none", W(window, "keydown", Ti));
      }
      function Ti() {
        Si && (Si.style.outlineStyle = on, on = Si = void 0, rt(window, "keydown", Ti));
      }
      function On(t) {
        for (; !((t = t.parentNode).offsetWidth && t.offsetHeight || t === document.body); ) ;
        return t;
      }
      function cn(t) {
        var e = t.getBoundingClientRect();
        return { x: e.width / t.offsetWidth || 1, y: e.height / t.offsetHeight || 1, boundingClientRect: e };
      }
      Ue = "onselectstart" in document ? (Se = function() {
        W(window, "selectstart", Dt);
      }, function() {
        rt(window, "selectstart", Dt);
      }) : (Be = Li(["userSelect", "WebkitUserSelect", "OUserSelect", "MozUserSelect", "msUserSelect"]), Se = function() {
        var t;
        Be && (t = document.documentElement.style, Zt = t[Be], t[Be] = "none");
      }, function() {
        Be && (document.documentElement.style[Be] = Zt, Zt = void 0);
      }), ee = { __proto__: null, TRANSFORM: sn, TRANSITION: li, TRANSITION_END: Kn, get: Rn, getStyle: ci, create: q, remove: ct, empty: Ei, toFront: Ve, toBack: je, hasClass: rn, addClass: R, removeClass: mt, setClass: an, getClass: Di, setOpacity: jt, testProp: Li, setTransform: Ne, setPosition: yt, getPosition: Qe, get disableTextSelection() {
        return Se;
      }, get enableTextSelection() {
        return Ue;
      }, disableImageDrag: hn, enableImageDrag: An, preventOutline: ln, restoreOutline: Ti, getSizedParentNode: On, getScale: cn };
      function W(t, e, i, n) {
        if (e && typeof e == "object") for (var r in e) dn(t, r, e[r], i);
        else for (var h = 0, c = (e = Gt(e)).length; h < c; h++) dn(t, e[h], i, n);
        return this;
      }
      var ce = "_leaflet_events";
      function rt(t, e, i, n) {
        if (arguments.length === 1) Yn(t), delete t[ce];
        else if (e && typeof e == "object") for (var r in e) fn(t, r, e[r], i);
        else if (e = Gt(e), arguments.length === 2) Yn(t, function(l) {
          return pe(e, l) !== -1;
        });
        else for (var h = 0, c = e.length; h < c; h++) fn(t, e[h], i, n);
        return this;
      }
      function Yn(t, e) {
        for (var i in t[ce]) {
          var n = i.split(/\d/)[0];
          e && !e(n) || fn(t, n, null, null, i);
        }
      }
      var un = { mouseenter: "mouseover", mouseleave: "mouseout", wheel: !("onwheel" in window) && "mousewheel" };
      function dn(t, e, i, n) {
        var r, h, c = e + E(i) + (n ? "_" + E(n) : "");
        t[ce] && t[ce][c] || (h = r = function(l) {
          return i.call(n || t, l || window.event);
        }, !C.touchNative && C.pointer && e.indexOf("touch") === 0 ? r = P(t, e, r) : C.touch && e === "dblclick" ? r = oe(t, r) : "addEventListener" in t ? e === "touchstart" || e === "touchmove" || e === "wheel" || e === "mousewheel" ? t.addEventListener(un[e] || e, r, !!C.passiveEvents && { passive: !1 }) : e === "mouseenter" || e === "mouseleave" ? t.addEventListener(un[e], r = function(l) {
          l = l || window.event, pn(t, l) && h(l);
        }, !1) : t.addEventListener(e, h, !1) : t.attachEvent("on" + e, r), t[ce] = t[ce] || {}, t[ce][c] = r);
      }
      function fn(t, e, l, n, r) {
        r = r || e + E(l) + (n ? "_" + E(n) : "");
        var h, c, l = t[ce] && t[ce][r];
        l && (!C.touchNative && C.pointer && e.indexOf("touch") === 0 ? (n = t, c = l, v[h = e] ? n.removeEventListener(v[h], c, !1) : console.warn("wrong event specified:", h)) : C.touch && e === "dblclick" ? (n = l, (c = t).removeEventListener("dblclick", n.dblclick), c.removeEventListener("click", n.simDblclick)) : "removeEventListener" in t ? t.removeEventListener(un[e] || e, l, !1) : t.detachEvent("on" + e, l), t[ce][r] = null);
      }
      function We(t) {
        return t.stopPropagation ? t.stopPropagation() : t.originalEvent ? t.originalEvent._stopped = !0 : t.cancelBubble = !0, this;
      }
      function mn(t) {
        return dn(t, "wheel", We), this;
      }
      function ui(t) {
        return W(t, "mousedown touchstart dblclick contextmenu", We), t._leaflet_disable_click = !0, this;
      }
      function Dt(t) {
        return t.preventDefault ? t.preventDefault() : t.returnValue = !1, this;
      }
      function Ge(t) {
        return Dt(t), We(t), this;
      }
      function zn(t) {
        if (t.composedPath) return t.composedPath();
        for (var e = [], i = t.target; i; ) e.push(i), i = i.parentNode;
        return e;
      }
      function Hn(t, e) {
        var i, n;
        return e ? (n = (i = cn(e)).boundingClientRect, new M((t.clientX - n.left) / i.x - e.clientLeft, (t.clientY - n.top) / i.y - e.clientTop)) : new M(t.clientX, t.clientY);
      }
      var Cs = C.linux && C.chrome ? window.devicePixelRatio : C.mac ? 3 * window.devicePixelRatio : 0 < window.devicePixelRatio ? 2 * window.devicePixelRatio : 1;
      function Jn(t) {
        return C.edge ? t.wheelDeltaY / 2 : t.deltaY && t.deltaMode === 0 ? -t.deltaY / Cs : t.deltaY && t.deltaMode === 1 ? 20 * -t.deltaY : t.deltaY && t.deltaMode === 2 ? 60 * -t.deltaY : t.deltaX || t.deltaZ ? 0 : t.wheelDelta ? (t.wheelDeltaY || t.wheelDelta) / 2 : t.detail && Math.abs(t.detail) < 32765 ? 20 * -t.detail : t.detail ? t.detail / -32765 * 60 : 0;
      }
      function pn(t, e) {
        var i = e.relatedTarget;
        if (!i) return !0;
        try {
          for (; i && i !== t; ) i = i.parentNode;
        } catch {
          return !1;
        }
        return i !== t;
      }
      var gn = { __proto__: null, on: W, off: rt, stopPropagation: We, disableScrollPropagation: mn, disableClickPropagation: ui, preventDefault: Dt, stop: Ge, getPropagationPath: zn, getMousePosition: Hn, getWheelDelta: Jn, isExternalTarget: pn, addListener: W, removeListener: rt }, Un = kt.extend({ run: function(t, e, i, n) {
        this.stop(), this._el = t, this._inProgress = !0, this._duration = i || 0.25, this._easeOutPower = 1 / Math.max(n || 0.5, 0.2), this._startPos = Qe(t), this._offset = e.subtract(this._startPos), this._startTime = +/* @__PURE__ */ new Date(), this.fire("start"), this._animate();
      }, stop: function() {
        this._inProgress && (this._step(!0), this._complete());
      }, _animate: function() {
        this._animId = J(this._animate, this), this._step();
      }, _step: function(t) {
        var e = +/* @__PURE__ */ new Date() - this._startTime, i = 1e3 * this._duration;
        e < i ? this._runFrame(this._easeOut(e / i), t) : (this._runFrame(1), this._complete());
      }, _runFrame: function(t, e) {
        t = this._startPos.add(this._offset.multiplyBy(t)), e && t._round(), yt(this._el, t), this.fire("step");
      }, _complete: function() {
        S(this._animId), this._inProgress = !1, this.fire("end");
      }, _easeOut: function(t) {
        return 1 - Math.pow(1 - t, this._easeOutPower);
      } }), j = kt.extend({ options: { crs: Lt, center: void 0, zoom: void 0, minZoom: void 0, maxZoom: void 0, layers: [], maxBounds: void 0, renderer: void 0, zoomAnimation: !0, zoomAnimationThreshold: 4, fadeAnimation: !0, markerZoomAnimation: !0, transform3DLimit: 8388608, zoomSnap: 1, zoomDelta: 1, trackResize: !0 }, initialize: function(t, e) {
        e = it(this, e), this._handlers = [], this._layers = {}, this._zoomBoundLayers = {}, this._sizeChanged = !0, this._initContainer(t), this._initLayout(), this._onResize = x(this._onResize, this), this._initEvents(), e.maxBounds && this.setMaxBounds(e.maxBounds), e.zoom !== void 0 && (this._zoom = this._limitZoom(e.zoom)), e.center && e.zoom !== void 0 && this.setView(F(e.center), e.zoom, { reset: !0 }), this.callInitHooks(), this._zoomAnimated = li && C.any3d && !C.mobileOpera && this.options.zoomAnimation, this._zoomAnimated && (this._createAnimProxy(), W(this._proxy, Kn, this._catchTransitionEnd, this)), this._addLayers(this.options.layers);
      }, setView: function(t, e, i) {
        return e = e === void 0 ? this._zoom : this._limitZoom(e), t = this._limitCenter(F(t), e, this.options.maxBounds), i = i || {}, this._stop(), this._loaded && !i.reset && i !== !0 && (i.animate !== void 0 && (i.zoom = A({ animate: i.animate }, i.zoom), i.pan = A({ animate: i.animate, duration: i.duration }, i.pan)), this._zoom !== e ? this._tryAnimatedZoom && this._tryAnimatedZoom(t, e, i.zoom) : this._tryAnimatedPan(t, i.pan)) ? (clearTimeout(this._sizeTimer), this) : (this._resetView(t, e, i.pan && i.pan.noMoveStart), this);
      }, setZoom: function(t, e) {
        return this._loaded ? this.setView(this.getCenter(), t, { zoom: e }) : (this._zoom = t, this);
      }, zoomIn: function(t, e) {
        return t = t || (C.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom + t, e);
      }, zoomOut: function(t, e) {
        return t = t || (C.any3d ? this.options.zoomDelta : 1), this.setZoom(this._zoom - t, e);
      }, setZoomAround: function(r, e, i) {
        var h = this.getZoomScale(e), n = this.getSize().divideBy(2), r = (r instanceof M ? r : this.latLngToContainerPoint(r)).subtract(n).multiplyBy(1 - 1 / h), h = this.containerPointToLatLng(n.add(r));
        return this.setView(h, e, { zoom: i });
      }, _getBoundsCenterZoom: function(t, e) {
        e = e || {}, t = t.getBounds ? t.getBounds() : nt(t);
        var i = k(e.paddingTopLeft || e.padding || [0, 0]), n = k(e.paddingBottomRight || e.padding || [0, 0]), r = this.getBoundsZoom(t, !1, i.add(n));
        return (r = typeof e.maxZoom == "number" ? Math.min(e.maxZoom, r) : r) === 1 / 0 ? { center: t.getCenter(), zoom: r } : (e = n.subtract(i).divideBy(2), n = this.project(t.getSouthWest(), r), i = this.project(t.getNorthEast(), r), { center: this.unproject(n.add(i).divideBy(2).add(e), r), zoom: r });
      }, fitBounds: function(t, e) {
        if ((t = nt(t)).isValid()) return t = this._getBoundsCenterZoom(t, e), this.setView(t.center, t.zoom, e);
        throw new Error("Bounds are not valid.");
      }, fitWorld: function(t) {
        return this.fitBounds([[-90, -180], [90, 180]], t);
      }, panTo: function(t, e) {
        return this.setView(t, this._zoom, { pan: e });
      }, panBy: function(t, e) {
        var i;
        return e = e || {}, (t = k(t).round()).x || t.y ? (e.animate === !0 || this.getSize().contains(t) ? (this._panAnim || (this._panAnim = new Un(), this._panAnim.on({ step: this._onPanTransitionStep, end: this._onPanTransitionEnd }, this)), e.noMoveStart || this.fire("movestart"), e.animate !== !1 ? (R(this._mapPane, "leaflet-pan-anim"), i = this._getMapPanePos().subtract(t).round(), this._panAnim.run(this._mapPane, i, e.duration || 0.25, e.easeLinearity)) : (this._rawPanBy(t), this.fire("move").fire("moveend"))) : this._resetView(this.unproject(this.project(this.getCenter()).add(t)), this.getZoom()), this) : this.fire("moveend");
      }, flyTo: function(t, e, i) {
        if ((i = i || {}).animate === !1 || !C.any3d) return this.setView(t, e, i);
        this._stop();
        var n = this.project(this.getCenter()), r = this.project(t), h = this.getSize(), c = this._zoom, l = (t = F(t), e = e === void 0 ? c : e, Math.max(h.x, h.y)), p = l * this.getZoomScale(c, e), b = r.distanceTo(n) || 1, B = 1.42, G = B * B;
        function K(pt) {
          return pt = (p * p - l * l + (pt ? -1 : 1) * G * G * b * b) / (2 * (pt ? p : l) * G * b), pt = Math.sqrt(pt * pt + 1) - pt, pt < 1e-9 ? -18 : Math.log(pt);
        }
        function At(pt) {
          return (Math.exp(pt) - Math.exp(-pt)) / 2;
        }
        function Ut(pt) {
          return (Math.exp(pt) + Math.exp(-pt)) / 2;
        }
        var Pt = K(0);
        function Vt(pt) {
          return l * (Ut(Pt) * (At(pt = Pt + B * pt) / Ut(pt)) - At(Pt)) / G;
        }
        var Ss = Date.now(), vo = (K(1) - Pt) / B, Es = i.duration ? 1e3 * i.duration : 1e3 * vo * 0.8;
        return this._moveStart(!0, i.noMoveStart), (function pt() {
          var Xi = (Date.now() - Ss) / Es, xo = (1 - Math.pow(1 - Xi, 1.5)) * vo;
          Xi <= 1 ? (this._flyToFrame = J(pt, this), this._move(this.unproject(n.add(r.subtract(n).multiplyBy(Vt(xo) / b)), c), this.getScaleZoom(l / (Xi = xo, l * (Ut(Pt) / Ut(Pt + B * Xi))), c), { flyTo: !0 })) : this._move(t, e)._moveEnd(!0);
        }).call(this), this;
      }, flyToBounds: function(t, e) {
        return t = this._getBoundsCenterZoom(t, e), this.flyTo(t.center, t.zoom, e);
      }, setMaxBounds: function(t) {
        return t = nt(t), this.listens("moveend", this._panInsideMaxBounds) && this.off("moveend", this._panInsideMaxBounds), t.isValid() ? (this.options.maxBounds = t, this._loaded && this._panInsideMaxBounds(), this.on("moveend", this._panInsideMaxBounds)) : (this.options.maxBounds = null, this);
      }, setMinZoom: function(t) {
        var e = this.options.minZoom;
        return this.options.minZoom = t, this._loaded && e !== t && (this.fire("zoomlevelschange"), this.getZoom() < this.options.minZoom) ? this.setZoom(t) : this;
      }, setMaxZoom: function(t) {
        var e = this.options.maxZoom;
        return this.options.maxZoom = t, this._loaded && e !== t && (this.fire("zoomlevelschange"), this.getZoom() > this.options.maxZoom) ? this.setZoom(t) : this;
      }, panInsideBounds: function(n, e) {
        this._enforcingBounds = !0;
        var i = this.getCenter(), n = this._limitCenter(i, this._zoom, nt(n));
        return i.equals(n) || this.panTo(n, e), this._enforcingBounds = !1, this;
      }, panInside: function(r, e) {
        var h = k((e = e || {}).paddingTopLeft || e.padding || [0, 0]), i = k(e.paddingBottomRight || e.padding || [0, 0]), n = this.project(this.getCenter()), r = this.project(r), c = this.getPixelBounds(), h = dt([c.min.add(h), c.max.subtract(i)]), c = h.getSize();
        return h.contains(r) || (this._enforcingBounds = !0, i = r.subtract(h.getCenter()), h = h.extend(r).getSize().subtract(c), n.x += i.x < 0 ? -h.x : h.x, n.y += i.y < 0 ? -h.y : h.y, this.panTo(this.unproject(n), e), this._enforcingBounds = !1), this;
      }, invalidateSize: function(t) {
        if (!this._loaded) return this;
        t = A({ animate: !1, pan: !0 }, t === !0 ? { animate: !0 } : t);
        var e = this.getSize(), i = (this._sizeChanged = !0, this._lastCenter = null, this.getSize()), r = e.divideBy(2).round(), n = i.divideBy(2).round(), r = r.subtract(n);
        return r.x || r.y ? (t.animate && t.pan ? this.panBy(r) : (t.pan && this._rawPanBy(r), this.fire("move"), t.debounceMoveend ? (clearTimeout(this._sizeTimer), this._sizeTimer = setTimeout(x(this.fire, this, "moveend"), 200)) : this.fire("moveend")), this.fire("resize", { oldSize: e, newSize: i })) : this;
      }, stop: function() {
        return this.setZoom(this._limitZoom(this._zoom)), this.options.zoomSnap || this.fire("viewreset"), this._stop();
      }, locate: function(t) {
        var e, i;
        return t = this._locateOptions = A({ timeout: 1e4, watch: !1 }, t), "geolocation" in navigator ? (e = x(this._handleGeolocationResponse, this), i = x(this._handleGeolocationError, this), t.watch ? this._locationWatchId = navigator.geolocation.watchPosition(e, i, t) : navigator.geolocation.getCurrentPosition(e, i, t)) : this._handleGeolocationError({ code: 0, message: "Geolocation not supported." }), this;
      }, stopLocate: function() {
        return navigator.geolocation && navigator.geolocation.clearWatch && navigator.geolocation.clearWatch(this._locationWatchId), this._locateOptions && (this._locateOptions.setView = !1), this;
      }, _handleGeolocationError: function(t) {
        var e;
        this._container._leaflet_id && (e = t.code, t = t.message || (e === 1 ? "permission denied" : e === 2 ? "position unavailable" : "timeout"), this._locateOptions.setView && !this._loaded && this.fitWorld(), this.fire("locationerror", { code: e, message: "Geolocation error: " + t + "." }));
      }, _handleGeolocationResponse: function(t) {
        if (this._container._leaflet_id) {
          var e, i, n = new Y(t.coords.latitude, t.coords.longitude), r = n.toBounds(2 * t.coords.accuracy), h = this._locateOptions, c = (h.setView && (e = this.getBoundsZoom(r), this.setView(n, h.maxZoom ? Math.min(e, h.maxZoom) : e)), { latlng: n, bounds: r, timestamp: t.timestamp });
          for (i in t.coords) typeof t.coords[i] == "number" && (c[i] = t.coords[i]);
          this.fire("locationfound", c);
        }
      }, addHandler: function(t, e) {
        return e && (e = this[t] = new e(this), this._handlers.push(e), this.options[t] && e.enable()), this;
      }, remove: function() {
        if (this._initEvents(!0), this.options.maxBounds && this.off("moveend", this._panInsideMaxBounds), this._containerId !== this._container._leaflet_id) throw new Error("Map container is being reused by another instance");
        try {
          delete this._container._leaflet_id, delete this._containerId;
        } catch {
          this._container._leaflet_id = void 0, this._containerId = void 0;
        }
        for (var t in this._locationWatchId !== void 0 && this.stopLocate(), this._stop(), ct(this._mapPane), this._clearControlPos && this._clearControlPos(), this._resizeRequest && (S(this._resizeRequest), this._resizeRequest = null), this._clearHandlers(), this._loaded && this.fire("unload"), this._layers) this._layers[t].remove();
        for (t in this._panes) ct(this._panes[t]);
        return this._layers = [], this._panes = [], delete this._mapPane, delete this._renderer, this;
      }, createPane: function(t, e) {
        return e = q("div", "leaflet-pane" + (t ? " leaflet-" + t.replace("Pane", "") + "-pane" : ""), e || this._mapPane), t && (this._panes[t] = e), e;
      }, getCenter: function() {
        return this._checkIfLoaded(), this._lastCenter && !this._moved() ? this._lastCenter.clone() : this.layerPointToLatLng(this._getCenterLayerPoint());
      }, getZoom: function() {
        return this._zoom;
      }, getBounds: function() {
        var t = this.getPixelBounds();
        return new Z(this.unproject(t.getBottomLeft()), this.unproject(t.getTopRight()));
      }, getMinZoom: function() {
        return this.options.minZoom === void 0 ? this._layersMinZoom || 0 : this.options.minZoom;
      }, getMaxZoom: function() {
        return this.options.maxZoom === void 0 ? this._layersMaxZoom === void 0 ? 1 / 0 : this._layersMaxZoom : this.options.maxZoom;
      }, getBoundsZoom: function(p, e, l) {
        p = nt(p), l = k(l || [0, 0]);
        var b = this.getZoom() || 0, n = this.getMinZoom(), r = this.getMaxZoom(), h = p.getNorthWest(), p = p.getSouthEast(), l = this.getSize().subtract(l), p = dt(this.project(p, b), this.project(h, b)).getSize(), h = C.any3d ? this.options.zoomSnap : 1, c = l.x / p.x, l = l.y / p.y, p = e ? Math.max(c, l) : Math.min(c, l), b = this.getScaleZoom(p, b);
        return h && (b = Math.round(b / (h / 100)) * (h / 100), b = e ? Math.ceil(b / h) * h : Math.floor(b / h) * h), Math.max(n, Math.min(r, b));
      }, getSize: function() {
        return this._size && !this._sizeChanged || (this._size = new M(this._container.clientWidth || 0, this._container.clientHeight || 0), this._sizeChanged = !1), this._size.clone();
      }, getPixelBounds: function(t, e) {
        return t = this._getTopLeftPoint(t, e), new tt(t, t.add(this.getSize()));
      }, getPixelOrigin: function() {
        return this._checkIfLoaded(), this._pixelOrigin;
      }, getPixelWorldBounds: function(t) {
        return this.options.crs.getProjectedBounds(t === void 0 ? this.getZoom() : t);
      }, getPane: function(t) {
        return typeof t == "string" ? this._panes[t] : t;
      }, getPanes: function() {
        return this._panes;
      }, getContainer: function() {
        return this._container;
      }, getZoomScale: function(t, e) {
        var i = this.options.crs;
        return e = e === void 0 ? this._zoom : e, i.scale(t) / i.scale(e);
      }, getScaleZoom: function(n, e) {
        var i = this.options.crs, n = (e = e === void 0 ? this._zoom : e, i.zoom(n * i.scale(e)));
        return isNaN(n) ? 1 / 0 : n;
      }, project: function(t, e) {
        return e = e === void 0 ? this._zoom : e, this.options.crs.latLngToPoint(F(t), e);
      }, unproject: function(t, e) {
        return e = e === void 0 ? this._zoom : e, this.options.crs.pointToLatLng(k(t), e);
      }, layerPointToLatLng: function(t) {
        return t = k(t).add(this.getPixelOrigin()), this.unproject(t);
      }, latLngToLayerPoint: function(t) {
        return this.project(F(t))._round()._subtract(this.getPixelOrigin());
      }, wrapLatLng: function(t) {
        return this.options.crs.wrapLatLng(F(t));
      }, wrapLatLngBounds: function(t) {
        return this.options.crs.wrapLatLngBounds(nt(t));
      }, distance: function(t, e) {
        return this.options.crs.distance(F(t), F(e));
      }, containerPointToLayerPoint: function(t) {
        return k(t).subtract(this._getMapPanePos());
      }, layerPointToContainerPoint: function(t) {
        return k(t).add(this._getMapPanePos());
      }, containerPointToLatLng: function(t) {
        return t = this.containerPointToLayerPoint(k(t)), this.layerPointToLatLng(t);
      }, latLngToContainerPoint: function(t) {
        return this.layerPointToContainerPoint(this.latLngToLayerPoint(F(t)));
      }, mouseEventToContainerPoint: function(t) {
        return Hn(t, this._container);
      }, mouseEventToLayerPoint: function(t) {
        return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t));
      }, mouseEventToLatLng: function(t) {
        return this.layerPointToLatLng(this.mouseEventToLayerPoint(t));
      }, _initContainer: function(t) {
        if (t = this._container = Rn(t), !t) throw new Error("Map container not found.");
        if (t._leaflet_id) throw new Error("Map container is already initialized.");
        W(t, "scroll", this._onScroll, this), this._containerId = E(t);
      }, _initLayout: function() {
        var t = this._container, e = (this._fadeAnimated = this.options.fadeAnimation && C.any3d, R(t, "leaflet-container" + (C.touch ? " leaflet-touch" : "") + (C.retina ? " leaflet-retina" : "") + (C.ielt9 ? " leaflet-oldie" : "") + (C.safari ? " leaflet-safari" : "") + (this._fadeAnimated ? " leaflet-fade-anim" : "")), ci(t, "position"));
        e !== "absolute" && e !== "relative" && e !== "fixed" && e !== "sticky" && (t.style.position = "relative"), this._initPanes(), this._initControlPos && this._initControlPos();
      }, _initPanes: function() {
        var t = this._panes = {};
        this._paneRenderers = {}, this._mapPane = this.createPane("mapPane", this._container), yt(this._mapPane, new M(0, 0)), this.createPane("tilePane"), this.createPane("overlayPane"), this.createPane("shadowPane"), this.createPane("markerPane"), this.createPane("tooltipPane"), this.createPane("popupPane"), this.options.markerZoomAnimation || (R(t.markerPane, "leaflet-zoom-hide"), R(t.shadowPane, "leaflet-zoom-hide"));
      }, _resetView: function(t, e, i) {
        yt(this._mapPane, new M(0, 0));
        var n = !this._loaded, r = (this._loaded = !0, e = this._limitZoom(e), this.fire("viewprereset"), this._zoom !== e);
        this._moveStart(r, i)._move(t, e)._moveEnd(r), this.fire("viewreset"), n && this.fire("load");
      }, _moveStart: function(t, e) {
        return t && this.fire("zoomstart"), e || this.fire("movestart"), this;
      }, _move: function(t, e, i, n) {
        e === void 0 && (e = this._zoom);
        var r = this._zoom !== e;
        return this._zoom = e, this._lastCenter = t, this._pixelOrigin = this._getNewPixelOrigin(t), n ? i && i.pinch && this.fire("zoom", i) : ((r || i && i.pinch) && this.fire("zoom", i), this.fire("move", i)), this;
      }, _moveEnd: function(t) {
        return t && this.fire("zoomend"), this.fire("moveend");
      }, _stop: function() {
        return S(this._flyToFrame), this._panAnim && this._panAnim.stop(), this;
      }, _rawPanBy: function(t) {
        yt(this._mapPane, this._getMapPanePos().subtract(t));
      }, _getZoomSpan: function() {
        return this.getMaxZoom() - this.getMinZoom();
      }, _panInsideMaxBounds: function() {
        this._enforcingBounds || this.panInsideBounds(this.options.maxBounds);
      }, _checkIfLoaded: function() {
        if (!this._loaded) throw new Error("Set map center and zoom first.");
      }, _initEvents: function(t) {
        this._targets = {};
        var e = t ? rt : W;
        e((this._targets[E(this._container)] = this)._container, "click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup", this._handleDOMEvent, this), this.options.trackResize && e(window, "resize", this._onResize, this), C.any3d && this.options.transform3DLimit && (t ? this.off : this.on).call(this, "moveend", this._onMoveEnd);
      }, _onResize: function() {
        S(this._resizeRequest), this._resizeRequest = J(function() {
          this.invalidateSize({ debounceMoveend: !0 });
        }, this);
      }, _onScroll: function() {
        this._container.scrollTop = 0, this._container.scrollLeft = 0;
      }, _onMoveEnd: function() {
        var t = this._getMapPanePos();
        Math.max(Math.abs(t.x), Math.abs(t.y)) >= this.options.transform3DLimit && this._resetView(this.getCenter(), this.getZoom());
      }, _findEventTargets: function(t, e) {
        for (var i, n = [], r = e === "mouseout" || e === "mouseover", h = t.target || t.srcElement, c = !1; h; ) {
          if ((i = this._targets[E(h)]) && (e === "click" || e === "preclick") && this._draggableMoved(i)) {
            c = !0;
            break;
          }
          if (i && i.listens(e, !0) && (r && !pn(h, t) || (n.push(i), r)) || h === this._container) break;
          h = h.parentNode;
        }
        return n = n.length || c || r || !this.listens(e, !0) ? n : [this];
      }, _isClickDisabled: function(t) {
        for (; t && t !== this._container; ) {
          if (t._leaflet_disable_click) return !0;
          t = t.parentNode;
        }
      }, _handleDOMEvent: function(t) {
        var e, i = t.target || t.srcElement;
        !this._loaded || i._leaflet_disable_events || t.type === "click" && this._isClickDisabled(i) || ((e = t.type) === "mousedown" && ln(i), this._fireDOMEvent(t, e));
      }, _mouseEvents: ["click", "dblclick", "mouseover", "mouseout", "contextmenu"], _fireDOMEvent: function(t, e, i) {
        t.type === "click" && ((l = A({}, t)).type = "preclick", this._fireDOMEvent(l, l.type, i));
        var n = this._findEventTargets(t, e);
        if (i) {
          for (var r = [], h = 0; h < i.length; h++) i[h].listens(e, !0) && r.push(i[h]);
          n = r.concat(n);
        }
        if (n.length) {
          e === "contextmenu" && Dt(t);
          var c, l = n[0], p = { originalEvent: t };
          for (t.type !== "keypress" && t.type !== "keydown" && t.type !== "keyup" && (c = l.getLatLng && (!l._radius || l._radius <= 10), p.containerPoint = c ? this.latLngToContainerPoint(l.getLatLng()) : this.mouseEventToContainerPoint(t), p.layerPoint = this.containerPointToLayerPoint(p.containerPoint), p.latlng = c ? l.getLatLng() : this.layerPointToLatLng(p.layerPoint)), h = 0; h < n.length; h++) if (n[h].fire(e, p, !0), p.originalEvent._stopped || n[h].options.bubblingMouseEvents === !1 && pe(this._mouseEvents, e) !== -1) return;
        }
      }, _draggableMoved: function(t) {
        return (t = t.dragging && t.dragging.enabled() ? t : this).dragging && t.dragging.moved() || this.boxZoom && this.boxZoom.moved();
      }, _clearHandlers: function() {
        for (var t = 0, e = this._handlers.length; t < e; t++) this._handlers[t].disable();
      }, whenReady: function(t, e) {
        return this._loaded ? t.call(e || this, { target: this }) : this.on("load", t, e), this;
      }, _getMapPanePos: function() {
        return Qe(this._mapPane) || new M(0, 0);
      }, _moved: function() {
        var t = this._getMapPanePos();
        return t && !t.equals([0, 0]);
      }, _getTopLeftPoint: function(t, e) {
        return (t && e !== void 0 ? this._getNewPixelOrigin(t, e) : this.getPixelOrigin()).subtract(this._getMapPanePos());
      }, _getNewPixelOrigin: function(t, e) {
        var i = this.getSize()._divideBy(2);
        return this.project(t, e)._subtract(i)._add(this._getMapPanePos())._round();
      }, _latLngToNewLayerPoint: function(t, e, i) {
        return i = this._getNewPixelOrigin(i, e), this.project(t, e)._subtract(i);
      }, _latLngBoundsToNewLayerBounds: function(t, e, i) {
        return i = this._getNewPixelOrigin(i, e), dt([this.project(t.getSouthWest(), e)._subtract(i), this.project(t.getNorthWest(), e)._subtract(i), this.project(t.getSouthEast(), e)._subtract(i), this.project(t.getNorthEast(), e)._subtract(i)]);
      }, _getCenterLayerPoint: function() {
        return this.containerPointToLayerPoint(this.getSize()._divideBy(2));
      }, _getCenterOffset: function(t) {
        return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint());
      }, _limitCenter: function(t, e, i) {
        var n, r;
        return !i || (n = this.project(t, e), r = this.getSize().divideBy(2), r = new tt(n.subtract(r), n.add(r)), r = this._getBoundsOffset(r, i, e), Math.abs(r.x) <= 1 && Math.abs(r.y) <= 1) ? t : this.unproject(n.add(r), e);
      }, _limitOffset: function(t, e) {
        var i;
        return e ? (i = new tt((i = this.getPixelBounds()).min.add(t), i.max.add(t)), t.add(this._getBoundsOffset(i, e))) : t;
      }, _getBoundsOffset: function(t, e, i) {
        return e = dt(this.project(e.getNorthEast(), i), this.project(e.getSouthWest(), i)), i = e.min.subtract(t.min), e = e.max.subtract(t.max), new M(this._rebound(i.x, -e.x), this._rebound(i.y, -e.y));
      }, _rebound: function(t, e) {
        return 0 < t + e ? Math.round(t - e) / 2 : Math.max(0, Math.ceil(t)) - Math.max(0, Math.floor(e));
      }, _limitZoom: function(t) {
        var e = this.getMinZoom(), i = this.getMaxZoom(), n = C.any3d ? this.options.zoomSnap : 1;
        return n && (t = Math.round(t / n) * n), Math.max(e, Math.min(i, t));
      }, _onPanTransitionStep: function() {
        this.fire("move");
      }, _onPanTransitionEnd: function() {
        mt(this._mapPane, "leaflet-pan-anim"), this.fire("moveend");
      }, _tryAnimatedPan: function(t, e) {
        return t = this._getCenterOffset(t)._trunc(), !((e && e.animate) !== !0 && !this.getSize().contains(t)) && (this.panBy(t, e), !0);
      }, _createAnimProxy: function() {
        var t = this._proxy = q("div", "leaflet-proxy leaflet-zoom-animated");
        this._panes.mapPane.appendChild(t), this.on("zoomanim", function(e) {
          var i = sn, n = this._proxy.style[i];
          Ne(this._proxy, this.project(e.center, e.zoom), this.getZoomScale(e.zoom, 1)), n === this._proxy.style[i] && this._animatingZoom && this._onZoomTransitionEnd();
        }, this), this.on("load moveend", this._animMoveEnd, this), this._on("unload", this._destroyAnimProxy, this);
      }, _destroyAnimProxy: function() {
        ct(this._proxy), this.off("load moveend", this._animMoveEnd, this), delete this._proxy;
      }, _animMoveEnd: function() {
        var t = this.getCenter(), e = this.getZoom();
        Ne(this._proxy, this.project(t, e), this.getZoomScale(e, 1));
      }, _catchTransitionEnd: function(t) {
        this._animatingZoom && 0 <= t.propertyName.indexOf("transform") && this._onZoomTransitionEnd();
      }, _nothingToAnimate: function() {
        return !this._container.getElementsByClassName("leaflet-zoom-animated").length;
      }, _tryAnimatedZoom: function(t, e, i) {
        if (!this._animatingZoom) {
          if (i = i || {}, !this._zoomAnimated || i.animate === !1 || this._nothingToAnimate() || Math.abs(e - this._zoom) > this.options.zoomAnimationThreshold) return !1;
          var n = this.getZoomScale(e), n = this._getCenterOffset(t)._divideBy(1 - 1 / n);
          if (i.animate !== !0 && !this.getSize().contains(n)) return !1;
          J(function() {
            this._moveStart(!0, i.noMoveStart || !1)._animateZoom(t, e, !0);
          }, this);
        }
        return !0;
      }, _animateZoom: function(t, e, i, n) {
        this._mapPane && (i && (this._animatingZoom = !0, this._animateToCenter = t, this._animateToZoom = e, R(this._mapPane, "leaflet-zoom-anim")), this.fire("zoomanim", { center: t, zoom: e, noUpdate: n }), this._tempFireZoomEvent || (this._tempFireZoomEvent = this._zoom !== this._animateToZoom), this._move(this._animateToCenter, this._animateToZoom, void 0, !0), setTimeout(x(this._onZoomTransitionEnd, this), 250));
      }, _onZoomTransitionEnd: function() {
        this._animatingZoom && (this._mapPane && mt(this._mapPane, "leaflet-zoom-anim"), this._animatingZoom = !1, this._move(this._animateToCenter, this._animateToZoom, void 0, !0), this._tempFireZoomEvent && this.fire("zoom"), delete this._tempFireZoomEvent, this.fire("move"), this._moveEnd(!0));
      } });
      function di(t) {
        return new se(t);
      }
      var se = Kt.extend({ options: { position: "topright" }, initialize: function(t) {
        it(this, t);
      }, getPosition: function() {
        return this.options.position;
      }, setPosition: function(t) {
        var e = this._map;
        return e && e.removeControl(this), this.options.position = t, e && e.addControl(this), this;
      }, getContainer: function() {
        return this._container;
      }, addTo: function(n) {
        this.remove(), this._map = n;
        var e = this._container = this.onAdd(n), i = this.getPosition(), n = n._controlCorners[i];
        return R(e, "leaflet-control"), i.indexOf("bottom") !== -1 ? n.insertBefore(e, n.firstChild) : n.appendChild(e), this._map.on("unload", this.remove, this), this;
      }, remove: function() {
        return this._map && (ct(this._container), this.onRemove && this.onRemove(this._map), this._map.off("unload", this.remove, this), this._map = null), this;
      }, _refocusOnMap: function(t) {
        this._map && t && 0 < t.screenX && 0 < t.screenY && this._map.getContainer().focus();
      } }), Vn = (j.include({ addControl: function(t) {
        return t.addTo(this), this;
      }, removeControl: function(t) {
        return t.remove(), this;
      }, _initControlPos: function() {
        var t = this._controlCorners = {}, e = "leaflet-", i = this._controlContainer = q("div", e + "control-container", this._container);
        function n(r, h) {
          t[r + h] = q("div", e + r + " " + e + h, i);
        }
        n("top", "left"), n("top", "right"), n("bottom", "left"), n("bottom", "right");
      }, _clearControlPos: function() {
        for (var t in this._controlCorners) ct(this._controlCorners[t]);
        ct(this._controlContainer), delete this._controlCorners, delete this._controlContainer;
      } }), se.extend({ options: { collapsed: !0, position: "topright", autoZIndex: !0, hideSingleBase: !1, sortLayers: !1, sortFunction: function(t, e, i, n) {
        return i < n ? -1 : n < i ? 1 : 0;
      } }, initialize: function(t, e, i) {
        for (var n in it(this, i), this._layerControlInputs = [], this._layers = [], this._lastZIndex = 0, this._handlingClick = !1, this._preventClick = !1, t) this._addLayer(t[n], n);
        for (n in e) this._addLayer(e[n], n, !0);
      }, onAdd: function(t) {
        this._initLayout(), this._update(), (this._map = t).on("zoomend", this._checkDisabledLayers, this);
        for (var e = 0; e < this._layers.length; e++) this._layers[e].layer.on("add remove", this._onLayerChange, this);
        return this._container;
      }, addTo: function(t) {
        return se.prototype.addTo.call(this, t), this._expandIfNotCollapsed();
      }, onRemove: function() {
        this._map.off("zoomend", this._checkDisabledLayers, this);
        for (var t = 0; t < this._layers.length; t++) this._layers[t].layer.off("add remove", this._onLayerChange, this);
      }, addBaseLayer: function(t, e) {
        return this._addLayer(t, e), this._map ? this._update() : this;
      }, addOverlay: function(t, e) {
        return this._addLayer(t, e, !0), this._map ? this._update() : this;
      }, removeLayer: function(t) {
        return t.off("add remove", this._onLayerChange, this), t = this._getLayer(E(t)), t && this._layers.splice(this._layers.indexOf(t), 1), this._map ? this._update() : this;
      }, expand: function() {
        R(this._container, "leaflet-control-layers-expanded"), this._section.style.height = null;
        var t = this._map.getSize().y - (this._container.offsetTop + 50);
        return t < this._section.clientHeight ? (R(this._section, "leaflet-control-layers-scrollbar"), this._section.style.height = t + "px") : mt(this._section, "leaflet-control-layers-scrollbar"), this._checkDisabledLayers(), this;
      }, collapse: function() {
        return mt(this._container, "leaflet-control-layers-expanded"), this;
      }, _initLayout: function() {
        var t = "leaflet-control-layers", e = this._container = q("div", t), i = this.options.collapsed, n = (e.setAttribute("aria-haspopup", !0), ui(e), mn(e), this._section = q("section", t + "-list")), r = (i && (this._map.on("click", this.collapse, this), W(e, { mouseenter: this._expandSafely, mouseleave: this.collapse }, this)), this._layersLink = q("a", t + "-toggle", e));
        r.href = "#", r.title = "Layers", r.setAttribute("role", "button"), W(r, { keydown: function(h) {
          h.keyCode === 13 && this._expandSafely();
        }, click: function(h) {
          Dt(h), this._expandSafely();
        } }, this), i || this.expand(), this._baseLayersList = q("div", t + "-base", n), this._separator = q("div", t + "-separator", n), this._overlaysList = q("div", t + "-overlays", n), e.appendChild(n);
      }, _getLayer: function(t) {
        for (var e = 0; e < this._layers.length; e++) if (this._layers[e] && E(this._layers[e].layer) === t) return this._layers[e];
      }, _addLayer: function(t, e, i) {
        this._map && t.on("add remove", this._onLayerChange, this), this._layers.push({ layer: t, name: e, overlay: i }), this.options.sortLayers && this._layers.sort(x(function(n, r) {
          return this.options.sortFunction(n.layer, r.layer, n.name, r.name);
        }, this)), this.options.autoZIndex && t.setZIndex && (this._lastZIndex++, t.setZIndex(this._lastZIndex)), this._expandIfNotCollapsed();
      }, _update: function() {
        if (this._container) {
          Ei(this._baseLayersList), Ei(this._overlaysList), this._layerControlInputs = [];
          for (var t, e, i, n = 0, r = 0; r < this._layers.length; r++) i = this._layers[r], this._addItem(i), e = e || i.overlay, t = t || !i.overlay, n += i.overlay ? 0 : 1;
          this.options.hideSingleBase && (this._baseLayersList.style.display = (t = t && 1 < n) ? "" : "none"), this._separator.style.display = e && t ? "" : "none";
        }
        return this;
      }, _onLayerChange: function(i) {
        this._handlingClick || this._update();
        var e = this._getLayer(E(i.target)), i = e.overlay ? i.type === "add" ? "overlayadd" : "overlayremove" : i.type === "add" ? "baselayerchange" : null;
        i && this._map.fire(i, e);
      }, _createRadioElement: function(t, e) {
        return t = '<input type="radio" class="leaflet-control-layers-selector" name="' + t + '"' + (e ? ' checked="checked"' : "") + "/>", e = document.createElement("div"), e.innerHTML = t, e.firstChild;
      }, _addItem: function(t) {
        var e, i = document.createElement("label"), n = this._map.hasLayer(t.layer), n = (t.overlay ? ((e = document.createElement("input")).type = "checkbox", e.className = "leaflet-control-layers-selector", e.defaultChecked = n) : e = this._createRadioElement("leaflet-base-layers_" + E(this), n), this._layerControlInputs.push(e), e.layerId = E(t.layer), W(e, "click", this._onInputClick, this), document.createElement("span")), r = (n.innerHTML = " " + t.name, document.createElement("span"));
        return i.appendChild(r), r.appendChild(e), r.appendChild(n), (t.overlay ? this._overlaysList : this._baseLayersList).appendChild(i), this._checkDisabledLayers(), i;
      }, _onInputClick: function() {
        if (!this._preventClick) {
          var t, e, i = this._layerControlInputs, n = [], r = [];
          this._handlingClick = !0;
          for (var h = i.length - 1; 0 <= h; h--) t = i[h], e = this._getLayer(t.layerId).layer, t.checked ? n.push(e) : t.checked || r.push(e);
          for (h = 0; h < r.length; h++) this._map.hasLayer(r[h]) && this._map.removeLayer(r[h]);
          for (h = 0; h < n.length; h++) this._map.hasLayer(n[h]) || this._map.addLayer(n[h]);
          this._handlingClick = !1, this._refocusOnMap();
        }
      }, _checkDisabledLayers: function() {
        for (var t, e, i = this._layerControlInputs, n = this._map.getZoom(), r = i.length - 1; 0 <= r; r--) t = i[r], e = this._getLayer(t.layerId).layer, t.disabled = e.options.minZoom !== void 0 && n < e.options.minZoom || e.options.maxZoom !== void 0 && n > e.options.maxZoom;
      }, _expandIfNotCollapsed: function() {
        return this._map && !this.options.collapsed && this.expand(), this;
      }, _expandSafely: function() {
        var t = this._section, e = (this._preventClick = !0, W(t, "click", Dt), this.expand(), this);
        setTimeout(function() {
          rt(t, "click", Dt), e._preventClick = !1;
        });
      } })), _n = se.extend({ options: { position: "topleft", zoomInText: '<span aria-hidden="true">+</span>', zoomInTitle: "Zoom in", zoomOutText: '<span aria-hidden="true">&#x2212;</span>', zoomOutTitle: "Zoom out" }, onAdd: function(t) {
        var e = "leaflet-control-zoom", i = q("div", e + " leaflet-bar"), n = this.options;
        return this._zoomInButton = this._createButton(n.zoomInText, n.zoomInTitle, e + "-in", i, this._zoomIn), this._zoomOutButton = this._createButton(n.zoomOutText, n.zoomOutTitle, e + "-out", i, this._zoomOut), this._updateDisabled(), t.on("zoomend zoomlevelschange", this._updateDisabled, this), i;
      }, onRemove: function(t) {
        t.off("zoomend zoomlevelschange", this._updateDisabled, this);
      }, disable: function() {
        return this._disabled = !0, this._updateDisabled(), this;
      }, enable: function() {
        return this._disabled = !1, this._updateDisabled(), this;
      }, _zoomIn: function(t) {
        !this._disabled && this._map._zoom < this._map.getMaxZoom() && this._map.zoomIn(this._map.options.zoomDelta * (t.shiftKey ? 3 : 1));
      }, _zoomOut: function(t) {
        !this._disabled && this._map._zoom > this._map.getMinZoom() && this._map.zoomOut(this._map.options.zoomDelta * (t.shiftKey ? 3 : 1));
      }, _createButton: function(t, e, i, n, r) {
        return i = q("a", i, n), i.innerHTML = t, i.href = "#", i.title = e, i.setAttribute("role", "button"), i.setAttribute("aria-label", e), ui(i), W(i, "click", Ge), W(i, "click", r, this), W(i, "click", this._refocusOnMap, this), i;
      }, _updateDisabled: function() {
        var t = this._map, e = "leaflet-disabled";
        mt(this._zoomInButton, e), mt(this._zoomOutButton, e), this._zoomInButton.setAttribute("aria-disabled", "false"), this._zoomOutButton.setAttribute("aria-disabled", "false"), !this._disabled && t._zoom !== t.getMinZoom() || (R(this._zoomOutButton, e), this._zoomOutButton.setAttribute("aria-disabled", "true")), !this._disabled && t._zoom !== t.getMaxZoom() || (R(this._zoomInButton, e), this._zoomInButton.setAttribute("aria-disabled", "true"));
      } }), jn = (j.mergeOptions({ zoomControl: !0 }), j.addInitHook(function() {
        this.options.zoomControl && (this.zoomControl = new _n(), this.addControl(this.zoomControl));
      }), se.extend({ options: { position: "bottomleft", maxWidth: 100, metric: !0, imperial: !0 }, onAdd: function(t) {
        var e = "leaflet-control-scale", i = q("div", e), n = this.options;
        return this._addScales(n, e + "-line", i), t.on(n.updateWhenIdle ? "moveend" : "move", this._update, this), t.whenReady(this._update, this), i;
      }, onRemove: function(t) {
        t.off(this.options.updateWhenIdle ? "moveend" : "move", this._update, this);
      }, _addScales: function(t, e, i) {
        t.metric && (this._mScale = q("div", e, i)), t.imperial && (this._iScale = q("div", e, i));
      }, _update: function() {
        var e = this._map, t = e.getSize().y / 2, e = e.distance(e.containerPointToLatLng([0, t]), e.containerPointToLatLng([this.options.maxWidth, t]));
        this._updateScales(e);
      }, _updateScales: function(t) {
        this.options.metric && t && this._updateMetric(t), this.options.imperial && t && this._updateImperial(t);
      }, _updateMetric: function(t) {
        var e = this._getRoundNum(t);
        this._updateScale(this._mScale, e < 1e3 ? e + " m" : e / 1e3 + " km", e / t);
      }, _updateImperial: function(n) {
        var e, i, n = 3.2808399 * n;
        5280 < n ? (i = this._getRoundNum(e = n / 5280), this._updateScale(this._iScale, i + " mi", i / e)) : (i = this._getRoundNum(n), this._updateScale(this._iScale, i + " ft", i / n));
      }, _updateScale: function(t, e, i) {
        t.style.width = Math.round(this.options.maxWidth * i) + "px", t.innerHTML = e;
      }, _getRoundNum: function(i) {
        var e = Math.pow(10, (Math.floor(i) + "").length - 1), i = i / e;
        return e * (i = 10 <= i ? 10 : 5 <= i ? 5 : 3 <= i ? 3 : 2 <= i ? 2 : 1);
      } })), yn = se.extend({ options: { position: "bottomright", prefix: '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">' + (C.inlineSvg ? '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg> ' : "") + "Leaflet</a>" }, initialize: function(t) {
        it(this, t), this._attributions = {};
      }, onAdd: function(t) {
        for (var e in (t.attributionControl = this)._container = q("div", "leaflet-control-attribution"), ui(this._container), t._layers) t._layers[e].getAttribution && this.addAttribution(t._layers[e].getAttribution());
        return this._update(), t.on("layeradd", this._addAttribution, this), this._container;
      }, onRemove: function(t) {
        t.off("layeradd", this._addAttribution, this);
      }, _addAttribution: function(t) {
        t.layer.getAttribution && (this.addAttribution(t.layer.getAttribution()), t.layer.once("remove", function() {
          this.removeAttribution(t.layer.getAttribution());
        }, this));
      }, setPrefix: function(t) {
        return this.options.prefix = t, this._update(), this;
      }, addAttribution: function(t) {
        return t && (this._attributions[t] || (this._attributions[t] = 0), this._attributions[t]++, this._update()), this;
      }, removeAttribution: function(t) {
        return t && this._attributions[t] && (this._attributions[t]--, this._update()), this;
      }, _update: function() {
        if (this._map) {
          var t, e = [];
          for (t in this._attributions) this._attributions[t] && e.push(t);
          var i = [];
          this.options.prefix && i.push(this.options.prefix), e.length && i.push(e.join(", ")), this._container.innerHTML = i.join(' <span aria-hidden="true">|</span> ');
        }
      } }), Jt = (j.mergeOptions({ attributionControl: !0 }), j.addInitHook(function() {
        this.options.attributionControl && new yn().addTo(this);
      }), se.Layers = Vn, se.Zoom = _n, se.Scale = jn, se.Attribution = yn, di.layers = function(t, e, i) {
        return new Vn(t, e, i);
      }, di.zoom = function(t) {
        return new _n(t);
      }, di.scale = function(t) {
        return new jn(t);
      }, di.attribution = function(t) {
        return new yn(t);
      }, Kt.extend({ initialize: function(t) {
        this._map = t;
      }, enable: function() {
        return this._enabled || (this._enabled = !0, this.addHooks()), this;
      }, disable: function() {
        return this._enabled && (this._enabled = !1, this.removeHooks()), this;
      }, enabled: function() {
        return !!this._enabled;
      } })), fi = (Jt.addTo = function(t, e) {
        return t.addHandler(e, this), this;
      }, { Events: wt }), Xn = C.touch ? "touchstart mousedown" : "mousedown", Ee = kt.extend({ options: { clickTolerance: 3 }, initialize: function(t, e, i, n) {
        it(this, n), this._element = t, this._dragStartTarget = e || t, this._preventOutline = i;
      }, enable: function() {
        this._enabled || (W(this._dragStartTarget, Xn, this._onDown, this), this._enabled = !0);
      }, disable: function() {
        this._enabled && (Ee._dragging === this && this.finishDrag(!0), rt(this._dragStartTarget, Xn, this._onDown, this), this._enabled = !1, this._moved = !1);
      }, _onDown: function(t) {
        var e, i;
        this._enabled && (this._moved = !1, rn(this._element, "leaflet-zoom-anim") || (t.touches && t.touches.length !== 1 ? Ee._dragging === this && this.finishDrag() : Ee._dragging || t.shiftKey || t.which !== 1 && t.button !== 1 && !t.touches || ((Ee._dragging = this)._preventOutline && ln(this._element), hn(), Se(), this._moving || (this.fire("down"), i = t.touches ? t.touches[0] : t, e = On(this._element), this._startPoint = new M(i.clientX, i.clientY), this._startPos = Qe(this._element), this._parentScale = cn(e), i = t.type === "mousedown", W(document, i ? "mousemove" : "touchmove", this._onMove, this), W(document, i ? "mouseup" : "touchend touchcancel", this._onUp, this)))));
      }, _onMove: function(t) {
        var e;
        this._enabled && (t.touches && 1 < t.touches.length ? this._moved = !0 : !(e = new M((e = t.touches && t.touches.length === 1 ? t.touches[0] : t).clientX, e.clientY)._subtract(this._startPoint)).x && !e.y || Math.abs(e.x) + Math.abs(e.y) < this.options.clickTolerance || (e.x /= this._parentScale.x, e.y /= this._parentScale.y, Dt(t), this._moved || (this.fire("dragstart"), this._moved = !0, R(document.body, "leaflet-dragging"), this._lastTarget = t.target || t.srcElement, window.SVGElementInstance && this._lastTarget instanceof window.SVGElementInstance && (this._lastTarget = this._lastTarget.correspondingUseElement), R(this._lastTarget, "leaflet-drag-target")), this._newPos = this._startPos.add(e), this._moving = !0, this._lastEvent = t, this._updatePosition()));
      }, _updatePosition: function() {
        var t = { originalEvent: this._lastEvent };
        this.fire("predrag", t), yt(this._element, this._newPos), this.fire("drag", t);
      }, _onUp: function() {
        this._enabled && this.finishDrag();
      }, finishDrag: function(t) {
        mt(document.body, "leaflet-dragging"), this._lastTarget && (mt(this._lastTarget, "leaflet-drag-target"), this._lastTarget = null), rt(document, "mousemove touchmove", this._onMove, this), rt(document, "mouseup touchend touchcancel", this._onUp, this), An(), Ue();
        var e = this._moved && this._moving;
        this._moving = !1, Ee._dragging = !1, e && this.fire("dragend", { noInertia: t, distance: this._newPos.distanceTo(this._startPos) });
      } });
      function qn(t, e, i) {
        for (var n, r, h, c, l, p, b, B = [1, 4, 2, 8], G = 0, K = t.length; G < K; G++) t[G]._code = Ke(t[G], e);
        for (h = 0; h < 4; h++) {
          for (p = B[h], n = [], G = 0, r = (K = t.length) - 1; G < K; r = G++) c = t[G], l = t[r], c._code & p ? l._code & p || ((b = Fi(l, c, p, e, i))._code = Ke(b, e), n.push(b)) : (l._code & p && ((b = Fi(l, c, p, e, i))._code = Ke(b, e), n.push(b)), n.push(c));
          t = n;
        }
        return t;
      }
      function $n(t, e) {
        var i, n, r, h, c, l, p;
        if (!t || t.length === 0) throw new Error("latlngs not passed");
        Xt(t) || (console.warn("latlngs are not flat! Only the first ring will be used"), t = t[0]);
        for (var b = F([0, 0]), B = nt(t), G = (B.getNorthWest().distanceTo(B.getSouthWest()) * B.getNorthEast().distanceTo(B.getNorthWest()) < 1700 && (b = vn(t)), t.length), K = [], At = 0; At < G; At++) {
          var Ut = F(t[At]);
          K.push(e.project(F([Ut.lat - b.lat, Ut.lng - b.lng])));
        }
        for (At = c = l = p = 0, i = G - 1; At < G; i = At++) n = K[At], r = K[i], h = n.y * r.x - r.y * n.x, l += (n.x + r.x) * h, p += (n.y + r.y) * h, c += 3 * h;
        return B = c === 0 ? K[0] : [l / c, p / c], B = e.unproject(k(B)), F([B.lat + b.lat, B.lng + b.lng]);
      }
      function vn(t) {
        for (var e = 0, i = 0, n = 0, r = 0; r < t.length; r++) {
          var h = F(t[r]);
          e += h.lat, i += h.lng, n++;
        }
        return F([e / n, i / n]);
      }
      var to, ki = { __proto__: null, clipPolygon: qn, polygonCenter: $n, centroid: vn };
      function eo(t, e) {
        if (e && t.length) {
          var i = t = (function(l, p) {
            for (var b = [l[0]], B = 1, G = 0, K = l.length; B < K; B++) (function(At, Vt) {
              var Pt = Vt.x - At.x, Vt = Vt.y - At.y;
              return Pt * Pt + Vt * Vt;
            })(l[B], l[G]) > p && (b.push(l[B]), G = B);
            return G < K - 1 && b.push(l[K - 1]), b;
          })(t, e = e * e), n = i.length, r = new (typeof Uint8Array < "u" ? Uint8Array : Array)(n);
          r[0] = r[n - 1] = 1, (function l(p, b, B, G, K) {
            var At, Ut, Pt, Vt = 0;
            for (Ut = G + 1; Ut <= K - 1; Ut++) Pt = mi(p[Ut], p[G], p[K], !0), Vt < Pt && (At = Ut, Vt = Pt);
            B < Vt && (b[At] = 1, l(p, b, B, G, At), l(p, b, B, At, K));
          })(i, r, e, 0, n - 1);
          var h, c = [];
          for (h = 0; h < n; h++) r[h] && c.push(i[h]);
          return c;
        }
        return t.slice();
      }
      function io(t, e, i) {
        return Math.sqrt(mi(t, e, i, !0));
      }
      function no(t, e, i, n, r) {
        var h, c, l, p = n ? to : Ke(t, i), b = Ke(e, i);
        for (to = b; ; ) {
          if (!(p | b)) return [t, e];
          if (p & b) return !1;
          l = Ke(c = Fi(t, e, h = p || b, i, r), i), h === p ? (t = c, p = l) : (e = c, b = l);
        }
      }
      function Fi(t, p, i, B, r) {
        var h, c, l = p.x - t.x, p = p.y - t.y, b = B.min, B = B.max;
        return 8 & i ? (h = t.x + l * (B.y - t.y) / p, c = B.y) : 4 & i ? (h = t.x + l * (b.y - t.y) / p, c = b.y) : 2 & i ? (h = B.x, c = t.y + p * (B.x - t.x) / l) : 1 & i && (h = b.x, c = t.y + p * (b.x - t.x) / l), new M(h, c, r);
      }
      function Ke(t, e) {
        var i = 0;
        return t.x < e.min.x ? i |= 1 : t.x > e.max.x && (i |= 2), t.y < e.min.y ? i |= 4 : t.y > e.max.y && (i |= 8), i;
      }
      function mi(t, h, i, n) {
        var r = h.x, h = h.y, c = i.x - r, l = i.y - h, p = c * c + l * l;
        return 0 < p && (1 < (p = ((t.x - r) * c + (t.y - h) * l) / p) ? (r = i.x, h = i.y) : 0 < p && (r += c * p, h += l * p)), c = t.x - r, l = t.y - h, n ? c * c + l * l : new M(r, h);
      }
      function Xt(t) {
        return !Bt(t[0]) || typeof t[0][0] != "object" && t[0][0] !== void 0;
      }
      function oo(t) {
        return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."), Xt(t);
      }
      function so(t, e) {
        var i, n, r, h, c, l;
        if (!t || t.length === 0) throw new Error("latlngs not passed");
        Xt(t) || (console.warn("latlngs are not flat! Only the first ring will be used"), t = t[0]);
        for (var p = F([0, 0]), b = nt(t), B = (b.getNorthWest().distanceTo(b.getSouthWest()) * b.getNorthEast().distanceTo(b.getNorthWest()) < 1700 && (p = vn(t)), t.length), G = [], K = 0; K < B; K++) {
          var At = F(t[K]);
          G.push(e.project(F([At.lat - p.lat, At.lng - p.lng])));
        }
        for (i = K = 0; K < B - 1; K++) i += G[K].distanceTo(G[K + 1]) / 2;
        if (i === 0) l = G[0];
        else for (n = K = 0; K < B - 1; K++) if (r = G[K], h = G[K + 1], i < (n += c = r.distanceTo(h))) {
          l = [h.x - (c = (n - i) / c) * (h.x - r.x), h.y - c * (h.y - r.y)];
          break;
        }
        return b = e.unproject(k(l)), F([b.lat + p.lat, b.lng + p.lng]);
      }
      var Mi = { __proto__: null, simplify: eo, pointToSegmentDistance: io, closestPointOnSegment: function(t, e, i) {
        return mi(t, e, i);
      }, clipSegment: no, _getEdgeIntersection: Fi, _getBitCode: Ke, _sqClosestPointOnSegment: mi, isFlat: Xt, _flat: oo, polylineCenter: so }, Re = { project: function(t) {
        return new M(t.lng, t.lat);
      }, unproject: function(t) {
        return new Y(t.y, t.x);
      }, bounds: new tt([-180, -90], [180, 90]) }, Oe = { R: 6378137, R_MINOR: 6356752314245179e-9, bounds: new tt([-2003750834279e-5, -1549657073972e-5], [2003750834279e-5, 1876465623138e-5]), project: function(t) {
        var e = Math.PI / 180, i = this.R, h = t.lat * e, n = this.R_MINOR / i, n = Math.sqrt(1 - n * n), r = n * Math.sin(h), r = Math.tan(Math.PI / 4 - h / 2) / Math.pow((1 - r) / (1 + r), n / 2), h = -i * Math.log(Math.max(r, 1e-10));
        return new M(t.lng * e * i, h);
      }, unproject: function(t) {
        for (var e, i = 180 / Math.PI, n = this.R, r = this.R_MINOR / n, h = Math.sqrt(1 - r * r), c = Math.exp(-t.y / n), l = Math.PI / 2 - 2 * Math.atan(c), p = 0, b = 0.1; p < 15 && 1e-7 < Math.abs(b); p++) e = h * Math.sin(l), e = Math.pow((1 - e) / (1 + e), h / 2), l += b = Math.PI / 2 - 2 * Math.atan(c * e) - l;
        return new Y(l * i, t.x * i / n);
      } }, Zi = { __proto__: null, LonLat: Re, Mercator: Oe, SphericalMercator: gt }, xn = A({}, St, { code: "EPSG:3395", projection: Oe, transformation: Ft(Ae = 0.5 / (Math.PI * Oe.R), 0.5, -Ae, 0.5) }), ro = A({}, St, { code: "EPSG:4326", projection: Re, transformation: Ft(1 / 180, 1, -1 / 180, 0.5) }), Pi = A({}, U, { projection: Re, transformation: Ft(1, 0, -1, 0), scale: function(t) {
        return Math.pow(2, t);
      }, zoom: function(t) {
        return Math.log(t) / Math.LN2;
      }, distance: function(t, n) {
        var i = n.lng - t.lng, n = n.lat - t.lat;
        return Math.sqrt(i * i + n * n);
      }, infinite: !0 }), Ot = (U.Earth = St, U.EPSG3395 = xn, U.EPSG3857 = Lt, U.EPSG900913 = te, U.EPSG4326 = ro, U.Simple = Pi, kt.extend({ options: { pane: "overlayPane", attribution: null, bubblingMouseEvents: !0 }, addTo: function(t) {
        return t.addLayer(this), this;
      }, remove: function() {
        return this.removeFrom(this._map || this._mapToAdd);
      }, removeFrom: function(t) {
        return t && t.removeLayer(this), this;
      }, getPane: function(t) {
        return this._map.getPane(t ? this.options[t] || t : this.options.pane);
      }, addInteractiveTarget: function(t) {
        return this._map._targets[E(t)] = this;
      }, removeInteractiveTarget: function(t) {
        return delete this._map._targets[E(t)], this;
      }, getAttribution: function() {
        return this.options.attribution;
      }, _layerAdd: function(t) {
        var e, i = t.target;
        i.hasLayer(this) && (this._map = i, this._zoomAnimated = i._zoomAnimated, this.getEvents && (e = this.getEvents(), i.on(e, this), this.once("remove", function() {
          i.off(e, this);
        }, this)), this.onAdd(i), this.fire("add"), i.fire("layeradd", { layer: this }));
      } })), Xe = (j.include({ addLayer: function(t) {
        var e;
        if (t._layerAdd) return e = E(t), this._layers[e] || ((this._layers[e] = t)._mapToAdd = this, t.beforeAdd && t.beforeAdd(this), this.whenReady(t._layerAdd, t)), this;
        throw new Error("The provided object is not a Layer.");
      }, removeLayer: function(t) {
        var e = E(t);
        return this._layers[e] && (this._loaded && t.onRemove(this), delete this._layers[e], this._loaded && (this.fire("layerremove", { layer: t }), t.fire("remove")), t._map = t._mapToAdd = null), this;
      }, hasLayer: function(t) {
        return E(t) in this._layers;
      }, eachLayer: function(t, e) {
        for (var i in this._layers) t.call(e, this._layers[i]);
        return this;
      }, _addLayers: function(t) {
        for (var e = 0, i = (t = t ? Bt(t) ? t : [t] : []).length; e < i; e++) this.addLayer(t[e]);
      }, _addZoomLimit: function(t) {
        isNaN(t.options.maxZoom) && isNaN(t.options.minZoom) || (this._zoomBoundLayers[E(t)] = t, this._updateZoomLevels());
      }, _removeZoomLimit: function(t) {
        t = E(t), this._zoomBoundLayers[t] && (delete this._zoomBoundLayers[t], this._updateZoomLevels());
      }, _updateZoomLevels: function() {
        var t, e = 1 / 0, i = -1 / 0, n = this._getZoomSpan();
        for (t in this._zoomBoundLayers) var r = this._zoomBoundLayers[t].options, e = r.minZoom === void 0 ? e : Math.min(e, r.minZoom), i = r.maxZoom === void 0 ? i : Math.max(i, r.maxZoom);
        this._layersMaxZoom = i === -1 / 0 ? void 0 : i, this._layersMinZoom = e === 1 / 0 ? void 0 : e, n !== this._getZoomSpan() && this.fire("zoomlevelschange"), this.options.maxZoom === void 0 && this._layersMaxZoom && this.getZoom() > this._layersMaxZoom && this.setZoom(this._layersMaxZoom), this.options.minZoom === void 0 && this._layersMinZoom && this.getZoom() < this._layersMinZoom && this.setZoom(this._layersMinZoom);
      } }), Ot.extend({ initialize: function(t, e) {
        var i, n;
        if (it(this, e), this._layers = {}, t) for (i = 0, n = t.length; i < n; i++) this.addLayer(t[i]);
      }, addLayer: function(t) {
        var e = this.getLayerId(t);
        return this._layers[e] = t, this._map && this._map.addLayer(t), this;
      }, removeLayer: function(t) {
        return t = t in this._layers ? t : this.getLayerId(t), this._map && this._layers[t] && this._map.removeLayer(this._layers[t]), delete this._layers[t], this;
      }, hasLayer: function(t) {
        return (typeof t == "number" ? t : this.getLayerId(t)) in this._layers;
      }, clearLayers: function() {
        return this.eachLayer(this.removeLayer, this);
      }, invoke: function(t) {
        var e, i, n = Array.prototype.slice.call(arguments, 1);
        for (e in this._layers) (i = this._layers[e])[t] && i[t].apply(i, n);
        return this;
      }, onAdd: function(t) {
        this.eachLayer(t.addLayer, t);
      }, onRemove: function(t) {
        this.eachLayer(t.removeLayer, t);
      }, eachLayer: function(t, e) {
        for (var i in this._layers) t.call(e, this._layers[i]);
        return this;
      }, getLayer: function(t) {
        return this._layers[t];
      }, getLayers: function() {
        var t = [];
        return this.eachLayer(t.push, t), t;
      }, setZIndex: function(t) {
        return this.invoke("setZIndex", t);
      }, getLayerId: E })), ge = Xe.extend({ addLayer: function(t) {
        return this.hasLayer(t) ? this : (t.addEventParent(this), Xe.prototype.addLayer.call(this, t), this.fire("layeradd", { layer: t }));
      }, removeLayer: function(t) {
        return this.hasLayer(t) ? ((t = t in this._layers ? this._layers[t] : t).removeEventParent(this), Xe.prototype.removeLayer.call(this, t), this.fire("layerremove", { layer: t })) : this;
      }, setStyle: function(t) {
        return this.invoke("setStyle", t);
      }, bringToFront: function() {
        return this.invoke("bringToFront");
      }, bringToBack: function() {
        return this.invoke("bringToBack");
      }, getBounds: function() {
        var t, e = new Z();
        for (t in this._layers) {
          var i = this._layers[t];
          e.extend(i.getBounds ? i.getBounds() : i.getLatLng());
        }
        return e;
      } }), qe = Kt.extend({ options: { popupAnchor: [0, 0], tooltipAnchor: [0, 0], crossOrigin: !1 }, initialize: function(t) {
        it(this, t);
      }, createIcon: function(t) {
        return this._createIcon("icon", t);
      }, createShadow: function(t) {
        return this._createIcon("shadow", t);
      }, _createIcon: function(t, e) {
        var i = this._getIconUrl(t);
        if (i) return i = this._createImg(i, e && e.tagName === "IMG" ? e : null), this._setIconStyles(i, t), !this.options.crossOrigin && this.options.crossOrigin !== "" || (i.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), i;
        if (t === "icon") throw new Error("iconUrl not set in Icon options (see the docs).");
        return null;
      }, _setIconStyles: function(t, e) {
        var i = this.options, n = i[e + "Size"], n = k(n = typeof n == "number" ? [n, n] : n), r = k(e === "shadow" && i.shadowAnchor || i.iconAnchor || n && n.divideBy(2, !0));
        t.className = "leaflet-marker-" + e + " " + (i.className || ""), r && (t.style.marginLeft = -r.x + "px", t.style.marginTop = -r.y + "px"), n && (t.style.width = n.x + "px", t.style.height = n.y + "px");
      }, _createImg: function(t, e) {
        return (e = e || document.createElement("img")).src = t, e;
      }, _getIconUrl: function(t) {
        return C.retina && this.options[t + "RetinaUrl"] || this.options[t + "Url"];
      } }), pi = qe.extend({ options: { iconUrl: "marker-icon.png", iconRetinaUrl: "marker-icon-2x.png", shadowUrl: "marker-shadow.png", iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], tooltipAnchor: [16, -28], shadowSize: [41, 41] }, _getIconUrl: function(t) {
        return typeof pi.imagePath != "string" && (pi.imagePath = this._detectIconPath()), (this.options.imagePath || pi.imagePath) + qe.prototype._getIconUrl.call(this, t);
      }, _stripUrl: function(t) {
        function e(i, n, r) {
          return (n = n.exec(i)) && n[r];
        }
        return (t = e(t, /^url\((['"])?(.+)\1\)$/, 2)) && e(t, /^(.*)marker-icon\.png$/, 1);
      }, _detectIconPath: function() {
        var t = q("div", "leaflet-default-icon-path", document.body), e = ci(t, "background-image") || ci(t, "backgroundImage");
        return document.body.removeChild(t), (e = this._stripUrl(e)) ? e : (t = document.querySelector('link[href$="leaflet.css"]')) ? t.href.substring(0, t.href.length - 11 - 1) : "";
      } }), ao = Jt.extend({ initialize: function(t) {
        this._marker = t;
      }, addHooks: function() {
        var t = this._marker._icon;
        this._draggable || (this._draggable = new Ee(t, t, !0)), this._draggable.on({ dragstart: this._onDragStart, predrag: this._onPreDrag, drag: this._onDrag, dragend: this._onDragEnd }, this).enable(), R(t, "leaflet-marker-draggable");
      }, removeHooks: function() {
        this._draggable.off({ dragstart: this._onDragStart, predrag: this._onPreDrag, drag: this._onDrag, dragend: this._onDragEnd }, this).disable(), this._marker._icon && mt(this._marker._icon, "leaflet-marker-draggable");
      }, moved: function() {
        return this._draggable && this._draggable._moved;
      }, _adjustPan: function(t) {
        var e = this._marker, i = e._map, n = this._marker.options.autoPanSpeed, r = this._marker.options.autoPanPadding, h = Qe(e._icon), c = i.getPixelBounds(), l = i.getPixelOrigin(), l = dt(c.min._subtract(l).add(r), c.max._subtract(l).subtract(r));
        l.contains(h) || (r = k((Math.max(l.max.x, h.x) - l.max.x) / (c.max.x - l.max.x) - (Math.min(l.min.x, h.x) - l.min.x) / (c.min.x - l.min.x), (Math.max(l.max.y, h.y) - l.max.y) / (c.max.y - l.max.y) - (Math.min(l.min.y, h.y) - l.min.y) / (c.min.y - l.min.y)).multiplyBy(n), i.panBy(r, { animate: !1 }), this._draggable._newPos._add(r), this._draggable._startPos._add(r), yt(e._icon, this._draggable._newPos), this._onDrag(t), this._panRequest = J(this._adjustPan.bind(this, t)));
      }, _onDragStart: function() {
        this._oldLatLng = this._marker.getLatLng(), this._marker.closePopup && this._marker.closePopup(), this._marker.fire("movestart").fire("dragstart");
      }, _onPreDrag: function(t) {
        this._marker.options.autoPan && (S(this._panRequest), this._panRequest = J(this._adjustPan.bind(this, t)));
      }, _onDrag: function(t) {
        var e = this._marker, i = e._shadow, n = Qe(e._icon), r = e._map.layerPointToLatLng(n);
        i && yt(i, n), e._latlng = r, t.latlng = r, t.oldLatLng = this._oldLatLng, e.fire("move", t).fire("drag", t);
      }, _onDragEnd: function(t) {
        S(this._panRequest), delete this._oldLatLng, this._marker.fire("moveend").fire("dragend", t);
      } }), Ni = Ot.extend({ options: { icon: new pi(), interactive: !0, keyboard: !0, title: "", alt: "Marker", zIndexOffset: 0, opacity: 1, riseOnHover: !1, riseOffset: 250, pane: "markerPane", shadowPane: "shadowPane", bubblingMouseEvents: !1, autoPanOnFocus: !0, draggable: !1, autoPan: !1, autoPanPadding: [50, 50], autoPanSpeed: 10 }, initialize: function(t, e) {
        it(this, e), this._latlng = F(t);
      }, onAdd: function(t) {
        this._zoomAnimated = this._zoomAnimated && t.options.markerZoomAnimation, this._zoomAnimated && t.on("zoomanim", this._animateZoom, this), this._initIcon(), this.update();
      }, onRemove: function(t) {
        this.dragging && this.dragging.enabled() && (this.options.draggable = !0, this.dragging.removeHooks()), delete this.dragging, this._zoomAnimated && t.off("zoomanim", this._animateZoom, this), this._removeIcon(), this._removeShadow();
      }, getEvents: function() {
        return { zoom: this.update, viewreset: this.update };
      }, getLatLng: function() {
        return this._latlng;
      }, setLatLng: function(t) {
        var e = this._latlng;
        return this._latlng = F(t), this.update(), this.fire("move", { oldLatLng: e, latlng: this._latlng });
      }, setZIndexOffset: function(t) {
        return this.options.zIndexOffset = t, this.update();
      }, getIcon: function() {
        return this.options.icon;
      }, setIcon: function(t) {
        return this.options.icon = t, this._map && (this._initIcon(), this.update()), this._popup && this.bindPopup(this._popup, this._popup.options), this;
      }, getElement: function() {
        return this._icon;
      }, update: function() {
        var t;
        return this._icon && this._map && (t = this._map.latLngToLayerPoint(this._latlng).round(), this._setPos(t)), this;
      }, _initIcon: function() {
        var t = this.options, e = "leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide"), n = t.icon.createIcon(this._icon), i = !1, n = (n !== this._icon && (this._icon && this._removeIcon(), i = !0, t.title && (n.title = t.title), n.tagName === "IMG" && (n.alt = t.alt || "")), R(n, e), t.keyboard && (n.tabIndex = "0", n.setAttribute("role", "button")), this._icon = n, t.riseOnHover && this.on({ mouseover: this._bringToFront, mouseout: this._resetZIndex }), this.options.autoPanOnFocus && W(n, "focus", this._panOnFocus, this), t.icon.createShadow(this._shadow)), r = !1;
        n !== this._shadow && (this._removeShadow(), r = !0), n && (R(n, e), n.alt = ""), this._shadow = n, t.opacity < 1 && this._updateOpacity(), i && this.getPane().appendChild(this._icon), this._initInteraction(), n && r && this.getPane(t.shadowPane).appendChild(this._shadow);
      }, _removeIcon: function() {
        this.options.riseOnHover && this.off({ mouseover: this._bringToFront, mouseout: this._resetZIndex }), this.options.autoPanOnFocus && rt(this._icon, "focus", this._panOnFocus, this), ct(this._icon), this.removeInteractiveTarget(this._icon), this._icon = null;
      }, _removeShadow: function() {
        this._shadow && ct(this._shadow), this._shadow = null;
      }, _setPos: function(t) {
        this._icon && yt(this._icon, t), this._shadow && yt(this._shadow, t), this._zIndex = t.y + this.options.zIndexOffset, this._resetZIndex();
      }, _updateZIndex: function(t) {
        this._icon && (this._icon.style.zIndex = this._zIndex + t);
      }, _animateZoom: function(t) {
        t = this._map._latLngToNewLayerPoint(this._latlng, t.zoom, t.center).round(), this._setPos(t);
      }, _initInteraction: function() {
        var t;
        this.options.interactive && (R(this._icon, "leaflet-interactive"), this.addInteractiveTarget(this._icon), ao && (t = this.options.draggable, this.dragging && (t = this.dragging.enabled(), this.dragging.disable()), this.dragging = new ao(this), t && this.dragging.enable()));
      }, setOpacity: function(t) {
        return this.options.opacity = t, this._map && this._updateOpacity(), this;
      }, _updateOpacity: function() {
        var t = this.options.opacity;
        this._icon && jt(this._icon, t), this._shadow && jt(this._shadow, t);
      }, _bringToFront: function() {
        this._updateZIndex(this.options.riseOffset);
      }, _resetZIndex: function() {
        this._updateZIndex(0);
      }, _panOnFocus: function() {
        var t, e, i = this._map;
        i && (t = (e = this.options.icon.options).iconSize ? k(e.iconSize) : k(0, 0), e = e.iconAnchor ? k(e.iconAnchor) : k(0, 0), i.panInside(this._latlng, { paddingTopLeft: e, paddingBottomRight: t.subtract(e) }));
      }, _getPopupAnchor: function() {
        return this.options.icon.options.popupAnchor;
      }, _getTooltipAnchor: function() {
        return this.options.icon.options.tooltipAnchor;
      } }), De = Ot.extend({ options: { stroke: !0, color: "#3388ff", weight: 3, opacity: 1, lineCap: "round", lineJoin: "round", dashArray: null, dashOffset: null, fill: !1, fillColor: null, fillOpacity: 0.2, fillRule: "evenodd", interactive: !0, bubblingMouseEvents: !0 }, beforeAdd: function(t) {
        this._renderer = t.getRenderer(this);
      }, onAdd: function() {
        this._renderer._initPath(this), this._reset(), this._renderer._addPath(this);
      }, onRemove: function() {
        this._renderer._removePath(this);
      }, redraw: function() {
        return this._map && this._renderer._updatePath(this), this;
      }, setStyle: function(t) {
        return it(this, t), this._renderer && (this._renderer._updateStyle(this), this.options.stroke && t && Object.prototype.hasOwnProperty.call(t, "weight") && this._updateBounds()), this;
      }, bringToFront: function() {
        return this._renderer && this._renderer._bringToFront(this), this;
      }, bringToBack: function() {
        return this._renderer && this._renderer._bringToBack(this), this;
      }, getElement: function() {
        return this._path;
      }, _reset: function() {
        this._project(), this._update();
      }, _clickTolerance: function() {
        return (this.options.stroke ? this.options.weight / 2 : 0) + (this._renderer.options.tolerance || 0);
      } }), Qi = De.extend({ options: { fill: !0, radius: 10 }, initialize: function(t, e) {
        it(this, e), this._latlng = F(t), this._radius = this.options.radius;
      }, setLatLng: function(t) {
        var e = this._latlng;
        return this._latlng = F(t), this.redraw(), this.fire("move", { oldLatLng: e, latlng: this._latlng });
      }, getLatLng: function() {
        return this._latlng;
      }, setRadius: function(t) {
        return this.options.radius = this._radius = t, this.redraw();
      }, getRadius: function() {
        return this._radius;
      }, setStyle: function(t) {
        var e = t && t.radius || this._radius;
        return De.prototype.setStyle.call(this, t), this.setRadius(e), this;
      }, _project: function() {
        this._point = this._map.latLngToLayerPoint(this._latlng), this._updateBounds();
      }, _updateBounds: function() {
        var i = this._radius, t = this._radiusY || i, e = this._clickTolerance(), i = [i + e, t + e];
        this._pxBounds = new tt(this._point.subtract(i), this._point.add(i));
      }, _update: function() {
        this._map && this._updatePath();
      }, _updatePath: function() {
        this._renderer._updateCircle(this);
      }, _empty: function() {
        return this._radius && !this._renderer._bounds.intersects(this._pxBounds);
      }, _containsPoint: function(t) {
        return t.distanceTo(this._point) <= this._radius + this._clickTolerance();
      } }), bn = Qi.extend({ initialize: function(t, e, i) {
        if (it(this, e = typeof e == "number" ? A({}, i, { radius: e }) : e), this._latlng = F(t), isNaN(this.options.radius)) throw new Error("Circle radius cannot be NaN");
        this._mRadius = this.options.radius;
      }, setRadius: function(t) {
        return this._mRadius = t, this.redraw();
      }, getRadius: function() {
        return this._mRadius;
      }, getBounds: function() {
        var t = [this._radius, this._radiusY || this._radius];
        return new Z(this._map.layerPointToLatLng(this._point.subtract(t)), this._map.layerPointToLatLng(this._point.add(t)));
      }, setStyle: De.prototype.setStyle, _project: function() {
        var t, e, i, n, r, h = this._latlng.lng, c = this._latlng.lat, l = this._map, p = l.options.crs;
        p.distance === St.distance ? (n = Math.PI / 180, r = this._mRadius / St.R / n, t = l.project([c + r, h]), e = l.project([c - r, h]), e = t.add(e).divideBy(2), i = l.unproject(e).lat, n = Math.acos((Math.cos(r * n) - Math.sin(c * n) * Math.sin(i * n)) / (Math.cos(c * n) * Math.cos(i * n))) / n, !isNaN(n) && n !== 0 || (n = r / Math.cos(Math.PI / 180 * c)), this._point = e.subtract(l.getPixelOrigin()), this._radius = isNaN(n) ? 0 : e.x - l.project([i, h - n]).x, this._radiusY = e.y - t.y) : (r = p.unproject(p.project(this._latlng).subtract([this._mRadius, 0])), this._point = l.latLngToLayerPoint(this._latlng), this._radius = this._point.x - l.latLngToLayerPoint(r).x), this._updateBounds();
      } }), _e = De.extend({ options: { smoothFactor: 1, noClip: !1 }, initialize: function(t, e) {
        it(this, e), this._setLatLngs(t);
      }, getLatLngs: function() {
        return this._latlngs;
      }, setLatLngs: function(t) {
        return this._setLatLngs(t), this.redraw();
      }, isEmpty: function() {
        return !this._latlngs.length;
      }, closestLayerPoint: function(t) {
        for (var e = 1 / 0, i = null, n = mi, r = 0, h = this._parts.length; r < h; r++) for (var c = this._parts[r], l = 1, p = c.length; l < p; l++) {
          var b, B, G = n(t, b = c[l - 1], B = c[l], !0);
          G < e && (e = G, i = n(t, b, B));
        }
        return i && (i.distance = Math.sqrt(e)), i;
      }, getCenter: function() {
        if (this._map) return so(this._defaultShape(), this._map.options.crs);
        throw new Error("Must add layer to map before using getCenter()");
      }, getBounds: function() {
        return this._bounds;
      }, addLatLng: function(t, e) {
        return e = e || this._defaultShape(), t = F(t), e.push(t), this._bounds.extend(t), this.redraw();
      }, _setLatLngs: function(t) {
        this._bounds = new Z(), this._latlngs = this._convertLatLngs(t);
      }, _defaultShape: function() {
        return Xt(this._latlngs) ? this._latlngs : this._latlngs[0];
      }, _convertLatLngs: function(t) {
        for (var e = [], i = Xt(t), n = 0, r = t.length; n < r; n++) i ? (e[n] = F(t[n]), this._bounds.extend(e[n])) : e[n] = this._convertLatLngs(t[n]);
        return e;
      }, _project: function() {
        var t = new tt();
        this._rings = [], this._projectLatlngs(this._latlngs, this._rings, t), this._bounds.isValid() && t.isValid() && (this._rawPxBounds = t, this._updateBounds());
      }, _updateBounds: function() {
        var t = this._clickTolerance(), t = new M(t, t);
        this._rawPxBounds && (this._pxBounds = new tt([this._rawPxBounds.min.subtract(t), this._rawPxBounds.max.add(t)]));
      }, _projectLatlngs: function(t, e, i) {
        var n, r, h = t[0] instanceof Y, c = t.length;
        if (h) {
          for (r = [], n = 0; n < c; n++) r[n] = this._map.latLngToLayerPoint(t[n]), i.extend(r[n]);
          e.push(r);
        } else for (n = 0; n < c; n++) this._projectLatlngs(t[n], e, i);
      }, _clipPoints: function() {
        var t = this._renderer._bounds;
        if (this._parts = [], this._pxBounds && this._pxBounds.intersects(t)) if (this.options.noClip) this._parts = this._rings;
        else for (var e, i, n, r, h = this._parts, c = 0, l = 0, p = this._rings.length; c < p; c++) for (e = 0, i = (r = this._rings[c]).length; e < i - 1; e++) (n = no(r[e], r[e + 1], t, e, !0)) && (h[l] = h[l] || [], h[l].push(n[0]), n[1] === r[e + 1] && e !== i - 2 || (h[l].push(n[1]), l++));
      }, _simplifyPoints: function() {
        for (var t = this._parts, e = this.options.smoothFactor, i = 0, n = t.length; i < n; i++) t[i] = eo(t[i], e);
      }, _update: function() {
        this._map && (this._clipPoints(), this._simplifyPoints(), this._updatePath());
      }, _updatePath: function() {
        this._renderer._updatePoly(this);
      }, _containsPoint: function(t, e) {
        var i, n, r, h, c, l, p = this._clickTolerance();
        if (this._pxBounds && this._pxBounds.contains(t)) {
          for (i = 0, h = this._parts.length; i < h; i++) for (n = 0, r = (c = (l = this._parts[i]).length) - 1; n < c; r = n++) if ((e || n !== 0) && io(t, l[r], l[n]) <= p) return !0;
        }
        return !1;
      } });
      _e._flat = oo;
      var $e = _e.extend({ options: { fill: !0 }, isEmpty: function() {
        return !this._latlngs.length || !this._latlngs[0].length;
      }, getCenter: function() {
        if (this._map) return $n(this._defaultShape(), this._map.options.crs);
        throw new Error("Must add layer to map before using getCenter()");
      }, _convertLatLngs: function(e) {
        var e = _e.prototype._convertLatLngs.call(this, e), i = e.length;
        return 2 <= i && e[0] instanceof Y && e[0].equals(e[i - 1]) && e.pop(), e;
      }, _setLatLngs: function(t) {
        _e.prototype._setLatLngs.call(this, t), Xt(this._latlngs) && (this._latlngs = [this._latlngs]);
      }, _defaultShape: function() {
        return (Xt(this._latlngs[0]) ? this._latlngs : this._latlngs[0])[0];
      }, _clipPoints: function() {
        var e = this._renderer._bounds, t = this.options.weight, t = new M(t, t), e = new tt(e.min.subtract(t), e.max.add(t));
        if (this._parts = [], this._pxBounds && this._pxBounds.intersects(e)) if (this.options.noClip) this._parts = this._rings;
        else for (var i, n = 0, r = this._rings.length; n < r; n++) (i = qn(this._rings[n], e, !0)).length && this._parts.push(i);
      }, _updatePath: function() {
        this._renderer._updatePoly(this, !0);
      }, _containsPoint: function(t) {
        var e, i, n, r, h, c, l, p, b = !1;
        if (!this._pxBounds || !this._pxBounds.contains(t)) return !1;
        for (r = 0, l = this._parts.length; r < l; r++) for (h = 0, c = (p = (e = this._parts[r]).length) - 1; h < p; c = h++) i = e[h], n = e[c], i.y > t.y != n.y > t.y && t.x < (n.x - i.x) * (t.y - i.y) / (n.y - i.y) + i.x && (b = !b);
        return b || _e.prototype._containsPoint.call(this, t, !0);
      } }), ye = ge.extend({ initialize: function(t, e) {
        it(this, e), this._layers = {}, t && this.addData(t);
      }, addData: function(t) {
        var e, i, n, r = Bt(t) ? t : t.features;
        if (r) {
          for (e = 0, i = r.length; e < i; e++) ((n = r[e]).geometries || n.geometry || n.features || n.coordinates) && this.addData(n);
          return this;
        }
        var h, c = this.options;
        return (!c.filter || c.filter(t)) && (h = Wi(t, c)) ? (h.feature = Ri(t), h.defaultOptions = h.options, this.resetStyle(h), c.onEachFeature && c.onEachFeature(t, h), this.addLayer(h)) : this;
      }, resetStyle: function(t) {
        return t === void 0 ? this.eachLayer(this.resetStyle, this) : (t.options = A({}, t.defaultOptions), this._setLayerStyle(t, this.options.style), this);
      }, setStyle: function(t) {
        return this.eachLayer(function(e) {
          this._setLayerStyle(e, t);
        }, this);
      }, _setLayerStyle: function(t, e) {
        t.setStyle && (typeof e == "function" && (e = e(t.feature)), t.setStyle(e));
      } });
      function Wi(t, e) {
        var i, n, r, h, c = t.type === "Feature" ? t.geometry : t, l = c ? c.coordinates : null, p = [], b = e && e.pointToLayer, B = e && e.coordsToLatLng || wn;
        if (!l && !c) return null;
        switch (c.type) {
          case "Point":
            return ho(b, t, i = B(l), e);
          case "MultiPoint":
            for (r = 0, h = l.length; r < h; r++) i = B(l[r]), p.push(ho(b, t, i, e));
            return new ge(p);
          case "LineString":
          case "MultiLineString":
            return n = Gi(l, c.type === "LineString" ? 0 : 1, B), new _e(n, e);
          case "Polygon":
          case "MultiPolygon":
            return n = Gi(l, c.type === "Polygon" ? 1 : 2, B), new $e(n, e);
          case "GeometryCollection":
            for (r = 0, h = c.geometries.length; r < h; r++) {
              var G = Wi({ geometry: c.geometries[r], type: "Feature", properties: t.properties }, e);
              G && p.push(G);
            }
            return new ge(p);
          case "FeatureCollection":
            for (r = 0, h = c.features.length; r < h; r++) {
              var K = Wi(c.features[r], e);
              K && p.push(K);
            }
            return new ge(p);
          default:
            throw new Error("Invalid GeoJSON object.");
        }
      }
      function ho(t, e, i, n) {
        return t ? t(e, i) : new Ni(i, n && n.markersInheritOptions && n);
      }
      function wn(t) {
        return new Y(t[1], t[0], t[2]);
      }
      function Gi(t, e, i) {
        for (var n, r = [], h = 0, c = t.length; h < c; h++) n = e ? Gi(t[h], e - 1, i) : (i || wn)(t[h]), r.push(n);
        return r;
      }
      function In(t, e) {
        return (t = F(t)).alt !== void 0 ? [ht(t.lng, e), ht(t.lat, e), ht(t.alt, e)] : [ht(t.lng, e), ht(t.lat, e)];
      }
      function Ki(t, e, i, n) {
        for (var r = [], h = 0, c = t.length; h < c; h++) r.push(e ? Ki(t[h], Xt(t[h]) ? 0 : e - 1, i, n) : In(t[h], n));
        return !e && i && 0 < r.length && r.push(r[0].slice()), r;
      }
      function ti(t, e) {
        return t.feature ? A({}, t.feature, { geometry: e }) : Ri(e);
      }
      function Ri(t) {
        return t.type === "Feature" || t.type === "FeatureCollection" ? t : { type: "Feature", properties: {}, geometry: t };
      }
      ie = { toGeoJSON: function(t) {
        return ti(this, { type: "Point", coordinates: In(this.getLatLng(), t) });
      } };
      function Ao(t, e) {
        return new ye(t, e);
      }
      Ni.include(ie), bn.include(ie), Qi.include(ie), _e.include({ toGeoJSON: function(t) {
        var e = !Xt(this._latlngs);
        return ti(this, { type: (e ? "Multi" : "") + "LineString", coordinates: Ki(this._latlngs, e ? 1 : 0, !1, t) });
      } }), $e.include({ toGeoJSON: function(n) {
        var e = !Xt(this._latlngs), i = e && !Xt(this._latlngs[0]), n = Ki(this._latlngs, i ? 2 : e ? 1 : 0, !0, n);
        return ti(this, { type: (i ? "Multi" : "") + "Polygon", coordinates: n = e ? n : [n] });
      } }), Xe.include({ toMultiPoint: function(t) {
        var e = [];
        return this.eachLayer(function(i) {
          e.push(i.toGeoJSON(t).geometry.coordinates);
        }), ti(this, { type: "MultiPoint", coordinates: e });
      }, toGeoJSON: function(t) {
        var e, i, n = this.feature && this.feature.geometry && this.feature.geometry.type;
        return n === "MultiPoint" ? this.toMultiPoint(t) : (e = n === "GeometryCollection", i = [], this.eachLayer(function(r) {
          r.toGeoJSON && (r = r.toGeoJSON(t), e ? i.push(r.geometry) : (r = Ri(r)).type === "FeatureCollection" ? i.push.apply(i, r.features) : i.push(r));
        }), e ? ti(this, { geometries: i, type: "GeometryCollection" }) : { type: "FeatureCollection", features: i });
      } });
      var Oi = Ao, Yi = Ot.extend({ options: { opacity: 1, alt: "", interactive: !1, crossOrigin: !1, errorOverlayUrl: "", zIndex: 1, className: "" }, initialize: function(t, e, i) {
        this._url = t, this._bounds = nt(e), it(this, i);
      }, onAdd: function() {
        this._image || (this._initImage(), this.options.opacity < 1 && this._updateOpacity()), this.options.interactive && (R(this._image, "leaflet-interactive"), this.addInteractiveTarget(this._image)), this.getPane().appendChild(this._image), this._reset();
      }, onRemove: function() {
        ct(this._image), this.options.interactive && this.removeInteractiveTarget(this._image);
      }, setOpacity: function(t) {
        return this.options.opacity = t, this._image && this._updateOpacity(), this;
      }, setStyle: function(t) {
        return t.opacity && this.setOpacity(t.opacity), this;
      }, bringToFront: function() {
        return this._map && Ve(this._image), this;
      }, bringToBack: function() {
        return this._map && je(this._image), this;
      }, setUrl: function(t) {
        return this._url = t, this._image && (this._image.src = t), this;
      }, setBounds: function(t) {
        return this._bounds = nt(t), this._map && this._reset(), this;
      }, getEvents: function() {
        var t = { zoom: this._reset, viewreset: this._reset };
        return this._zoomAnimated && (t.zoomanim = this._animateZoom), t;
      }, setZIndex: function(t) {
        return this.options.zIndex = t, this._updateZIndex(), this;
      }, getBounds: function() {
        return this._bounds;
      }, getElement: function() {
        return this._image;
      }, _initImage: function() {
        var t = this._url.tagName === "IMG", e = this._image = t ? this._url : q("img");
        R(e, "leaflet-image-layer"), this._zoomAnimated && R(e, "leaflet-zoom-animated"), this.options.className && R(e, this.options.className), e.onselectstart = et, e.onmousemove = et, e.onload = x(this.fire, this, "load"), e.onerror = x(this._overlayOnError, this, "error"), !this.options.crossOrigin && this.options.crossOrigin !== "" || (e.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), this.options.zIndex && this._updateZIndex(), t ? this._url = e.src : (e.src = this._url, e.alt = this.options.alt);
      }, _animateZoom: function(i) {
        var e = this._map.getZoomScale(i.zoom), i = this._map._latLngBoundsToNewLayerBounds(this._bounds, i.zoom, i.center).min;
        Ne(this._image, i, e);
      }, _reset: function() {
        var t = this._image, e = new tt(this._map.latLngToLayerPoint(this._bounds.getNorthWest()), this._map.latLngToLayerPoint(this._bounds.getSouthEast())), i = e.getSize();
        yt(t, e.min), t.style.width = i.x + "px", t.style.height = i.y + "px";
      }, _updateOpacity: function() {
        jt(this._image, this.options.opacity);
      }, _updateZIndex: function() {
        this._image && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._image.style.zIndex = this.options.zIndex);
      }, _overlayOnError: function() {
        this.fire("error");
        var t = this.options.errorOverlayUrl;
        t && this._url !== t && (this._url = t, this._image.src = t);
      }, getCenter: function() {
        return this._bounds.getCenter();
      } }), lo = Yi.extend({ options: { autoplay: !0, loop: !0, keepAspectRatio: !0, muted: !1, playsInline: !0 }, _initImage: function() {
        var t = this._url.tagName === "VIDEO", e = this._image = t ? this._url : q("video");
        if (R(e, "leaflet-image-layer"), this._zoomAnimated && R(e, "leaflet-zoom-animated"), this.options.className && R(e, this.options.className), e.onselectstart = et, e.onmousemove = et, e.onloadeddata = x(this.fire, this, "load"), t) {
          for (var i = e.getElementsByTagName("source"), n = [], r = 0; r < i.length; r++) n.push(i[r].src);
          this._url = 0 < i.length ? n : [e.src];
        } else {
          Bt(this._url) || (this._url = [this._url]), !this.options.keepAspectRatio && Object.prototype.hasOwnProperty.call(e.style, "objectFit") && (e.style.objectFit = "fill"), e.autoplay = !!this.options.autoplay, e.loop = !!this.options.loop, e.muted = !!this.options.muted, e.playsInline = !!this.options.playsInline;
          for (var h = 0; h < this._url.length; h++) {
            var c = q("source");
            c.src = this._url[h], e.appendChild(c);
          }
        }
      } }), co = Yi.extend({ _initImage: function() {
        var t = this._image = this._url;
        R(t, "leaflet-image-layer"), this._zoomAnimated && R(t, "leaflet-zoom-animated"), this.options.className && R(t, this.options.className), t.onselectstart = et, t.onmousemove = et;
      } }), ue = Ot.extend({ options: { interactive: !1, offset: [0, 0], className: "", pane: void 0, content: "" }, initialize: function(t, e) {
        t && (t instanceof Y || Bt(t)) ? (this._latlng = F(t), it(this, e)) : (it(this, t), this._source = e), this.options.content && (this._content = this.options.content);
      }, openOn: function(t) {
        return (t = arguments.length ? t : this._source._map).hasLayer(this) || t.addLayer(this), this;
      }, close: function() {
        return this._map && this._map.removeLayer(this), this;
      }, toggle: function(t) {
        return this._map ? this.close() : (arguments.length ? this._source = t : t = this._source, this._prepareOpen(), this.openOn(t._map)), this;
      }, onAdd: function(t) {
        this._zoomAnimated = t._zoomAnimated, this._container || this._initLayout(), t._fadeAnimated && jt(this._container, 0), clearTimeout(this._removeTimeout), this.getPane().appendChild(this._container), this.update(), t._fadeAnimated && jt(this._container, 1), this.bringToFront(), this.options.interactive && (R(this._container, "leaflet-interactive"), this.addInteractiveTarget(this._container));
      }, onRemove: function(t) {
        t._fadeAnimated ? (jt(this._container, 0), this._removeTimeout = setTimeout(x(ct, void 0, this._container), 200)) : ct(this._container), this.options.interactive && (mt(this._container, "leaflet-interactive"), this.removeInteractiveTarget(this._container));
      }, getLatLng: function() {
        return this._latlng;
      }, setLatLng: function(t) {
        return this._latlng = F(t), this._map && (this._updatePosition(), this._adjustPan()), this;
      }, getContent: function() {
        return this._content;
      }, setContent: function(t) {
        return this._content = t, this.update(), this;
      }, getElement: function() {
        return this._container;
      }, update: function() {
        this._map && (this._container.style.visibility = "hidden", this._updateContent(), this._updateLayout(), this._updatePosition(), this._container.style.visibility = "", this._adjustPan());
      }, getEvents: function() {
        var t = { zoom: this._updatePosition, viewreset: this._updatePosition };
        return this._zoomAnimated && (t.zoomanim = this._animateZoom), t;
      }, isOpen: function() {
        return !!this._map && this._map.hasLayer(this);
      }, bringToFront: function() {
        return this._map && Ve(this._container), this;
      }, bringToBack: function() {
        return this._map && je(this._container), this;
      }, _prepareOpen: function(t) {
        if (!(i = this._source)._map) return !1;
        if (i instanceof ge) {
          var e, i = null, n = this._source._layers;
          for (e in n) if (n[e]._map) {
            i = n[e];
            break;
          }
          if (!i) return !1;
          this._source = i;
        }
        if (!t) if (i.getCenter) t = i.getCenter();
        else if (i.getLatLng) t = i.getLatLng();
        else {
          if (!i.getBounds) throw new Error("Unable to get source layer LatLng.");
          t = i.getBounds().getCenter();
        }
        return this.setLatLng(t), this._map && this.update(), !0;
      }, _updateContent: function() {
        if (this._content) {
          var t = this._contentNode, e = typeof this._content == "function" ? this._content(this._source || this) : this._content;
          if (typeof e == "string") t.innerHTML = e;
          else {
            for (; t.hasChildNodes(); ) t.removeChild(t.firstChild);
            t.appendChild(e);
          }
          this.fire("contentupdate");
        }
      }, _updatePosition: function() {
        var t, e, i;
        this._map && (e = this._map.latLngToLayerPoint(this._latlng), t = k(this.options.offset), i = this._getAnchor(), this._zoomAnimated ? yt(this._container, e.add(i)) : t = t.add(e).add(i), e = this._containerBottom = -t.y, i = this._containerLeft = -Math.round(this._containerWidth / 2) + t.x, this._container.style.bottom = e + "px", this._container.style.left = i + "px");
      }, _getAnchor: function() {
        return [0, 0];
      } }), zi = (j.include({ _initOverlay: function(t, e, i, n) {
        var r = e;
        return r instanceof t || (r = new t(n).setContent(e)), i && r.setLatLng(i), r;
      } }), Ot.include({ _initOverlay: function(t, e, i, n) {
        var r = i;
        return r instanceof t ? (it(r, n), r._source = this) : (r = e && !n ? e : new t(n, this)).setContent(i), r;
      } }), ue.extend({ options: { pane: "popupPane", offset: [0, 7], maxWidth: 300, minWidth: 50, maxHeight: null, autoPan: !0, autoPanPaddingTopLeft: null, autoPanPaddingBottomRight: null, autoPanPadding: [5, 5], keepInView: !1, closeButton: !0, autoClose: !0, closeOnEscapeKey: !0, className: "" }, openOn: function(t) {
        return !(t = arguments.length ? t : this._source._map).hasLayer(this) && t._popup && t._popup.options.autoClose && t.removeLayer(t._popup), t._popup = this, ue.prototype.openOn.call(this, t);
      }, onAdd: function(t) {
        ue.prototype.onAdd.call(this, t), t.fire("popupopen", { popup: this }), this._source && (this._source.fire("popupopen", { popup: this }, !0), this._source instanceof De || this._source.on("preclick", We));
      }, onRemove: function(t) {
        ue.prototype.onRemove.call(this, t), t.fire("popupclose", { popup: this }), this._source && (this._source.fire("popupclose", { popup: this }, !0), this._source instanceof De || this._source.off("preclick", We));
      }, getEvents: function() {
        var t = ue.prototype.getEvents.call(this);
        return (this.options.closeOnClick !== void 0 ? this.options.closeOnClick : this._map.options.closePopupOnClick) && (t.preclick = this.close), this.options.keepInView && (t.moveend = this._adjustPan), t;
      }, _initLayout: function() {
        var t = "leaflet-popup", e = this._container = q("div", t + " " + (this.options.className || "") + " leaflet-zoom-animated"), i = this._wrapper = q("div", t + "-content-wrapper", e);
        this._contentNode = q("div", t + "-content", i), ui(e), mn(this._contentNode), W(e, "contextmenu", We), this._tipContainer = q("div", t + "-tip-container", e), this._tip = q("div", t + "-tip", this._tipContainer), this.options.closeButton && ((i = this._closeButton = q("a", t + "-close-button", e)).setAttribute("role", "button"), i.setAttribute("aria-label", "Close popup"), i.href = "#close", i.innerHTML = '<span aria-hidden="true">&#215;</span>', W(i, "click", function(n) {
          Dt(n), this.close();
        }, this));
      }, _updateLayout: function() {
        var t = this._contentNode, e = t.style, i = (e.width = "", e.whiteSpace = "nowrap", t.offsetWidth), i = Math.min(i, this.options.maxWidth), i = (i = Math.max(i, this.options.minWidth), e.width = i + 1 + "px", e.whiteSpace = "", e.height = "", t.offsetHeight), n = this.options.maxHeight, r = "leaflet-popup-scrolled";
        (n && n < i ? (e.height = n + "px", R) : mt)(t, r), this._containerWidth = this._container.offsetWidth;
      }, _animateZoom: function(e) {
        var e = this._map._latLngToNewLayerPoint(this._latlng, e.zoom, e.center), i = this._getAnchor();
        yt(this._container, e.add(i));
      }, _adjustPan: function() {
        var t, e, i, n, r, h, c, l;
        this.options.autoPan && (this._map._panAnim && this._map._panAnim.stop(), this._autopanning ? this._autopanning = !1 : (t = this._map, e = parseInt(ci(this._container, "marginBottom"), 10) || 0, e = this._container.offsetHeight + e, l = this._containerWidth, (i = new M(this._containerLeft, -e - this._containerBottom))._add(Qe(this._container)), i = t.layerPointToContainerPoint(i), r = k(this.options.autoPanPadding), n = k(this.options.autoPanPaddingTopLeft || r), r = k(this.options.autoPanPaddingBottomRight || r), h = t.getSize(), c = 0, i.x + l + r.x > h.x && (c = i.x + l - h.x + r.x), i.x - c - n.x < (l = 0) && (c = i.x - n.x), i.y + e + r.y > h.y && (l = i.y + e - h.y + r.y), i.y - l - n.y < 0 && (l = i.y - n.y), (c || l) && (this.options.keepInView && (this._autopanning = !0), t.fire("autopanstart").panBy([c, l]))));
      }, _getAnchor: function() {
        return k(this._source && this._source._getPopupAnchor ? this._source._getPopupAnchor() : [0, 0]);
      } })), Hi = (j.mergeOptions({ closePopupOnClick: !0 }), j.include({ openPopup: function(t, e, i) {
        return this._initOverlay(zi, t, e, i).openOn(this), this;
      }, closePopup: function(t) {
        return (t = arguments.length ? t : this._popup) && t.close(), this;
      } }), Ot.include({ bindPopup: function(t, e) {
        return this._popup = this._initOverlay(zi, this._popup, t, e), this._popupHandlersAdded || (this.on({ click: this._openPopup, keypress: this._onKeyPress, remove: this.closePopup, move: this._movePopup }), this._popupHandlersAdded = !0), this;
      }, unbindPopup: function() {
        return this._popup && (this.off({ click: this._openPopup, keypress: this._onKeyPress, remove: this.closePopup, move: this._movePopup }), this._popupHandlersAdded = !1, this._popup = null), this;
      }, openPopup: function(t) {
        return this._popup && (this instanceof ge || (this._popup._source = this), this._popup._prepareOpen(t || this._latlng) && this._popup.openOn(this._map)), this;
      }, closePopup: function() {
        return this._popup && this._popup.close(), this;
      }, togglePopup: function() {
        return this._popup && this._popup.toggle(this), this;
      }, isPopupOpen: function() {
        return !!this._popup && this._popup.isOpen();
      }, setPopupContent: function(t) {
        return this._popup && this._popup.setContent(t), this;
      }, getPopup: function() {
        return this._popup;
      }, _openPopup: function(t) {
        var e;
        this._popup && this._map && (Ge(t), e = t.layer || t.target, this._popup._source !== e || e instanceof De ? (this._popup._source = e, this.openPopup(t.latlng)) : this._map.hasLayer(this._popup) ? this.closePopup() : this.openPopup(t.latlng));
      }, _movePopup: function(t) {
        this._popup.setLatLng(t.latlng);
      }, _onKeyPress: function(t) {
        t.originalEvent.keyCode === 13 && this._openPopup(t);
      } }), ue.extend({ options: { pane: "tooltipPane", offset: [0, 0], direction: "auto", permanent: !1, sticky: !1, opacity: 0.9 }, onAdd: function(t) {
        ue.prototype.onAdd.call(this, t), this.setOpacity(this.options.opacity), t.fire("tooltipopen", { tooltip: this }), this._source && (this.addEventParent(this._source), this._source.fire("tooltipopen", { tooltip: this }, !0));
      }, onRemove: function(t) {
        ue.prototype.onRemove.call(this, t), t.fire("tooltipclose", { tooltip: this }), this._source && (this.removeEventParent(this._source), this._source.fire("tooltipclose", { tooltip: this }, !0));
      }, getEvents: function() {
        var t = ue.prototype.getEvents.call(this);
        return this.options.permanent || (t.preclick = this.close), t;
      }, _initLayout: function() {
        var t = "leaflet-tooltip " + (this.options.className || "") + " leaflet-zoom-" + (this._zoomAnimated ? "animated" : "hide");
        this._contentNode = this._container = q("div", t), this._container.setAttribute("role", "tooltip"), this._container.setAttribute("id", "leaflet-tooltip-" + E(this));
      }, _updateLayout: function() {
      }, _adjustPan: function() {
      }, _setPosition: function(t) {
        var e, b = this._map, i = this._container, n = b.latLngToContainerPoint(b.getCenter()), b = b.layerPointToContainerPoint(t), r = this.options.direction, h = i.offsetWidth, c = i.offsetHeight, l = k(this.options.offset), p = this._getAnchor(), b = r === "top" ? (e = h / 2, c) : r === "bottom" ? (e = h / 2, 0) : (e = r === "center" ? h / 2 : r === "right" ? 0 : r === "left" ? h : b.x < n.x ? (r = "right", 0) : (r = "left", h + 2 * (l.x + p.x)), c / 2);
        t = t.subtract(k(e, b, !0)).add(l).add(p), mt(i, "leaflet-tooltip-right"), mt(i, "leaflet-tooltip-left"), mt(i, "leaflet-tooltip-top"), mt(i, "leaflet-tooltip-bottom"), R(i, "leaflet-tooltip-" + r), yt(i, t);
      }, _updatePosition: function() {
        var t = this._map.latLngToLayerPoint(this._latlng);
        this._setPosition(t);
      }, setOpacity: function(t) {
        this.options.opacity = t, this._container && jt(this._container, t);
      }, _animateZoom: function(t) {
        t = this._map._latLngToNewLayerPoint(this._latlng, t.zoom, t.center), this._setPosition(t);
      }, _getAnchor: function() {
        return k(this._source && this._source._getTooltipAnchor && !this.options.sticky ? this._source._getTooltipAnchor() : [0, 0]);
      } })), uo = (j.include({ openTooltip: function(t, e, i) {
        return this._initOverlay(Hi, t, e, i).openOn(this), this;
      }, closeTooltip: function(t) {
        return t.close(), this;
      } }), Ot.include({ bindTooltip: function(t, e) {
        return this._tooltip && this.isTooltipOpen() && this.unbindTooltip(), this._tooltip = this._initOverlay(Hi, this._tooltip, t, e), this._initTooltipInteractions(), this._tooltip.options.permanent && this._map && this._map.hasLayer(this) && this.openTooltip(), this;
      }, unbindTooltip: function() {
        return this._tooltip && (this._initTooltipInteractions(!0), this.closeTooltip(), this._tooltip = null), this;
      }, _initTooltipInteractions: function(t) {
        var e, i;
        !t && this._tooltipHandlersAdded || (e = t ? "off" : "on", i = { remove: this.closeTooltip, move: this._moveTooltip }, this._tooltip.options.permanent ? i.add = this._openTooltip : (i.mouseover = this._openTooltip, i.mouseout = this.closeTooltip, i.click = this._openTooltip, this._map ? this._addFocusListeners() : i.add = this._addFocusListeners), this._tooltip.options.sticky && (i.mousemove = this._moveTooltip), this[e](i), this._tooltipHandlersAdded = !t);
      }, openTooltip: function(t) {
        return this._tooltip && (this instanceof ge || (this._tooltip._source = this), this._tooltip._prepareOpen(t) && (this._tooltip.openOn(this._map), this.getElement ? this._setAriaDescribedByOnLayer(this) : this.eachLayer && this.eachLayer(this._setAriaDescribedByOnLayer, this))), this;
      }, closeTooltip: function() {
        if (this._tooltip) return this._tooltip.close();
      }, toggleTooltip: function() {
        return this._tooltip && this._tooltip.toggle(this), this;
      }, isTooltipOpen: function() {
        return this._tooltip.isOpen();
      }, setTooltipContent: function(t) {
        return this._tooltip && this._tooltip.setContent(t), this;
      }, getTooltip: function() {
        return this._tooltip;
      }, _addFocusListeners: function() {
        this.getElement ? this._addFocusListenersOnLayer(this) : this.eachLayer && this.eachLayer(this._addFocusListenersOnLayer, this);
      }, _addFocusListenersOnLayer: function(t) {
        var e = typeof t.getElement == "function" && t.getElement();
        e && (W(e, "focus", function() {
          this._tooltip._source = t, this.openTooltip();
        }, this), W(e, "blur", this.closeTooltip, this));
      }, _setAriaDescribedByOnLayer: function(t) {
        t = typeof t.getElement == "function" && t.getElement(), t && t.setAttribute("aria-describedby", this._tooltip._container.id);
      }, _openTooltip: function(t) {
        var e;
        this._tooltip && this._map && (this._map.dragging && this._map.dragging.moving() && !this._openOnceFlag ? (this._openOnceFlag = !0, (e = this)._map.once("moveend", function() {
          e._openOnceFlag = !1, e._openTooltip(t);
        })) : (this._tooltip._source = t.layer || t.target, this.openTooltip(this._tooltip.options.sticky ? t.latlng : void 0)));
      }, _moveTooltip: function(t) {
        var e = t.latlng;
        this._tooltip.options.sticky && t.originalEvent && (t = this._map.mouseEventToContainerPoint(t.originalEvent), t = this._map.containerPointToLayerPoint(t), e = this._map.layerPointToLatLng(t)), this._tooltip.setLatLng(e);
      } }), qe.extend({ options: { iconSize: [12, 12], html: !1, bgPos: null, className: "leaflet-div-icon" }, createIcon: function(e) {
        var e = e && e.tagName === "DIV" ? e : document.createElement("div"), i = this.options;
        return i.html instanceof Element ? (Ei(e), e.appendChild(i.html)) : e.innerHTML = i.html !== !1 ? i.html : "", i.bgPos && (i = k(i.bgPos), e.style.backgroundPosition = -i.x + "px " + -i.y + "px"), this._setIconStyles(e, "icon"), e;
      }, createShadow: function() {
        return null;
      } }));
      qe.Default = pi;
      var gi = Ot.extend({ options: { tileSize: 256, opacity: 1, updateWhenIdle: C.mobile, updateWhenZooming: !0, updateInterval: 200, zIndex: 1, bounds: null, minZoom: 0, maxZoom: void 0, maxNativeZoom: void 0, minNativeZoom: void 0, noWrap: !1, pane: "tilePane", className: "", keepBuffer: 2 }, initialize: function(t) {
        it(this, t);
      }, onAdd: function() {
        this._initContainer(), this._levels = {}, this._tiles = {}, this._resetView();
      }, beforeAdd: function(t) {
        t._addZoomLimit(this);
      }, onRemove: function(t) {
        this._removeAllTiles(), ct(this._container), t._removeZoomLimit(this), this._container = null, this._tileZoom = void 0;
      }, bringToFront: function() {
        return this._map && (Ve(this._container), this._setAutoZIndex(Math.max)), this;
      }, bringToBack: function() {
        return this._map && (je(this._container), this._setAutoZIndex(Math.min)), this;
      }, getContainer: function() {
        return this._container;
      }, setOpacity: function(t) {
        return this.options.opacity = t, this._updateOpacity(), this;
      }, setZIndex: function(t) {
        return this.options.zIndex = t, this._updateZIndex(), this;
      }, isLoading: function() {
        return this._loading;
      }, redraw: function() {
        var t;
        return this._map && (this._removeAllTiles(), (t = this._clampZoom(this._map.getZoom())) !== this._tileZoom && (this._tileZoom = t, this._updateLevels()), this._update()), this;
      }, getEvents: function() {
        var t = { viewprereset: this._invalidateAll, viewreset: this._resetView, zoom: this._resetView, moveend: this._onMoveEnd };
        return this.options.updateWhenIdle || (this._onMove || (this._onMove = st(this._onMoveEnd, this.options.updateInterval, this)), t.move = this._onMove), this._zoomAnimated && (t.zoomanim = this._animateZoom), t;
      }, createTile: function() {
        return document.createElement("div");
      }, getTileSize: function() {
        var t = this.options.tileSize;
        return t instanceof M ? t : new M(t, t);
      }, _updateZIndex: function() {
        this._container && this.options.zIndex !== void 0 && this.options.zIndex !== null && (this._container.style.zIndex = this.options.zIndex);
      }, _setAutoZIndex: function(t) {
        for (var e, i = this.getPane().children, n = -t(-1 / 0, 1 / 0), r = 0, h = i.length; r < h; r++) e = i[r].style.zIndex, i[r] !== this._container && e && (n = t(n, +e));
        isFinite(n) && (this.options.zIndex = n + t(-1, 1), this._updateZIndex());
      }, _updateOpacity: function() {
        if (this._map && !C.ielt9) {
          jt(this._container, this.options.opacity);
          var t, e = +/* @__PURE__ */ new Date(), i = !1, n = !1;
          for (t in this._tiles) {
            var r, h = this._tiles[t];
            h.current && h.loaded && (r = Math.min(1, (e - h.loaded) / 200), jt(h.el, r), r < 1 ? i = !0 : (h.active ? n = !0 : this._onOpaqueTile(h), h.active = !0));
          }
          n && !this._noPrune && this._pruneTiles(), i && (S(this._fadeFrame), this._fadeFrame = J(this._updateOpacity, this));
        }
      }, _onOpaqueTile: et, _initContainer: function() {
        this._container || (this._container = q("div", "leaflet-layer " + (this.options.className || "")), this._updateZIndex(), this.options.opacity < 1 && this._updateOpacity(), this.getPane().appendChild(this._container));
      }, _updateLevels: function() {
        var t = this._tileZoom, e = this.options.maxZoom;
        if (t !== void 0) {
          for (var i in this._levels) i = Number(i), this._levels[i].el.children.length || i === t ? (this._levels[i].el.style.zIndex = e - Math.abs(t - i), this._onUpdateLevel(i)) : (ct(this._levels[i].el), this._removeTilesAtZoom(i), this._onRemoveLevel(i), delete this._levels[i]);
          var n = this._levels[t], r = this._map;
          return n || ((n = this._levels[t] = {}).el = q("div", "leaflet-tile-container leaflet-zoom-animated", this._container), n.el.style.zIndex = e, n.origin = r.project(r.unproject(r.getPixelOrigin()), t).round(), n.zoom = t, this._setZoomTransform(n, r.getCenter(), r.getZoom()), et(n.el.offsetWidth), this._onCreateLevel(n)), this._level = n;
        }
      }, _onUpdateLevel: et, _onRemoveLevel: et, _onCreateLevel: et, _pruneTiles: function() {
        if (this._map) {
          var t, e, i, n = this._map.getZoom();
          if (n > this.options.maxZoom || n < this.options.minZoom) this._removeAllTiles();
          else {
            for (t in this._tiles) (i = this._tiles[t]).retain = i.current;
            for (t in this._tiles) (i = this._tiles[t]).current && !i.active && (e = i.coords, this._retainParent(e.x, e.y, e.z, e.z - 5) || this._retainChildren(e.x, e.y, e.z, e.z + 2));
            for (t in this._tiles) this._tiles[t].retain || this._removeTile(t);
          }
        }
      }, _removeTilesAtZoom: function(t) {
        for (var e in this._tiles) this._tiles[e].coords.z === t && this._removeTile(e);
      }, _removeAllTiles: function() {
        for (var t in this._tiles) this._removeTile(t);
      }, _invalidateAll: function() {
        for (var t in this._levels) ct(this._levels[t].el), this._onRemoveLevel(Number(t)), delete this._levels[t];
        this._removeAllTiles(), this._tileZoom = void 0;
      }, _retainParent: function(r, h, c, n) {
        var r = Math.floor(r / 2), h = Math.floor(h / 2), c = c - 1, l = new M(+r, +h), l = (l.z = c, this._tileCoordsToKey(l)), l = this._tiles[l];
        return l && l.active ? l.retain = !0 : (l && l.loaded && (l.retain = !0), n < c && this._retainParent(r, h, c, n));
      }, _retainChildren: function(t, e, i, n) {
        for (var r = 2 * t; r < 2 * t + 2; r++) for (var h = 2 * e; h < 2 * e + 2; h++) {
          var c = new M(r, h), c = (c.z = i + 1, this._tileCoordsToKey(c)), c = this._tiles[c];
          c && c.active ? c.retain = !0 : (c && c.loaded && (c.retain = !0), i + 1 < n && this._retainChildren(r, h, i + 1, n));
        }
      }, _resetView: function(t) {
        t = t && (t.pinch || t.flyTo), this._setView(this._map.getCenter(), this._map.getZoom(), t, t);
      }, _animateZoom: function(t) {
        this._setView(t.center, t.zoom, !0, t.noUpdate);
      }, _clampZoom: function(t) {
        var e = this.options;
        return e.minNativeZoom !== void 0 && t < e.minNativeZoom ? e.minNativeZoom : e.maxNativeZoom !== void 0 && e.maxNativeZoom < t ? e.maxNativeZoom : t;
      }, _setView: function(t, e, i, n) {
        var r = Math.round(e), r = this.options.maxZoom !== void 0 && r > this.options.maxZoom || this.options.minZoom !== void 0 && r < this.options.minZoom ? void 0 : this._clampZoom(r), h = this.options.updateWhenZooming && r !== this._tileZoom;
        n && !h || (this._tileZoom = r, this._abortLoading && this._abortLoading(), this._updateLevels(), this._resetGrid(), r !== void 0 && this._update(t), i || this._pruneTiles(), this._noPrune = !!i), this._setZoomTransforms(t, e);
      }, _setZoomTransforms: function(t, e) {
        for (var i in this._levels) this._setZoomTransform(this._levels[i], t, e);
      }, _setZoomTransform: function(t, r, i) {
        var n = this._map.getZoomScale(i, t.zoom), r = t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(r, i)).round();
        C.any3d ? Ne(t.el, r, n) : yt(t.el, r);
      }, _resetGrid: function() {
        var t = this._map, e = t.options.crs, i = this._tileSize = this.getTileSize(), n = this._tileZoom, r = this._map.getPixelWorldBounds(this._tileZoom);
        r && (this._globalTileRange = this._pxBoundsToTileRange(r)), this._wrapX = e.wrapLng && !this.options.noWrap && [Math.floor(t.project([0, e.wrapLng[0]], n).x / i.x), Math.ceil(t.project([0, e.wrapLng[1]], n).x / i.y)], this._wrapY = e.wrapLat && !this.options.noWrap && [Math.floor(t.project([e.wrapLat[0], 0], n).y / i.x), Math.ceil(t.project([e.wrapLat[1], 0], n).y / i.y)];
      }, _onMoveEnd: function() {
        this._map && !this._map._animatingZoom && this._update();
      }, _getTiledPixelBounds: function(i) {
        var n = this._map, e = n._animatingZoom ? Math.max(n._animateToZoom, n.getZoom()) : n.getZoom(), e = n.getZoomScale(e, this._tileZoom), i = n.project(i, this._tileZoom).floor(), n = n.getSize().divideBy(2 * e);
        return new tt(i.subtract(n), i.add(n));
      }, _update: function(t) {
        var e = this._map;
        if (e) {
          var i = this._clampZoom(e.getZoom());
          if (t === void 0 && (t = e.getCenter()), this._tileZoom !== void 0) {
            var n, e = this._getTiledPixelBounds(t), r = this._pxBoundsToTileRange(e), h = r.getCenter(), c = [], e = this.options.keepBuffer, l = new tt(r.getBottomLeft().subtract([e, -e]), r.getTopRight().add([e, -e]));
            if (!(isFinite(r.min.x) && isFinite(r.min.y) && isFinite(r.max.x) && isFinite(r.max.y))) throw new Error("Attempted to load an infinite number of tiles");
            for (n in this._tiles) {
              var p = this._tiles[n].coords;
              p.z === this._tileZoom && l.contains(new M(p.x, p.y)) || (this._tiles[n].current = !1);
            }
            if (1 < Math.abs(i - this._tileZoom)) this._setView(t, i);
            else {
              for (var b = r.min.y; b <= r.max.y; b++) for (var B = r.min.x; B <= r.max.x; B++) {
                var G, K = new M(B, b);
                K.z = this._tileZoom, this._isValidTile(K) && ((G = this._tiles[this._tileCoordsToKey(K)]) ? G.current = !0 : c.push(K));
              }
              if (c.sort(function(Pt, Vt) {
                return Pt.distanceTo(h) - Vt.distanceTo(h);
              }), c.length !== 0) {
                this._loading || (this._loading = !0, this.fire("loading"));
                for (var At = document.createDocumentFragment(), B = 0; B < c.length; B++) this._addTile(c[B], At);
                this._level.el.appendChild(At);
              }
            }
          }
        }
      }, _isValidTile: function(t) {
        var e = this._map.options.crs;
        if (!e.infinite) {
          var i = this._globalTileRange;
          if (!e.wrapLng && (t.x < i.min.x || t.x > i.max.x) || !e.wrapLat && (t.y < i.min.y || t.y > i.max.y)) return !1;
        }
        return !this.options.bounds || (e = this._tileCoordsToBounds(t), nt(this.options.bounds).overlaps(e));
      }, _keyToBounds: function(t) {
        return this._tileCoordsToBounds(this._keyToTileCoords(t));
      }, _tileCoordsToNwSe: function(t) {
        var e = this._map, n = this.getTileSize(), i = t.scaleBy(n), n = i.add(n);
        return [e.unproject(i, t.z), e.unproject(n, t.z)];
      }, _tileCoordsToBounds: function(t) {
        return t = this._tileCoordsToNwSe(t), t = new Z(t[0], t[1]), t = this.options.noWrap ? t : this._map.wrapLatLngBounds(t);
      }, _tileCoordsToKey: function(t) {
        return t.x + ":" + t.y + ":" + t.z;
      }, _keyToTileCoords: function(e) {
        var e = e.split(":"), i = new M(+e[0], +e[1]);
        return i.z = +e[2], i;
      }, _removeTile: function(t) {
        var e = this._tiles[t];
        e && (ct(e.el), delete this._tiles[t], this.fire("tileunload", { tile: e.el, coords: this._keyToTileCoords(t) }));
      }, _initTile: function(t) {
        R(t, "leaflet-tile");
        var e = this.getTileSize();
        t.style.width = e.x + "px", t.style.height = e.y + "px", t.onselectstart = et, t.onmousemove = et, C.ielt9 && this.options.opacity < 1 && jt(t, this.options.opacity);
      }, _addTile: function(t, e) {
        var i = this._getTilePos(t), n = this._tileCoordsToKey(t), r = this.createTile(this._wrapCoords(t), x(this._tileReady, this, t));
        this._initTile(r), this.createTile.length < 2 && J(x(this._tileReady, this, t, null, r)), yt(r, i), this._tiles[n] = { el: r, coords: t, current: !0 }, e.appendChild(r), this.fire("tileloadstart", { tile: r, coords: t });
      }, _tileReady: function(t, e, i) {
        e && this.fire("tileerror", { error: e, tile: i, coords: t });
        var n = this._tileCoordsToKey(t);
        (i = this._tiles[n]) && (i.loaded = +/* @__PURE__ */ new Date(), this._map._fadeAnimated ? (jt(i.el, 0), S(this._fadeFrame), this._fadeFrame = J(this._updateOpacity, this)) : (i.active = !0, this._pruneTiles()), e || (R(i.el, "leaflet-tile-loaded"), this.fire("tileload", { tile: i.el, coords: t })), this._noTilesToLoad() && (this._loading = !1, this.fire("load"), C.ielt9 || !this._map._fadeAnimated ? J(this._pruneTiles, this) : setTimeout(x(this._pruneTiles, this), 250)));
      }, _getTilePos: function(t) {
        return t.scaleBy(this.getTileSize()).subtract(this._level.origin);
      }, _wrapCoords: function(t) {
        var e = new M(this._wrapX ? vt(t.x, this._wrapX) : t.x, this._wrapY ? vt(t.y, this._wrapY) : t.y);
        return e.z = t.z, e;
      }, _pxBoundsToTileRange: function(t) {
        var e = this.getTileSize();
        return new tt(t.min.unscaleBy(e).floor(), t.max.unscaleBy(e).ceil().subtract([1, 1]));
      }, _noTilesToLoad: function() {
        for (var t in this._tiles) if (!this._tiles[t].loaded) return !1;
        return !0;
      } }), ei = gi.extend({ options: { minZoom: 0, maxZoom: 18, subdomains: "abc", errorTileUrl: "", zoomOffset: 0, tms: !1, zoomReverse: !1, detectRetina: !1, crossOrigin: !1, referrerPolicy: !1 }, initialize: function(t, e) {
        this._url = t, (e = it(this, e)).detectRetina && C.retina && 0 < e.maxZoom ? (e.tileSize = Math.floor(e.tileSize / 2), e.zoomReverse ? (e.zoomOffset--, e.minZoom = Math.min(e.maxZoom, e.minZoom + 1)) : (e.zoomOffset++, e.maxZoom = Math.max(e.minZoom, e.maxZoom - 1)), e.minZoom = Math.max(0, e.minZoom)) : e.zoomReverse ? e.minZoom = Math.min(e.maxZoom, e.minZoom) : e.maxZoom = Math.max(e.minZoom, e.maxZoom), typeof e.subdomains == "string" && (e.subdomains = e.subdomains.split("")), this.on("tileunload", this._onTileRemove);
      }, setUrl: function(t, e) {
        return this._url === t && e === void 0 && (e = !0), this._url = t, e || this.redraw(), this;
      }, createTile: function(t, e) {
        var i = document.createElement("img");
        return W(i, "load", x(this._tileOnLoad, this, e, i)), W(i, "error", x(this._tileOnError, this, e, i)), !this.options.crossOrigin && this.options.crossOrigin !== "" || (i.crossOrigin = this.options.crossOrigin === !0 ? "" : this.options.crossOrigin), typeof this.options.referrerPolicy == "string" && (i.referrerPolicy = this.options.referrerPolicy), i.alt = "", i.src = this.getTileUrl(t), i;
      }, getTileUrl: function(t) {
        var e = { r: C.retina ? "@2x" : "", s: this._getSubdomain(t), x: t.x, y: t.y, z: this._getZoomForUrl() };
        return this._map && !this._map.options.crs.infinite && (t = this._globalTileRange.max.y - t.y, this.options.tms && (e.y = t), e["-y"] = t), Fe(this._url, A(e, this.options));
      }, _tileOnLoad: function(t, e) {
        C.ielt9 ? setTimeout(x(t, this, null, e), 0) : t(null, e);
      }, _tileOnError: function(t, e, i) {
        var n = this.options.errorTileUrl;
        n && e.getAttribute("src") !== n && (e.src = n), t(i, e);
      }, _onTileRemove: function(t) {
        t.tile.onload = null;
      }, _getZoomForUrl: function() {
        var t = this._tileZoom, e = this.options.maxZoom;
        return (t = this.options.zoomReverse ? e - t : t) + this.options.zoomOffset;
      }, _getSubdomain: function(t) {
        return t = Math.abs(t.x + t.y) % this.options.subdomains.length, this.options.subdomains[t];
      }, _abortLoading: function() {
        var t, e, i;
        for (t in this._tiles) this._tiles[t].coords.z !== this._tileZoom && ((i = this._tiles[t].el).onload = et, i.onerror = et, i.complete || (i.src = Ht, e = this._tiles[t].coords, ct(i), delete this._tiles[t], this.fire("tileabort", { tile: i, coords: e })));
      }, _removeTile: function(t) {
        var e = this._tiles[t];
        if (e) return e.el.setAttribute("src", Ht), gi.prototype._removeTile.call(this, t);
      }, _tileReady: function(t, e, i) {
        if (this._map && (!i || i.getAttribute("src") !== Ht)) return gi.prototype._tileReady.call(this, t, e, i);
      } });
      function fo(t, e) {
        return new ei(t, e);
      }
      var mo = ei.extend({ defaultWmsParams: { service: "WMS", request: "GetMap", layers: "", styles: "", format: "image/jpeg", transparent: !1, version: "1.1.1" }, options: { crs: null, uppercase: !1 }, initialize: function(r, e) {
        this._url = r;
        var i, n = A({}, this.defaultWmsParams);
        for (i in e) i in this.options || (n[i] = e[i]);
        var r = (e = it(this, e)).detectRetina && C.retina ? 2 : 1, h = this.getTileSize();
        n.width = h.x * r, n.height = h.y * r, this.wmsParams = n;
      }, onAdd: function(t) {
        this._crs = this.options.crs || t.options.crs, this._wmsVersion = parseFloat(this.wmsParams.version);
        var e = 1.3 <= this._wmsVersion ? "crs" : "srs";
        this.wmsParams[e] = this._crs.code, ei.prototype.onAdd.call(this, t);
      }, getTileUrl: function(t) {
        var e = this._tileCoordsToNwSe(t), i = this._crs, i = dt(i.project(e[0]), i.project(e[1])), e = i.min, i = i.max, e = (1.3 <= this._wmsVersion && this._crs === ro ? [e.y, e.x, i.y, i.x] : [e.x, e.y, i.x, i.y]).join(","), i = ei.prototype.getTileUrl.call(this, t);
        return i + Ie(this.wmsParams, i, this.options.uppercase) + (this.options.uppercase ? "&BBOX=" : "&bbox=") + e;
      }, setParams: function(t, e) {
        return A(this.wmsParams, t), e || this.redraw(), this;
      } });
      ei.WMS = mo, fo.wms = function(t, e) {
        return new mo(t, e);
      };
      var ve = Ot.extend({ options: { padding: 0.1 }, initialize: function(t) {
        it(this, t), E(this), this._layers = this._layers || {};
      }, onAdd: function() {
        this._container || (this._initContainer(), R(this._container, "leaflet-zoom-animated")), this.getPane().appendChild(this._container), this._update(), this.on("update", this._updatePaths, this);
      }, onRemove: function() {
        this.off("update", this._updatePaths, this), this._destroyContainer();
      }, getEvents: function() {
        var t = { viewreset: this._reset, zoom: this._onZoom, moveend: this._update, zoomend: this._onZoomEnd };
        return this._zoomAnimated && (t.zoomanim = this._onAnimZoom), t;
      }, _onAnimZoom: function(t) {
        this._updateTransform(t.center, t.zoom);
      }, _onZoom: function() {
        this._updateTransform(this._map.getCenter(), this._map.getZoom());
      }, _updateTransform: function(t, e) {
        var i = this._map.getZoomScale(e, this._zoom), r = this._map.getSize().multiplyBy(0.5 + this.options.padding), n = this._map.project(this._center, e), r = r.multiplyBy(-i).add(n).subtract(this._map._getNewPixelOrigin(t, e));
        C.any3d ? Ne(this._container, r, i) : yt(this._container, r);
      }, _reset: function() {
        for (var t in this._update(), this._updateTransform(this._center, this._zoom), this._layers) this._layers[t]._reset();
      }, _onZoomEnd: function() {
        for (var t in this._layers) this._layers[t]._project();
      }, _updatePaths: function() {
        for (var t in this._layers) this._layers[t]._update();
      }, _update: function() {
        var t = this.options.padding, e = this._map.getSize(), i = this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();
        this._bounds = new tt(i, i.add(e.multiplyBy(1 + 2 * t)).round()), this._center = this._map.getCenter(), this._zoom = this._map.getZoom();
      } }), po = ve.extend({ options: { tolerance: 0 }, getEvents: function() {
        var t = ve.prototype.getEvents.call(this);
        return t.viewprereset = this._onViewPreReset, t;
      }, _onViewPreReset: function() {
        this._postponeUpdatePaths = !0;
      }, onAdd: function() {
        ve.prototype.onAdd.call(this), this._draw();
      }, _initContainer: function() {
        var t = this._container = document.createElement("canvas");
        W(t, "mousemove", this._onMouseMove, this), W(t, "click dblclick mousedown mouseup contextmenu", this._onClick, this), W(t, "mouseout", this._handleMouseOut, this), t._leaflet_disable_events = !0, this._ctx = t.getContext("2d");
      }, _destroyContainer: function() {
        S(this._redrawRequest), delete this._ctx, ct(this._container), rt(this._container), delete this._container;
      }, _updatePaths: function() {
        if (!this._postponeUpdatePaths) {
          for (var t in this._redrawBounds = null, this._layers) this._layers[t]._update();
          this._redraw();
        }
      }, _update: function() {
        var t, e, i, n;
        this._map._animatingZoom && this._bounds || (ve.prototype._update.call(this), t = this._bounds, e = this._container, i = t.getSize(), n = C.retina ? 2 : 1, yt(e, t.min), e.width = n * i.x, e.height = n * i.y, e.style.width = i.x + "px", e.style.height = i.y + "px", C.retina && this._ctx.scale(2, 2), this._ctx.translate(-t.min.x, -t.min.y), this.fire("update"));
      }, _reset: function() {
        ve.prototype._reset.call(this), this._postponeUpdatePaths && (this._postponeUpdatePaths = !1, this._updatePaths());
      }, _initPath: function(t) {
        this._updateDashArray(t), t = (this._layers[E(t)] = t)._order = { layer: t, prev: this._drawLast, next: null }, this._drawLast && (this._drawLast.next = t), this._drawLast = t, this._drawFirst = this._drawFirst || this._drawLast;
      }, _addPath: function(t) {
        this._requestRedraw(t);
      }, _removePath: function(t) {
        var i = t._order, e = i.next, i = i.prev;
        e ? e.prev = i : this._drawLast = i, i ? i.next = e : this._drawFirst = e, delete t._order, delete this._layers[E(t)], this._requestRedraw(t);
      }, _updatePath: function(t) {
        this._extendRedrawBounds(t), t._project(), t._update(), this._requestRedraw(t);
      }, _updateStyle: function(t) {
        this._updateDashArray(t), this._requestRedraw(t);
      }, _updateDashArray: function(t) {
        if (typeof t.options.dashArray == "string") {
          for (var e, i = t.options.dashArray.split(/[, ]+/), n = [], r = 0; r < i.length; r++) {
            if (e = Number(i[r]), isNaN(e)) return;
            n.push(e);
          }
          t.options._dashArray = n;
        } else t.options._dashArray = t.options.dashArray;
      }, _requestRedraw: function(t) {
        this._map && (this._extendRedrawBounds(t), this._redrawRequest = this._redrawRequest || J(this._redraw, this));
      }, _extendRedrawBounds: function(t) {
        var e;
        t._pxBounds && (e = (t.options.weight || 0) + 1, this._redrawBounds = this._redrawBounds || new tt(), this._redrawBounds.extend(t._pxBounds.min.subtract([e, e])), this._redrawBounds.extend(t._pxBounds.max.add([e, e])));
      }, _redraw: function() {
        this._redrawRequest = null, this._redrawBounds && (this._redrawBounds.min._floor(), this._redrawBounds.max._ceil()), this._clear(), this._draw(), this._redrawBounds = null;
      }, _clear: function() {
        var t, e = this._redrawBounds;
        e ? (t = e.getSize(), this._ctx.clearRect(e.min.x, e.min.y, t.x, t.y)) : (this._ctx.save(), this._ctx.setTransform(1, 0, 0, 1, 0, 0), this._ctx.clearRect(0, 0, this._container.width, this._container.height), this._ctx.restore());
      }, _draw: function() {
        var t, e, i = this._redrawBounds;
        this._ctx.save(), i && (e = i.getSize(), this._ctx.beginPath(), this._ctx.rect(i.min.x, i.min.y, e.x, e.y), this._ctx.clip()), this._drawing = !0;
        for (var n = this._drawFirst; n; n = n.next) t = n.layer, (!i || t._pxBounds && t._pxBounds.intersects(i)) && t._updatePath();
        this._drawing = !1, this._ctx.restore();
      }, _updatePoly: function(t, e) {
        if (this._drawing) {
          var i, n, r, h, c = t._parts, l = c.length, p = this._ctx;
          if (l) {
            for (p.beginPath(), i = 0; i < l; i++) {
              for (n = 0, r = c[i].length; n < r; n++) h = c[i][n], p[n ? "lineTo" : "moveTo"](h.x, h.y);
              e && p.closePath();
            }
            this._fillStroke(p, t);
          }
        }
      }, _updateCircle: function(t) {
        var e, i, n, r;
        this._drawing && !t._empty() && (e = t._point, i = this._ctx, n = Math.max(Math.round(t._radius), 1), (r = (Math.max(Math.round(t._radiusY), 1) || n) / n) != 1 && (i.save(), i.scale(1, r)), i.beginPath(), i.arc(e.x, e.y / r, n, 0, 2 * Math.PI, !1), r != 1 && i.restore(), this._fillStroke(i, t));
      }, _fillStroke: function(t, e) {
        var i = e.options;
        i.fill && (t.globalAlpha = i.fillOpacity, t.fillStyle = i.fillColor || i.color, t.fill(i.fillRule || "evenodd")), i.stroke && i.weight !== 0 && (t.setLineDash && t.setLineDash(e.options && e.options._dashArray || []), t.globalAlpha = i.opacity, t.lineWidth = i.weight, t.strokeStyle = i.color, t.lineCap = i.lineCap, t.lineJoin = i.lineJoin, t.stroke());
      }, _onClick: function(t) {
        for (var e, i, n = this._map.mouseEventToLayerPoint(t), r = this._drawFirst; r; r = r.next) (e = r.layer).options.interactive && e._containsPoint(n) && ((t.type === "click" || t.type === "preclick") && this._map._draggableMoved(e) || (i = e));
        this._fireEvent(!!i && [i], t);
      }, _onMouseMove: function(t) {
        var e;
        !this._map || this._map.dragging.moving() || this._map._animatingZoom || (e = this._map.mouseEventToLayerPoint(t), this._handleMouseHover(t, e));
      }, _handleMouseOut: function(t) {
        var e = this._hoveredLayer;
        e && (mt(this._container, "leaflet-interactive"), this._fireEvent([e], t, "mouseout"), this._hoveredLayer = null, this._mouseHoverThrottled = !1);
      }, _handleMouseHover: function(t, e) {
        if (!this._mouseHoverThrottled) {
          for (var i, n, r = this._drawFirst; r; r = r.next) (i = r.layer).options.interactive && i._containsPoint(e) && (n = i);
          n !== this._hoveredLayer && (this._handleMouseOut(t), n && (R(this._container, "leaflet-interactive"), this._fireEvent([n], t, "mouseover"), this._hoveredLayer = n)), this._fireEvent(!!this._hoveredLayer && [this._hoveredLayer], t), this._mouseHoverThrottled = !0, setTimeout(x(function() {
            this._mouseHoverThrottled = !1;
          }, this), 32);
        }
      }, _fireEvent: function(t, e, i) {
        this._map._fireDOMEvent(e, i || e.type, t);
      }, _bringToFront: function(t) {
        var e, i, n = t._order;
        n && (e = n.next, i = n.prev, e && ((e.prev = i) ? i.next = e : e && (this._drawFirst = e), n.prev = this._drawLast, (this._drawLast.next = n).next = null, this._drawLast = n, this._requestRedraw(t)));
      }, _bringToBack: function(t) {
        var e, i, n = t._order;
        n && (e = n.next, (i = n.prev) && ((i.next = e) ? e.prev = i : i && (this._drawLast = i), n.prev = null, n.next = this._drawFirst, this._drawFirst.prev = n, this._drawFirst = n, this._requestRedraw(t)));
      } });
      function go(t) {
        return C.canvas ? new po(t) : null;
      }
      var _i = (function() {
        try {
          return document.namespaces.add("lvml", "urn:schemas-microsoft-com:vml"), function(t) {
            return document.createElement("<lvml:" + t + ' class="lvml">');
          };
        } catch {
        }
        return function(t) {
          return document.createElement("<" + t + ' xmlns="urn:schemas-microsoft.com:vml" class="lvml">');
        };
      })(), yi = { _initContainer: function() {
        this._container = q("div", "leaflet-vml-container");
      }, _update: function() {
        this._map._animatingZoom || (ve.prototype._update.call(this), this.fire("update"));
      }, _initPath: function(t) {
        var e = t._container = _i("shape");
        R(e, "leaflet-vml-shape " + (this.options.className || "")), e.coordsize = "1 1", t._path = _i("path"), e.appendChild(t._path), this._updateStyle(t), this._layers[E(t)] = t;
      }, _addPath: function(t) {
        var e = t._container;
        this._container.appendChild(e), t.options.interactive && t.addInteractiveTarget(e);
      }, _removePath: function(t) {
        var e = t._container;
        ct(e), t.removeInteractiveTarget(e), delete this._layers[E(t)];
      }, _updateStyle: function(t) {
        var e = t._stroke, i = t._fill, n = t.options, r = t._container;
        r.stroked = !!n.stroke, r.filled = !!n.fill, n.stroke ? (e = e || (t._stroke = _i("stroke")), r.appendChild(e), e.weight = n.weight + "px", e.color = n.color, e.opacity = n.opacity, n.dashArray ? e.dashStyle = Bt(n.dashArray) ? n.dashArray.join(" ") : n.dashArray.replace(/( *, *)/g, " ") : e.dashStyle = "", e.endcap = n.lineCap.replace("butt", "flat"), e.joinstyle = n.lineJoin) : e && (r.removeChild(e), t._stroke = null), n.fill ? (i = i || (t._fill = _i("fill")), r.appendChild(i), i.color = n.fillColor || n.color, i.opacity = n.fillOpacity) : i && (r.removeChild(i), t._fill = null);
      }, _updateCircle: function(t) {
        var e = t._point.round(), i = Math.round(t._radius), n = Math.round(t._radiusY || i);
        this._setPath(t, t._empty() ? "M0 0" : "AL " + e.x + "," + e.y + " " + i + "," + n + " 0,23592600");
      }, _setPath: function(t, e) {
        t._path.v = e;
      }, _bringToFront: function(t) {
        Ve(t._container);
      }, _bringToBack: function(t) {
        je(t._container);
      } }, Ji = C.vml ? _i : ae, vi = ve.extend({ _initContainer: function() {
        this._container = Ji("svg"), this._container.setAttribute("pointer-events", "none"), this._rootGroup = Ji("g"), this._container.appendChild(this._rootGroup);
      }, _destroyContainer: function() {
        ct(this._container), rt(this._container), delete this._container, delete this._rootGroup, delete this._svgSize;
      }, _update: function() {
        var t, e, i;
        this._map._animatingZoom && this._bounds || (ve.prototype._update.call(this), e = (t = this._bounds).getSize(), i = this._container, this._svgSize && this._svgSize.equals(e) || (this._svgSize = e, i.setAttribute("width", e.x), i.setAttribute("height", e.y)), yt(i, t.min), i.setAttribute("viewBox", [t.min.x, t.min.y, e.x, e.y].join(" ")), this.fire("update"));
      }, _initPath: function(t) {
        var e = t._path = Ji("path");
        t.options.className && R(e, t.options.className), t.options.interactive && R(e, "leaflet-interactive"), this._updateStyle(t), this._layers[E(t)] = t;
      }, _addPath: function(t) {
        this._rootGroup || this._initContainer(), this._rootGroup.appendChild(t._path), t.addInteractiveTarget(t._path);
      }, _removePath: function(t) {
        ct(t._path), t.removeInteractiveTarget(t._path), delete this._layers[E(t)];
      }, _updatePath: function(t) {
        t._project(), t._update();
      }, _updateStyle: function(i) {
        var e = i._path, i = i.options;
        e && (i.stroke ? (e.setAttribute("stroke", i.color), e.setAttribute("stroke-opacity", i.opacity), e.setAttribute("stroke-width", i.weight), e.setAttribute("stroke-linecap", i.lineCap), e.setAttribute("stroke-linejoin", i.lineJoin), i.dashArray ? e.setAttribute("stroke-dasharray", i.dashArray) : e.removeAttribute("stroke-dasharray"), i.dashOffset ? e.setAttribute("stroke-dashoffset", i.dashOffset) : e.removeAttribute("stroke-dashoffset")) : e.setAttribute("stroke", "none"), i.fill ? (e.setAttribute("fill", i.fillColor || i.color), e.setAttribute("fill-opacity", i.fillOpacity), e.setAttribute("fill-rule", i.fillRule || "evenodd")) : e.setAttribute("fill", "none"));
      }, _updatePoly: function(t, e) {
        this._setPath(t, he(t._parts, e));
      }, _updateCircle: function(t) {
        var n = t._point, e = Math.max(Math.round(t._radius), 1), i = "a" + e + "," + (Math.max(Math.round(t._radiusY), 1) || e) + " 0 1,0 ", n = t._empty() ? "M0 0" : "M" + (n.x - e) + "," + n.y + i + 2 * e + ",0 " + i + 2 * -e + ",0 ";
        this._setPath(t, n);
      }, _setPath: function(t, e) {
        t._path.setAttribute("d", e);
      }, _bringToFront: function(t) {
        Ve(t._path);
      }, _bringToBack: function(t) {
        je(t._path);
      } });
      function _o(t) {
        return C.svg || C.vml ? new vi(t) : null;
      }
      C.vml && vi.include(yi), j.include({ getRenderer: function(t) {
        return t = (t = t.options.renderer || this._getPaneRenderer(t.options.pane) || this.options.renderer || this._renderer) || (this._renderer = this._createRenderer()), this.hasLayer(t) || this.addLayer(t), t;
      }, _getPaneRenderer: function(t) {
        var e;
        return t !== "overlayPane" && t !== void 0 && ((e = this._paneRenderers[t]) === void 0 && (e = this._createRenderer({ pane: t }), this._paneRenderers[t] = e), e);
      }, _createRenderer: function(t) {
        return this.options.preferCanvas && go(t) || _o(t);
      } });
      var yo = $e.extend({ initialize: function(t, e) {
        $e.prototype.initialize.call(this, this._boundsToLatLngs(t), e);
      }, setBounds: function(t) {
        return this.setLatLngs(this._boundsToLatLngs(t));
      }, _boundsToLatLngs: function(t) {
        return [(t = nt(t)).getSouthWest(), t.getNorthWest(), t.getNorthEast(), t.getSouthEast()];
      } });
      vi.create = Ji, vi.pointsToPath = he, ye.geometryToLayer = Wi, ye.coordsToLatLng = wn, ye.coordsToLatLngs = Gi, ye.latLngToCoords = In, ye.latLngsToCoords = Ki, ye.getFeature = ti, ye.asFeature = Ri, j.mergeOptions({ boxZoom: !0 });
      var xe = Jt.extend({ initialize: function(t) {
        this._map = t, this._container = t._container, this._pane = t._panes.overlayPane, this._resetStateTimeout = 0, t.on("unload", this._destroy, this);
      }, addHooks: function() {
        W(this._container, "mousedown", this._onMouseDown, this);
      }, removeHooks: function() {
        rt(this._container, "mousedown", this._onMouseDown, this);
      }, moved: function() {
        return this._moved;
      }, _destroy: function() {
        ct(this._pane), delete this._pane;
      }, _resetState: function() {
        this._resetStateTimeout = 0, this._moved = !1;
      }, _clearDeferredResetState: function() {
        this._resetStateTimeout !== 0 && (clearTimeout(this._resetStateTimeout), this._resetStateTimeout = 0);
      }, _onMouseDown: function(t) {
        if (!t.shiftKey || t.which !== 1 && t.button !== 1) return !1;
        this._clearDeferredResetState(), this._resetState(), Se(), hn(), this._startPoint = this._map.mouseEventToContainerPoint(t), W(document, { contextmenu: Ge, mousemove: this._onMouseMove, mouseup: this._onMouseUp, keydown: this._onKeyDown }, this);
      }, _onMouseMove: function(e) {
        this._moved || (this._moved = !0, this._box = q("div", "leaflet-zoom-box", this._container), R(this._container, "leaflet-crosshair"), this._map.fire("boxzoomstart")), this._point = this._map.mouseEventToContainerPoint(e);
        var e = new tt(this._point, this._startPoint), i = e.getSize();
        yt(this._box, e.min), this._box.style.width = i.x + "px", this._box.style.height = i.y + "px";
      }, _finish: function() {
        this._moved && (ct(this._box), mt(this._container, "leaflet-crosshair")), Ue(), An(), rt(document, { contextmenu: Ge, mousemove: this._onMouseMove, mouseup: this._onMouseUp, keydown: this._onKeyDown }, this);
      }, _onMouseUp: function(t) {
        t.which !== 1 && t.button !== 1 || (this._finish(), this._moved && (this._clearDeferredResetState(), this._resetStateTimeout = setTimeout(x(this._resetState, this), 0), t = new Z(this._map.containerPointToLatLng(this._startPoint), this._map.containerPointToLatLng(this._point)), this._map.fitBounds(t).fire("boxzoomend", { boxZoomBounds: t })));
      }, _onKeyDown: function(t) {
        t.keyCode === 27 && (this._finish(), this._clearDeferredResetState(), this._resetState());
      } }), Ui = (j.addInitHook("addHandler", "boxZoom", xe), j.mergeOptions({ doubleClickZoom: !0 }), Jt.extend({ addHooks: function() {
        this._map.on("dblclick", this._onDoubleClick, this);
      }, removeHooks: function() {
        this._map.off("dblclick", this._onDoubleClick, this);
      }, _onDoubleClick: function(t) {
        var e = this._map, n = e.getZoom(), i = e.options.zoomDelta, n = t.originalEvent.shiftKey ? n - i : n + i;
        e.options.doubleClickZoom === "center" ? e.setZoom(n) : e.setZoomAround(t.containerPoint, n);
      } })), Le = (j.addInitHook("addHandler", "doubleClickZoom", Ui), j.mergeOptions({ dragging: !0, inertia: !0, inertiaDeceleration: 3400, inertiaMaxSpeed: 1 / 0, easeLinearity: 0.2, worldCopyJump: !1, maxBoundsViscosity: 0 }), Jt.extend({ addHooks: function() {
        var t;
        this._draggable || (t = this._map, this._draggable = new Ee(t._mapPane, t._container), this._draggable.on({ dragstart: this._onDragStart, drag: this._onDrag, dragend: this._onDragEnd }, this), this._draggable.on("predrag", this._onPreDragLimit, this), t.options.worldCopyJump && (this._draggable.on("predrag", this._onPreDragWrap, this), t.on("zoomend", this._onZoomEnd, this), t.whenReady(this._onZoomEnd, this))), R(this._map._container, "leaflet-grab leaflet-touch-drag"), this._draggable.enable(), this._positions = [], this._times = [];
      }, removeHooks: function() {
        mt(this._map._container, "leaflet-grab"), mt(this._map._container, "leaflet-touch-drag"), this._draggable.disable();
      }, moved: function() {
        return this._draggable && this._draggable._moved;
      }, moving: function() {
        return this._draggable && this._draggable._moving;
      }, _onDragStart: function() {
        var t, e = this._map;
        e._stop(), this._map.options.maxBounds && this._map.options.maxBoundsViscosity ? (t = nt(this._map.options.maxBounds), this._offsetLimit = dt(this._map.latLngToContainerPoint(t.getNorthWest()).multiplyBy(-1), this._map.latLngToContainerPoint(t.getSouthEast()).multiplyBy(-1).add(this._map.getSize())), this._viscosity = Math.min(1, Math.max(0, this._map.options.maxBoundsViscosity))) : this._offsetLimit = null, e.fire("movestart").fire("dragstart"), e.options.inertia && (this._positions = [], this._times = []);
      }, _onDrag: function(t) {
        var e, i;
        this._map.options.inertia && (e = this._lastTime = +/* @__PURE__ */ new Date(), i = this._lastPos = this._draggable._absPos || this._draggable._newPos, this._positions.push(i), this._times.push(e), this._prunePositions(e)), this._map.fire("move", t).fire("drag", t);
      }, _prunePositions: function(t) {
        for (; 1 < this._positions.length && 50 < t - this._times[0]; ) this._positions.shift(), this._times.shift();
      }, _onZoomEnd: function() {
        var t = this._map.getSize().divideBy(2), e = this._map.latLngToLayerPoint([0, 0]);
        this._initialWorldOffset = e.subtract(t).x, this._worldWidth = this._map.getPixelWorldBounds().getSize().x;
      }, _viscousLimit: function(t, e) {
        return t - (t - e) * this._viscosity;
      }, _onPreDragLimit: function() {
        var t, e;
        this._viscosity && this._offsetLimit && (t = this._draggable._newPos.subtract(this._draggable._startPos), e = this._offsetLimit, t.x < e.min.x && (t.x = this._viscousLimit(t.x, e.min.x)), t.y < e.min.y && (t.y = this._viscousLimit(t.y, e.min.y)), t.x > e.max.x && (t.x = this._viscousLimit(t.x, e.max.x)), t.y > e.max.y && (t.y = this._viscousLimit(t.y, e.max.y)), this._draggable._newPos = this._draggable._startPos.add(t));
      }, _onPreDragWrap: function() {
        var r = this._worldWidth, t = Math.round(r / 2), e = this._initialWorldOffset, n = this._draggable._newPos.x, i = (n - t + e) % r + t - e, n = (n + t + e) % r - t - e, r = Math.abs(i + e) < Math.abs(n + e) ? i : n;
        this._draggable._absPos = this._draggable._newPos.clone(), this._draggable._newPos.x = r;
      }, _onDragEnd: function(t) {
        var e, i, n, r, h = this._map, c = h.options, l = !c.inertia || t.noInertia || this._times.length < 2;
        h.fire("dragend", t), !l && (this._prunePositions(+/* @__PURE__ */ new Date()), t = this._lastPos.subtract(this._positions[0]), l = (this._lastTime - this._times[0]) / 1e3, e = c.easeLinearity, l = (t = t.multiplyBy(e / l)).distanceTo([0, 0]), i = Math.min(c.inertiaMaxSpeed, l), t = t.multiplyBy(i / l), n = i / (c.inertiaDeceleration * e), (r = t.multiplyBy(-n / 2).round()).x || r.y) ? (r = h._limitOffset(r, h.options.maxBounds), J(function() {
          h.panBy(r, { duration: n, easeLinearity: e, noMoveStart: !0, animate: !0 });
        })) : h.fire("moveend");
      } })), Vi = (j.addInitHook("addHandler", "dragging", Le), j.mergeOptions({ keyboard: !0, keyboardPanDelta: 80 }), Jt.extend({ keyCodes: { left: [37], right: [39], down: [40], up: [38], zoomIn: [187, 107, 61, 171], zoomOut: [189, 109, 54, 173] }, initialize: function(t) {
        this._map = t, this._setPanDelta(t.options.keyboardPanDelta), this._setZoomDelta(t.options.zoomDelta);
      }, addHooks: function() {
        var t = this._map._container;
        t.tabIndex <= 0 && (t.tabIndex = "0"), W(t, { focus: this._onFocus, blur: this._onBlur, mousedown: this._onMouseDown }, this), this._map.on({ focus: this._addHooks, blur: this._removeHooks }, this);
      }, removeHooks: function() {
        this._removeHooks(), rt(this._map._container, { focus: this._onFocus, blur: this._onBlur, mousedown: this._onMouseDown }, this), this._map.off({ focus: this._addHooks, blur: this._removeHooks }, this);
      }, _onMouseDown: function() {
        var t, e, i;
        this._focused || (i = document.body, t = document.documentElement, e = i.scrollTop || t.scrollTop, i = i.scrollLeft || t.scrollLeft, this._map._container.focus(), window.scrollTo(i, e));
      }, _onFocus: function() {
        this._focused = !0, this._map.fire("focus");
      }, _onBlur: function() {
        this._focused = !1, this._map.fire("blur");
      }, _setPanDelta: function(t) {
        for (var e = this._panKeys = {}, i = this.keyCodes, n = 0, r = i.left.length; n < r; n++) e[i.left[n]] = [-1 * t, 0];
        for (n = 0, r = i.right.length; n < r; n++) e[i.right[n]] = [t, 0];
        for (n = 0, r = i.down.length; n < r; n++) e[i.down[n]] = [0, t];
        for (n = 0, r = i.up.length; n < r; n++) e[i.up[n]] = [0, -1 * t];
      }, _setZoomDelta: function(t) {
        for (var e = this._zoomKeys = {}, i = this.keyCodes, n = 0, r = i.zoomIn.length; n < r; n++) e[i.zoomIn[n]] = t;
        for (n = 0, r = i.zoomOut.length; n < r; n++) e[i.zoomOut[n]] = -t;
      }, _addHooks: function() {
        W(document, "keydown", this._onKeyDown, this);
      }, _removeHooks: function() {
        rt(document, "keydown", this._onKeyDown, this);
      }, _onKeyDown: function(t) {
        if (!(t.altKey || t.ctrlKey || t.metaKey)) {
          var e, i, n = t.keyCode, r = this._map;
          if (n in this._panKeys) r._panAnim && r._panAnim._inProgress || (i = this._panKeys[n], t.shiftKey && (i = k(i).multiplyBy(3)), r.options.maxBounds && (i = r._limitOffset(k(i), r.options.maxBounds)), r.options.worldCopyJump ? (e = r.wrapLatLng(r.unproject(r.project(r.getCenter()).add(i))), r.panTo(e)) : r.panBy(i));
          else if (n in this._zoomKeys) r.setZoom(r.getZoom() + (t.shiftKey ? 3 : 1) * this._zoomKeys[n]);
          else {
            if (n !== 27 || !r._popup || !r._popup.options.closeOnEscapeKey) return;
            r.closePopup();
          }
          Ge(t);
        }
      } })), ji = (j.addInitHook("addHandler", "keyboard", Vi), j.mergeOptions({ scrollWheelZoom: !0, wheelDebounceTime: 40, wheelPxPerZoomLevel: 60 }), Jt.extend({ addHooks: function() {
        W(this._map._container, "wheel", this._onWheelScroll, this), this._delta = 0;
      }, removeHooks: function() {
        rt(this._map._container, "wheel", this._onWheelScroll, this);
      }, _onWheelScroll: function(t) {
        var i = Jn(t), e = this._map.options.wheelDebounceTime, i = (this._delta += i, this._lastMousePos = this._map.mouseEventToContainerPoint(t), this._startTime || (this._startTime = +/* @__PURE__ */ new Date()), Math.max(e - (+/* @__PURE__ */ new Date() - this._startTime), 0));
        clearTimeout(this._timer), this._timer = setTimeout(x(this._performZoom, this), i), Ge(t);
      }, _performZoom: function() {
        var t = this._map, e = t.getZoom(), i = this._map.options.zoomSnap || 0, n = (t._stop(), this._delta / (4 * this._map.options.wheelPxPerZoomLevel)), n = 4 * Math.log(2 / (1 + Math.exp(-Math.abs(n)))) / Math.LN2, i = i ? Math.ceil(n / i) * i : n, n = t._limitZoom(e + (0 < this._delta ? i : -i)) - e;
        this._delta = 0, this._startTime = null, n && (t.options.scrollWheelZoom === "center" ? t.setZoom(e + n) : t.setZoomAround(this._lastMousePos, e + n));
      } })), xi = (j.addInitHook("addHandler", "scrollWheelZoom", ji), j.mergeOptions({ tapHold: C.touchNative && C.safari && C.mobile, tapTolerance: 15 }), Jt.extend({ addHooks: function() {
        W(this._map._container, "touchstart", this._onDown, this);
      }, removeHooks: function() {
        rt(this._map._container, "touchstart", this._onDown, this);
      }, _onDown: function(t) {
        var e;
        clearTimeout(this._holdTimeout), t.touches.length === 1 && (e = t.touches[0], this._startPos = this._newPos = new M(e.clientX, e.clientY), this._holdTimeout = setTimeout(x(function() {
          this._cancel(), this._isTapValid() && (W(document, "touchend", Dt), W(document, "touchend touchcancel", this._cancelClickPrevent), this._simulateEvent("contextmenu", e));
        }, this), 600), W(document, "touchend touchcancel contextmenu", this._cancel, this), W(document, "touchmove", this._onMove, this));
      }, _cancelClickPrevent: function t() {
        rt(document, "touchend", Dt), rt(document, "touchend touchcancel", t);
      }, _cancel: function() {
        clearTimeout(this._holdTimeout), rt(document, "touchend touchcancel contextmenu", this._cancel, this), rt(document, "touchmove", this._onMove, this);
      }, _onMove: function(t) {
        t = t.touches[0], this._newPos = new M(t.clientX, t.clientY);
      }, _isTapValid: function() {
        return this._newPos.distanceTo(this._startPos) <= this._map.options.tapTolerance;
      }, _simulateEvent: function(t, e) {
        t = new MouseEvent(t, { bubbles: !0, cancelable: !0, view: window, screenX: e.screenX, screenY: e.screenY, clientX: e.clientX, clientY: e.clientY }), t._simulated = !0, e.target.dispatchEvent(t);
      } })), bi = (j.addInitHook("addHandler", "tapHold", xi), j.mergeOptions({ touchZoom: C.touch, bounceAtZoomLimits: !0 }), Jt.extend({ addHooks: function() {
        R(this._map._container, "leaflet-touch-zoom"), W(this._map._container, "touchstart", this._onTouchStart, this);
      }, removeHooks: function() {
        mt(this._map._container, "leaflet-touch-zoom"), rt(this._map._container, "touchstart", this._onTouchStart, this);
      }, _onTouchStart: function(t) {
        var e, i, n = this._map;
        !t.touches || t.touches.length !== 2 || n._animatingZoom || this._zooming || (e = n.mouseEventToContainerPoint(t.touches[0]), i = n.mouseEventToContainerPoint(t.touches[1]), this._centerPoint = n.getSize()._divideBy(2), this._startLatLng = n.containerPointToLatLng(this._centerPoint), n.options.touchZoom !== "center" && (this._pinchStartLatLng = n.containerPointToLatLng(e.add(i)._divideBy(2))), this._startDist = e.distanceTo(i), this._startZoom = n.getZoom(), this._moved = !1, this._zooming = !0, n._stop(), W(document, "touchmove", this._onTouchMove, this), W(document, "touchend touchcancel", this._onTouchEnd, this), Dt(t));
      }, _onTouchMove: function(t) {
        if (t.touches && t.touches.length === 2 && this._zooming) {
          var e = this._map, i = e.mouseEventToContainerPoint(t.touches[0]), n = e.mouseEventToContainerPoint(t.touches[1]), r = i.distanceTo(n) / this._startDist;
          if (this._zoom = e.getScaleZoom(r, this._startZoom), !e.options.bounceAtZoomLimits && (this._zoom < e.getMinZoom() && r < 1 || this._zoom > e.getMaxZoom() && 1 < r) && (this._zoom = e._limitZoom(this._zoom)), e.options.touchZoom === "center") {
            if (this._center = this._startLatLng, r == 1) return;
          } else {
            if (i = i._add(n)._divideBy(2)._subtract(this._centerPoint), r == 1 && i.x === 0 && i.y === 0) return;
            this._center = e.unproject(e.project(this._pinchStartLatLng, this._zoom).subtract(i), this._zoom);
          }
          this._moved || (e._moveStart(!0, !1), this._moved = !0), S(this._animRequest), n = x(e._move, e, this._center, this._zoom, { pinch: !0, round: !1 }, void 0), this._animRequest = J(n, this, !0), Dt(t);
        }
      }, _onTouchEnd: function() {
        this._moved && this._zooming ? (this._zooming = !1, S(this._animRequest), rt(document, "touchmove", this._onTouchMove, this), rt(document, "touchend touchcancel", this._onTouchEnd, this), this._map.options.zoomAnimation ? this._map._animateZoom(this._center, this._map._limitZoom(this._zoom), !0, this._map.options.zoomSnap) : this._map._resetView(this._center, this._map._limitZoom(this._zoom))) : this._zooming = !1;
      } })), Bs = (j.addInitHook("addHandler", "touchZoom", bi), j.BoxZoom = xe, j.DoubleClickZoom = Ui, j.Drag = Le, j.Keyboard = Vi, j.ScrollWheelZoom = ji, j.TapHold = xi, j.TouchZoom = bi, a.Bounds = tt, a.Browser = C, a.CRS = U, a.Canvas = po, a.Circle = bn, a.CircleMarker = Qi, a.Class = Kt, a.Control = se, a.DivIcon = uo, a.DivOverlay = ue, a.DomEvent = gn, a.DomUtil = ee, a.Draggable = Ee, a.Evented = kt, a.FeatureGroup = ge, a.GeoJSON = ye, a.GridLayer = gi, a.Handler = Jt, a.Icon = qe, a.ImageOverlay = Yi, a.LatLng = Y, a.LatLngBounds = Z, a.Layer = Ot, a.LayerGroup = Xe, a.LineUtil = Mi, a.Map = j, a.Marker = Ni, a.Mixin = fi, a.Path = De, a.Point = M, a.PolyUtil = ki, a.Polygon = $e, a.Polyline = _e, a.Popup = zi, a.PosAnimation = Un, a.Projection = Zi, a.Rectangle = yo, a.Renderer = ve, a.SVG = vi, a.SVGOverlay = co, a.TileLayer = ei, a.Tooltip = Hi, a.Transformation = Rt, a.Util = Tt, a.VideoOverlay = lo, a.bind = x, a.bounds = dt, a.canvas = go, a.circle = function(t, e, i) {
        return new bn(t, e, i);
      }, a.circleMarker = function(t, e) {
        return new Qi(t, e);
      }, a.control = di, a.divIcon = function(t) {
        return new uo(t);
      }, a.extend = A, a.featureGroup = function(t, e) {
        return new ge(t, e);
      }, a.geoJSON = Ao, a.geoJson = Oi, a.gridLayer = function(t) {
        return new gi(t);
      }, a.icon = function(t) {
        return new qe(t);
      }, a.imageOverlay = function(t, e, i) {
        return new Yi(t, e, i);
      }, a.latLng = F, a.latLngBounds = nt, a.layerGroup = function(t, e) {
        return new Xe(t, e);
      }, a.map = function(t, e) {
        return new j(t, e);
      }, a.marker = function(t, e) {
        return new Ni(t, e);
      }, a.point = k, a.polygon = function(t, e) {
        return new $e(t, e);
      }, a.polyline = function(t, e) {
        return new _e(t, e);
      }, a.popup = function(t, e) {
        return new zi(t, e);
      }, a.rectangle = function(t, e) {
        return new yo(t, e);
      }, a.setOptions = it, a.stamp = E, a.svg = _o, a.svgOverlay = function(t, e, i) {
        return new co(t, e, i);
      }, a.tileLayer = fo, a.tooltip = function(t, e) {
        return new Hi(t, e);
      }, a.transformation = Ft, a.version = "1.9.4", a.videoOverlay = function(t, e, i) {
        return new lo(t, e, i);
      }, window.L);
      a.noConflict = function() {
        return window.L = Bs, this;
      }, window.L = a;
    });
  })(Ii, Ii.exports)), Ii.exports;
}
var js = Vs();
const at = /* @__PURE__ */ Yo(js), Xs = /* @__PURE__ */ new Map([
  [0, 65533],
  // C1 Unicode control character reference replacements
  [128, 8364],
  [130, 8218],
  [131, 402],
  [132, 8222],
  [133, 8230],
  [134, 8224],
  [135, 8225],
  [136, 710],
  [137, 8240],
  [138, 352],
  [139, 8249],
  [140, 338],
  [142, 381],
  [145, 8216],
  [146, 8217],
  [147, 8220],
  [148, 8221],
  [149, 8226],
  [150, 8211],
  [151, 8212],
  [152, 732],
  [153, 8482],
  [154, 353],
  [155, 8250],
  [156, 339],
  [158, 382],
  [159, 376]
]);
function qs(s) {
  return s >= 55296 && s <= 57343 || s > 1114111 ? 65533 : Xs.get(s) ?? s;
}
function zo(s) {
  const o = atob(s), a = o.length & -2, A = new Uint16Array(a / 2);
  for (let u = 0, _ = 0; u < a; u += 2) {
    const x = o.charCodeAt(u), Q = o.charCodeAt(u + 1);
    A[_++] = x | Q << 8;
  }
  return A;
}
const $s = /* @__PURE__ */ zo("QR08ALkAAgH6AYsDNQR2BO0EPgXZBQEGLAbdBxMISQrvCmQLfQurDKQNLw4fD4YPpA+6D/IPAAAAAAAAAAAAAAAAKhBMEY8TmxUWF2EYLBkxGuAa3RsJHDscWR8YIC8jSCSIJcMl6ie3Ku8rEC0CLjoupS7kLgAIRU1hYmNmZ2xtbm9wcnN0dVQAWgBeAGUAaQBzAHcAfgCBAIQAhwCSAJoAoACsALMAbABpAGcAO4DGAMZAUAA7gCYAJkBjAHUAdABlADuAwQDBQHIiZXZlAAJhAAFpeW0AcgByAGMAO4DCAMJAEGRyAADgNdgE3XIAYQB2AGUAO4DAAMBA8CFoYZFj4SFjcgBhZAAAoFMqAAFncIsAjgBvAG4ABGFmAADgNdg43fAlbHlGdW5jdGlvbgCgYSBpAG4AZwA7gMUAxUAAAWNzpACoAHIAAOA12Jzc6SFnbgCgVCJpAGwAZABlADuAwwDDQG0AbAA7gMQAxEAABGFjZWZvcnN1xQDYANoA7QDxAPYA+QD8AAABY3LJAM8AayNzbGFzaAAAoBYidgHTANUAAKDnKmUAZAAAoAYjeQARZIABY3J0AOAA5QDrAGEidXNlAACgNSLuI291bGxpcwCgLCFhAJJjcgAA4DXYBd1wAGYAAOA12Dnd5SF2ZdhiYwDyAOoAbSJwZXEAAKBOIgAHSE9hY2RlZmhpbG9yc3UXARoBHwE6AVIBVQFiAWQBZgGCAakB6QHtAfIBYwB5ACdkUABZADuAqQCpQIABY3B5ACUBKAE1AfUhdGUGYWmg0iJ0KGFsRGlmZmVyZW50aWFsRAAAoEUhbCJleXMAAKAtIQACYWVpb0EBRAFKAU0B8iFvbgxhZABpAGwAO4DHAMdAcgBjAAhhbiJpbnQAAKAwIm8AdAAKYQABZG5ZAV0BaSJsbGEAuGB0I2VyRG90ALdg8gA5AWkAp2NyImNsZQAAAkRNUFRwAXQBeQF9AW8AdAAAoJkiaSJudXMAAKCWIuwhdXMAoJUiaSJtZXMAAKCXIm8AAAFjc4cBlAFrKndpc2VDb250b3VySW50ZWdyYWwAAKAyImUjQ3VybHkAAAFEUZwBpAFvJXVibGVRdW90ZQAAoB0gdSJvdGUAAKAZIAACbG5wdbABtgHNAdgBbwBuAGWgNyIAoHQqgAFnaXQAvAHBAcUB8iJ1ZW50AKBhIm4AdAAAoC8i7yV1ckludGVncmFsAKAuIgABZnLRAdMBAKACIe8iZHVjdACgECJuLnRlckNsb2Nrd2lzZUNvbnRvdXJJbnRlZ3JhbAAAoDMi7yFzcwCgLypjAHIAAOA12J7ccABDoNMiYQBwAACgTSKABURKU1phY2VmaW9zAAsCEgIVAhgCGwIsAjQCOQI9AnMCfwNvoEUh9CJyYWhkAKARKWMAeQACZGMAeQAFZGMAeQAPZIABZ3JzACECJQIoAuchZXIAoCEgcgAAoKEhaAB2AACg5CoAAWF5MAIzAvIhb24OYRRkbAB0oAciYQCUY3IAAOA12AfdAAFhZkECawIAAWNtRQJnAvIjaXRpY2FsAAJBREdUUAJUAl8CYwJjInV0ZQC0YG8AdAFZAloC2WJiJGxlQWN1dGUA3WJyImF2ZQBgYGkibGRlANxi7yFuZACgxCJmJWVyZW50aWFsRAAAoEYhcAR9AgAAAAAAAIECjgIAABoDZgAA4DXYO91EoagAhQKJAm8AdAAAoNwgcSJ1YWwAAKBQIuIhbGUAA0NETFJVVpkCqAK1Au8C/wIRA28AbgB0AG8AdQByAEkAbgB0AGUAZwByAGEA7ADEAW8AdAKvAgAAAACwAqhgbiNBcnJvdwAAoNMhAAFlb7kC0AJmAHQAgAFBUlQAwQLGAs0CciJyb3cAAKDQIekkZ2h0QXJyb3cAoNQhZQDlACsCbgBnAAABTFLWAugC5SFmdAABQVLcAuECciJyb3cAAKD4J+kkZ2h0QXJyb3cAoPon6SRnaHRBcnJvdwCg+SdpImdodAAAAUFU9gL7AnIicm93AACg0iFlAGUAAKCoInAAQQIGAwAAAAALA3Iicm93AACg0SFvJHduQXJyb3cAAKDVIWUlcnRpY2FsQmFyAACgJSJuAAADQUJMUlRhJAM2AzoDWgNxA3oDciJyb3cAAKGTIUJVLAMwA2EAcgAAoBMpcCNBcnJvdwAAoPUhciJldmUAEWPlIWZ00gJDAwAASwMAAFIDaSVnaHRWZWN0b3IAAKBQKWUkZVZlY3RvcgAAoF4p5SJjdG9yQqC9IWEAcgAAoFYpaSJnaHQA1AFiAwAAaQNlJGVWZWN0b3IAAKBfKeUiY3RvckKgwSFhAHIAAKBXKWUAZQBBoKQiciJyb3cAAKCnIXIAcgBvAPcAtAIAAWN0gwOHA3IAAOA12J/c8iFvaxBhAAhOVGFjZGZnbG1vcHFzdHV4owOlA6kDsAO/A8IDxgPNA9ID8gP9AwEEFAQeBCAEJQRHAEphSAA7gNAA0EBjAHUAdABlADuAyQDJQIABYWl5ALYDuQO+A/Ihb24aYXIAYwA7gMoAykAtZG8AdAAWYXIAAOA12AjdcgBhAHYAZQA7gMgAyEDlIm1lbnQAoAgiAAFhcNYD2QNjAHIAEmF0AHkAUwLhAwAAAADpA20lYWxsU3F1YXJlAACg+yVlJ3J5U21hbGxTcXVhcmUAAKCrJQABZ3D2A/kDbwBuABhhZgAA4DXYPN3zImlsb26VY3UAAAFhaQYEDgRsAFSgdSppImxkZQAAoEIi7CNpYnJpdW0AoMwhAAFjaRgEGwRyAACgMCFtAACgcyphAJdjbQBsADuAywDLQAABaXApBC0E8yF0cwCgAyLvJG5lbnRpYWxFAKBHIYACY2Zpb3MAPQQ/BEMEXQRyBHkAJGRyAADgNdgJ3WwibGVkAFMCTAQAAAAAVARtJWFsbFNxdWFyZQAAoPwlZSdyeVNtYWxsU3F1YXJlAACgqiVwA2UEAABpBAAAAABtBGYAAOA12D3dwSFsbACgACLyI2llcnRyZgCgMSFjAPIAcQQABkpUYWJjZGZnb3JzdIgEiwSOBJMElwSkBKcEqwStBLIE5QTqBGMAeQADZDuAPgA+QO0hbWFkoJMD3GNyImV2ZQAeYYABZWl5AJ0EoASjBOQhaWwiYXIAYwAcYRNkbwB0ACBhcgAA4DXYCt0AoNkicABmAADgNdg+3eUiYXRlcgADRUZHTFNUvwTIBM8E1QTZBOAEcSJ1YWwATKBlIuUhc3MAoNsidSRsbEVxdWFsAACgZyJyI2VhdGVyAACgoirlIXNzAKB3IuwkYW50RXF1YWwAoH4qaSJsZGUAAKBzImMAcgAA4DXYotwAoGsiAARBYWNmaW9zdfkE/QQFBQgFCwUTBSIFKwVSIkRjeQAqZAABY3QBBQQFZQBrAMdiXmDpIXJjJGFyAACgDCFsJWJlcnRTcGFjZQAAoAsh8AEYBQAAGwVmAACgDSHpJXpvbnRhbExpbmUAoAAlAAFjdCYFKAXyABIF8iFvayZhbQBwAEQBMQU5BW8AdwBuAEgAdQBtAPAAAAFxInVhbAAAoE8iAAdFSk9hY2RmZ21ub3N0dVMFVgVZBVwFYwVtBXAFcwV6BZAFtgXFBckFzQVjAHkAFWTsIWlnMmFjAHkAAWRjAHUAdABlADuAzQDNQAABaXlnBWwFcgBjADuAzgDOQBhkbwB0ADBhcgAAoBEhcgBhAHYAZQA7gMwAzEAAoREhYXB/BYsFAAFjZ4MFhQVyACphaSNuYXJ5SQAAoEghbABpAGUA8wD6AvQBlQUAAKUFZaAsIgABZ3KaBZ4F8iFhbACgKyLzI2VjdGlvbgCgwiJpI3NpYmxlAAABQ1SsBbEFbyJtbWEAAKBjIGkibWVzAACgYiCAAWdwdAC8Bb8FwwVvAG4ALmFmAADgNdhA3WEAmWNjAHIAAKAQIWkibGRlAChh6wHSBQAA1QVjAHkABmRsADuAzwDPQIACY2Zvc3UA4QXpBe0F8gX9BQABaXnlBegFcgBjADRhGWRyAADgNdgN3XAAZgAA4DXYQd3jAfcFAAD7BXIAAOA12KXc8iFjeQhk6yFjeQRkgANISmFjZm9zAAwGDwYSBhUGHQYhBiYGYwB5ACVkYwB5AAxk8CFwYZpjAAFleRkGHAbkIWlsNmEaZHIAAOA12A7dcABmAADgNdhC3WMAcgAA4DXYptyABUpUYWNlZmxtb3N0AD0GQAZDBl4GawZkB2gHcAd0B80H2gdjAHkACWQ7gDwAPECAAmNtbnByAEwGTwZSBlUGWwb1IXRlOWHiIWRhm2NnAACg6ifsI2FjZXRyZgCgEiFyAACgniGAAWFleQBkBmcGagbyIW9uPWHkIWlsO2EbZAABZnNvBjQHdAAABUFDREZSVFVWYXKABp4GpAbGBssG3AYDByEHwQIqBwABbnKEBowGZyVsZUJyYWNrZXQAAKDoJ/Ihb3cAoZAhQlKTBpcGYQByAACg5CHpJGdodEFycm93AKDGIWUjaWxpbmcAAKAII28A9QGqBgAAsgZiJWxlQnJhY2tldAAAoOYnbgDUAbcGAAC+BmUkZVZlY3RvcgAAoGEp5SJjdG9yQqDDIWEAcgAAoFkpbCJvb3IAAKAKI2kiZ2h0AAABQVbSBtcGciJyb3cAAKCUIeUiY3RvcgCgTikAAWVy4AbwBmUAAKGjIkFW5gbrBnIicm93AACgpCHlImN0b3IAoFopaSNhbmdsZQBCorIi+wYAAAAA/wZhAHIAAKDPKXEidWFsAACgtCJwAIABRFRWAAoHEQcYB+8kd25WZWN0b3IAoFEpZSRlVmVjdG9yAACgYCnlImN0b3JCoL8hYQByAACgWCnlImN0b3JCoLwhYQByAACgUilpAGcAaAB0AGEAcgByAG8A9wDMAnMAAANFRkdMU1Q/B0cHTgdUB1gHXwfxJXVhbEdyZWF0ZXIAoNoidSRsbEVxdWFsAACgZiJyI2VhdGVyAACgdiLlIXNzAKChKuwkYW50RXF1YWwAoH0qaSJsZGUAAKByInIAAOA12A/dZaDYIuYjdGFycm93AKDaIWkiZG90AD9hgAFucHcAege1B7kHZwAAAkxSbHKCB5QHmwerB+UhZnQAAUFSiAeNB3Iicm93AACg9SfpJGdodEFycm93AKD3J+kkZ2h0QXJyb3cAoPYn5SFmdAABYXLcAqEHaQBnAGgAdABhAHIAcgBvAPcA5wJpAGcAaAB0AGEAcgByAG8A9wDuAmYAAOA12EPdZQByAAABTFK/B8YHZSRmdEFycm93AACgmSHpJGdodEFycm93AKCYIYABY2h0ANMH1QfXB/IAWgYAoLAh8iFva0FhAKBqIgAEYWNlZmlvc3XpB+wH7gf/BwMICQgOCBEIcAAAoAUpeQAcZAABZGzyB/kHaSR1bVNwYWNlAACgXyBsI2ludHJmAACgMyFyAADgNdgQ3e4jdXNQbHVzAKATInAAZgAA4DXYRN1jAPIA/gecY4AESmFjZWZvc3R1ACEIJAgoCDUIgQiFCDsKQApHCmMAeQAKZGMidXRlAENhgAFhZXkALggxCDQI8iFvbkdh5CFpbEVhHWSAAWdzdwA7CGEIfQjhInRpdmWAAU1UVgBECEwIWQhlJWRpdW1TcGFjZQAAoAsgaABpAAABY25SCFMIawBTAHAAYQBjAOUASwhlAHIAeQBUAGgAaQDuAFQI9CFlZAABR0xnCHUIcgBlAGEAdABlAHIARwByAGUAYQB0AGUA8gDrBGUAcwBzAEwAZQBzAPMA2wdMImluZQAKYHIAAOA12BHdAAJCbnB0jAiRCJkInAhyImVhawAAoGAgwiZyZWFraW5nU3BhY2WgYGYAAKAVIUOq7CqzCMIIzQgAAOcIGwkAAAAAAAAtCQAAbwkAAIcJAACdCcAJGQoAADQKAAFvdbYIvAjuI2dydWVudACgYiJwIkNhcAAAoG0ibyh1YmxlVmVydGljYWxCYXIAAKAmIoABbHF4ANII1wjhCOUibWVudACgCSL1IWFsVKBgImkibGRlAADgQiI4A2kic3RzAACgBCJyI2VhdGVyAACjbyJFRkdMU1T1CPoIAgkJCQ0JFQlxInVhbAAAoHEidSRsbEVxdWFsAADgZyI4A3IjZWF0ZXIAAOBrIjgD5SFzcwCgeSLsJGFudEVxdWFsAOB+KjgDaSJsZGUAAKB1IvUhbXBEASAJJwnvI3duSHVtcADgTiI4A3EidWFsAADgTyI4A2UAAAFmczEJRgn0JFRyaWFuZ2xlQqLqIj0JAAAAAEIJYQByAADgzyk4A3EidWFsAACg7CJzAICibiJFR0xTVABRCVYJXAlhCWkJcSJ1YWwAAKBwInIjZWF0ZXIAAKB4IuUhc3MA4GoiOAPsJGFudEVxdWFsAOB9KjgDaSJsZGUAAKB0IuUic3RlZAABR0x1CX8J8iZlYXRlckdyZWF0ZXIA4KIqOAPlI3NzTGVzcwDgoSo4A/IjZWNlZGVzAKGAIkVTjwmVCXEidWFsAADgryo4A+wkYW50RXF1YWwAoOAiAAFlaaAJqQl2JmVyc2VFbGVtZW50AACgDCLnJWh0VHJpYW5nbGVCousitgkAAAAAuwlhAHIAAODQKTgDcSJ1YWwAAKDtIgABcXXDCeAJdSNhcmVTdQAAAWJwywnVCfMhZXRF4I8iOANxInVhbAAAoOIi5SJyc2V0ReCQIjgDcSJ1YWwAAKDjIoABYmNwAOYJ8AkNCvMhZXRF4IIi0iBxInVhbAAAoIgi4yJlZWRzgKGBIkVTVAD6CQAKBwpxInVhbAAA4LAqOAPsJGFudEVxdWFsAKDhImkibGRlAADgfyI4A+UicnNldEXggyLSIHEidWFsAACgiSJpImxkZQCAoUEiRUZUACIKJwouCnEidWFsAACgRCJ1JGxsRXF1YWwAAKBHImkibGRlAACgSSJlJXJ0aWNhbEJhcgAAoCQiYwByAADgNdip3GkAbABkAGUAO4DRANFAnWMAB0VhY2RmZ21vcHJzdHV2XgphCmgKcgp2CnoKgQqRCpYKqwqtCrsKyArNCuwhaWdSYWMAdQB0AGUAO4DTANNAAAFpeWwKcQpyAGMAO4DUANRAHmRiImxhYwBQYXIAAOA12BLdcgBhAHYAZQA7gNIA0kCAAWFlaQCHCooKjQpjAHIATGFnAGEAqWNjInJvbgCfY3AAZgAA4DXYRt3lI25DdXJseQABRFGeCqYKbyV1YmxlUXVvdGUAAKAcIHUib3RlAACgGCAAoFQqAAFjbLEKtQpyAADgNdiq3GEAcwBoADuA2ADYQGkAbAHACsUKZABlADuA1QDVQGUAcwAAoDcqbQBsADuA1gDWQGUAcgAAAUJQ0wrmCgABYXLXCtoKcgAAoD4gYQBjAAABZWvgCuIKAKDeI2UAdAAAoLQjYSVyZW50aGVzaXMAAKDcI4AEYWNmaGlsb3JzAP0KAwsFCwkLCwsMCxELIwtaC3IjdGlhbEQAAKACInkAH2RyAADgNdgT3WkApmOgY/Ujc01pbnVzsWAAAWlwFQsgC24AYwBhAHIAZQBwAGwAYQBuAOUACgVmAACgGSGAobsqZWlvACoLRQtJC+MiZWRlc4CheiJFU1QANAs5C0ALcSJ1YWwAAKCvKuwkYW50RXF1YWwAoHwiaSJsZGUAAKB+Im0AZQAAoDMgAAFkcE0LUQv1IWN0AKAPIm8jcnRpb24AYaA3ImwAAKAdIgABY2leC2ILcgAA4DXYq9yoYwACVWZvc2oLbwtzC3cLTwBUADuAIgAiQHIAAOA12BTdcABmAACgGiFjAHIAAOA12KzcAAZCRWFjZWZoaW9yc3WPC5MLlwupC7YL2AvbC90LhQyTDJoMowzhIXJyAKAQKUcAO4CuAK5AgAFjbnIAnQugC6ML9SF0ZVRhZwAAoOsncgB0oKAhbAAAoBYpgAFhZXkArwuyC7UL8iFvblhh5CFpbFZhIGR2oBwhZSJyc2UAAAFFVb8LzwsAAWxxwwvIC+UibWVudACgCyL1JGlsaWJyaXVtAKDLIXAmRXF1aWxpYnJpdW0AAKBvKXIAAKAcIW8AoWPnIWh0AARBQ0RGVFVWYewLCgwQDDIMNwxeDHwM9gIAAW5y8Av4C2clbGVCcmFja2V0AACg6SfyIW93AKGSIUJM/wsDDGEAcgAAoOUhZSRmdEFycm93AACgxCFlI2lsaW5nAACgCSNvAPUBFgwAAB4MYiVsZUJyYWNrZXQAAKDnJ24A1AEjDAAAKgxlJGVWZWN0b3IAAKBdKeUiY3RvckKgwiFhAHIAAKBVKWwib29yAACgCyMAAWVyOwxLDGUAAKGiIkFWQQxGDHIicm93AACgpiHlImN0b3IAoFspaSNhbmdsZQBCorMiVgwAAAAAWgxhAHIAAKDQKXEidWFsAACgtSJwAIABRFRWAGUMbAxzDO8kd25WZWN0b3IAoE8pZSRlVmVjdG9yAACgXCnlImN0b3JCoL4hYQByAACgVCnlImN0b3JCoMAhYQByAACgUykAAXB1iQyMDGYAAKAdIe4kZEltcGxpZXMAoHAp6SRnaHRhcnJvdwCg2yEAAWNongyhDHIAAKAbIQCgsSHsJGVEZWxheWVkAKD0KYAGSE9hY2ZoaW1vcXN0dQC/DMgMzAzQDOIM5gwKDQ0NFA0ZDU8NVA1YDQABQ2PDDMYMyCFjeSlkeQAoZEYiVGN5ACxkYyJ1dGUAWmEAorwqYWVpedgM2wzeDOEM8iFvbmBh5CFpbF5hcgBjAFxhIWRyAADgNdgW3e8hcnQAAkRMUlXvDPYM/QwEDW8kd25BcnJvdwAAoJMhZSRmdEFycm93AACgkCHpJGdodEFycm93AKCSIXAjQXJyb3cAAKCRIechbWGjY+EkbGxDaXJjbGUAoBgicABmAADgNdhK3XICHw0AAAAAIg10AACgGiLhIXJlgKGhJUlTVQAqDTINSg3uJXRlcnNlY3Rpb24AoJMidQAAAWJwNw1ADfMhZXRFoI8icSJ1YWwAAKCRIuUicnNldEWgkCJxInVhbAAAoJIibiJpb24AAKCUImMAcgAA4DXYrtxhAHIAAKDGIgACYmNtcF8Nag2ODZANc6DQImUAdABFoNAicSJ1YWwAAKCGIgABY2huDYkNZSJlZHMAgKF7IkVTVAB4DX0NhA1xInVhbAAAoLAq7CRhbnRFcXVhbACgfSJpImxkZQAAoH8iVABoAGEA9ADHCwCgESIAodEiZXOVDZ8NciJzZXQARaCDInEidWFsAACghyJlAHQAAKDRIoAFSFJTYWNmaGlvcnMAtQ27Db8NyA3ODdsN3w3+DRgOHQ4jDk8AUgBOADuA3gDeQMEhREUAoCIhAAFIY8MNxg1jAHkAC2R5ACZkAAFidcwNzQ0JYKRjgAFhZXkA1A3XDdoN8iFvbmRh5CFpbGJhImRyAADgNdgX3QABZWnjDe4N8gHoDQAA7Q3lImZvcmUAoDQiYQCYYwABY27yDfkNayNTcGFjZQAA4F8gCiDTInBhY2UAoAkg7CFkZYChPCJFRlQABw4MDhMOcSJ1YWwAAKBDInUkbGxFcXVhbAAAoEUiaSJsZGUAAKBIInAAZgAA4DXYS93pI3BsZURvdACg2yAAAWN0Jw4rDnIAAOA12K/c8iFva2Zh4QpFDlYOYA5qDgAAbg5yDgAAAAAAAAAAAAB5DnwOqA6zDgAADg8RDxYPGg8AAWNySA5ODnUAdABlADuA2gDaQHIAb6CfIeMhaXIAoEkpcgDjAVsOAABdDnkADmR2AGUAbGEAAWl5Yw5oDnIAYwA7gNsA20AjZGIibGFjAHBhcgAA4DXYGN1yAGEAdgBlADuA2QDZQOEhY3JqYQABZGl/Dp8OZQByAAABQlCFDpcOAAFhcokOiw5yAF9gYQBjAAABZWuRDpMOAKDfI2UAdAAAoLUjYSVyZW50aGVzaXMAAKDdI28AbgBQoMMi7CF1cwCgjiIAAWdwqw6uDm8AbgByYWYAAOA12EzdAARBREVUYWRwc78O0g7ZDuEOBQPqDvMOBw9yInJvdwDCoZEhyA4AAMwOYQByAACgEilvJHduQXJyb3cAAKDFIW8kd25BcnJvdwAAoJUhcSV1aWxpYnJpdW0AAKBuKWUAZQBBoKUiciJyb3cAAKClIW8AdwBuAGEAcgByAG8A9wAQA2UAcgAAAUxS+Q4AD2UkZnRBcnJvdwAAoJYh6SRnaHRBcnJvdwCglyFpAGyg0gNvAG4ApWPpIW5nbmFjAHIAAOA12LDcaSJsZGUAaGFtAGwAO4DcANxAgAREYmNkZWZvc3YALQ8xDzUPNw89D3IPdg97D4AP4SFzaACgqyJhAHIAAKDrKnkAEmThIXNobKCpIgCg5ioAAWVyQQ9DDwCgwSKAAWJ0eQBJD00Paw9hAHIAAKAWIGmgFiDjIWFsAAJCTFNUWA9cD18PZg9hAHIAAKAjIukhbmV8YGUkcGFyYXRvcgAAoFgnaSJsZGUAAKBAItQkaGluU3BhY2UAoAogcgAA4DXYGd1wAGYAAOA12E3dYwByAADgNdix3GQiYXNoAACgqiKAAmNlZm9zAI4PkQ+VD5kPng/pIXJjdGHkIWdlAKDAInIAAOA12BrdcABmAADgNdhO3WMAcgAA4DXYstwAAmZpb3OqD64Prw+0D3IAAOA12BvdnmNwAGYAAOA12E/dYwByAADgNdiz3IAEQUlVYWNmb3N1AMgPyw/OD9EP2A/gD+QP6Q/uD2MAeQAvZGMAeQAHZGMAeQAuZGMAdQB0AGUAO4DdAN1AAAFpedwP3w9yAGMAdmErZHIAAOA12BzdcABmAADgNdhQ3WMAcgAA4DXYtNxtAGwAeGEABEhhY2RlZm9z/g8BEAUQDRAQEB0QIBAkEGMAeQAWZGMidXRlAHlhAAFheQkQDBDyIW9ufWEXZG8AdAB7YfIBFRAAABwQbwBXAGkAZAB0AOgAVAhhAJZjcgAAoCghcABmAACgJCFjAHIAAOA12LXc4QtCEEkQTRAAAGcQbRByEAAAAAAAAAAAeRCKEJcQ8hD9EAAAGxEhETIROREAAD4RYwB1AHQAZQA7gOEA4UByImV2ZQADYYCiPiJFZGl1eQBWEFkQWxBgEGUQAOA+IjMDAKA/InIAYwA7gOIA4kB0AGUAO4C0ALRAMGRsAGkAZwA7gOYA5kByoGEgAOA12B7dcgBhAHYAZQA7gOAA4EAAAWVwfBCGEAABZnCAEIQQ8yF5bQCgNSHoAIMQaABhALFjAAFhcI0QWwAAAWNskRCTEHIAAWFnAACgPypkApwQAAAAALEQAKInImFkc3ajEKcQqRCuEG4AZAAAoFUqAKBcKmwib3BlAACgWCoAoFoqAKMgImVsbXJzersQvRDAEN0Q5RDtEACgpCllAACgICJzAGQAYaAhImEEzhDQENIQ1BDWENgQ2hDcEACgqCkAoKkpAKCqKQCgqykAoKwpAKCtKQCgrikAoK8pdAB2oB8iYgBkoL4iAKCdKQABcHTpEOwQaAAAoCIixWDhIXJyAKB8IwABZ3D1EPgQbwBuAAVhZgAA4DXYUt0Ao0giRWFlaW9wBxEJEQ0RDxESERQRAKBwKuMhaXIAoG8qAKBKImQAAKBLInMAJ2DyIW94ZaBIIvEADhFpAG4AZwA7gOUA5UCAAWN0eQAmESoRKxFyAADgNdi23CpgbQBwAGWgSCLxAPgBaQBsAGQAZQA7gOMA40BtAGwAO4DkAORAAAFjaUERRxFvAG4AaQBuAPQA6AFuAHQAAKARKgAITmFiY2RlZmlrbG5vcHJzdWQRaBGXEZ8RpxGrEdIR1hErEjASexKKEn0RThNbE3oTbwB0AACg7SoAAWNybBGJEWsAAAJjZXBzdBF4EX0RghHvIW5nAKBMInAjc2lsb24A9mNyImltZQAAoDUgaQBtAGWgPSJxAACgzSJ2AY0RkRFlAGUAAKC9ImUAZABnoAUjZQAAoAUjcgBrAHSgtSPiIXJrAKC2IwABb3mjEaYRbgDnAHcRMWTxIXVvAKAeIIACY21wcnQAtBG5Eb4RwRHFEeEhdXPloDUi5ABwInR5dgAAoLApcwDpAH0RbgBvAPUA6gCAAWFodwDLEcwRzhGyYwCgNiHlIWVuAKBsInIAAOA12B/dZwCAA2Nvc3R1dncA4xHyEQUSEhIhEiYSKRKAAWFpdQDpEesR7xHwAKMFcgBjAACg7yVwAACgwyKAAWRwdAD4EfwRABJvAHQAAKAAKuwhdXMAoAEqaSJtZXMAAKACKnECCxIAAAAADxLjIXVwAKAGKmEAcgAAoAUm8iNpYW5nbGUAAWR1GhIeEu8hd24AoL0lcAAAoLMlcCJsdXMAAKAEKmUA5QBCD+UAkg9hInJvdwAAoA0pgAFha28ANhJoEncSAAFjbjoSZRJrAIABbHN0AEESRxJNEm8jemVuZ2UAAKDrKXEAdQBhAHIA5QBcBPIjaWFuZ2xlgKG0JWRscgBYElwSYBLvIXduAKC+JeUhZnQAoMIlaSJnaHQAAKC4JWsAAKAjJLEBbRIAAHUSsgFxEgAAcxIAoJIlAKCRJTQAAKCTJWMAawAAoIglAAFlb38ShxJx4D0A5SD1IWl2AOBhIuUgdAAAoBAjAAJwdHd4kRKVEpsSnxJmAADgNdhT3XSgpSJvAG0AAKClIvQhaWUAoMgiAAZESFVWYmRobXB0dXayEsES0RLgEvcS+xIKExoTHxMjEygTNxMAAkxSbHK5ErsSvRK/EgCgVyUAoFQlAKBWJQCgUyUAolAlRFVkdckSyxLNEs8SAKBmJQCgaSUAoGQlAKBnJQACTFJsctgS2hLcEt4SAKBdJQCgWiUAoFwlAKBZJQCjUSVITFJobHLrEu0S7xLxEvMS9RIAoGwlAKBjJQCgYCUAoGslAKBiJQCgXyVvAHgAAKDJKQACTFJscgITBBMGEwgTAKBVJQCgUiUAoBAlAKAMJQCiACVEVWR1EhMUExYTGBMAoGUlAKBoJQCgLCUAoDQlaSJudXMAAKCfIuwhdXMAoJ4iaSJtZXMAAKCgIgACTFJsci8TMRMzEzUTAKBbJQCgWCUAoBglAKAUJQCjAiVITFJobHJCE0QTRhNIE0oTTBMAoGolAKBhJQCgXiUAoDwlAKAkJQCgHCUAAWV2UhNVE3YA5QD5AGIAYQByADuApgCmQAACY2Vpb2ITZhNqE24TcgAA4DXYt9xtAGkAAKBPIG0A5aA9IogRbAAAoVwAYmh0E3YTAKDFKfMhdWIAoMgnbAF+E4QTbABloCIgdAAAoCIgcAAAoU4iRWWJE4sTAKCuKvGgTyI8BeEMqRMAAN8TABQDFB8UAAAjFDQUAAAAAIUUAAAAAI0UAAAAANcU4xT3FPsUAACIFQAAlhWAAWNwcgCuE7ET1RP1IXRlB2GAoikiYWJjZHMAuxO/E8QTzhPSE24AZAAAoEQqciJjdXAAAKBJKgABYXXIE8sTcAAAoEsqcAAAoEcqbwB0AACgQCoA4CkiAP4AAWVv2RPcE3QAAKBBIO4ABAUAAmFlaXXlE+8T9RP4E/AB6hMAAO0TcwAAoE0qbwBuAA1hZABpAGwAO4DnAOdAcgBjAAlhcABzAHOgTCptAACgUCpvAHQAC2GAAWRtbgAIFA0UEhRpAGwAO4C4ALhAcCJ0eXYAAKCyKXQAAIGiADtlGBQZFKJAcgBkAG8A9ABiAXIAAOA12CDdgAFjZWkAKBQqFDIUeQBHZGMAawBtoBMn4SFyawCgEyfHY3IAAKPLJUVjZWZtcz8UQRRHFHcUfBSAFACgwykAocYCZWxGFEkUcQAAoFciZQBhAlAUAAAAAGAUciJyb3cAAAFsclYUWhTlIWZ0AKC6IWkiZ2h0AACguyGAAlJTYWNkAGgUaRRrFG8UcxSuYACgyCRzAHQAAKCbIukhcmMAoJoi4SFzaACgnSJuImludAAAoBAqaQBkAACg7yrjIWlyAKDCKfUhYnN1oGMmaQB0AACgYybsApMUmhS2FAAAwxRvAG4AZaA6APGgVCKrAG0CnxQAAAAAoxRhAHSgLABAYAChASJmbKcUqRTuABMNZQAAAW14rhSyFOUhbnQAoAEiZQDzANIB5wG6FAAAwBRkoEUibwB0AACgbSpuAPQAzAGAAWZyeQDIFMsUzhQA4DXYVN1vAOQA1wEAgakAO3MeAdMUcgAAoBchAAFhb9oU3hRyAHIAAKC1IXMAcwAAoBcnAAFjdeYU6hRyAADgNdi43AABYnDuFPIUZaDPKgCg0SploNAqAKDSKuQhb3QAoO8igANkZWxwcnZ3AAYVEBUbFSEVRBVlFYQV4SFycgABbHIMFQ4VAKA4KQCgNSlwAhYVAAAAABkVcgAAoN4iYwAAoN8i4SFycnCgtiEAoD0pgKIqImJjZG9zACsVMBU6FT4VQRVyImNhcAAAoEgqAAFhdTQVNxVwAACgRipwAACgSipvAHQAAKCNInIAAKBFKgDgKiIA/gACYWxydksVURVuFXMVcgByAG2gtyEAoDwpeQCAAWV2dwBYFWUVaRVxAHACXxUAAAAAYxVyAGUA4wAXFXUA4wAZFWUAZQAAoM4iZSJkZ2UAAKDPImUAbgA7gKQApEBlI2Fycm93AAABbHJ7FX8V5SFmdACgtiFpImdodAAAoLchZQDkAG0VAAFjaYsVkRVvAG4AaQBuAPQAkwFuAHQAAKAxImwiY3R5AACgLSOACUFIYWJjZGVmaGlqbG9yc3R1d3oAuBW7Fb8V1RXgFegV+RUKFhUWHxZUFlcWZRbFFtsW7xb7FgUXChdyAPIAtAJhAHIAAKBlKQACZ2xyc8YVyhXOFdAV5yFlcgCgICDlIXRoAKA4IfIA9QxoAHagECAAoKMiawHZFd4VYSJyb3cAAKAPKWEA4wBfAgABYXnkFecV8iFvbg9hNGQAoUYhYW/tFfQVAAFnciEC8RVyAACgyiF0InNlcQAAoHcqgAFnbG0A/xUCFgUWO4CwALBAdABhALRjcCJ0eXYAAKCxKQABaXIOFhIW8yFodACgfykA4DXYId1hAHIAAAFschsWHRYAoMMhAKDCIYACYWVnc3YAKBauAjYWOhY+Fm0AAKHEIm9zLhY0Fm4AZABzoMQi9SFpdACgZiZhIm1tYQDdY2kAbgAAoPIiAKH3AGlvQxZRFmQAZQAAgfcAO29KFksW90BuI3RpbWVzAACgxyJuAPgAUBZjAHkAUmRjAG8CXhYAAAAAYhZyAG4AAKAeI28AcAAAoA0jgAJscHR1dwBuFnEWdRaSFp4W7CFhciRgZgAA4DXYVd0AotkCZW1wc30WhBaJFo0WcQBkoFAibwB0AACgUSJpIm51cwAAoDgi7CF1cwCgFCLxInVhcmUAoKEiYgBsAGUAYgBhAHIAdwBlAGQAZwDlANcAbgCAAWFkaAClFqoWtBZyAHIAbwD3APUMbwB3AG4AYQByAHIAbwB3APMA8xVhI3Jwb29uAAABbHK8FsAWZQBmAPQAHBZpAGcAaAD0AB4WYgHJFs8WawBhAHIAbwD3AJILbwLUFgAAAADYFnIAbgAAoB8jbwBwAACgDCOAAWNvdADhFukW7BYAAXJ55RboFgDgNdi53FVkbAAAoPYp8iFvaxFhAAFkcvMW9xZvAHQAAKDxImkA5qC/JVsSAAFhaP8WAhdyAPIANQNhAPIA1wvhIm5nbGUAoKYpAAFjaQ4XEBd5AF9k5yJyYXJyAKD/JwAJRGFjZGVmZ2xtbm9wcXJzdHV4MRc4F0YXWxcyBF4XaRd5F40XrBe0F78X2RcVGCEYLRg1GEAYAAFEbzUXgRZvAPQA+BUAAWNzPBdCF3UAdABlADuA6QDpQPQhZXIAoG4qAAJhaW95TRdQF1YXWhfyIW9uG2FyAGOgViI7gOoA6kDsIW9uAKBVIk1kbwB0ABdhAAFEcmIXZhdvAHQAAKBSIgDgNdgi3XKhmipuF3QXYQB2AGUAO4DoAOhAZKCWKm8AdAAAoJgqgKGZKmlscwCAF4UXhxfuInRlcnMAoOcjAKATIWSglSpvAHQAAKCXKoABYXBzAJMXlheiF2MAcgATYXQAeQBzogUinxcAAAAAoRdlAHQAAKAFInAAMaADIDMBqRerFwCgBCAAoAUgAAFnc7AXsRdLYXAAAKACIAABZ3C4F7sXbwBuABlhZgAA4DXYVt2AAWFscwDFF8sXzxdyAHOg1SJsAACg4yl1AHMAAKBxKmkAAKG1A2x21RfYF28AbgC1Y/VjAAJjc3V24BfoF/0XEBgAAWlv5BdWF3IAYwAAoFYiaQLuFwAAAADwF+0ADQThIW50AAFnbPUX+Rd0AHIAAKCWKuUhc3MAoJUqgAFhZWkAAxgGGAoYbABzAD1gcwB0AACgXyJ2AESgYSJEAACgeCrwImFyc2wAoOUpAAFEYRkYHRhvAHQAAKBTInIAcgAAoHEpgAFjZGkAJxgqGO0XcgAAoC8hbwD0AIwCAAFhaDEYMhi3YzuA8ADwQAABbXI5GD0YbAA7gOsA60BvAACgrCCAAWNpcABGGEgYSxhsACFgcwD0ACwEAAFlb08YVxhjAHQAYQB0AGkAbwDuABoEbgBlAG4AdABpAGEAbADlADME4Ql1GAAAgRgAAIMYiBgAAAAAoRilGAAAqhgAALsYvhjRGAAA1xgnGWwAbABpAG4AZwBkAG8AdABzAGUA8QBlF3kARGRtImFsZQAAoEAmgAFpbHIAjRiRGJ0Y7CFpZwCgA/tpApcYAAAAAJoYZwAAoAD7aQBnAACgBPsA4DXYI93sIWlnAKAB++whaWcA4GYAagCAAWFsdACvGLIYthh0AACgbSZpAGcAAKAC+24AcwAAoLElbwBmAJJh8AHCGAAAxhhmAADgNdhX3QABYWvJGMwYbADsAGsEdqDUIgCg2SphI3J0aW50AACgDSoAAWFv2hgiGQABY3PeGB8ZsQPnGP0YBRkSGRUZAAAdGbID7xjyGPQY9xj5GAAA+xg7gL0AvUAAoFMhO4C8ALxAAKBVIQCgWSEAoFshswEBGQAAAxkAoFQhAKBWIbQCCxkOGQAAAAAQGTuAvgC+QACgVyEAoFwhNQAAoFghtgEZGQAAGxkAoFohAKBdITgAAKBeIWwAAKBEIHcAbgAAoCIjYwByAADgNdi73IAIRWFiY2RlZmdpamxub3JzdHYARhlKGVoZXhlmGWkZkhmWGZkZnRmgGa0ZxhnLGc8Z4BkjGmygZyIAoIwqgAFjbXAAUBlTGVgZ9SF0ZfVhbQBhAOSgswM6FgCghipyImV2ZQAfYQABaXliGWUZcgBjAB1hM2RvAHQAIWGAoWUibHFzAMYEcBl6GfGhZSLOBAAAdhlsAGEAbgD0AN8EgKF+KmNkbACBGYQZjBljAACgqSpvAHQAb6CAKmyggioAoIQqZeDbIgD+cwAAoJQqcgAA4DXYJN3noGsirATtIWVsAKA3IWMAeQBTZIChdyJFYWoApxmpGasZAKCSKgCgpSoAoKQqAAJFYWVztBm2Gb0ZwhkAoGkicABwoIoq8iFveACgiipxoIgq8aCIKrUZaQBtAACg5yJwAGYAAOA12FjdYQB2AOUAYwIAAWNp0xnWGXIAAKAKIW0AAKFzImVs3BneGQCgjioAoJAqAIM+ADtjZGxxco0E6xn0GfgZ/BkBGgABY2nvGfEZAKCnKnIAAKB6Km8AdAAAoNci0CFhcgCglSl1ImVzdAAAoHwqgAJhZGVscwAKGvQZFhrVBCAa8AEPGgAAFBpwAHIAbwD4AFkZcgAAoHgpcQAAAWxxxAQbGmwAZQBzAPMASRlpAO0A5AQAAWVuJxouGnIjdG5lcXEAAOBpIgD+xQAsGgAFQWFiY2Vma29zeUAaQxpmGmoabRqDGocalhrCGtMacgDyAMwCAAJpbG1yShpOGlAaVBpyAHMA8ABxD2YAvWBpAGwA9AASBQABZHJYGlsaYwB5AEpkAKGUIWN3YBpkGmkAcgAAoEgpAKCtIWEAcgAAoA8h6SFyYyVhgAFhbHIAcxp7Gn8a8iF0c3WgZSZpAHQAAKBlJuwhaXAAoCYg4yFvbgCguSJyAADgNdgl3XMAAAFld4wakRphInJvdwAAoCUpYSJyb3cAAKAmKYACYW1vcHIAnxqjGqcauhq+GnIAcgAAoP8h9CFodACgOyJrAAABbHKsGrMaZSRmdGFycm93AACgqSHpJGdodGFycm93AKCqIWYAAOA12Fnd4iFhcgCgFSCAAWNsdADIGswa0BpyAADgNdi93GEAcwDoAGka8iFvaydhAAFicNca2xr1IWxsAKBDIOghZW4AoBAg4Qr2GgAA/RoAAAgbExsaGwAAIRs7GwAAAAA+G2IbmRuVG6sbAACyG80b0htjAHUAdABlADuA7QDtQAChYyBpeQEbBhtyAGMAO4DuAO5AOGQAAWN4CxsNG3kANWRjAGwAO4ChAKFAAAFmcssCFhsA4DXYJt1yAGEAdgBlADuA7ADsQIChSCFpbm8AJxsyGzYbAAFpbisbLxtuAHQAAKAMKnQAAKAtIuYhaW4AoNwpdABhAACgKSHsIWlnM2GAAWFvcABDG1sbXhuAAWNndABJG0sbWRtyACthgAFlbHAAcQVRG1UbaQBuAOUAyAVhAHIA9AByBWgAMWFmAACgtyJlAGQAtWEAoggiY2ZvdGkbbRt1G3kb4SFyZQCgBSFpAG4AdKAeImkAZQAAoN0pZABvAPQAWxsAoisiY2VscIEbhRuPG5QbYQBsAACguiIAAWdyiRuNG2UAcgDzACMQ4wCCG2EicmhrAACgFyryIW9kAKA8KgACY2dwdJ8boRukG6gbeQBRZG8AbgAvYWYAAOA12FrdYQC5Y3UAZQBzAHQAO4C/AL9AAAFjabUbuRtyAADgNdi+3G4AAKIIIkVkc3bCG8QbyBvQAwCg+SJvAHQAAKD1Inag9CIAoPMiaaBiIOwhZGUpYesB1hsAANkbYwB5AFZkbAA7gO8A70AAA2NmbW9zdeYb7hvyG/Ub+hsFHAABaXnqG+0bcgBjADVhOWRyAADgNdgn3eEhdGg3YnAAZgAA4DXYW93jAf8bAAADHHIAAOA12L/c8iFjeVhk6yFjeVRkAARhY2ZnaGpvcxUcGhwiHCYcKhwtHDAcNRzwIXBhdqC6A/BjAAFleR4cIRzkIWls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ZmdobG1vcHJzdHV3CiwNLBEsHSwnLDEsQCxLLFIsYix6LIQsjyzLLOgs7Sz/LAotcgDyAAkDYQByAACgYykAAWNyFSwbLHUAdABlADuA+gD6QPIACQ1yAOMBIywAACUseQBeZHYAZQBtYQABaXkrLDAscgBjADuA+wD7QENkgAFhYmgANyw6LD0scgDyANEO7CFhY3FhYQDyAOAOAAFpckQsSCzzIWh0AKB+KQDgNdgy3XIAYQB2AGUAO4D5APlAYQFWLF8scgAAAWxyWixcLACgvyEAoL4hbABrAACggCUAAWN0Zix2LG8CbCwAAAAAcyxyAG4AZaAcI3IAAKAcI28AcAAAoA8jcgBpAACg+CUAAWFsfiyBLGMAcgBrYTuAqACoQAABZ3CILIssbwBuAHNhZgAA4DXYZt0AA2FkaGxzdZksniynLLgsuyzFLHIAcgBvAPcACQ1vAHcAbgBhAHIAcgBvAPcA2A5hI3Jwb29uAAABbHKvLLMsZQBmAPQAWyxpAGcAaAD0AF0sdQDzAKYOaQAAocUDaGzBLMIs0mNvAG4AxWPwI2Fycm93cwCgyCGAAWNpdADRLOEs5CxvAtcsAAAAAN4scgBuAGWgHSNyAACgHSNvAHAAAKAOI24AZwBvYXIAaQAAoPklYwByAADgNdjK3IABZGlyAPMs9yz6LG8AdAAAoPAi7CFkZWlhaQBmoLUlAKC0JQABYW0DLQYtcgDyAMosbAA7gPwA/EDhIm5nbGUAoKcpgAdBQkRhY2RlZmxub3Byc3oAJy0qLTAtNC2bLZ0toS2/LcMtxy3TLdgt3C3gLfwtcgDyABADYQByAHag6CoAoOkqYQBzAOgA/gIAAW5yOC08LechcnQAoJwpgANla25wcnN0AJkpSC1NLVQtXi1iLYItYQBwAHAA4QAaHG8AdABoAGkAbgDnAKEXgAFoaXIAoSmzJFotbwBwAPQAdCVooJUh7wD4JgABaXVmLWotZwBtAOEAuygAAWJwbi14LXMjZXRuZXEAceCKIgD+AODLKgD+cyNldG5lcQBx4IsiAP4A4MwqAP4AAWhyhi2KLWUAdADhABIraSNhbmdsZQAAAWxyki2WLeUhZnQAoLIiaSJnaHQAAKCzInkAMmThIXNoAKCiIoABZWxyAKcttC24LWKiKCKuLQAAAACyLWEAcgAAoLsicQAAoFoi7CFpcACg7iIAAWJ0vC1eD2EA8gBfD3IAAOA12DPddAByAOkAlS1zAHUAAAFicM0t0C0A4IIi0iAA4IMi0iBwAGYAAOA12GfdcgBvAPAAWQt0AHIA6QCaLQABY3XkLegtcgAA4DXYy9wAAWJw7C30LW4AAAFFZXUt8S0A4IoiAP5uAAABRWV/LfktAOCLIgD+6SJnemFnAKCaKYADY2Vmb3BycwANLhAuJS4pLiMuLi40LukhcmN1YQABZGkULiEuAAFiZxguHC5hAHIAAKBfKmUAcaAnIgCgWSLlIXJwAKAYIXIAAOA12DTdcABmAADgNdho3WWgQCJhAHQA6ABqD2MAcgAA4DXYzNzjCuQRUC4AAFQuAABYLmIuAAAAAGMubS5wLnQuAAAAAIguki4AAJouJxIqEnQAcgDpAB0ScgAA4DXYNd0AAUFhWy5eLnIA8gDnAnIA8gCTB75jAAFBYWYuaS5yAPIA4AJyAPIAjAdhAPAAeh5pAHMAAKD7IoABZHB0APgReS6DLgABZmx9LoAuAOA12GnddQDzAP8RaQBtAOUABBIAAUFhiy6OLnIA8gDuAnIA8gCaBwABY3GVLgoScgAA4DXYzdwAAXB0nS6hLmwAdQDzACUScgDpACASAARhY2VmaW9zdbEuvC7ELsguzC7PLtQu2S5jAAABdXm2LrsudABlADuA/QD9QE9kAAFpecAuwy5yAGMAd2FLZG4AO4ClAKVAcgAA4DXYNt1jAHkAV2RwAGYAAOA12GrdYwByAADgNdjO3AABY23dLt8ueQBOZGwAO4D/AP9AAAVhY2RlZmhpb3N38y73Lv8uAi8MLxAvEy8YLx0vIi9jInV0ZQB6YQABYXn7Lv4u8iFvbn5hN2RvAHQAfGEAAWV0Bi8KL3QAcgDmAB8QYQC2Y3IAAOA12DfdYwB5ADZk5yJyYXJyAKDdIXAAZgAA4DXYa91jAHIAAOA12M/cAAFqbiYvKC8AoA0gagAAoAwg"), tr = /* @__PURE__ */ zo("AAJhZ2xxBwARABMAFQBtAg0AAAAAAA8AcAAmYG8AcwAnYHQAPmB0ADxg9SFvdCJg");
var Wt;
(function(s) {
  s[s.VALUE_LENGTH = 49152] = "VALUE_LENGTH", s[s.FLAG13 = 8192] = "FLAG13", s[s.BRANCH_LENGTH = 8064] = "BRANCH_LENGTH", s[s.JUMP_TABLE = 127] = "JUMP_TABLE";
})(Wt || (Wt = {}));
var ut;
(function(s) {
  s[s.NUM = 35] = "NUM", s[s.SEMI = 59] = "SEMI", s[s.EQUALS = 61] = "EQUALS", s[s.ZERO = 48] = "ZERO", s[s.NINE = 57] = "NINE", s[s.LOWER_A = 97] = "LOWER_A", s[s.LOWER_F = 102] = "LOWER_F", s[s.LOWER_X = 120] = "LOWER_X", s[s.LOWER_Z = 122] = "LOWER_Z", s[s.UPPER_A = 65] = "UPPER_A", s[s.UPPER_F = 70] = "UPPER_F", s[s.UPPER_Z = 90] = "UPPER_Z";
})(ut || (ut = {}));
const To = 32;
function Dn(s) {
  return s >= ut.ZERO && s <= ut.NINE;
}
function er(s) {
  return s >= ut.UPPER_A && s <= ut.UPPER_F || s >= ut.LOWER_A && s <= ut.LOWER_F;
}
function ir(s) {
  return s >= ut.UPPER_A && s <= ut.UPPER_Z || s >= ut.LOWER_A && s <= ut.LOWER_Z || Dn(s);
}
function nr(s) {
  return s === ut.EQUALS || ir(s);
}
var Ct;
(function(s) {
  s[s.EntityStart = 0] = "EntityStart", s[s.NumericStart = 1] = "NumericStart", s[s.NumericDecimal = 2] = "NumericDecimal", s[s.NumericHex = 3] = "NumericHex", s[s.NamedEntity = 4] = "NamedEntity";
})(Ct || (Ct = {}));
var fe;
(function(s) {
  s[s.Legacy = 0] = "Legacy", s[s.Strict = 1] = "Strict", s[s.Attribute = 2] = "Attribute";
})(fe || (fe = {}));
class or {
  decodeTree;
  emitCodePoint;
  errors;
  constructor(o, a, A) {
    this.decodeTree = o, this.emitCodePoint = a, this.errors = A;
  }
  /** The current state of the decoder. */
  state = Ct.EntityStart;
  /** Characters that were consumed while parsing an entity. */
  consumed = 1;
  /**
   * The result of the entity.
   *
   * Either the result index of a numeric entity, or the codepoint of a
   * numeric entity.
   */
  result = 0;
  /** The current index in the decode tree. */
  treeIndex = 0;
  /** The number of characters that were consumed in excess. */
  excess = 1;
  /** The mode in which the decoder is operating. */
  decodeMode = fe.Strict;
  /** The number of characters that have been consumed in the current run. */
  runConsumed = 0;
  /**
   * Resets the instance to make it reusable.
   * @param decodeMode Entity decoding mode to use.
   */
  startEntity(o) {
    this.decodeMode = o, this.state = Ct.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1, this.runConsumed = 0;
  }
  /**
   * Write an entity to the decoder. This can be called multiple times with partial entities.
   * If the entity is incomplete, the decoder will return -1.
   *
   * Mirrors the implementation of `getDecoder`, but with the ability to stop decoding if the
   * entity is incomplete, and resume when the next string is written.
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The offset at which the entity begins. Should be 0 if this is not the first call.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  write(o, a) {
    switch (this.state) {
      case Ct.EntityStart:
        return o.charCodeAt(a) === ut.NUM ? (this.state = Ct.NumericStart, this.consumed += 1, this.stateNumericStart(o, a + 1)) : (this.state = Ct.NamedEntity, this.stateNamedEntity(o, a));
      case Ct.NumericStart:
        return this.stateNumericStart(o, a);
      case Ct.NumericDecimal:
        return this.stateNumericDecimal(o, a);
      case Ct.NumericHex:
        return this.stateNumericHex(o, a);
      case Ct.NamedEntity:
        return this.stateNamedEntity(o, a);
    }
  }
  /**
   * Switches between the numeric decimal and hexadecimal states.
   *
   * Equivalent to the `Numeric character reference state` in the HTML spec.
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericStart(o, a) {
    return a >= o.length ? -1 : (o.charCodeAt(a) | To) === ut.LOWER_X ? (this.state = Ct.NumericHex, this.consumed += 1, this.stateNumericHex(o, a + 1)) : (this.state = Ct.NumericDecimal, this.stateNumericDecimal(o, a));
  }
  /**
   * Parses a hexadecimal numeric entity.
   *
   * Equivalent to the `Hexademical character reference state` in the HTML spec.
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericHex(o, a) {
    for (; a < o.length; ) {
      const A = o.charCodeAt(a);
      if (Dn(A) || er(A)) {
        const u = A <= ut.NINE ? A - ut.ZERO : (A | To) - ut.LOWER_A + 10;
        this.result = this.result * 16 + u, this.consumed++, a++;
      } else
        return this.emitNumericEntity(A, 3);
    }
    return -1;
  }
  /**
   * Parses a decimal numeric entity.
   *
   * Equivalent to the `Decimal character reference state` in the HTML spec.
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericDecimal(o, a) {
    for (; a < o.length; ) {
      const A = o.charCodeAt(a);
      if (Dn(A))
        this.result = this.result * 10 + (A - ut.ZERO), this.consumed++, a++;
      else
        return this.emitNumericEntity(A, 2);
    }
    return -1;
  }
  /**
   * Validate and emit a numeric entity.
   *
   * Implements the logic from the `Hexademical character reference start
   * state` and `Numeric character reference end state` in the HTML spec.
   * @param lastCp The last code point of the entity. Used to see if the
   *               entity was terminated with a semicolon.
   * @param expectedLength The minimum number of characters that should be
   *                       consumed. Used to validate that at least one digit
   *                       was consumed.
   * @returns The number of characters that were consumed.
   */
  emitNumericEntity(o, a) {
    if (this.consumed <= a)
      return this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
    if (o === ut.SEMI)
      this.consumed += 1;
    else if (this.decodeMode === fe.Strict)
      return 0;
    return this.emitCodePoint(qs(this.result), this.consumed), this.errors && (o !== ut.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
  }
  /**
   * Parses a named entity.
   *
   * Equivalent to the `Named character reference state` in the HTML spec.
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNamedEntity(o, a) {
    const { decodeTree: A } = this;
    let u = A[this.treeIndex], _ = (u & Wt.VALUE_LENGTH) >> 14;
    for (; a < o.length; ) {
      if (_ === 0 && (u & Wt.FLAG13) !== 0) {
        const Q = (u & Wt.BRANCH_LENGTH) >> 7;
        if (this.runConsumed === 0) {
          const E = u & Wt.JUMP_TABLE;
          if (o.charCodeAt(a) !== E)
            return this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity();
          a++, this.excess++, this.runConsumed++;
        }
        for (; this.runConsumed < Q; ) {
          if (a >= o.length)
            return -1;
          const E = this.runConsumed - 1, st = A[this.treeIndex + 1 + (E >> 1)], vt = E % 2 === 0 ? st & 255 : st >> 8 & 255;
          if (o.charCodeAt(a) !== vt)
            return this.runConsumed = 0, this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity();
          a++, this.excess++, this.runConsumed++;
        }
        this.runConsumed = 0, this.treeIndex += 1 + (Q >> 1), u = A[this.treeIndex], _ = (u & Wt.VALUE_LENGTH) >> 14;
      }
      if (a >= o.length)
        break;
      const x = o.charCodeAt(a);
      if (x === ut.SEMI && _ !== 0 && (u & Wt.FLAG13) !== 0)
        return this.emitNamedEntityData(this.treeIndex, _, this.consumed + this.excess);
      if (this.treeIndex = sr(A, u, this.treeIndex + Math.max(1, _), x), this.treeIndex < 0)
        return this.result === 0 || // If we are parsing an attribute
        this.decodeMode === fe.Attribute && // We shouldn't have consumed any characters after the entity,
        (_ === 0 || // And there should be no invalid characters.
        nr(x)) ? 0 : this.emitNotTerminatedNamedEntity();
      if (u = A[this.treeIndex], _ = (u & Wt.VALUE_LENGTH) >> 14, _ !== 0) {
        if (x === ut.SEMI)
          return this.emitNamedEntityData(this.treeIndex, _, this.consumed + this.excess);
        this.decodeMode !== fe.Strict && (u & Wt.FLAG13) === 0 && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0);
      }
      a++, this.excess++;
    }
    return -1;
  }
  /**
   * Emit a named entity that was not terminated with a semicolon.
   * @returns The number of characters consumed.
   */
  emitNotTerminatedNamedEntity() {
    const { result: o, decodeTree: a } = this, A = (a[o] & Wt.VALUE_LENGTH) >> 14;
    return this.emitNamedEntityData(o, A, this.consumed), this.errors?.missingSemicolonAfterCharacterReference(), this.consumed;
  }
  /**
   * Emit a named entity.
   * @param result The index of the entity in the decode tree.
   * @param valueLength The number of bytes in the entity.
   * @param consumed The number of characters consumed.
   * @returns The number of characters consumed.
   */
  emitNamedEntityData(o, a, A) {
    const { decodeTree: u } = this;
    return this.emitCodePoint(a === 1 ? u[o] & ~(Wt.VALUE_LENGTH | Wt.FLAG13) : u[o + 1], A), a === 3 && this.emitCodePoint(u[o + 2], A), A;
  }
  /**
   * Signal to the parser that the end of the input was reached.
   *
   * Remaining data will be emitted and relevant errors will be produced.
   * @returns The number of characters consumed.
   */
  end() {
    switch (this.state) {
      case Ct.NamedEntity:
        return this.result !== 0 && (this.decodeMode !== fe.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
      // Otherwise, emit a numeric entity if we have one.
      case Ct.NumericDecimal:
        return this.emitNumericEntity(0, 2);
      case Ct.NumericHex:
        return this.emitNumericEntity(0, 3);
      case Ct.NumericStart:
        return this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
      case Ct.EntityStart:
        return 0;
    }
  }
}
function sr(s, o, a, A) {
  const u = (o & Wt.BRANCH_LENGTH) >> 7, _ = o & Wt.JUMP_TABLE;
  if (u === 0)
    return _ !== 0 && A === _ ? a : -1;
  if (_) {
    const st = A - _;
    return st < 0 || st >= u ? -1 : s[a + st] - 1;
  }
  const x = u + 1 >> 1;
  let Q = 0, E = u - 1;
  for (; Q <= E; ) {
    const st = Q + E >>> 1, vt = st >> 1, ht = s[a + vt] >> (st & 1) * 8 & 255;
    if (ht < A)
      Q = st + 1;
    else if (ht > A)
      E = st - 1;
    else
      return s[a + x + st];
  }
  return -1;
}
var D;
(function(s) {
  s[s.Tab = 9] = "Tab", s[s.NewLine = 10] = "NewLine", s[s.FormFeed = 12] = "FormFeed", s[s.CarriageReturn = 13] = "CarriageReturn", s[s.Space = 32] = "Space", s[s.ExclamationMark = 33] = "ExclamationMark", s[s.Number = 35] = "Number", s[s.Amp = 38] = "Amp", s[s.SingleQuote = 39] = "SingleQuote", s[s.DoubleQuote = 34] = "DoubleQuote", s[s.Dash = 45] = "Dash", s[s.Slash = 47] = "Slash", s[s.Zero = 48] = "Zero", s[s.Nine = 57] = "Nine", s[s.Semi = 59] = "Semi", s[s.Lt = 60] = "Lt", s[s.Eq = 61] = "Eq", s[s.Gt = 62] = "Gt", s[s.Questionmark = 63] = "Questionmark", s[s.UpperA = 65] = "UpperA", s[s.LowerA = 97] = "LowerA", s[s.UpperF = 70] = "UpperF", s[s.LowerF = 102] = "LowerF", s[s.UpperZ = 90] = "UpperZ", s[s.LowerZ = 122] = "LowerZ", s[s.LowerX = 120] = "LowerX", s[s.OpeningSquareBracket = 91] = "OpeningSquareBracket";
})(D || (D = {}));
var f;
(function(s) {
  s[s.Text = 1] = "Text", s[s.BeforeTagName = 2] = "BeforeTagName", s[s.InTagName = 3] = "InTagName", s[s.InSelfClosingTag = 4] = "InSelfClosingTag", s[s.BeforeClosingTagName = 5] = "BeforeClosingTagName", s[s.InClosingTagName = 6] = "InClosingTagName", s[s.AfterClosingTagName = 7] = "AfterClosingTagName", s[s.BeforeAttributeName = 8] = "BeforeAttributeName", s[s.InAttributeName = 9] = "InAttributeName", s[s.AfterAttributeName = 10] = "AfterAttributeName", s[s.BeforeAttributeValue = 11] = "BeforeAttributeValue", s[s.InAttributeValueDq = 12] = "InAttributeValueDq", s[s.InAttributeValueSq = 13] = "InAttributeValueSq", s[s.InAttributeValueNq = 14] = "InAttributeValueNq", s[s.BeforeDeclaration = 15] = "BeforeDeclaration", s[s.InDeclaration = 16] = "InDeclaration", s[s.InProcessingInstruction = 17] = "InProcessingInstruction", s[s.BeforeComment = 18] = "BeforeComment", s[s.CDATASequence = 19] = "CDATASequence", s[s.DeclarationSequence = 20] = "DeclarationSequence", s[s.InSpecialComment = 21] = "InSpecialComment", s[s.InCommentLike = 22] = "InCommentLike", s[s.SpecialStartSequence = 23] = "SpecialStartSequence", s[s.InSpecialTag = 24] = "InSpecialTag", s[s.InPlainText = 25] = "InPlainText", s[s.InEntity = 26] = "InEntity";
})(f || (f = {}));
function ze(s) {
  return s === D.Space || s === D.NewLine || s === D.Tab || s === D.FormFeed || s === D.CarriageReturn;
}
function ii(s) {
  return s === D.Slash || s === D.Gt || ze(s);
}
function rr(s) {
  return s >= D.LowerA && s <= D.LowerZ || s >= D.UpperA && s <= D.UpperZ;
}
var re;
(function(s) {
  s[s.NoValue = 0] = "NoValue", s[s.Unquoted = 1] = "Unquoted", s[s.Single = 2] = "Single", s[s.Double = 3] = "Double";
})(re || (re = {}));
const N = {
  Empty: new Uint8Array(0),
  Cdata: new Uint8Array([67, 68, 65, 84, 65, 91]),
  // CDATA[
  CdataEnd: new Uint8Array([93, 93, 62]),
  // ]]>
  CommentEnd: new Uint8Array([45, 45, 33, 62]),
  // `--!>`
  Doctype: new Uint8Array([100, 111, 99, 116, 121, 112, 101]),
  // `doctype`
  IframeEnd: new Uint8Array([60, 47, 105, 102, 114, 97, 109, 101]),
  // `</iframe`
  NoembedEnd: new Uint8Array([
    60,
    47,
    110,
    111,
    101,
    109,
    98,
    101,
    100
  ]),
  // `</noembed`
  NoframesEnd: new Uint8Array([
    60,
    47,
    110,
    111,
    102,
    114,
    97,
    109,
    101,
    115
  ]),
  // `</noframes`
  Plaintext: new Uint8Array([
    60,
    47,
    112,
    108,
    97,
    105,
    110,
    116,
    101,
    120,
    116
  ]),
  // `</plaintext`
  ScriptEnd: new Uint8Array([60, 47, 115, 99, 114, 105, 112, 116]),
  // `<\/script`
  StyleEnd: new Uint8Array([60, 47, 115, 116, 121, 108, 101]),
  // `</style`
  TitleEnd: new Uint8Array([60, 47, 116, 105, 116, 108, 101]),
  // `</title`
  TextareaEnd: new Uint8Array([
    60,
    47,
    116,
    101,
    120,
    116,
    97,
    114,
    101,
    97
  ]),
  // `</textarea`
  XmpEnd: new Uint8Array([60, 47, 120, 109, 112])
  // `</xmp`
}, ar = /* @__PURE__ */ new Map([
  [N.IframeEnd[2], N.IframeEnd],
  [N.NoembedEnd[2], N.NoembedEnd],
  [N.Plaintext[2], N.Plaintext],
  [N.ScriptEnd[2], N.ScriptEnd],
  [N.TitleEnd[2], N.TitleEnd],
  [N.XmpEnd[2], N.XmpEnd]
]);
class Ho {
  cbs;
  /** The current state the tokenizer is in. */
  state = f.Text;
  /** The read buffer. */
  buffer = "";
  /** The beginning of the section that is currently being read. */
  sectionStart = 0;
  /** The index within the buffer that we are currently looking at. */
  index = 0;
  /** The start of the last entity. */
  entityStart = 0;
  /** Some behavior, eg. when decoding entities, is done while we are in another state. This keeps track of the other state type. */
  baseState = f.Text;
  /** For special parsing behavior inside of script and style tags. */
  isSpecial = !1;
  /** Indicates whether the tokenizer has been paused. */
  running = !0;
  /** The offset of the current buffer. */
  offset = 0;
  xmlMode;
  decodeEntities;
  recognizeSelfClosing;
  entityDecoder;
  constructor({ xmlMode: o = !1, decodeEntities: a = !0, recognizeSelfClosing: A = o }, u) {
    this.cbs = u, this.xmlMode = o, this.decodeEntities = a, this.recognizeSelfClosing = A, this.entityDecoder = new or(o ? tr : $s, (_, x) => this.emitCodePoint(_, x));
  }
  reset() {
    this.state = f.Text, this.buffer = "", this.sectionStart = 0, this.index = 0, this.baseState = f.Text, this.isSpecial = !1, this.currentSequence = N.Empty, this.sequenceIndex = 0, this.running = !0, this.offset = 0;
  }
  write(o) {
    this.offset += this.buffer.length, this.buffer = o, this.parse();
  }
  end() {
    this.running && this.finish();
  }
  pause() {
    this.running = !1;
  }
  resume() {
    this.running = !0, this.index < this.buffer.length + this.offset && this.parse();
  }
  stateText(o) {
    o === D.Lt || !this.decodeEntities && this.fastForwardTo(D.Lt) ? (this.index > this.sectionStart && this.cbs.ontext(this.sectionStart, this.index), this.state = f.BeforeTagName, this.sectionStart = this.index) : this.decodeEntities && o === D.Amp && this.startEntity();
  }
  currentSequence = N.Empty;
  sequenceIndex = 0;
  enterTagBody() {
    this.currentSequence === N.Plaintext ? (this.currentSequence = N.Empty, this.state = f.InPlainText) : this.isSpecial ? (this.state = f.InSpecialTag, this.sequenceIndex = 0) : this.state = f.Text;
  }
  /**
   * Match the opening tag name against an HTML text-only tag sequence.
   *
   * Some tags share an initial prefix (`script`/`style`, `title`/`textarea`,
   * `noembed`/`noframes`), so we may switch to an alternate sequence at the
   * first distinguishing byte.  On a successful full match we fall back to
   * the normal tag-name state; a later `>` will enter raw-text, RCDATA, or
   * plaintext mode based on `currentSequence` / `isSpecial`.
   * @param c Current character code point.
   */
  stateSpecialStartSequence(o) {
    const a = o | 32;
    if (this.sequenceIndex < this.currentSequence.length) {
      if (a === this.currentSequence[this.sequenceIndex]) {
        this.sequenceIndex++;
        return;
      }
      if (this.sequenceIndex === 3) {
        if (this.currentSequence === N.ScriptEnd && a === N.StyleEnd[3]) {
          this.currentSequence = N.StyleEnd, this.sequenceIndex = 4;
          return;
        }
        if (this.currentSequence === N.TitleEnd && a === N.TextareaEnd[3]) {
          this.currentSequence = N.TextareaEnd, this.sequenceIndex = 4;
          return;
        }
      } else if (this.sequenceIndex === 4 && this.currentSequence === N.NoembedEnd && a === N.NoframesEnd[4]) {
        this.currentSequence = N.NoframesEnd, this.sequenceIndex = 5;
        return;
      }
    } else if (ii(o)) {
      this.sequenceIndex = 0, this.state = f.InTagName, this.stateInTagName(o);
      return;
    }
    this.isSpecial = !1, this.currentSequence = N.Empty, this.sequenceIndex = 0, this.state = f.InTagName, this.stateInTagName(o);
  }
  stateCDATASequence(o) {
    o === N.Cdata[this.sequenceIndex] ? ++this.sequenceIndex === N.Cdata.length && (this.state = f.InCommentLike, this.currentSequence = N.CdataEnd, this.sequenceIndex = 0, this.sectionStart = this.index + 1) : (this.sequenceIndex = 0, this.xmlMode ? (this.state = f.InDeclaration, this.stateInDeclaration(o)) : (this.state = f.InSpecialComment, this.stateInSpecialComment(o)));
  }
  /**
   * When we wait for one specific character, we can speed things up
   * by skipping through the buffer until we find it.
   * @param c Current character code point.
   * @returns Whether the character was found.
   */
  fastForwardTo(o) {
    for (; ++this.index < this.buffer.length + this.offset; )
      if (this.buffer.charCodeAt(this.index - this.offset) === o)
        return !0;
    return this.index = this.buffer.length + this.offset - 1, !1;
  }
  /**
   * Emit a comment token and return to the text state.
   * @param offset Number of characters in the end sequence that have already been matched.
   */
  emitComment(o) {
    this.cbs.oncomment(this.sectionStart, this.index, o), this.sequenceIndex = 0, this.sectionStart = this.index + 1, this.state = f.Text;
  }
  /**
   * Comments and CDATA end with `-->` and `]]>`.
   *
   * Their common qualities are:
   * - Their end sequences have a distinct character they start with.
   * - That character is then repeated, so we have to check multiple repeats.
   * - All characters but the start character of the sequence can be skipped.
   * @param c Current character code point.
   */
  stateInCommentLike(o) {
    !this.xmlMode && this.currentSequence === N.CommentEnd && this.sequenceIndex <= 1 && /*
     * We're still at the very start of the comment: the only
     * characters consumed since `<!--` are the dashes that
     * advanced sequenceIndex (0 for `<!-->`, 1 for `<!--->`).
     */
    this.index === this.sectionStart + this.sequenceIndex && o === D.Gt ? this.emitComment(this.sequenceIndex) : this.currentSequence === N.CommentEnd && this.sequenceIndex === 2 && o === D.Gt ? this.emitComment(2) : this.currentSequence === N.CommentEnd && this.sequenceIndex === this.currentSequence.length - 1 && o !== D.Gt ? this.sequenceIndex = +(o === D.Dash) : o === this.currentSequence[this.sequenceIndex] ? ++this.sequenceIndex === this.currentSequence.length && (this.currentSequence === N.CdataEnd ? this.cbs.oncdata(this.sectionStart, this.index, 2) : this.cbs.oncomment(this.sectionStart, this.index, 3), this.sequenceIndex = 0, this.sectionStart = this.index + 1, this.state = f.Text) : this.sequenceIndex === 0 ? this.fastForwardTo(this.currentSequence[0]) && (this.sequenceIndex = 1) : o !== this.currentSequence[this.sequenceIndex - 1] && (this.sequenceIndex = 0);
  }
  /**
   * HTML only allows ASCII alpha characters (a-z and A-Z) at the beginning of a tag name.
   *
   * XML allows a lot more characters here (@see https://www.w3.org/TR/REC-xml/#NT-NameStartChar).
   * We allow anything that wouldn't end the tag.
   * @param c Current character code point.
   */
  isTagStartChar(o) {
    return this.xmlMode ? !ii(o) : rr(o);
  }
  /**
   * Scan raw-text / RCDATA content for the matching end tag.
   *
   * For RCDATA tags (`<title>`, `<textarea>`) entities are decoded inline.
   * For raw-text tags (`<script>`, `<style>`, etc.) we fast-forward to `<`.
   * @param c Current character code point.
   */
  stateInSpecialTag(o) {
    if (this.sequenceIndex === this.currentSequence.length) {
      if (ii(o)) {
        const a = this.index - this.currentSequence.length;
        if (this.sectionStart < a) {
          const A = this.index;
          this.index = a, this.cbs.ontext(this.sectionStart, a), this.index = A;
        }
        this.isSpecial = !1, this.sectionStart = a + 2, this.stateInClosingTagName(o);
        return;
      }
      this.sequenceIndex = 0;
    }
    (o | 32) === this.currentSequence[this.sequenceIndex] ? this.sequenceIndex += 1 : this.sequenceIndex === 0 ? this.currentSequence === N.TitleEnd || this.currentSequence === N.TextareaEnd ? this.decodeEntities && o === D.Amp && this.startEntity() : this.fastForwardTo(D.Lt) && (this.sequenceIndex = 1) : this.sequenceIndex = +(o === D.Lt);
  }
  stateBeforeTagName(o) {
    if (o === D.ExclamationMark)
      this.state = f.BeforeDeclaration, this.sectionStart = this.index + 1;
    else if (o === D.Questionmark)
      this.xmlMode ? (this.state = f.InProcessingInstruction, this.sequenceIndex = 0, this.sectionStart = this.index + 1) : (this.state = f.InSpecialComment, this.sectionStart = this.index);
    else if (this.isTagStartChar(o)) {
      this.sectionStart = this.index;
      const a = this.xmlMode || this.cbs.isInForeignContext?.() ? void 0 : ar.get(o | 32);
      a === void 0 ? this.state = f.InTagName : (this.isSpecial = !0, this.currentSequence = a, this.sequenceIndex = 3, this.state = f.SpecialStartSequence);
    } else o === D.Slash ? this.state = f.BeforeClosingTagName : (this.state = f.Text, this.stateText(o));
  }
  stateInTagName(o) {
    ii(o) && (this.cbs.onopentagname(this.sectionStart, this.index), this.sectionStart = -1, this.state = f.BeforeAttributeName, this.stateBeforeAttributeName(o));
  }
  stateBeforeClosingTagName(o) {
    ze(o) ? this.xmlMode || (this.state = f.InSpecialComment, this.sectionStart = this.index) : o === D.Gt ? (this.state = f.Text, this.xmlMode || (this.sectionStart = this.index + 1)) : (this.state = this.isTagStartChar(o) ? f.InClosingTagName : f.InSpecialComment, this.sectionStart = this.index);
  }
  stateInClosingTagName(o) {
    ii(o) && (this.cbs.onclosetag(this.sectionStart, this.index), this.sectionStart = -1, this.state = f.AfterClosingTagName, this.stateAfterClosingTagName(o));
  }
  stateAfterClosingTagName(o) {
    (o === D.Gt || this.fastForwardTo(D.Gt)) && (this.state = f.Text, this.sectionStart = this.index + 1);
  }
  stateBeforeAttributeName(o) {
    o === D.Gt ? (this.cbs.onopentagend(this.index), this.enterTagBody(), this.sectionStart = this.index + 1) : o === D.Slash ? this.state = f.InSelfClosingTag : ze(o) || (this.state = f.InAttributeName, this.sectionStart = this.index);
  }
  /**
   * Handle `/` before `>` in an opening tag.
   *
   * In HTML mode, text-only tags ignore the self-closing flag and still enter
   * their raw-text/RCDATA/plaintext state unless self-closing tags are being
   * recognized. In XML mode, or for ordinary tags, the tokenizer returns to
   * regular text parsing after emitting the self-closing callback.
   * @param c Current character code point.
   */
  stateInSelfClosingTag(o) {
    if (o === D.Gt) {
      if (this.cbs.onselfclosingtag(this.index), this.sectionStart = this.index + 1, !this.recognizeSelfClosing) {
        this.enterTagBody();
        return;
      }
      this.state = f.Text, this.isSpecial = !1, this.currentSequence = N.Empty;
    } else ze(o) || (this.state = f.BeforeAttributeName, this.stateBeforeAttributeName(o));
  }
  stateInAttributeName(o) {
    (o === D.Eq || ii(o)) && (this.cbs.onattribname(this.sectionStart, this.index), this.sectionStart = this.index, this.state = f.AfterAttributeName, this.stateAfterAttributeName(o));
  }
  stateAfterAttributeName(o) {
    o === D.Eq ? this.state = f.BeforeAttributeValue : o === D.Slash || o === D.Gt ? (this.cbs.onattribend(re.NoValue, this.sectionStart), this.sectionStart = -1, this.state = f.BeforeAttributeName, this.stateBeforeAttributeName(o)) : ze(o) || (this.cbs.onattribend(re.NoValue, this.sectionStart), this.state = f.InAttributeName, this.sectionStart = this.index);
  }
  stateBeforeAttributeValue(o) {
    o === D.DoubleQuote ? (this.state = f.InAttributeValueDq, this.sectionStart = this.index + 1) : o === D.SingleQuote ? (this.state = f.InAttributeValueSq, this.sectionStart = this.index + 1) : ze(o) || (this.sectionStart = this.index, this.state = f.InAttributeValueNq, this.stateInAttributeValueNoQuotes(o));
  }
  handleInAttributeValue(o, a) {
    o === a || !this.decodeEntities && this.fastForwardTo(a) ? (this.cbs.onattribdata(this.sectionStart, this.index), this.sectionStart = -1, this.cbs.onattribend(a === D.DoubleQuote ? re.Double : re.Single, this.index + 1), this.state = f.BeforeAttributeName) : this.decodeEntities && o === D.Amp && this.startEntity();
  }
  stateInAttributeValueDoubleQuotes(o) {
    this.handleInAttributeValue(o, D.DoubleQuote);
  }
  stateInAttributeValueSingleQuotes(o) {
    this.handleInAttributeValue(o, D.SingleQuote);
  }
  stateInAttributeValueNoQuotes(o) {
    ze(o) || o === D.Gt ? (this.cbs.onattribdata(this.sectionStart, this.index), this.sectionStart = -1, this.cbs.onattribend(re.Unquoted, this.index), this.state = f.BeforeAttributeName, this.stateBeforeAttributeName(o)) : this.decodeEntities && o === D.Amp && this.startEntity();
  }
  /**
   * Distinguish between CDATA, declarations, HTML comments, and HTML bogus
   * comments after `<!`.
   *
   * In HTML mode, only real comments and doctypes stay on declaration paths;
   * everything else becomes a bogus comment terminated by the next `>`.
   * @param c Current character code point.
   */
  stateBeforeDeclaration(o) {
    o === D.OpeningSquareBracket ? (this.state = f.CDATASequence, this.sequenceIndex = 0) : this.xmlMode ? this.state = o === D.Dash ? f.BeforeComment : f.InDeclaration : (o | 32) === N.Doctype[0] ? (this.state = f.DeclarationSequence, this.currentSequence = N.Doctype, this.sequenceIndex = 1) : o === D.Gt ? (this.cbs.oncomment(this.sectionStart, this.index, 0), this.state = f.Text, this.sectionStart = this.index + 1) : o === D.Dash ? this.state = f.BeforeComment : this.state = f.InSpecialComment;
  }
  /**
   * Continue matching `doctype` after `<!d`.
   *
   * A full `doctype` match stays on the declaration path; any other name falls
   * back to an HTML bogus comment, which matches browser behavior for
   * non-doctype `<!...>` constructs.
   * @param c Current character code point.
   */
  stateDeclarationSequence(o) {
    this.sequenceIndex === this.currentSequence.length ? (this.state = f.InDeclaration, this.stateInDeclaration(o)) : (o | 32) === this.currentSequence[this.sequenceIndex] ? this.sequenceIndex += 1 : o === D.Gt ? (this.cbs.oncomment(this.sectionStart, this.index, 0), this.state = f.Text, this.sectionStart = this.index + 1) : this.state = f.InSpecialComment;
  }
  stateInDeclaration(o) {
    (o === D.Gt || this.fastForwardTo(D.Gt)) && (this.cbs.ondeclaration(this.sectionStart, this.index), this.state = f.Text, this.sectionStart = this.index + 1);
  }
  /**
   * XML processing instructions (`<?...?>`).
   *
   * In HTML mode `<?` is routed to `InSpecialComment` instead, so this
   * state is only reachable in XML mode.
   * @param c Current character code point.
   */
  stateInProcessingInstruction(o) {
    o === D.Questionmark ? this.sequenceIndex = 1 : o === D.Gt && this.sequenceIndex === 1 ? (this.cbs.onprocessinginstruction(this.sectionStart, this.index - 1), this.sequenceIndex = 0, this.state = f.Text, this.sectionStart = this.index + 1) : this.sequenceIndex = Number(this.fastForwardTo(D.Questionmark));
  }
  stateBeforeComment(o) {
    o === D.Dash ? (this.state = f.InCommentLike, this.currentSequence = N.CommentEnd, this.sequenceIndex = 0, this.sectionStart = this.index + 1) : this.xmlMode ? this.state = f.InDeclaration : o === D.Gt ? (this.cbs.oncomment(this.sectionStart, this.index, 0), this.state = f.Text, this.sectionStart = this.index + 1) : this.state = f.InSpecialComment;
  }
  stateInSpecialComment(o) {
    (o === D.Gt || this.fastForwardTo(D.Gt)) && (this.cbs.oncomment(this.sectionStart, this.index, 0), this.state = f.Text, this.sectionStart = this.index + 1);
  }
  startEntity() {
    this.baseState = this.state, this.state = f.InEntity, this.entityStart = this.index, this.entityDecoder.startEntity(this.xmlMode ? fe.Strict : this.baseState === f.Text || this.baseState === f.InSpecialTag ? fe.Legacy : fe.Attribute);
  }
  stateInEntity() {
    const o = this.index - this.offset, a = this.entityDecoder.write(this.buffer, o);
    if (a >= 0)
      this.state = this.baseState, a === 0 && (this.index -= 1);
    else {
      if (o < this.buffer.length && this.buffer.charCodeAt(o) === D.Amp) {
        this.state = this.baseState, this.index -= 1;
        return;
      }
      this.index = this.offset + this.buffer.length - 1;
    }
  }
  /**
   * Remove data that has already been consumed from the buffer.
   */
  cleanup() {
    this.running && this.sectionStart !== this.index && (this.state === f.Text || this.state === f.InPlainText || this.state === f.InSpecialTag && this.sequenceIndex === 0 ? (this.cbs.ontext(this.sectionStart, this.index), this.sectionStart = this.index) : (this.state === f.InAttributeValueDq || this.state === f.InAttributeValueSq || this.state === f.InAttributeValueNq) && (this.cbs.onattribdata(this.sectionStart, this.index), this.sectionStart = this.index));
  }
  shouldContinue() {
    return this.index < this.buffer.length + this.offset && this.running;
  }
  /**
   * Iterates through the buffer, calling the function corresponding to the current state.
   *
   * States that are more likely to be hit are higher up, as a performance improvement.
   */
  parse() {
    for (; this.shouldContinue(); ) {
      const o = this.buffer.charCodeAt(this.index - this.offset);
      switch (this.state) {
        case f.Text: {
          this.stateText(o);
          break;
        }
        case f.InPlainText: {
          this.index = this.buffer.length + this.offset - 1;
          break;
        }
        case f.SpecialStartSequence: {
          this.stateSpecialStartSequence(o);
          break;
        }
        case f.InSpecialTag: {
          this.stateInSpecialTag(o);
          break;
        }
        case f.CDATASequence: {
          this.stateCDATASequence(o);
          break;
        }
        case f.DeclarationSequence: {
          this.stateDeclarationSequence(o);
          break;
        }
        case f.InAttributeValueDq: {
          this.stateInAttributeValueDoubleQuotes(o);
          break;
        }
        case f.InAttributeName: {
          this.stateInAttributeName(o);
          break;
        }
        case f.InCommentLike: {
          this.stateInCommentLike(o);
          break;
        }
        case f.InSpecialComment: {
          this.stateInSpecialComment(o);
          break;
        }
        case f.BeforeAttributeName: {
          this.stateBeforeAttributeName(o);
          break;
        }
        case f.InTagName: {
          this.stateInTagName(o);
          break;
        }
        case f.InClosingTagName: {
          this.stateInClosingTagName(o);
          break;
        }
        case f.BeforeTagName: {
          this.stateBeforeTagName(o);
          break;
        }
        case f.AfterAttributeName: {
          this.stateAfterAttributeName(o);
          break;
        }
        case f.InAttributeValueSq: {
          this.stateInAttributeValueSingleQuotes(o);
          break;
        }
        case f.BeforeAttributeValue: {
          this.stateBeforeAttributeValue(o);
          break;
        }
        case f.BeforeClosingTagName: {
          this.stateBeforeClosingTagName(o);
          break;
        }
        case f.AfterClosingTagName: {
          this.stateAfterClosingTagName(o);
          break;
        }
        case f.InAttributeValueNq: {
          this.stateInAttributeValueNoQuotes(o);
          break;
        }
        case f.InSelfClosingTag: {
          this.stateInSelfClosingTag(o);
          break;
        }
        case f.InDeclaration: {
          this.stateInDeclaration(o);
          break;
        }
        case f.BeforeDeclaration: {
          this.stateBeforeDeclaration(o);
          break;
        }
        case f.BeforeComment: {
          this.stateBeforeComment(o);
          break;
        }
        case f.InProcessingInstruction: {
          this.stateInProcessingInstruction(o);
          break;
        }
        case f.InEntity: {
          this.stateInEntity();
          break;
        }
      }
      this.index++;
    }
    this.cleanup();
  }
  finish() {
    this.state === f.InEntity && (this.entityDecoder.end(), this.state = this.baseState), this.handleTrailingData(), this.cbs.onend();
  }
  handleTrailingCommentLikeData(o) {
    if (this.state !== f.InCommentLike)
      return !1;
    if (this.currentSequence === N.CdataEnd)
      if (this.xmlMode)
        this.sectionStart < o && this.cbs.oncdata(this.sectionStart, o, 0);
      else {
        const a = this.sectionStart - N.Cdata.length - 1;
        this.cbs.oncomment(a, o, 0);
      }
    else {
      const a = this.xmlMode ? 0 : Math.min(this.sequenceIndex, N.CommentEnd.length - 1);
      this.cbs.oncomment(this.sectionStart, o, a);
    }
    return !0;
  }
  handleTrailingMarkupDeclaration(o) {
    if (this.xmlMode)
      switch (this.state) {
        case f.InSpecialComment:
        case f.BeforeComment:
        case f.CDATASequence:
        case f.DeclarationSequence:
        case f.InDeclaration:
          return this.cbs.ontext(this.sectionStart, o), !0;
        default:
          return !1;
      }
    switch (this.state) {
      case f.BeforeDeclaration:
      case f.InSpecialComment:
      case f.BeforeComment:
      case f.CDATASequence:
        return this.cbs.oncomment(this.sectionStart, o, 0), !0;
      case f.DeclarationSequence:
        return this.sequenceIndex !== N.Doctype.length && this.cbs.oncomment(this.sectionStart, o, 0), !0;
      case f.InDeclaration:
        return !0;
      default:
        return !1;
    }
  }
  /** Handle any trailing data. */
  handleTrailingData() {
    const o = this.buffer.length + this.offset;
    if (!(this.handleTrailingCommentLikeData(o) || this.handleTrailingMarkupDeclaration(o)) && !(this.sectionStart >= o))
      switch (this.state) {
        case f.InTagName:
        case f.BeforeAttributeName:
        case f.BeforeAttributeValue:
        case f.AfterAttributeName:
        case f.InAttributeName:
        case f.InAttributeValueSq:
        case f.InAttributeValueDq:
        case f.InAttributeValueNq:
        case f.InClosingTagName:
          break;
        default:
          this.cbs.ontext(this.sectionStart, o);
      }
  }
  emitCodePoint(o, a) {
    this.baseState !== f.Text && this.baseState !== f.InSpecialTag ? (this.sectionStart < this.entityStart && this.cbs.onattribdata(this.sectionStart, this.entityStart), this.sectionStart = this.entityStart + a, this.index = this.sectionStart - 1, this.cbs.onattribentity(o)) : (this.sectionStart < this.entityStart && this.cbs.ontext(this.sectionStart, this.entityStart), this.sectionStart = this.entityStart + a, this.index = this.sectionStart - 1, this.cbs.ontextentity(o, this.sectionStart));
  }
}
const { fromCodePoint: ko } = String, ni = /* @__PURE__ */ new Set([
  "input",
  "option",
  "optgroup",
  "select",
  "button",
  "datalist",
  "textarea"
]), ft = /* @__PURE__ */ new Set(["p"]), oi = /* @__PURE__ */ new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p"]), Fo = /* @__PURE__ */ new Set(["thead", "tbody"]), Mo = /* @__PURE__ */ new Set(["dd", "dt"]), Zo = /* @__PURE__ */ new Set(["rt", "rp"]), hr = /* @__PURE__ */ new Map([
  ["tr", /* @__PURE__ */ new Set(["tr", "th", "td"])],
  ["th", /* @__PURE__ */ new Set(["th"])],
  ["td", /* @__PURE__ */ new Set(["thead", "th", "td"])],
  ["body", /* @__PURE__ */ new Set(["head", "link", "script"])],
  ["a", /* @__PURE__ */ new Set(["a"])],
  ["li", /* @__PURE__ */ new Set(["li"])],
  ["p", ft],
  ["h1", oi],
  ["h2", oi],
  ["h3", oi],
  ["h4", oi],
  ["h5", oi],
  ["h6", oi],
  ["select", ni],
  ["input", ni],
  ["output", ni],
  ["button", ni],
  ["datalist", ni],
  ["textarea", ni],
  ["option", /* @__PURE__ */ new Set(["option"])],
  ["optgroup", /* @__PURE__ */ new Set(["optgroup", "option"])],
  ["dd", Mo],
  ["dt", Mo],
  ["address", ft],
  ["article", ft],
  ["aside", ft],
  ["blockquote", ft],
  ["details", ft],
  ["div", ft],
  ["dl", ft],
  ["fieldset", ft],
  ["figcaption", ft],
  ["figure", ft],
  ["footer", ft],
  ["form", ft],
  ["header", ft],
  ["hr", ft],
  ["main", ft],
  ["nav", ft],
  ["ol", ft],
  ["pre", ft],
  ["section", ft],
  ["table", ft],
  ["ul", ft],
  ["rt", Zo],
  ["rp", Zo],
  ["tbody", Fo],
  ["tfoot", Fo]
]), Po = "doctype", Ar = /* @__PURE__ */ new Set([
  "area",
  "base",
  "basefont",
  "br",
  "col",
  "command",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "isindex",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
]), lr = /* @__PURE__ */ new Set(["math", "svg"]), No = /* @__PURE__ */ new Set([
  "mi",
  "mo",
  "mn",
  "ms",
  "mtext",
  "annotation-xml",
  "foreignObject",
  "desc",
  "title"
]), Qo = /* @__PURE__ */ new Map([
  ["altglyph", "altGlyph"],
  ["altglyphdef", "altGlyphDef"],
  ["altglyphitem", "altGlyphItem"],
  ["animatecolor", "animateColor"],
  ["animatemotion", "animateMotion"],
  ["animatetransform", "animateTransform"],
  ["clippath", "clipPath"],
  ["feblend", "feBlend"],
  ["fecolormatrix", "feColorMatrix"],
  ["fecomponenttransfer", "feComponentTransfer"],
  ["fecomposite", "feComposite"],
  ["feconvolvematrix", "feConvolveMatrix"],
  ["fediffuselighting", "feDiffuseLighting"],
  ["fedisplacementmap", "feDisplacementMap"],
  ["fedistantlight", "feDistantLight"],
  ["fedropshadow", "feDropShadow"],
  ["feflood", "feFlood"],
  ["fefunca", "feFuncA"],
  ["fefuncb", "feFuncB"],
  ["fefuncg", "feFuncG"],
  ["fefuncr", "feFuncR"],
  ["fegaussianblur", "feGaussianBlur"],
  ["feimage", "feImage"],
  ["femerge", "feMerge"],
  ["femergenode", "feMergeNode"],
  ["femorphology", "feMorphology"],
  ["feoffset", "feOffset"],
  ["fepointlight", "fePointLight"],
  ["fespecularlighting", "feSpecularLighting"],
  ["fespotlight", "feSpotLight"],
  ["fetile", "feTile"],
  ["feturbulence", "feTurbulence"],
  ["foreignobject", "foreignObject"],
  ["glyphref", "glyphRef"],
  ["lineargradient", "linearGradient"],
  ["radialgradient", "radialGradient"],
  ["textpath", "textPath"]
]);
var be;
(function(s) {
  s[s.None = 0] = "None", s[s.Svg = 1] = "Svg", s[s.MathML = 2] = "MathML";
})(be || (be = {}));
const cr = /\s|\//;
class Mn {
  options;
  /** The start index of the last event. */
  startIndex = 0;
  /** The end index of the last event. */
  endIndex = 0;
  /**
   * Store the start index of the current open tag,
   * so we can update the start index for attributes.
   */
  openTagStart = 0;
  tagname = "";
  attribname = "";
  attribvalue = "";
  attribs = null;
  stack = [];
  foreignContext;
  cbs;
  lowerCaseTagNames;
  lowerCaseAttributeNames;
  recognizeSelfClosing;
  /** We are parsing HTML. Inverse of the `xmlMode` option. */
  htmlMode;
  tokenizer;
  buffers = [];
  bufferOffset = 0;
  /** The index of the last written buffer. Used when resuming after a `pause()`. */
  writeIndex = 0;
  /** Indicates whether the parser has finished running / `.end` has been called. */
  ended = !1;
  constructor(o, a = {}) {
    this.options = a, this.cbs = o ?? {}, this.htmlMode = !this.options.xmlMode, this.lowerCaseTagNames = a.lowerCaseTags ?? this.htmlMode, this.lowerCaseAttributeNames = a.lowerCaseAttributeNames ?? this.htmlMode, this.recognizeSelfClosing = a.recognizeSelfClosing ?? !this.htmlMode, this.tokenizer = new (a.Tokenizer ?? Ho)(this.options, this), this.foreignContext = [be.None], this.cbs.onparserinit?.(this);
  }
  // Tokenizer event handlers
  /**
   * @param start Start index for the current parser event.
   * @param endIndex End index for the current parser event.
   * @internal
   */
  ontext(o, a) {
    const A = this.getSlice(o, a);
    this.endIndex = a - 1, this.cbs.ontext?.(A), this.startIndex = a;
  }
  /**
   * @param cp Current Unicode code point.
   * @param endIndex End index for the current parser event.
   * @internal
   */
  ontextentity(o, a) {
    this.endIndex = a - 1, this.cbs.ontext?.(ko(o)), this.startIndex = a;
  }
  /** @internal */
  isInForeignContext() {
    return this.foreignContext[0] !== be.None;
  }
  /**
   * Checks if the current tag is a void element. Override this if you want
   * to specify your own additional void elements.
   * @param name Name of the pseudo selector.
   */
  isVoidElement(o) {
    return this.htmlMode && Ar.has(o);
  }
  /**
   * Read a tag name from the buffer.
   *
   * When `lowerCaseTagNames` is enabled (the default in HTML mode), the name
   * is lowercased and may be adjusted for SVG casing or the `image` → `img`
   * alias.
   * @param start Start index of the tag name in the buffer.
   * @param endIndex End index of the tag name in the buffer.
   */
  readTagName(o, a) {
    const A = this.lowerCaseTagNames ? this.getSlice(o, a).toLowerCase() : this.getSlice(o, a);
    if (!(this.lowerCaseTagNames && this.htmlMode))
      return A;
    if (this.foreignContext[0] === be.Svg)
      return Qo.get(A) ?? A;
    if (this.foreignContext.length > 1) {
      const u = Qo.get(A);
      if (u !== void 0 && this.stack.includes(u))
        return u;
    }
    return this.isInForeignContext() ? A : A === "image" ? "img" : A;
  }
  /**
   * @param start Start index for the current parser event.
   * @param endIndex End index for the current parser event.
   * @internal
   */
  onopentagname(o, a) {
    this.endIndex = a, this.emitOpenTag(this.readTagName(o, a));
  }
  emitOpenTag(o) {
    if (this.openTagStart = this.startIndex, this.tagname = o, this.htmlMode && o === "form" && this.stack.includes("form")) {
      this.tagname = "";
      return;
    }
    const a = this.htmlMode && hr.get(o);
    if (a)
      for (; this.stack.length > 0 && a.has(this.stack[0]); )
        this.popElement(!0);
    this.isVoidElement(o) || (this.stack.unshift(o), this.htmlMode && (o === "svg" ? this.foreignContext.unshift(be.Svg) : o === "math" ? this.foreignContext.unshift(be.MathML) : No.has(o) && this.foreignContext.unshift(be.None))), this.cbs.onopentagname?.(o), this.cbs.onopentag && (this.attribs = {});
  }
  endOpenTag(o) {
    this.startIndex = this.openTagStart, this.attribs && (this.cbs.onopentag?.(this.tagname, this.attribs, o), this.attribs = null), this.cbs.onclosetag && this.isVoidElement(this.tagname) && this.cbs.onclosetag(this.tagname, !0), this.tagname = "";
  }
  /**
   * @param endIndex End index for the current parser event.
   * @internal
   */
  onopentagend(o) {
    this.endIndex = o, this.endOpenTag(!1), this.startIndex = o + 1;
  }
  /**
   * @param start Start index for the current parser event.
   * @param endIndex End index for the current parser event.
   * @internal
   */
  onclosetag(o, a) {
    this.endIndex = a;
    const A = this.readTagName(o, a);
    if (this.isVoidElement(A))
      this.htmlMode && A === "br" && (this.cbs.onopentagname?.("br"), this.cbs.onopentag?.("br", {}, !0), this.cbs.onclosetag?.("br", !1));
    else {
      const u = this.stack.indexOf(A);
      if (u !== -1) {
        for (let _ = 0; _ < u; _++)
          this.popElement(!0);
        this.popElement(!1);
      } else this.htmlMode && A === "p" && (this.emitOpenTag("p"), this.closeCurrentTag(!0));
    }
    this.startIndex = a + 1;
  }
  /**
   * @param endIndex End index for the current parser event.
   * @internal
   */
  onselfclosingtag(o) {
    this.endIndex = o, this.recognizeSelfClosing || this.isInForeignContext() ? (this.closeCurrentTag(!1), this.startIndex = o + 1) : this.onopentagend(o);
  }
  /**
   * Pop the top element off the stack, emit a close event, and maintain
   * the foreign context stack.
   * @param implied Whether this close is implied (not from an explicit end tag).
   */
  popElement(o) {
    const a = this.stack.shift();
    this.htmlMode && (lr.has(a) || No.has(a)) && this.foreignContext.shift(), this.cbs.onclosetag?.(a, o);
  }
  closeCurrentTag(o) {
    const a = this.tagname;
    this.endOpenTag(o), this.stack[0] === a && this.popElement(!o);
  }
  /**
   * @param start Start index for the current parser event.
   * @param endIndex End index for the current parser event.
   * @internal
   */
  onattribname(o, a) {
    this.startIndex = o;
    const A = this.getSlice(o, a);
    this.attribname = this.lowerCaseAttributeNames ? A.toLowerCase() : A;
  }
  /**
   * @param start Start index for the current parser event.
   * @param endIndex End index for the current parser event.
   * @internal
   */
  onattribdata(o, a) {
    this.attribvalue += this.getSlice(o, a);
  }
  /**
   * @param cp Current Unicode code point.
   * @internal
   */
  onattribentity(o) {
    this.attribvalue += ko(o);
  }
  /**
   * @param quote Quote type used for the current attribute.
   * @param endIndex End index for the current parser event.
   * @internal
   */
  onattribend(o, a) {
    this.endIndex = a, this.cbs.onattribute?.(this.attribname, this.attribvalue, o === re.Double ? '"' : o === re.Single ? "'" : o === re.NoValue ? void 0 : null), this.attribs && !Object.hasOwn(this.attribs, this.attribname) && (this.attribs[this.attribname] = this.attribvalue), this.attribvalue = "";
  }
  getInstructionName(o) {
    const a = o.search(cr);
    let A = a < 0 ? o : o.substr(0, a);
    return this.lowerCaseTagNames && (A = A.toLowerCase()), A;
  }
  /**
   * @param start Start index for the current parser event.
   * @param endIndex End index for the current parser event.
   * @internal
   */
  ondeclaration(o, a) {
    this.endIndex = a;
    const A = this.getSlice(o, a);
    if (this.cbs.onprocessinginstruction) {
      const u = this.htmlMode ? this.lowerCaseTagNames ? Po : A.slice(0, Po.length) : this.getInstructionName(A);
      this.cbs.onprocessinginstruction(`!${u}`, `!${A}`);
    }
    this.startIndex = a + 1;
  }
  /**
   * @param start Start index for the current parser event.
   * @param endIndex End index for the current parser event.
   * @internal
   */
  onprocessinginstruction(o, a) {
    this.endIndex = a;
    const A = this.getSlice(o, a);
    if (this.cbs.onprocessinginstruction) {
      const u = this.getInstructionName(A);
      this.cbs.onprocessinginstruction(`?${u}`, `?${A}`);
    }
    this.startIndex = a + 1;
  }
  /**
   * @param start Start index for the current parser event.
   * @param endIndex End index for the current parser event.
   * @param offset Offset applied when computing parser indices.
   * @internal
   */
  oncomment(o, a, A) {
    this.endIndex = a, this.cbs.oncomment?.(this.getSlice(o, a - A)), this.cbs.oncommentend?.(), this.startIndex = a + 1;
  }
  /**
   * @param start Start index for the current parser event.
   * @param endIndex End index for the current parser event.
   * @param offset Offset applied when computing parser indices.
   * @internal
   */
  oncdata(o, a, A) {
    this.endIndex = a;
    const u = this.getSlice(o, a - A);
    !this.htmlMode || this.options.recognizeCDATA ? (this.cbs.oncdatastart?.(), this.cbs.ontext?.(u), this.cbs.oncdataend?.()) : this.isInForeignContext() ? this.cbs.ontext?.(u) : (this.cbs.oncomment?.(`[CDATA[${u}]]`), this.cbs.oncommentend?.()), this.startIndex = a + 1;
  }
  /** @internal */
  onend() {
    if (this.cbs.onclosetag) {
      this.endIndex = this.startIndex;
      for (let o = 0; o < this.stack.length; o++)
        this.cbs.onclosetag(this.stack[o], !0);
    }
    this.cbs.onend?.();
  }
  /**
   * Resets the parser to a blank state, ready to parse a new HTML document
   */
  reset() {
    this.cbs.onreset?.(), this.tokenizer.reset(), this.tagname = "", this.attribname = "", this.attribvalue = "", this.attribs = null, this.stack.length = 0, this.startIndex = 0, this.endIndex = 0, this.cbs.onparserinit?.(this), this.buffers.length = 0, this.foreignContext.length = 0, this.foreignContext.unshift(be.None), this.bufferOffset = 0, this.writeIndex = 0, this.ended = !1;
  }
  /**
   * Resets the parser, then parses a complete document and
   * pushes it to the handler.
   * @param data Document to parse.
   */
  parseComplete(o) {
    this.reset(), this.end(o);
  }
  getSlice(o, a) {
    if (o === a)
      return "";
    for (; o - this.bufferOffset >= this.buffers[0].length; )
      this.shiftBuffer();
    let A = this.buffers[0].slice(o - this.bufferOffset, a - this.bufferOffset);
    for (; a - this.bufferOffset > this.buffers[0].length; )
      this.shiftBuffer(), A += this.buffers[0].slice(0, a - this.bufferOffset);
    return A;
  }
  shiftBuffer() {
    this.bufferOffset += this.buffers[0].length, this.writeIndex--, this.buffers.shift();
  }
  /**
   * Parses a chunk of data and calls the corresponding callbacks.
   * @param chunk Chunk to parse.
   */
  write(o) {
    if (this.ended) {
      this.cbs.onerror?.(new Error(".write() after done!"));
      return;
    }
    this.buffers.push(o), this.tokenizer.running && (this.tokenizer.write(o), this.writeIndex++);
  }
  /**
   * Parses the end of the buffer and clears the stack, calls onend.
   * @param chunk Optional final chunk to parse.
   */
  end(o) {
    if (this.ended) {
      this.cbs.onerror?.(new Error(".end() after done!"));
      return;
    }
    o && this.write(o), this.ended = !0, this.tokenizer.end();
  }
  /**
   * Pauses parsing. The parser won't emit events until `resume` is called.
   */
  pause() {
    this.tokenizer.pause();
  }
  /**
   * Resumes parsing after `pause` was called.
   */
  resume() {
    for (this.tokenizer.resume(); this.tokenizer.running && this.writeIndex < this.buffers.length; )
      this.tokenizer.write(this.buffers[this.writeIndex++]);
    this.ended && this.tokenizer.end();
  }
}
var $;
(function(s) {
  s.Root = "root", s.Text = "text", s.Directive = "directive", s.Comment = "comment", s.Script = "script", s.Style = "style", s.Tag = "tag", s.CDATA = "cdata", s.Doctype = "doctype";
})($ || ($ = {}));
function Jo(s) {
  return s.type === $.Tag || s.type === $.Script || s.type === $.Style;
}
const Uo = $.Root, Vo = $.Text, jo = $.Directive, Xo = $.Comment, qo = $.Script, $o = $.Style, ts = $.Tag, es = $.CDATA, ur = $.Doctype, dr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CDATA: es,
  Comment: Xo,
  Directive: jo,
  Doctype: ur,
  get ElementType() {
    return $;
  },
  Root: Uo,
  Script: qo,
  Style: $o,
  Tag: ts,
  Text: Vo,
  isTag: Jo
}, Symbol.toStringTag, { value: "Module" }));
class is {
  /** Parent of the node */
  parent = null;
  /** Previous sibling */
  prev = null;
  /** Next sibling */
  next = null;
  /** The start index of the node. Requires `withStartIndices` on the handler to be `true. */
  startIndex = null;
  /** The end index of the node. Requires `withEndIndices` on the handler to be `true. */
  endIndex = null;
  // Read-write aliases for properties
  /**
   * Same as {@link parent}.
   * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
   */
  get parentNode() {
    return this.parent;
  }
  set parentNode(o) {
    this.parent = o;
  }
  /**
   * Same as {@link prev}.
   * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
   */
  get previousSibling() {
    return this.prev;
  }
  set previousSibling(o) {
    this.prev = o;
  }
  /**
   * Same as {@link next}.
   * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
   */
  get nextSibling() {
    return this.next;
  }
  set nextSibling(o) {
    this.next = o;
  }
  /**
   * Clone this node, and optionally its children.
   * @param recursive Clone child nodes as well.
   * @returns A clone of the node.
   */
  cloneNode(o = !1) {
    return hs(this, o);
  }
}
class Zn extends is {
  data;
  /**
   * @param data The content of the data node
   */
  constructor(o) {
    super(), this.data = o;
  }
  /**
   * Same as {@link data}.
   * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
   */
  get nodeValue() {
    return this.data;
  }
  set nodeValue(o) {
    this.data = o;
  }
}
class Ln extends Zn {
  type = $.Text;
  get nodeType() {
    return 3;
  }
}
class ns extends Zn {
  type = $.Comment;
  get nodeType() {
    return 8;
  }
}
class os extends Zn {
  type = $.Directive;
  name;
  constructor(o, a) {
    super(a), this.name = o;
  }
  get nodeType() {
    return 1;
  }
  /** If this is a doctype, the document type name (parse5 only). */
  "x-name";
  /** If this is a doctype, the document type public identifier (parse5 only). */
  "x-publicId";
  /** If this is a doctype, the document type system identifier (parse5 only). */
  "x-systemId";
}
class Pn extends is {
  children;
  /**
   * @param children Children of the node. Only certain node types can have children.
   */
  constructor(o) {
    super(), this.children = o;
  }
  // Aliases
  /** First child of the node. */
  get firstChild() {
    return this.children[0] ?? null;
  }
  /** Last child of the node. */
  get lastChild() {
    return this.children.length > 0 ? this.children[this.children.length - 1] : null;
  }
  /**
   * Same as {@link children}.
   * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
   */
  get childNodes() {
    return this.children;
  }
  set childNodes(o) {
    this.children = o;
  }
}
class ss extends Pn {
  type = $.CDATA;
  get nodeType() {
    return 4;
  }
}
class Tn extends Pn {
  type = $.Root;
  get nodeType() {
    return 9;
  }
}
let rs = class extends Pn {
  name;
  attribs;
  type;
  /**
   * @param name Name of the tag, eg. `div`, `span`.
   * @param attribs Object mapping attribute names to attribute values.
   * @param children Children of the node.
   * @param type Node type used for the new node instance.
   */
  constructor(o, a, A = [], u = o === "script" ? $.Script : o === "style" ? $.Style : $.Tag) {
    super(A), this.name = o, this.attribs = a, this.type = u;
  }
  get nodeType() {
    return 1;
  }
  // DOM Level 1 aliases
  /**
   * Same as {@link name}.
   * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
   */
  get tagName() {
    return this.name;
  }
  set tagName(o) {
    this.name = o;
  }
  get attributes() {
    return Object.keys(this.attribs).map((o) => ({
      name: o,
      value: this.attribs[o],
      namespace: this["x-attribsNamespace"]?.[o],
      prefix: this["x-attribsPrefix"]?.[o]
    }));
  }
  /** Element namespace (parse5 only). */
  namespace;
  /** Element attribute namespaces (parse5 only). */
  "x-attribsNamespace";
  /** Element attribute namespace-related prefixes (parse5 only). */
  "x-attribsPrefix";
};
function $t(s) {
  return Jo(s);
}
function Nn(s) {
  return s.type === $.CDATA;
}
function si(s) {
  return s.type === $.Text;
}
function as(s) {
  return s.type === $.Comment;
}
function fr(s) {
  return s.type === $.Directive;
}
function mr(s) {
  return s.type === $.Root;
}
function me(s) {
  return Object.hasOwn(s, "children");
}
function hs(s, o = !1) {
  let a;
  if (si(s))
    a = new Ln(s.data);
  else if (as(s))
    a = new ns(s.data);
  else if ($t(s)) {
    const A = o ? Bn(s.children) : [], u = new rs(s.name, { ...s.attribs }, A);
    for (const _ of A)
      _.parent = u;
    s.namespace != null && (u.namespace = s.namespace), s["x-attribsNamespace"] && (u["x-attribsNamespace"] = { ...s["x-attribsNamespace"] }), s["x-attribsPrefix"] && (u["x-attribsPrefix"] = { ...s["x-attribsPrefix"] }), a = u;
  } else if (Nn(s)) {
    const A = o ? Bn(s.children) : [], u = new ss(A);
    for (const _ of A)
      _.parent = u;
    a = u;
  } else if (mr(s)) {
    const A = o ? Bn(s.children) : [], u = new Tn(A);
    for (const _ of A)
      _.parent = u;
    s["x-mode"] && (u["x-mode"] = s["x-mode"]), a = u;
  } else if (fr(s)) {
    const A = new os(s.name, s.data);
    s["x-name"] != null && (A["x-name"] = s["x-name"], A["x-publicId"] = s["x-publicId"], A["x-systemId"] = s["x-systemId"]), a = A;
  } else
    throw new Error(`Not implemented yet: ${s.type}`);
  return a.startIndex = s.startIndex, a.endIndex = s.endIndex, s.sourceCodeLocation != null && (a.sourceCodeLocation = s.sourceCodeLocation), a;
}
function Bn(s) {
  const o = s.map((a) => hs(a, !0));
  for (let a = 1; a < o.length; a++)
    o[a].prev = o[a - 1], o[a - 1].next = o[a];
  return o;
}
const Wo = {
  withStartIndices: !1,
  withEndIndices: !1,
  xmlMode: !1
};
class $i {
  /** The elements of the DOM */
  dom = [];
  /** The root element for the DOM */
  root = new Tn(this.dom);
  /** Called once parsing has completed. */
  callback;
  /** Settings for the handler. */
  options;
  /** Callback whenever a tag is closed. */
  elementCB;
  /** Indicated whether parsing has been completed. */
  done = !1;
  /** Stack of open tags. */
  tagStack = [this.root];
  /** A data node that is still being written to. */
  lastNode = null;
  /** Reference to the parser instance. Used for location information. */
  parser = null;
  /**
   * @param callback Called once parsing has completed.
   * @param options Settings for the handler.
   * @param elementCB Callback whenever a tag is closed.
   */
  constructor(o, a, A) {
    typeof a == "function" && (A = a, a = Wo), typeof o == "object" && (a = o, o = void 0), this.callback = o ?? null, this.options = a ?? Wo, this.elementCB = A ?? null;
  }
  onparserinit(o) {
    this.parser = o;
  }
  // Resets the handler back to starting state
  onreset() {
    this.dom = [], this.root = new Tn(this.dom), this.done = !1, this.tagStack = [this.root], this.lastNode = null, this.parser = null;
  }
  // Signals the handler that parsing is done
  onend() {
    this.done || (this.done = !0, this.parser = null, this.handleCallback(null));
  }
  onerror(o) {
    this.handleCallback(o);
  }
  onclosetag() {
    this.lastNode = null;
    const o = this.tagStack.pop();
    this.options.withEndIndices && this.parser && (o.endIndex = this.parser.endIndex), this.elementCB && this.elementCB(o);
  }
  onopentag(o, a) {
    const A = this.options.xmlMode ? $.Tag : void 0, u = new rs(o, a, void 0, A);
    this.addNode(u), this.tagStack.push(u);
  }
  ontext(o) {
    const { lastNode: a } = this;
    if (a && a.type === $.Text)
      a.data += o, this.options.withEndIndices && this.parser && (a.endIndex = this.parser.endIndex);
    else {
      const A = new Ln(o);
      this.addNode(A), this.lastNode = A;
    }
  }
  oncomment(o) {
    if (this.lastNode && this.lastNode.type === $.Comment) {
      this.lastNode.data += o;
      return;
    }
    const a = new ns(o);
    this.addNode(a), this.lastNode = a;
  }
  oncommentend() {
    this.lastNode = null;
  }
  oncdatastart() {
    const o = new Ln(""), a = new ss([o]);
    this.addNode(a), o.parent = a, this.lastNode = o;
  }
  oncdataend() {
    this.lastNode = null;
  }
  onprocessinginstruction(o, a) {
    const A = new os(o, a);
    this.addNode(A);
  }
  handleCallback(o) {
    if (typeof this.callback == "function")
      this.callback(o, this.dom);
    else if (o)
      throw o;
  }
  addNode(o) {
    const a = this.tagStack[this.tagStack.length - 1], A = a.children[a.children.length - 1];
    this.options.withStartIndices && this.parser && (o.startIndex = this.parser.startIndex), this.options.withEndIndices && this.parser && (o.endIndex = this.parser.endIndex), a.children.push(o), A && (o.prev = A, A.next = o), o.parent = a, this.lastNode = null;
  }
}
function Ci(s, o, a = !0, A = Number.POSITIVE_INFINITY) {
  return As(s, Array.isArray(o) ? o : [o], a, A);
}
function As(s, o, a, A) {
  const u = [], _ = [Array.isArray(o) ? o : [o]], x = [0];
  for (; ; ) {
    if (x[0] >= _[0].length) {
      if (x.length === 1)
        return u;
      _.shift(), x.shift();
      continue;
    }
    const Q = _[0][x[0]++];
    if (s(Q) && (u.push(Q), --A <= 0))
      return u;
    a && me(Q) && Q.children.length > 0 && (x.unshift(0), _.unshift(Q.children));
  }
}
function Qn(s, o, a = !0) {
  const A = Array.isArray(o) ? o : [o];
  for (const u of A) {
    if ($t(u) && s(u))
      return u;
    if (a && me(u) && u.children.length > 0) {
      const _ = Qn(s, u.children, !0);
      if (_)
        return _;
    }
  }
  return null;
}
function ls(s, o) {
  return (Array.isArray(o) ? o : [o]).some((a) => $t(a) && s(a) || me(a) && ls(s, a.children));
}
function pr(s, o) {
  const a = [], A = [Array.isArray(o) ? o : [o]], u = [0];
  for (; ; ) {
    if (u[0] >= A[0].length) {
      if (A.length === 1)
        return a;
      A.shift(), u.shift();
      continue;
    }
    const _ = A[0][u[0]++];
    $t(_) && s(_) && a.push(_), me(_) && _.children.length > 0 && (u.unshift(0), A.unshift(_.children));
  }
}
const tn = {
  tag_name(s) {
    return typeof s == "function" ? (o) => $t(o) && s(o.name) : s === "*" ? $t : (o) => $t(o) && o.name === s;
  },
  tag_type(s) {
    return typeof s == "function" ? (o) => s(o.type) : (o) => o.type === s;
  },
  tag_contains(s) {
    return typeof s == "function" ? (o) => si(o) && s(o.data) : (o) => si(o) && o.data === s;
  }
};
function Wn(s, o) {
  return typeof o == "function" ? (a) => $t(a) && o(a.attribs[s]) : (a) => $t(a) && a.attribs[s] === o;
}
function gr(s, o) {
  return (a) => s(a) || o(a);
}
function cs(s) {
  const o = Object.keys(s).map((a) => {
    const A = s[a];
    return Object.hasOwn(tn, a) ? tn[a](A) : Wn(a, A);
  });
  return o.length === 0 ? null : o.reduce(gr);
}
function _r(s, o) {
  const a = cs(s);
  return a ? a(o) : !0;
}
function yr(s, o, a, A = Number.POSITIVE_INFINITY) {
  const u = cs(s);
  return u ? Ci(u, o, a, A) : [];
}
function vr(s, o, a = !0) {
  return Array.isArray(o) || (o = [o]), Qn(Wn("id", s), o, a);
}
function ri(s, o, a = !0, A = Number.POSITIVE_INFINITY) {
  return Ci(tn.tag_name(s), o, a, A);
}
function xr(s, o, a = !0, A = Number.POSITIVE_INFINITY) {
  return Ci(Wn("class", s), o, a, A);
}
function br(s, o, a = !0, A = Number.POSITIVE_INFINITY) {
  return Ci(tn.tag_type(s), o, a, A);
}
const wr = /* @__PURE__ */ new Map([
  [34, "&quot;"],
  [38, "&amp;"],
  [39, "&apos;"],
  [60, "&lt;"],
  [62, "&gt;"]
]), Ir = typeof String.prototype.codePointAt == "function" ? (s, o) => s.codePointAt(o) : (
  // http://mathiasbynens.be/notes/javascript-encoding#surrogate-formulae
  (s, o) => (s.charCodeAt(o) & 64512) === 55296 ? (s.charCodeAt(o) - 55296) * 1024 + s.charCodeAt(o + 1) - 56320 + 65536 : s.charCodeAt(o)
), Cr = 1342177476;
function us(s) {
  let o, a = 0;
  const { length: A } = s;
  for (let u = 0; u < A; u++) {
    const _ = s.charCodeAt(u);
    if (_ < 128 && ((Cr >>> _ & 1) === 0 || _ >= 64 || _ < 32))
      continue;
    if (o === void 0 ? o = s.substring(0, u) : a !== u && (o += s.substring(a, u)), _ < 64) {
      o += wr.get(_), a = u + 1;
      continue;
    }
    const x = Ir(s, u);
    o += `&#x${x.toString(16)};`, x !== _ && u++, a = u + 1;
  }
  return o === void 0 ? s : (a < A && (o += s.substr(a)), o);
}
function ds(s, o) {
  return function(A) {
    let u, _ = 0, x = "";
    for (; u = s.exec(A); )
      _ !== u.index && (x += A.substring(_, u.index)), x += o.get(u[0].charCodeAt(0)), _ = u.index + 1;
    return x + A.substring(_);
  };
}
const Br = /* @__PURE__ */ ds(/["&\u00A0]/g, /* @__PURE__ */ new Map([
  [34, "&quot;"],
  [38, "&amp;"],
  [160, "&nbsp;"]
])), Sr = /* @__PURE__ */ ds(/[&<>\u00A0]/g, /* @__PURE__ */ new Map([
  [38, "&amp;"],
  [60, "&lt;"],
  [62, "&gt;"],
  [160, "&nbsp;"]
])), Er = new Map("altGlyph altGlyphDef altGlyphItem animateColor animateMotion animateTransform clipPath feBlend feColorMatrix feComponentTransfer feComposite feConvolveMatrix feDiffuseLighting feDisplacementMap feDistantLight feDropShadow feFlood feFuncA feFuncB feFuncG feFuncR feGaussianBlur feImage feMerge feMergeNode feMorphology feOffset fePointLight feSpecularLighting feSpotLight feTile feTurbulence foreignObject glyphRef linearGradient radialGradient textPath".split(" ").map((s) => [s.toLowerCase(), s])), Dr = new Map("definitionURL attributeName attributeType baseFrequency baseProfile calcMode clipPathUnits diffuseConstant edgeMode filterUnits glyphRef gradientTransform gradientUnits kernelMatrix kernelUnitLength keyPoints keySplines keyTimes lengthAdjust limitingConeAngle markerHeight markerUnits markerWidth maskContentUnits maskUnits numOctaves pathLength patternContentUnits patternTransform patternUnits pointsAtX pointsAtY pointsAtZ preserveAlpha preserveAspectRatio primitiveUnits refX refY repeatCount repeatDur requiredExtensions requiredFeatures specularConstant specularExponent spreadMethod startOffset stdDeviation stitchTiles surfaceScale systemLanguage tableValues targetX targetY textLength viewBox viewTarget xChannelSelector yChannelSelector zoomAndPan".split(" ").map((s) => [s.toLowerCase(), s])), Lr = new Set("style script xmp iframe noembed noframes plaintext noscript".split(" ")), Tr = new Set("area base basefont br col command embed frame hr img input isindex keygen link meta param source track wbr".split(" ")), kr = /* @__PURE__ */ new Set(["svg", "math"]), Fr = new Set("mi mo mn ms mtext annotation-xml foreignObject desc title".split(" "));
function Mr(s, o = {}) {
  const a = "length" in s ? s : [s], A = o.xmlMode ?? !1;
  let u = "";
  for (let _ = 0; _ < a.length; _++)
    u += ms(a[_], o, A);
  return u;
}
function fs(s, o, a) {
  let A = "";
  for (let u = 0; u < s.length; u++)
    A += ms(s[u], o, a);
  return A;
}
function ms(s, o, a) {
  switch (s.type) {
    case Uo:
      return fs(s.children, o, a);
    case jo:
      return `<${s.data}>`;
    case Xo:
      return `<!--${s.data}-->`;
    case es:
      return `<![CDATA[${s.children[0].data}]]>`;
    case qo:
    case $o:
    case ts:
      return Zr(s, o, a);
    case Vo: {
      const A = s, u = A.data || "";
      return (o.encodeEntities ?? o.decodeEntities) !== !1 && !(!a && A.parent && Lr.has(A.parent.name)) ? a || o.encodeEntities !== "utf8" ? us(u) : Sr(u) : u;
    }
  }
}
function Zr(s, o, a) {
  a === "foreign" && (s.name = Er.get(s.name) ?? s.name, s.parent && Fr.has(s.parent.name) && (a = !1)), !a && kr.has(s.name) && (a = "foreign");
  const { name: A, children: u } = s, _ = !a && Tr.has(A);
  let x = `<${A}${Nr(s.attribs, o, a)}`;
  return u.length === 0 && (a ? o.selfClosingTags !== !1 : o.selfClosingTags && _) ? x += a ? "/>" : " />" : (x += ">", u.length > 0 && (x += fs(u, o, a)), _ || (x += `</${A}>`)), x;
}
function Pr(s) {
  return s.replaceAll('"', "&quot;");
}
function Nr(s, o, a) {
  if (!s)
    return "";
  const A = (o.encodeEntities ?? o.decodeEntities) === !1 ? Pr : a || o.encodeEntities !== "utf8" ? us : Br, u = a === "foreign", _ = !!(o.emptyAttrs ?? a);
  let x = "";
  for (const Q in s) {
    if (!Object.hasOwn(s, Q))
      continue;
    const E = s[Q], st = u ? Dr.get(Q) ?? Q : Q;
    x += !_ && (E == null || E === "") ? ` ${st}` : ` ${st}="${A(E == null ? "" : String(E))}"`;
  }
  return x;
}
function ps(s, o) {
  return Mr(s, o);
}
function Qr(s, o) {
  return me(s) ? s.children.map((a) => ps(a, o)).join("") : "";
}
function qi(s) {
  return Array.isArray(s) ? s.map(qi).join("") : $t(s) ? s.name === "br" ? `
` : qi(s.children) : Nn(s) ? qi(s.children) : si(s) ? s.data : "";
}
function en(s) {
  return Array.isArray(s) ? s.map(en).join("") : me(s) && !as(s) ? en(s.children) : si(s) ? s.data : "";
}
function kn(s) {
  return Array.isArray(s) ? s.map(kn).join("") : me(s) && (s.type === $.Tag || Nn(s)) ? kn(s.children) : si(s) ? s.data : "";
}
function Gn(s) {
  const o = nn(Or, s);
  return o ? o.name === "feed" ? Wr(o) : Gr(o) : null;
}
function Wr(s) {
  const o = s.children, a = {
    type: "atom",
    items: ri("entry", o).map((_) => {
      const { children: x } = _, Q = { media: gs(x) };
      zt(Q, "id", "id", x), zt(Q, "title", "title", x);
      const E = nn("link", x)?.attribs.href;
      E && (Q.link = E);
      const st = ke("summary", x) || ke("content", x);
      st && (Q.description = st);
      const vt = ke("updated", x);
      return vt && (Q.pubDate = new Date(vt)), Q;
    })
  };
  zt(a, "id", "id", o), zt(a, "title", "title", o);
  const A = nn("link", o)?.attribs.href;
  A && (a.link = A), zt(a, "description", "subtitle", o);
  const u = ke("updated", o);
  return u && (a.updated = new Date(u)), zt(a, "author", "email", o, !0), a;
}
function Gr(s) {
  const o = nn("channel", s.children)?.children ?? [], a = {
    type: s.name.substr(0, 3),
    id: "",
    items: ri("item", s.children).map((u) => {
      const { children: _ } = u, x = { media: gs(_) };
      zt(x, "id", "guid", _), zt(x, "title", "title", _), zt(x, "link", "link", _), zt(x, "description", "description", _);
      const Q = ke("pubDate", _) || ke("dc:date", _);
      return Q && (x.pubDate = new Date(Q)), x;
    })
  };
  zt(a, "title", "title", o), zt(a, "link", "link", o), zt(a, "description", "description", o);
  const A = ke("lastBuildDate", o);
  return A && (a.updated = new Date(A)), zt(a, "author", "managingEditor", o, !0), a;
}
const Kr = ["url", "type", "lang"], Rr = [
  "fileSize",
  "bitrate",
  "framerate",
  "samplingrate",
  "channels",
  "duration",
  "height",
  "width"
];
function gs(s) {
  return ri("media:content", s).map((o) => {
    const { attribs: a } = o, A = {
      medium: a.medium,
      isDefault: !!a.isDefault
    };
    for (const u of Kr)
      a[u] && (A[u] = a[u]);
    for (const u of Rr)
      a[u] && (A[u] = Number.parseInt(a[u], 10));
    return a.expression && (A.expression = a.expression), A;
  });
}
function nn(s, o) {
  return ri(s, o, !0, 1)[0];
}
function ke(s, o, a = !1) {
  return en(ri(s, o, a, 1)).trim();
}
function zt(s, o, a, A, u = !1) {
  const _ = ke(a, A, u);
  _ && (s[o] = _);
}
function Or(s) {
  return s === "rss" || s === "feed" || s === "rdf:RDF";
}
function Yr(s) {
  let o = s.length;
  for (; --o >= 0; ) {
    const a = s[o];
    if (o > 0 && s.lastIndexOf(a, o - 1) >= 0) {
      s.splice(o, 1);
      continue;
    }
    for (let A = a.parent; A; A = A.parent)
      if (s.includes(A)) {
        s.splice(o, 1);
        break;
      }
  }
  return s;
}
var qt;
(function(s) {
  s[s.DISCONNECTED = 1] = "DISCONNECTED", s[s.PRECEDING = 2] = "PRECEDING", s[s.FOLLOWING = 4] = "FOLLOWING", s[s.CONTAINS = 8] = "CONTAINS", s[s.CONTAINED_BY = 16] = "CONTAINED_BY";
})(qt || (qt = {}));
function _s(s, o) {
  const a = [], A = [];
  if (s === o)
    return 0;
  let u = me(s) ? s : s.parent;
  for (; u; )
    a.unshift(u), u = u.parent;
  for (u = me(o) ? o : o.parent; u; )
    A.unshift(u), u = u.parent;
  const _ = Math.min(a.length, A.length);
  let x = 0;
  for (; x < _ && a[x] === A[x]; )
    x++;
  if (x === 0)
    return qt.DISCONNECTED;
  const Q = a[x - 1], E = Q.children, st = a[x], vt = A[x];
  return E.indexOf(st) > E.indexOf(vt) ? Q === o ? qt.FOLLOWING | qt.CONTAINED_BY : qt.FOLLOWING : Q === s ? qt.PRECEDING | qt.CONTAINS : qt.PRECEDING;
}
function zr(s) {
  return s = s.filter((o, a, A) => !A.includes(o, a + 1)), s.sort((o, a) => {
    const A = _s(o, a);
    return A & qt.PRECEDING ? -1 : A & qt.FOLLOWING ? 1 : 0;
  }), s;
}
function Bi(s) {
  if (s.prev && (s.prev.next = s.next), s.next && (s.next.prev = s.prev), s.parent) {
    const o = s.parent.children, a = o.lastIndexOf(s);
    a !== -1 && o.splice(a, 1);
  }
  s.next = null, s.prev = null, s.parent = null;
}
function Hr(s, o) {
  if (o.prev = s.prev, o.prev && (o.prev.next = o), o.next = s.next, o.next && (o.next.prev = o), o.parent = s.parent, o.parent) {
    const { children: a } = o.parent, A = a.lastIndexOf(s);
    if (A === -1)
      return;
    a[A] = o, s.parent = null;
  }
}
function Jr(s, o) {
  if (Bi(o), o.next = null, o.parent = s, s.children.push(o) > 1) {
    const a = s.children[s.children.length - 2];
    a.next = o, o.prev = a;
  } else
    o.prev = null;
}
function Ur(s, o) {
  Bi(o);
  const { parent: a } = s, A = s.next;
  if (o.next = A, o.prev = s, s.next = o, o.parent = a, A) {
    if (A.prev = o, a) {
      const u = a.children;
      u.splice(u.lastIndexOf(A), 0, o);
    }
  } else a && a.children.push(o);
}
function Vr(s, o) {
  if (Bi(o), o.parent = s, o.prev = null, s.children.unshift(o) === 1)
    o.next = null;
  else {
    const a = s.children[1];
    a.prev = o, o.next = a;
  }
}
function jr(s, o) {
  Bi(o);
  const { parent: a } = s;
  if (a) {
    const A = a.children;
    A.splice(A.indexOf(s), 0, o);
  }
  s.prev && (s.prev.next = o), o.parent = a, o.prev = s.prev, o.next = s, s.prev = o;
}
function ys(s) {
  return me(s) ? s.children : [];
}
function vs(s) {
  return s.parent || null;
}
function Xr(s) {
  const o = vs(s);
  if (o != null)
    return ys(o);
  const a = [s];
  let { prev: A, next: u } = s;
  for (; A != null; )
    a.unshift(A), { prev: A } = A;
  for (; u != null; )
    a.push(u), { next: u } = u;
  return a;
}
function qr(s, o) {
  const { attribs: a } = s;
  return a?.[o];
}
function $r(s, o) {
  const { attribs: a } = s;
  return a != null && Object.hasOwn(a, o) && a[o] != null;
}
function ta(s) {
  return s.name;
}
function ea(s) {
  let { next: o } = s;
  for (; o !== null && !$t(o); )
    ({ next: o } = o);
  return o;
}
function ia(s) {
  let { prev: o } = s;
  for (; o !== null && !$t(o); )
    ({ prev: o } = o);
  return o;
}
const na = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get DocumentPosition() {
    return qt;
  },
  append: Ur,
  appendChild: Jr,
  compareDocumentPosition: _s,
  existsOne: ls,
  filter: Ci,
  find: As,
  findAll: pr,
  findOne: Qn,
  getAttributeValue: qr,
  getChildren: ys,
  getElementById: vr,
  getElements: yr,
  getElementsByClassName: xr,
  getElementsByTagName: ri,
  getElementsByTagType: br,
  getFeed: Gn,
  getInnerHTML: Qr,
  getName: ta,
  getOuterHTML: ps,
  getParent: vs,
  getSiblings: Xr,
  getText: qi,
  hasAttrib: $r,
  innerText: kn,
  nextElementSibling: ea,
  prepend: jr,
  prependChild: Vr,
  prevElementSibling: ia,
  removeElement: Bi,
  removeSubsets: Yr,
  replaceElement: Hr,
  testElement: _r,
  textContent: en,
  uniqueSort: zr
}, Symbol.toStringTag, { value: "Module" }));
function xs(s, o) {
  const a = new $i(void 0, o);
  return new Mn(a, o).end(s), a.root;
}
function oa(s, o, a) {
  const A = new $i((u) => s(u, A.root), o, a);
  return new Mn(A, o);
}
const sa = { xmlMode: !0 };
function ra(s, o = sa) {
  return Gn(xs(s, o).children);
}
const aa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DefaultHandler: $i,
  DomHandler: $i,
  DomUtils: na,
  ElementType: dr,
  Parser: Mn,
  get QuoteType() {
    return re;
  },
  Tokenizer: Ho,
  createDocumentStream: oa,
  getFeed: Gn,
  parseDocument: xs,
  parseFeed: ra
}, Symbol.toStringTag, { value: "Module" })), ha = /* @__PURE__ */ Ds(aa);
var Sn, Go;
function Aa() {
  return Go || (Go = 1, Sn = (s) => {
    if (typeof s != "string")
      throw new TypeError("Expected a string");
    return s.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
  }), Sn;
}
var En, Ko;
function la() {
  if (Ko) return En;
  Ko = 1;
  const s = ha, o = Aa(), { isPlainObject: a } = Ls(), A = Ts(), { parse: u } = ks(), { naughtyHref: _ } = Fs(), x = [
    "img",
    "audio",
    "video",
    "picture",
    "svg",
    "object",
    "map",
    "iframe",
    "embed"
  ], Q = ["script", "style"], E = [
    "animate",
    "animatecolor",
    "animatemotion",
    "animatetransform",
    "set"
  ], st = ["href"], vt = ["debug", "info", "warn", "error"];
  function et(O) {
    const m = O && O.logger || console, X = {};
    for (const bt of vt)
      X[bt] = typeof m[bt] == "function" ? (...J) => m[bt](...J) : (...J) => console[bt](...J);
    return X;
  }
  function ht(O, m) {
    O && Object.keys(O).forEach(function(X) {
      m(O[X], X);
    });
  }
  function xt(O, m) {
    return {}.hasOwnProperty.call(O, m);
  }
  function Gt(O, m) {
    return !Array.isArray(O) || !Array.isArray(m) ? m : O.concat(m);
  }
  function it(O, m) {
    const X = /* @__PURE__ */ Object.create(null);
    for (const bt of [O, m])
      for (const J of Object.keys(bt))
        X[J] = xt(X, J) ? X[J].concat(bt[J]) : bt[J];
    return X;
  }
  function Ie(O, m) {
    const X = [];
    return ht(O, function(bt) {
      m(bt) && X.push(bt);
    }), X;
  }
  function He(O) {
    for (const m in O)
      if (xt(O, m))
        return !1;
    return !0;
  }
  function Fe(O) {
    return O.map(function(m) {
      if (!m.url)
        throw new Error("URL missing");
      return m.url + (m.w ? ` ${m.w}w` : "") + (m.h ? ` ${m.h}h` : "") + (m.d ? ` ${m.d}x` : "");
    }).join(", ");
  }
  En = Ht;
  const Bt = /^[^\0\t\n\f\r /<=>]+$/, pe = 8;
  function Ht(O, m, X) {
    if (O == null)
      return "";
    const bt = X && X.depth || 0, J = X && X.iframeFallbackDepth || 0;
    typeof O == "number" && (O = O.toString());
    let S = "", Tt = "";
    function Kt(d, y) {
      const g = this;
      this.tag = d, this.attribs = y || {}, this.tagPosition = S.length, this.text = "", this.openingTagLength = 0, this.mediaChildren = [], this.updateParentNodeText = function() {
        if (U.length) {
          const w = U[U.length - 1];
          w.text += g.text;
        }
      }, this.updateParentNodeMediaChildren = function() {
        U.length && x.includes(this.tag) && U[U.length - 1].mediaChildren.push(this.tag);
      };
    }
    m = Object.assign({}, Ht.defaults, m), m.parser = Object.assign({}, Ce, m.parser);
    const wt = et(m), kt = function(d) {
      return m.allowedTags === !1 || (m.allowedTags || []).indexOf(d) > -1;
    };
    Q.forEach(function(d) {
      kt(d) && !m.allowVulnerableTags && wt.warn(
        `Your \`allowedTags\` option includes \`${d}\`, which is inherently vulnerable to XSS attacks. Please remove it from \`allowedTags\`, or, to disable this warning, add the \`allowVulnerableTags\` option and ensure you are accounting for this risk.`
      );
    });
    const M = m.nonTextTags || [
      "script",
      "style",
      "textarea",
      "option",
      "xmp"
    ];
    let lt, k;
    m.allowedAttributes && (lt = {}, k = {}, ht(m.allowedAttributes, function(d, y) {
      lt[y] = [];
      const g = [];
      d.forEach(function(w) {
        typeof w == "string" && w.indexOf("*") >= 0 ? g.push(o(w).replace(/\\\*/g, ".*")) : lt[y].push(w);
      }), g.length && (k[y] = new RegExp("^(" + g.join("|") + ")$"));
    }));
    const tt = {}, dt = {}, Z = {};
    ht(m.allowedClasses, function(d, y) {
      if (lt && (xt(lt, y) || (lt[y] = []), lt[y].push("class")), tt[y] = d, Array.isArray(d)) {
        const g = [];
        tt[y] = [], Z[y] = [], d.forEach(function(w) {
          typeof w == "string" && w.indexOf("*") >= 0 ? g.push(o(w).replace(/\\\*/g, ".*")) : w instanceof RegExp ? Z[y].push(w) : tt[y].push(w);
        }), g.length && (dt[y] = new RegExp("^(" + g.join("|") + ")$"));
      }
    });
    const nt = {};
    let Y;
    ht(m.transformTags, function(d, y) {
      let g;
      typeof d == "function" ? g = d : typeof d == "string" && (g = Ht.simpleTransform(d)), y === "*" ? Y = g : nt[y] = g;
    });
    let F, U, St, gt, Rt, Ft, Lt, te, ae = !1;
    ee();
    const he = new s.Parser({
      onopentag: function(d, y) {
        if (m.onOpenTag && m.onOpenTag(d, y), Ae(), m.enforceHtmlBoundary && d === "html" && ee(), te)
          return;
        if (Rt) {
          Ft++;
          return;
        }
        const g = new Kt(d, y);
        U.push(g);
        let w = !1;
        const v = !!g.text;
        let I;
        if (xt(nt, d) && (I = nt[d](d, y), g.attribs = y = I.attribs, I.text !== void 0 && (g.innerText = I.text), d !== I.tagName && (g.name = d = I.tagName, gt[F] = I.tagName)), Y && (I = Y(d, y), g.attribs = y = I.attribs, d !== I.tagName && (g.name = d = I.tagName, gt[F] = I.tagName)), (!kt(d) || Ai(d, y) || m.disallowedTagsMode === "recursiveEscape" && !He(St) || m.nestingLimit != null && F >= m.nestingLimit) && (w = !0, St[F] = !0, (m.disallowedTagsMode === "discard" || m.disallowedTagsMode === "completelyDiscard") && M.indexOf(d) !== -1 && (Rt = !0, Ft = 1, g.tag.toLowerCase() === "noscript" && (Lt = ie("noscript", he.endIndex + 1)))), F++, w) {
          if (m.disallowedTagsMode === "discard" || m.disallowedTagsMode === "completelyDiscard") {
            if (g.innerText && !v) {
              const P = Mt(g.innerText);
              m.textFilter ? S += m.textFilter(P, d) : S += P, ae = !0;
            }
            return;
          }
          Tt = S, S = "";
        }
        if (S += "<" + d, d === "script" && (m.allowedScriptHostnames || m.allowedScriptDomains) && (g.innerText = ""), w && (m.disallowedTagsMode === "escape" || m.disallowedTagsMode === "recursiveEscape") && m.preserveEscapedAttributes ? ht(y, function(P, T) {
          S += " " + T + '="' + Mt(P || "", !0) + '"';
        }) : (!lt || xt(lt, d) || lt["*"]) && ht(y, function(P, T) {
          if (!Bt.test(T)) {
            delete g.attribs[T];
            return;
          }
          if (P === "" && !m.allowedEmptyAttributes.includes(T) && (m.nonBooleanAttributes.includes(T) || m.nonBooleanAttributes.includes("*"))) {
            delete g.attribs[T];
            return;
          }
          let It = !1;
          if (!lt || xt(lt, d) && lt[d].indexOf(T) !== -1 || lt["*"] && lt["*"].indexOf(T) !== -1 || xt(k, d) && k[d].test(T) || k["*"] && k["*"].test(T))
            It = !0;
          else if (lt && lt[d]) {
            for (const V of lt[d])
              if (a(V) && V.name && V.name === T) {
                It = !0;
                let H = "";
                if (V.multiple === !0) {
                  const ne = P.split(" ");
                  for (const oe of ne)
                    V.values.indexOf(oe) !== -1 && (H === "" ? H = oe : H += " " + oe);
                } else V.values.indexOf(P) >= 0 && (H = P);
                P = H;
              }
          }
          if (It) {
            if (m.allowedSchemesAppliedToAttributes.indexOf(T) !== -1 && Me(d, P)) {
              delete g.attribs[T];
              return;
            }
            if (d === "meta" && T.toLowerCase() === "content" && ai(y) && hi(P)) {
              delete g.attribs[T];
              return;
            }
            if (d === "script" && T === "src") {
              let V = !0;
              try {
                const H = Je(P);
                if (m.allowedScriptHostnames || m.allowedScriptDomains) {
                  const ne = (m.allowedScriptHostnames || []).find(function(Zt) {
                    return Zt === H.url.hostname;
                  }), oe = (m.allowedScriptDomains || []).find(function(Zt) {
                    return H.url.hostname === Zt || H.url.hostname.endsWith(`.${Zt}`);
                  });
                  V = ne || oe;
                }
              } catch {
                V = !1;
              }
              if (!V) {
                delete g.attribs[T];
                return;
              }
            }
            if (d === "iframe" && T === "src") {
              let V = !0;
              try {
                const H = Je(P);
                if (H.isRelativeUrl)
                  V = xt(m, "allowIframeRelativeUrls") ? m.allowIframeRelativeUrls : !m.allowedIframeHostnames && !m.allowedIframeDomains;
                else if (m.allowedIframeHostnames || m.allowedIframeDomains) {
                  const ne = (m.allowedIframeHostnames || []).find(function(Zt) {
                    return Zt === H.url.hostname;
                  }), oe = (m.allowedIframeDomains || []).find(function(Zt) {
                    return H.url.hostname === Zt || H.url.hostname.endsWith(`.${Zt}`);
                  });
                  V = ne || oe;
                }
              } catch {
                V = !1;
              }
              if (!V) {
                delete g.attribs[T];
                return;
              }
            }
            if (T === "srcset" || T === "imagesrcset")
              try {
                let V = A(P);
                if (V.forEach(function(H) {
                  Me(d, H.url) && (H.evil = !0);
                }), V = Ie(V, function(H) {
                  return !H.evil;
                }), V.length)
                  P = Fe(Ie(V, function(H) {
                    return !H.evil;
                  })), g.attribs[T] = P;
                else {
                  delete g.attribs[T];
                  return;
                }
              } catch {
                delete g.attribs[T];
                return;
              }
            if (T === "class") {
              const V = tt[d], H = tt["*"], ne = dt[d], oe = Z[d], Zt = Z["*"], Be = dt["*"], Se = [
                ne,
                Be
              ].concat(oe, Zt).filter(function(Ue) {
                return Ue;
              });
              if (V && H ? P = C(
                P,
                Gt(V, H),
                Se
              ) : P = C(
                P,
                V || H,
                Se
              ), !P.length) {
                delete g.attribs[T];
                return;
              }
            }
            if (T === "style") {
              if (m.parseStyleAttributes)
                try {
                  const V = u(d + " {" + P + "}", { map: !1 }), H = Pe(
                    V,
                    m.allowedStyles
                  );
                  if (P = le(H), P.length === 0) {
                    delete g.attribs[T];
                    return;
                  }
                } catch {
                  typeof window < "u" && wt.warn(
                    `Failed to parse "${d} {${P}}". If you are running this in a browser, we recommend disabling style parsing with the parseStyleAttributes option, since it only works in a node environment due to a postcss dependency. More info: https://github.com/apostrophecms/sanitize-html/issues/547`
                  ), delete g.attribs[T];
                  return;
                }
              else if (m.allowedStyles)
                throw new Error("allowedStyles option cannot be used together with parseStyleAttributes: false.");
            }
            S += " " + T, P && P.length ? S += '="' + Mt(P, !0) + '"' : m.allowedEmptyAttributes.includes(T) && (S += '=""');
          } else
            delete g.attribs[T];
        }), m.selfClosing.indexOf(d) !== -1)
          S += " />";
        else if (S += ">", g.innerText && !v) {
          const P = Mt(g.innerText);
          m.textFilter ? S += m.textFilter(P, d) : S += P, ae = !0;
        }
        w && (S = Tt + Mt(S), Tt = ""), g.openingTagLength = S.length - g.tagPosition;
      },
      ontext: function(d) {
        if (Ae(), Rt || te)
          return;
        const y = U[U.length - 1];
        let g;
        if (y && (g = y.tag, d = y.innerText !== void 0 ? y.innerText : d), m.disallowedTagsMode === "completelyDiscard" && !kt(g))
          d = "";
        else if (g && kt(g) && (m.disallowedTagsMode === "discard" || m.disallowedTagsMode === "completelyDiscard") && (g === "script" || g === "style"))
          S += d;
        else if (g && kt(g) && (m.disallowedTagsMode === "discard" || m.disallowedTagsMode === "completelyDiscard") && (g === "textarea" || g === "xmp"))
          g === "xmp" ? S += d.replace(/</g, "&lt;").replace(/>/g, "&gt;") : S += Mt(d, !1);
        else if (
          // htmlparser2 treats <iframe> as a raw-text element, so markup inside
          // (including after an unclosed <iframe>) arrives as a single text node.
          // When the iframe is discarded, re-sanitize that fallback markup as HTML
          // instead of escaping it as plain text (issue #5550).
          // The nested call continues from the current depth so that
          // `nestingLimit` applies to the whole output.
          g === "iframe" && !kt(g) && m.disallowedTagsMode === "discard" && J < pe
        )
          S += Ht(d, m, {
            depth: F,
            iframeFallbackDepth: J + 1
          });
        else if (!ae) {
          const w = Mt(d, !1);
          m.textFilter ? S += m.textFilter(w, g) : S += w;
        }
        if (U.length) {
          const w = U[U.length - 1];
          w.text += d;
        }
      },
      onclosetag: function(d, y) {
        if (m.onCloseTag && m.onCloseTag(d, y), Ae(), te) {
          const v = U[U.length - 1];
          if (!v || v.tag !== d)
            return;
        } else if (Rt)
          if (Ft--, !Ft)
            Rt = !1, Lt !== null && (te = !0);
          else
            return;
        const g = U.pop();
        if (!g)
          return;
        if (g.tag !== d) {
          U.push(g);
          return;
        }
        Rt = m.enforceHtmlBoundary ? d === "html" : !1, F--;
        const w = St[F];
        if (w) {
          if (delete St[F], m.disallowedTagsMode === "discard" || m.disallowedTagsMode === "completelyDiscard") {
            g.updateParentNodeText();
            return;
          }
          Tt = S, S = "";
        }
        if (gt[F] && (d = gt[F], delete gt[F]), m.exclusiveFilter) {
          const v = m.exclusiveFilter(g);
          if (v === "excludeTag") {
            w && (S = Tt, Tt = ""), S = S.substring(0, g.tagPosition) + S.substring(g.tagPosition + g.openingTagLength);
            return;
          } else if (v) {
            S = S.substring(0, g.tagPosition);
            return;
          }
        }
        if (g.updateParentNodeMediaChildren(), g.updateParentNodeText(), // Already output />
        m.selfClosing.indexOf(d) !== -1 || // Escaped tag, closing tag is implied
        y && !kt(d) && ["escape", "recursiveEscape"].indexOf(m.disallowedTagsMode) >= 0) {
          w && (S = Tt, Tt = "");
          return;
        }
        S += "</" + d + ">", w && (S = Tt + Mt(S), Tt = ""), ae = !1;
      }
    }, m.parser);
    if (he.write(O), he.end(), m.disallowedTagsMode === "escape" || m.disallowedTagsMode === "recursiveEscape") {
      const d = he.endIndex;
      if (d != null && d >= 0 && d < O.length) {
        const y = O.substring(d);
        S += Mt(y);
      } else (d == null || d < 0) && O.length > 0 && S === "" && (S = Mt(O));
    }
    return S;
    function ee() {
      S = "", F = bt, U = [], St = {}, gt = {}, Rt = !1, Ft = 0, Lt = null, te = !1;
    }
    function Ae() {
      Lt !== null && he.startIndex >= Lt && (Lt = null, te = !1);
    }
    function ie(d, y) {
      const g = new RegExp("</" + d + "[\\t\\n\\f\\r />]", "ig");
      g.lastIndex = y;
      const w = g.exec(O);
      return w ? w.index : 1 / 0;
    }
    function Mt(d, y) {
      return typeof d != "string" && (d = d + ""), m.parser.decodeEntities && (d = d.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), y && (d = d.replace(/"/g, "&quot;"))), d = d.replace(/&(?![a-zA-Z0-9#]{1,20};)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), y && (d = d.replace(/"/g, "&quot;")), d;
    }
    function Me(d, y) {
      const g = xt(m.allowedSchemesByTag, d) ? m.allowedSchemesByTag[d] : m.allowedSchemes || [];
      return _(y, {
        allowedSchemes: g,
        allowProtocolRelative: m.allowProtocolRelative
      });
    }
    function ai(d) {
      return Object.keys(d).some(function(y) {
        return y.toLowerCase() === "http-equiv" && String(d[y]).trim().toLowerCase() === "refresh";
      });
    }
    function hi(d) {
      const y = String(d), g = function(T) {
        return T === " " || T === "	" || T === `
` || T === "\f" || T === "\r";
      };
      let w = 0;
      const v = function() {
        for (; w < y.length && g(y[w]); )
          w++;
      }, I = function(T) {
        return (y[T] || "").toLowerCase();
      };
      v();
      const ot = w;
      for (; w < y.length && /[0-9.]/.test(y[w]); )
        w++;
      if (w === ot)
        return !0;
      if (w < y.length) {
        const T = y[w];
        if (T !== ";" && T !== "," && !g(T))
          return !0;
        v(), (y[w] === ";" || y[w] === ",") && w++, v();
      }
      if (w >= y.length)
        return !1;
      let _t = y.slice(w), P = !0;
      if (I(w) === "u" && (P = !1, I(w + 1) === "r" && I(w + 2) === "l" && (w += 3, v(), y[w] === "=" && (w++, v(), P = !0))), P) {
        const T = y[w];
        if ((T === '"' || T === "'") && w++, _t = y.slice(w), T === '"' || T === "'") {
          const It = _t.indexOf(T);
          It !== -1 && (_t = _t.slice(0, It));
        }
      }
      return Me("meta", _t);
    }
    function Ai(d, y) {
      if (E.indexOf(Ze(d)) === -1)
        return !1;
      const g = m.allowedSchemesAppliedToAttributes || [];
      return Object.keys(y || {}).some(function(w) {
        if (Ze(w) !== "attributename")
          return !1;
        const v = (y[w] || "").trim().toLowerCase(), I = v.slice(v.lastIndexOf(":") + 1);
        return st.indexOf(I) !== -1 || g.indexOf(v) !== -1 || g.indexOf(I) !== -1;
      });
    }
    function Ze(d) {
      const y = d.toLowerCase();
      return y.slice(y.lastIndexOf(":") + 1);
    }
    function Je(d) {
      if (d = d.replace(/^(\w+:)?\s*[\\/]\s*[\\/]/, "$1//"), d.startsWith("relative:"))
        throw new Error("relative: exploit attempt");
      let y = "relative://relative-site";
      for (let v = 0; v < 100; v++)
        y += `/${v}`;
      const g = new URL(d, y);
      return {
        isRelativeUrl: g && g.hostname === "relative-site" && g.protocol === "relative:",
        url: g
      };
    }
    function Pe(d, y) {
      if (!y)
        return d;
      const g = d.nodes[0];
      let w;
      return y[g.selector] && y["*"] ? w = it(
        y[g.selector],
        y["*"]
      ) : w = y[g.selector] || y["*"], w && (d.nodes[0].nodes = g.nodes.reduce(Et(w), [])), d;
    }
    function le(d) {
      return d.nodes[0].nodes.reduce(function(y, g) {
        return y.push(
          `${g.prop}:${g.value}${g.important ? " !important" : ""}`
        ), y;
      }, []).join(";");
    }
    function Et(d) {
      return function(y, g) {
        return xt(d, g.prop) && d[g.prop].some(function(v) {
          return v.test(g.value);
        }) && y.push(g), y;
      };
    }
    function C(d, y, g) {
      return y ? (d = d.split(/\s+/), d.filter(function(w) {
        return y.indexOf(w) !== -1 || g.some(function(v) {
          return v.test(w);
        });
      }).join(" ")) : d;
    }
  }
  const Ce = {
    decodeEntities: !0
  };
  return Ht.defaults = {
    allowedTags: [
      // Sections derived from MDN element categories and limited to the more
      // benign categories.
      // https://developer.mozilla.org/en-US/docs/Web/HTML/Element
      // Content sectioning
      "address",
      "article",
      "aside",
      "footer",
      "header",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "hgroup",
      "main",
      "nav",
      "section",
      // Text content
      "blockquote",
      "dd",
      "div",
      "dl",
      "dt",
      "figcaption",
      "figure",
      "hr",
      "li",
      "menu",
      "ol",
      "p",
      "pre",
      "ul",
      // Inline text semantics
      "a",
      "abbr",
      "b",
      "bdi",
      "bdo",
      "br",
      "cite",
      "code",
      "data",
      "dfn",
      "em",
      "i",
      "kbd",
      "mark",
      "q",
      "rb",
      "rp",
      "rt",
      "rtc",
      "ruby",
      "s",
      "samp",
      "small",
      "span",
      "strong",
      "sub",
      "sup",
      "time",
      "u",
      "var",
      "wbr",
      // Table content
      "caption",
      "col",
      "colgroup",
      "table",
      "tbody",
      "td",
      "tfoot",
      "th",
      "thead",
      "tr"
    ],
    // Tags that cannot be boolean
    nonBooleanAttributes: [
      "abbr",
      "accept",
      "accept-charset",
      "accesskey",
      "action",
      "allow",
      "alt",
      "as",
      "autocapitalize",
      "autocomplete",
      "blocking",
      "charset",
      "cite",
      "class",
      "color",
      "cols",
      "colspan",
      "content",
      "contenteditable",
      "coords",
      "crossorigin",
      "data",
      "datetime",
      "decoding",
      "dir",
      "dirname",
      "download",
      "draggable",
      "enctype",
      "enterkeyhint",
      "fetchpriority",
      "for",
      "form",
      "formaction",
      "formenctype",
      "formmethod",
      "formtarget",
      "headers",
      "height",
      "hidden",
      "high",
      "href",
      "hreflang",
      "http-equiv",
      "id",
      "imagesizes",
      "imagesrcset",
      "inputmode",
      "integrity",
      "is",
      "itemid",
      "itemprop",
      "itemref",
      "itemtype",
      "kind",
      "label",
      "lang",
      "list",
      "loading",
      "low",
      "max",
      "maxlength",
      "media",
      "method",
      "min",
      "minlength",
      "name",
      "nonce",
      "optimum",
      "pattern",
      "ping",
      "placeholder",
      "popover",
      "popovertarget",
      "popovertargetaction",
      "poster",
      "preload",
      "referrerpolicy",
      "rel",
      "rows",
      "rowspan",
      "sandbox",
      "scope",
      "shape",
      "size",
      "sizes",
      "slot",
      "span",
      "spellcheck",
      "src",
      "srcdoc",
      "srclang",
      "srcset",
      "start",
      "step",
      "style",
      "tabindex",
      "target",
      "title",
      "translate",
      "type",
      "usemap",
      "value",
      "width",
      "wrap",
      // Event handlers
      "onauxclick",
      "onafterprint",
      "onbeforematch",
      "onbeforeprint",
      "onbeforeunload",
      "onbeforetoggle",
      "onblur",
      "oncancel",
      "oncanplay",
      "oncanplaythrough",
      "onchange",
      "onclick",
      "onclose",
      "oncontextlost",
      "oncontextmenu",
      "oncontextrestored",
      "oncopy",
      "oncuechange",
      "oncut",
      "ondblclick",
      "ondrag",
      "ondragend",
      "ondragenter",
      "ondragleave",
      "ondragover",
      "ondragstart",
      "ondrop",
      "ondurationchange",
      "onemptied",
      "onended",
      "onerror",
      "onfocus",
      "onformdata",
      "onhashchange",
      "oninput",
      "oninvalid",
      "onkeydown",
      "onkeypress",
      "onkeyup",
      "onlanguagechange",
      "onload",
      "onloadeddata",
      "onloadedmetadata",
      "onloadstart",
      "onmessage",
      "onmessageerror",
      "onmousedown",
      "onmouseenter",
      "onmouseleave",
      "onmousemove",
      "onmouseout",
      "onmouseover",
      "onmouseup",
      "onoffline",
      "ononline",
      "onpagehide",
      "onpageshow",
      "onpaste",
      "onpause",
      "onplay",
      "onplaying",
      "onpopstate",
      "onprogress",
      "onratechange",
      "onreset",
      "onresize",
      "onrejectionhandled",
      "onscroll",
      "onscrollend",
      "onsecuritypolicyviolation",
      "onseeked",
      "onseeking",
      "onselect",
      "onslotchange",
      "onstalled",
      "onstorage",
      "onsubmit",
      "onsuspend",
      "ontimeupdate",
      "ontoggle",
      "onunhandledrejection",
      "onunload",
      "onvolumechange",
      "onwaiting",
      "onwheel"
    ],
    disallowedTagsMode: "discard",
    allowedAttributes: {
      a: ["href", "name", "target"],
      // We don't currently allow img itself by default, but
      // these attributes would make sense if we did.
      img: ["src", "srcset", "alt", "title", "width", "height", "loading"]
    },
    allowedEmptyAttributes: [
      "alt"
    ],
    // Lots of these won't come up by default because we don't allow them
    selfClosing: ["img", "br", "hr", "area", "base", "basefont", "input", "link", "meta", "col"],
    // URL schemes we permit
    allowedSchemes: ["http", "https", "ftp", "mailto", "tel"],
    allowedSchemesByTag: {},
    allowedSchemesAppliedToAttributes: [
      "href",
      "src",
      "cite",
      "action",
      "formaction",
      "data",
      "xlink:href",
      "poster",
      "background",
      "ping",
      "longdesc",
      "usemap",
      "codebase",
      "classid",
      "archive",
      "profile",
      "manifest",
      "itemid",
      "dynsrc",
      "lowsrc"
    ],
    allowProtocolRelative: !0,
    enforceHtmlBoundary: !1,
    parseStyleAttributes: !0,
    preserveEscapedAttributes: !1
  }, Ht.simpleTransform = function(O, m, X) {
    return X = X === void 0 ? !0 : X, m = m || {}, function(bt, J) {
      let S;
      if (X)
        for (S in m)
          J[S] = m[S];
      else
        J = m;
      return {
        tagName: O,
        attribs: J
      };
    };
  }, En;
}
var ca = /* @__PURE__ */ la();
const ua = /* @__PURE__ */ Yo(ca), Ro = [
  [
    "requestFullscreen",
    "exitFullscreen",
    "fullscreenElement",
    "fullscreenEnabled",
    "fullscreenchange",
    "fullscreenerror"
  ],
  // New WebKit
  [
    "webkitRequestFullscreen",
    "webkitExitFullscreen",
    "webkitFullscreenElement",
    "webkitFullscreenEnabled",
    "webkitfullscreenchange",
    "webkitfullscreenerror"
  ],
  // Old WebKit
  [
    "webkitRequestFullScreen",
    "webkitCancelFullScreen",
    "webkitCurrentFullScreenElement",
    "webkitCancelFullScreen",
    "webkitfullscreenchange",
    "webkitfullscreenerror"
  ],
  [
    "mozRequestFullScreen",
    "mozCancelFullScreen",
    "mozFullScreenElement",
    "mozFullScreenEnabled",
    "mozfullscreenchange",
    "mozfullscreenerror"
  ],
  [
    "msRequestFullscreen",
    "msExitFullscreen",
    "msFullscreenElement",
    "msFullscreenEnabled",
    "MSFullscreenChange",
    "MSFullscreenError"
  ]
], we = (() => {
  if (typeof document > "u")
    return !1;
  const s = Ro[0], o = {};
  for (const a of Ro)
    if (a?.[1] in document) {
      for (const [u, _] of a.entries())
        o[s[u]] = _;
      return o;
    }
  return !1;
})(), Oo = {
  change: we.fullscreenchange,
  error: we.fullscreenerror
};
let Yt = {
  // eslint-disable-next-line default-param-last
  request(s = document.documentElement, o) {
    return new Promise((a, A) => {
      const u = () => {
        Yt.off("change", u), a();
      };
      Yt.on("change", u);
      const _ = s[we.requestFullscreen](o);
      _ instanceof Promise && _.then(u).catch(A);
    });
  },
  exit() {
    return new Promise((s, o) => {
      if (!Yt.isFullscreen) {
        s();
        return;
      }
      const a = () => {
        Yt.off("change", a), s();
      };
      Yt.on("change", a);
      const A = document[we.exitFullscreen]();
      A instanceof Promise && A.then(a).catch(o);
    });
  },
  toggle(s, o) {
    return Yt.isFullscreen ? Yt.exit() : Yt.request(s, o);
  },
  onchange(s) {
    Yt.on("change", s);
  },
  onerror(s) {
    Yt.on("error", s);
  },
  on(s, o) {
    const a = Oo[s];
    a && document.addEventListener(a, o, !1);
  },
  off(s, o) {
    const a = Oo[s];
    a && document.removeEventListener(a, o, !1);
  },
  raw: we
};
Object.defineProperties(Yt, {
  isFullscreen: {
    get: () => !!document[we.fullscreenElement]
  },
  element: {
    enumerable: !0,
    get: () => document[we.fullscreenElement] ?? void 0
  },
  isEnabled: {
    enumerable: !0,
    // Coerce to boolean in case of old WebKit.
    get: () => !!document[we.fullscreenEnabled]
  }
});
we || (Yt = { isEnabled: !1 });
const bs = function(s, o, a, A, u) {
  let _ = at.DomUtil.create("a", a, A);
  return _.innerHTML = s, _.href = "#", _.title = o, _.setAttribute("role", "button"), _.setAttribute("aria-label", o), at.DomEvent.disableClickPropagation(_), at.DomEvent.on(_, "click", at.DomEvent.stop), at.DomEvent.on(_, "click", u, this), at.DomEvent.on(_, "click", this._refocusOnMap, this), _;
}, ws = at.Control.extend({
  options: {
    position: "topright",
    fullScreenContent: '<span class="embedded-map-control embedded-map-location-icon"><i class="ph ph-arrows-out" style="font-size: 16px;" aria-hidden="true"></i><span>',
    fullScreenTitle: "Enter Fullscreen"
  },
  onAdd: function() {
    let s = "leaflet-control-fullscreen", o = at.DomUtil.create("div", s + " leaflet-bar"), a = this.options;
    return this._fullScreenButton = this._createButton(
      a.fullScreenContent,
      a.fullScreenTitle,
      "map-fullscreen map-svg-button",
      o,
      this._fullScreen
    ), o;
  },
  _fullScreen: function() {
    let s = this._map;
    Yt.isEnabled && Yt.toggle(s.getContainer());
  },
  _createButton: bs
}), da = () => {
  at.Map.mergeOptions({
    fullScreen: !1
  }), at.Map.addInitHook(function() {
    this.options.fullScreen ? (this.fullScreenControl = new ws(), this.addControl(this.fullScreenControl)) : this.fullScreenControl = null;
  });
}, Is = at.Control.extend({
  options: {
    position: "topright",
    locationContent: '<span class="embedded-map-control embedded-map-location-icon"><i class="ph ph-crosshair" style="font-size: 16px;" aria-hidden="true"></i><span>',
    locationTitle: "Show Your Location"
  },
  onAdd: function() {
    let s = "leaflet-control-location", o = at.DomUtil.create("div", s + " leaflet-bar"), a = this.options;
    return this._locationButton = this._createButton(
      a.locationContent,
      a.locationTitle,
      "map-location map-svg-button",
      o,
      this._location
    ), this._updateDisabled(), o;
  },
  disable: function() {
    return this._disabled = !0, this._updateDisabled(), this;
  },
  enable: function() {
    return this._disabled = !1, this._updateDisabled(), this;
  },
  _location: function() {
    if (this._disabled == !0)
      return;
    this.disable();
    const s = (a) => {
      this._map.closePopup(), typeof this.options.onLocationSuccess == "function" && this.options.onLocationSuccess({
        lat: a.coords.latitude,
        lng: a.coords.longitude
      });
    }, o = (a) => {
      typeof this.options.onLocationFail == "function" && this.options.onLocationFail(a);
    };
    this._getPosition().then(s).catch(o).finally(() => {
      this.enable();
    });
  },
  _getPosition: function() {
    let s = {
      enableHighAccuracy: !1,
      timeout: 5e3,
      maximumAge: 3e4
    };
    return new Promise((o, a) => {
      navigator.geolocation.getCurrentPosition(o, a, s);
    });
  },
  _createButton: bs,
  _updateDisabled: function() {
    let s = "leaflet-disabled";
    at.DomUtil.removeClass(this._locationButton, s), this._locationButton.setAttribute("aria-disabled", "false"), this._disabled && (at.DomUtil.addClass(this._locationButton, s), this._locationButton.setAttribute("aria-disabled", "true"));
  }
}), fa = () => {
  at.Map.mergeOptions({
    location: !1,
    onLocationFail: null,
    onLocationSuccess: null
  }), at.Map.addInitHook(function() {
    this.options.location ? (this.localControl = new Is(), this.addControl(this.LocationControl)) : this.localControl = null;
  });
}, ma = () => {
  da(), fa();
};
var pa = Fn("<div> </div>"), ga = Fn('<div class="button-container svelte-1qxt4i6"><!> <!></div>'), _a = Fn('<div class="embedded-map-wrapper map-default svelte-1qxt4i6"><!> <div class="embedded embedded-map svelte-1qxt4i6"></div> <!></div>');
function xa(s, o) {
  Ms(o, !1);
  const a = () => zs(bt, "$component", A), [A, u] = Os(), _ = Ye(), x = Ye(), Q = Ye(), E = Ye();
  ma();
  let st = Nt(o, "dataProvider", 8), vt = Nt(o, "error", 8), et = Nt(o, "zoomLevel", 8), ht = Nt(o, "zoomEnabled", 8, !0), xt = Nt(o, "latitudeKey", 8, null), Gt = Nt(o, "longitudeKey", 8, null), it = Nt(o, "titleKey", 8, null), Ie = Nt(o, "fullScreenEnabled", 8, !0), He = Nt(o, "locationEnabled", 8, !0), Fe = Nt(o, "defaultLocation", 8), Bt = Nt(o, "tileURL", 8, "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"), pe = Nt(o, "mapAttribution", 8), Ht = Nt(o, "creationEnabled", 8, !1), Ce = Nt(o, "onClickMarker", 8), O = Nt(o, "onCreateMarker", 8);
  const { styleable: m, notificationStore: X } = bo("sdk"), bt = bo("component"), J = `${Zs()}-wrapper`, S = new Is({
    position: "bottomright",
    onLocationFail: (v) => {
      v.code === GeolocationPositionError.PERMISSION_DENIED ? X.actions.error("Location requests not permitted. Ensure location is enabled") : v.code === GeolocationPositionError.POSITION_UNAVAILABLE ? X.actions.warning("Location could not be retrieved. Try again") : v.code === GeolocationPositionError.TIMEOUT ? X.actions.warning("Location request timed out. Try again") : X.actions.error("Unknown location error");
    },
    onLocationSuccess: (v) => {
      Rt = v, typeof z(Z) == "object" && z(Z).setView(Rt, 15);
    }
  }), Tt = new ws({ position: "topright" }), Kt = at.control.zoom({ position: "bottomright" }), wt = {
    html: '<div><i class="ph ph-map-pin ph-fill" style="font-size: 26px; color: #b12b27;" aria-hidden="true"></i></div>',
    className: "embedded-map-marker",
    iconSize: [26, 26],
    iconAnchor: [13, 26],
    popupAnchor: [0, -13]
  }, kt = {
    icon: at.divIcon(wt),
    draggable: !1,
    alt: "Location Marker"
  }, M = {
    icon: at.divIcon({
      ...wt,
      className: "embedded-map-marker--candidate"
    }),
    draggable: !1,
    alt: "Location Marker"
  }, lt = 0, k = 18, tt = {
    fullScreen: !1,
    zoomControl: !1,
    scrollWheelZoom: ht(),
    minZoom: lt,
    maxZoom: k
  }, dt = [51.5072, -0.1276];
  let Z = Ye(), nt = Ye(), Y = new at.FeatureGroup(), F = new at.FeatureGroup(), U = Ye(), St = !1, gt = !1, Rt, Ft, Lt;
  const te = (v) => !isNaN(v) && v > -90 && v < 90, ae = (v) => !isNaN(v) && v > -180 && v < 180, he = (v, I, ot) => !v?.length || !I || !ot ? [] : v.filter((_t) => te(_t[I]) && ae(_t[ot])), ee = (v) => {
    let I = v;
    return I == null || isNaN(I) ? I = 50 : (I = parseFloat(I), I = Math.max(0, Math.min(100, I))), Math.round(I * k / 100);
  }, Ae = (v) => {
    if (typeof v != "string")
      return dt;
    let I = v.split(",");
    if (I.length !== 2)
      return dt;
    let ot = parseFloat(I[0].trim()), _t = parseFloat(I[1].trim());
    return te(ot) === !0 && ae(_t) === !0 ? [ot, _t] : dt;
  }, ie = () => {
    if (z(Z))
      if (Y.getLayers().length) {
        const v = Y.getBounds();
        if (z(Q)) {
          const I = v.getCenter();
          z(Z).setView(I, z(x));
        } else
          z(Z).fitBounds(v, { paddingTopLeft: [0, 24] });
      } else
        z(Z).setView(z(E), z(x));
  }, Mt = (v, I) => {
    typeof v == "object" && (I ? S.addTo(v) : v.removeControl(S));
  }, Me = (v, I) => {
    typeof v == "object" && (I ? Tt.addTo(v) : v.removeControl(Tt));
  }, ai = (v, I) => {
    typeof v == "object" && (I ? (Kt.addTo(v), v.scrollWheelZoom.enable()) : (v.removeControl(Kt), v.scrollWheelZoom.disable()));
  }, hi = (v, I, ot, _t, P, T) => {
    v && (Y.clearLayers(), I?.length && (I.forEach((It) => {
      let V = [It[ot], It[_t]], H = at.marker(V, kt).addTo(v), ne = Ai(It[ot], It[_t], It[P]);
      H.bindTooltip(ne, { direction: "top", offset: [0, -25] }).addTo(Y), T && H.on("click", () => {
        T({ marker: It });
      });
    }), gt || (ie(), gt = !0)));
  }, Ai = (v, I, ot) => ot || v + "," + I, Ze = (v, I) => {
    if (St) {
      z(Z) && z(Z).remove();
      try {
        Te(Z, at.map(J, tt)), Y.addTo(z(Z)), F.addTo(z(Z));
        const ot = ua(I || "", {
          allowedTags: ["a"],
          allowedAttributes: { a: ["href", "target"] }
        });
        at.tileLayer(v, { attribution: "&copy; " + ot }).addTo(z(Z)), z(Z).on("click", Je), ie(), z(Z).whenReady(() => {
          z(Z).invalidateSize();
        });
      } catch (ot) {
        console.error("There was a problem with the map", ot);
      }
    }
  }, Je = (v) => {
    if (!Ht())
      return;
    F.clearLayers(), Te(U, [v.latlng.lat, v.latlng.lng]), at.marker(z(U), M).bindTooltip("New marker", { permanent: !0, direction: "top", offset: [0, -25] }).addTo(F).on("click", le);
  }, Pe = async () => {
    if (!O())
      return;
    await O()({
      lat: z(U)[0],
      lng: z(U)[1]
    }) !== !1 && le();
  }, le = () => {
    F.clearLayers(), Te(U, null);
  };
  Ps(() => {
    St = !0, Ze(Bt(), pe()), typeof ResizeObserver < "u" && z(nt) && (Ft = new ResizeObserver(() => {
      clearTimeout(Lt), Lt = setTimeout(
        () => {
          z(Z)?.invalidateSize();
        },
        150
      );
    }), Ft.observe(z(nt)));
  }), Ns(() => {
    Ft?.disconnect(), clearTimeout(Lt);
  }), de(
    () => (Qt(st()), Qt(xt()), Qt(Gt())),
    () => {
      Te(_, he(st()?.rows, xt(), Gt()));
    }
  ), de(() => Qt(et()), () => {
    Te(x, ee(et()));
  }), de(() => Qt(et()), () => {
    Te(Q, et() != null && et() !== "");
  }), de(() => Qt(Fe()), () => {
    Te(E, Ae(Fe()));
  }), de(
    () => (Qt(Bt()), Qt(pe())),
    () => {
      Ze(Bt(), pe());
    }
  ), de(() => (z(Z), Qt(ht())), () => {
    ai(z(Z), ht());
  }), de(() => (z(Z), Qt(He())), () => {
    Mt(z(Z), He());
  }), de(() => (z(Z), Qt(Ie())), () => {
    Me(z(Z), Ie());
  }), de(() => z(E), () => {
    z(E), ie();
  }), de(
    () => (z(Z), z(_), Qt(xt()), Qt(Gt()), Qt(it()), Qt(Ce())),
    () => {
      hi(z(Z), z(_), xt(), Gt(), it(), Ce());
    }
  ), Qs(), Ws();
  var Et = _a(), C = Co(Et);
  {
    var d = (v) => {
      var I = pa(), ot = Hs(I, !0);
      Io(() => Js(ot, vt())), wi(v, I);
    };
    wo(C, (v) => {
      vt() && v(d);
    });
  }
  var y = Cn(C, 2);
  Gs(y, (v) => Te(nt, v), () => z(nt));
  var g = Cn(y, 2);
  {
    var w = (v) => {
      var I = ga(), ot = Co(I);
      So(ot, {
        secondary: !0,
        quiet: !0,
        $$events: { click: le },
        children: (P, T) => {
          Eo();
          var It = Do("Cancel");
          wi(P, It);
        },
        $$slots: { default: !0 }
      });
      var _t = Cn(ot, 2);
      So(_t, {
        cta: !0,
        $$events: { click: Pe },
        children: (P, T) => {
          Eo();
          var It = Do("Create marker");
          wi(P, It);
        },
        $$slots: { default: !0 }
      }), Bo(I), wi(v, I);
    };
    wo(g, (v) => {
      z(U) && v(w);
    });
  }
  Bo(Et), Ks(Et, (v, I) => m?.(v, I), () => a().styles), Io(() => Ys(y, "id", J)), wi(s, Et), Rs(), u();
}
export {
  xa as default
};

// frontend/node_modules/svelte/src/internal/shared/utils.js
var e = Array.isArray, t = Array.prototype.indexOf, n = Array.prototype.includes, r = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible, d = () => {};
function f(e) {
	return e();
}
function p(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
function m() {
	var e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
var h = 1024, g = 2048, _ = 4096, ee = 8192, te = 16384, ne = 32768, re = 1 << 25, ie = 65536, ae = 1 << 19, oe = 1 << 20, se = 1 << 25, ce = 1 << 21, le = 1 << 22, v = 1 << 23, ue = 1 << 27, de = 1 << 26, fe = Symbol("$state"), pe = Symbol("component"), me = Symbol("legacy props"), he = Symbol(""), ge = Symbol("attributes"), _e = Symbol("class"), ve = Symbol("style"), ye = Symbol("text"), be = new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), xe = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), Se = {}, y = Symbol("uninitialized");
function Ce() {
	console.warn("https://svelte.dev/e/derived_inert");
}
function we(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Te() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// frontend/node_modules/svelte/src/internal/client/dom/hydration.js
var b = !1;
function Ee(e) {
	b = e;
}
var x;
function De(e) {
	if (e === null) throw we(), Se;
	return x = e;
}
function Oe() {
	return De(/* @__PURE__ */ _n(x));
}
function ke(e) {
	if (b) {
		if (/* @__PURE__ */ _n(x) !== null) throw we(), Se;
		x = e;
	}
}
function Ae(e = 1) {
	if (b) {
		for (var t = e, n = x; t--;) n = /* @__PURE__ */ _n(n);
		x = n;
	}
}
function je(e = !0) {
	for (var t = 0, n = x;;) {
		if (On(n) === 8) {
			var r = In(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ _n(n);
		e && Nn(n), n = i;
	}
}
function Me(e) {
	if (!e || On(e) !== 8) throw we(), Se;
	return In(e) ?? "";
}
// frontend/node_modules/svelte/src/internal/client/reactivity/equality.js
function Ne(e) {
	return e === this.v;
}
function Pe(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function Fe(e) {
	return !Pe(e, this.v);
}
// frontend/node_modules/svelte/src/internal/shared/errors.js
function Ie(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Le(e) {
	throw Error("https://svelte.dev/e/effect_in_teardown");
}
function Re() {
	throw Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ze(e) {
	throw Error("https://svelte.dev/e/effect_orphan");
}
function Be() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ve() {
	throw Error("https://svelte.dev/e/invalid_snippet_in_custom_renderer");
}
function He(e) {
	throw Error("https://svelte.dev/e/props_invalid_value");
}
function Ue() {
	throw Error("https://svelte.dev/e/state_descriptors_fixed");
}
function We() {
	throw Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ge() {
	throw Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Ke() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
// frontend/node_modules/svelte/src/internal/flags/index.js
var qe = !1;
function Je() {
	qe = !0;
}
// frontend/node_modules/svelte/src/internal/client/dom/task.js
var Ye = [];
function Xe() {
	var e = Ye;
	Ye = [], p(e);
}
function S(e) {
	if (Ye.length === 0 && !jt) {
		var t = Ye;
		queueMicrotask(() => {
			t === Ye && Xe();
		});
	}
	Ye.push(e);
}
// frontend/node_modules/svelte/src/internal/client/reactivity/status.js
var Ze = ~(g | _ | h);
function C(e, t) {
	e.f = e.f & Ze | t;
}
function Qe(e) {
	e.f & 512 || e.edges === null ? C(e, h) : C(e, _);
}
// frontend/node_modules/svelte/src/internal/shared/context.js
function $e(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
}
function et(e, t) {
	return e === null && Ie(t), e.c ??= new Map($e(e) || void 0);
}
// frontend/node_modules/svelte/src/internal/client/context.js
var w = null;
function tt(e) {
	w = e;
}
function nt() {
	return et(w, "getAllContexts");
}
function rt(e, t = !1, n) {
	w = {
		p: w,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: K,
		l: qe && !t ? {
			s: null,
			u: null,
			$: []
		} : null
	};
}
function it(e) {
	var t = w, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) Zn(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, w = t.p, at(e);
}
function at(e = {}) {
	return i(e, pe, { value: !0 }), e;
}
function ot() {
	return !qe || w !== null && w.l === null;
}
// frontend/node_modules/svelte/src/internal/client/custom-renderer/state.js
var st = null;
// frontend/node_modules/svelte/src/internal/client/reactivity/async.js
function ct(e, t, n, r) {
	var i = K, a = t.map(ot() ? pt : _t), o = e.filter((e) => !e.settled);
	if (o.length > 0) {
		var s = lt(), c = ft();
		(o.length === 1 ? o[0].promise : Promise.all(o.map((e) => e.promise))).then(() => {
			if (!(i.f & 16384)) {
				s(o[0].run.get_batch());
				try {
					l();
				} catch (e) {
					R(e, i);
				}
				ut();
			}
		}).finally(c);
	} else l();
	function l() {
		if (!e.some((e) => e.failed)) {
			if (n.length === 0) r(a);
			else {
				var t = n.map((e) => /* @__PURE__ */ mt(e)), o = null;
				ir(() => {
					for (var e of t) if (ht(e)) {
						$(e);
						return;
					}
					o === null ? o = B(() => {
						try {
							r([...a, ...t]);
						} catch (e) {
							R(e, i);
						}
					}) : O.revalidate_branch(o);
				}, ie);
			}
		}
	}
}
function lt() {
	var e = K, t = U, n = w, r = O;
	return function(i = r) {
		q(e), G(t), tt(n), i !== null && !(e.f & 16384) && T(i).activate();
	};
}
function ut(e = !0) {
	q(null), G(null), tt(null), e && O?.deactivate();
}
var dt = null;
function ft() {
	for (var e = K, t = e.b, n = T(O), r = t; r && !r.is_pending;) r = r.parent;
	return n.increment(e), r?.increment(e, n), t?.update_effect_pending(1), () => {
		T(n).decrement(e), r?.decrement(e, n), t?.update_effect_pending(-1);
	};
}
function T(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function pt(e) {
	var t = 2 | g;
	return K !== null && (K.f |= ae), {
		ctx: w,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: Ne,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: y,
		wv: 0,
		parent: K,
		ac: null
	};
}
var E = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function mt(e, t, n, r) {
	var i = Zt(y);
	i.f |= le;
	var a = /* @__PURE__ */ new Set(), o = dt, s = o && O, c = o && [];
	function l(e = !1) {
		var t = c;
		c = e ? null : [], e && (s = null);
		for (let e of t) e();
	}
	return tr(() => {
		var t = K, n = m();
		try {
			var u = e();
			if (u === y) return;
			var d = Promise.resolve(u), f = Q?.signal;
			d.then((e) => {
				f?.aborted || n.resolve(e);
			}, (e) => {
				f?.aborted || e === be && o === null || n.reject(e === be ? E : e);
			}).finally(ut);
		} catch (e) {
			n.reject(e);
		}
		var p = O, h = ft();
		p.async_deriveds.get(t)?.reject(E), a.add(n), p.async_deriveds.set(t, n);
		let g = (e, u = void 0) => {
			if (c !== null && u !== E && (s ??= p, T(p) !== T(s))) c.push(() => {
				var r = !!(t.f & 16384) || (p.linked ? p.async_deriveds.get(t) !== n : !T(p).linked);
				g(e, r ? E : u);
			});
			else {
				if (h(), a.delete(n), u) {
					if (c !== null && s !== null && (a.size > 0 || u === E) && T(s) === T(p) && T(p).async_deriveds.get(t) === n) {
						s = null, l();
						return;
					}
					if (u === E) return;
				}
				var d = i.equals(e) && !u && !(i.f & 8388608);
				T(p).capture(i, u ?? e, d, !!u), o !== null && (o.switch(p), o.continued.push(() => l(!0)), o = null), r?.(u), r = void 0;
			}
		};
		n.promise.then(g, (e) => g(null, e || "unknown"));
	}), Yn(() => {
		for (let e of a) e.reject(E);
	}), i;
}
function ht(e) {
	return (A?.get(e) ?? e).v === y;
}
/*#__NO_SIDE_EFFECTS__*/
function gt(e) {
	let t = /* @__PURE__ */ pt(e);
	return br(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function _t(e) {
	let t = /* @__PURE__ */ pt(e);
	return t.equals = Fe, t;
}
function vt(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) V(t[n]);
	}
}
function yt(e) {
	var t = K, n = e.parent;
	if (!H && n !== null && e.v !== y && n.f & 24576) return Ce(), Qe(e), e.v;
	q(n);
	try {
		return vt(e), Vr(e);
	} finally {
		q(t);
	}
}
function bt(e) {
	var t = e;
	if (jr(t)) {
		var n = M?.records, r = n?.get(t);
		r !== void 0 && Or(r.deps, r.dv) ? (n.delete(t), Jr(t, r)) : yt(t);
	}
}
function xt(e) {
	var t = j, n = t.get(e);
	if (n !== void 0) return n;
	var r = M, i = A.get(e), a = i ?? e, o = i === void 0 ? (e.f & de) !== 0 : i.assigned, s = r.get_record(e);
	return o && !kr((s ?? e).deps, a.wv) ? n = a : s !== void 0 && Or(s.deps, s.dv) ? n = s : i === void 0 && !o && e.dv !== null && Or(e.deps, e.dv) ? n = e : (yt(e), n = r.records?.get(e) ?? e), e.f & 512 && t.set(e, n), n;
}
function St(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), zr(t), t.fn !== null && (t.teardown = d), $r(t), or(t));
}
function Ct(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && ei(t);
}
// frontend/node_modules/svelte/src/internal/client/reactivity/batch.js
var D = null, wt = null, O = null, Tt = null, k = null;
function Et(e) {
	k = e;
}
function Dt(e) {
	var t = k = {
		reverted_values: new Map(k?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: k
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function Ot(e) {
	for (var t = k; t !== null; t = t.parent) t.reverted_values.delete(e), t.derived_cache.clear();
}
var A = null, j = null, M = null, kt = null, At = /* @__PURE__ */ new Set(), jt = !1, Mt = null, Nt = null, Pt = 0, Ft = null, It = 0, Lt = 1, Rt = null, zt = class e {
	id = Lt++;
	started = !1;
	linked = !0;
	prev = null;
	next = null;
	async_deriveds = /* @__PURE__ */ new Map();
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	records = null;
	folded = [];
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = null;
	#i = /* @__PURE__ */ new Map();
	#a = [];
	#o = /* @__PURE__ */ new Set();
	#s = /* @__PURE__ */ new Set();
	is_fork = !1;
	merged = null;
	merge_requests = /* @__PURE__ */ new Set();
	#c = !1;
	constructor() {
		wt === null ? D = wt = this : (wt.next = this, this.prev = wt), wt = this;
	}
	#l() {
		if (this.is_fork) return !0;
		for (let e of this.#n.keys()) if (this.is_blocked_by(e)) return !0;
		return !1;
	}
	#u(e) {
		return this.#o.has(e) || !!(e.f & 33554432) && !this.#s.has(e);
	}
	is_skipped(e) {
		for (var t = e; t !== null; t = t.parent) if (this.#u(t)) return !0;
		return !1;
	}
	is_blocked_by(e, t = null) {
		for (var n = e; n !== null && n !== t; n = n.parent) if (this.#u(n) || (n.f & 16512) == 128 && n.b.is_pending) return !1;
		return !0;
	}
	skip_effect(e) {
		this.#o.add(e), this.#s.delete(e);
	}
	unskip_effect(e) {
		(this.#o.delete(e) || !this.#s.has(e) && (e.f & 33554432 || this.folded.some((t) => t.#o.has(e)))) && this.revalidate_branch(e), this.#s.add(e);
	}
	unskip_new_effect(e) {
		this.#s.add(e);
	}
	revalidate_branch(e) {
		for (var t = e.first; t !== null; t = t.next) {
			var n = t.f;
			!(n & 24576) && !this.#u(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, _), this.revalidate_branch(t));
		}
	}
	#d() {
		var e = [];
		for (let i of this.#a) if (!(i.f & 16384 || !(i.f & 6144))) {
			for (var t = i, n = !1; t.parent !== null;) {
				t = t.parent;
				var r = t.f;
				if (r & 96) {
					if (!(r & 1024)) {
						n = !0;
						break;
					}
					t.f ^= h;
				}
			}
			n || e.push(t);
		}
		return this.#a = [], e;
	}
	#f() {
		for (var e = this; e !== null;) e = e.#p();
	}
	#p() {
		if (O = Tt = this, k?.derived_cache.clear(), this.started = !0, Rt = this.id, this.#i.size > 0) {
			for (let [e, t] of this.#i) this.#C(e, t);
			this.#i.clear();
		}
		this.activate();
		for (var t = Mt = [], n = [], r = [], i = Nt = []; this.#a.length > 0;) {
			Pt++ > 1e3 && (this.#E(), Bt());
			for (let e of this.#d()) try {
				this.#h(e, t, n, r);
			} catch (t) {
				throw Jt(e, !0), this.#l() || this.discard(), t;
			}
			if (this.#a.length > 0) {
				for (let e of n) this.#a.push(e);
				for (let e of t) this.#a.push(e);
				n.length = 0, t.length = 0;
			}
		}
		if (O = null, i.length > 0) {
			var a = e.ensure();
			for (let e of i) e.f & 1024 || a.schedule(e, _);
		}
		if (Mt = null, Nt = null, this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, T).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
			if (this.merge_requests.clear(), e.length > 0) {
				this.#b(n), this.#b(t);
				for (var o = this, s = e.length; s--;) {
					var c = e[s];
					c !== o && (c.#v(o), o = c);
				}
				return o;
			}
		}
		if (this.#l()) {
			this.#b(n), this.#b(t);
			for (let e of this.#o) Jt(e);
			return i.length > 0 ? O : null;
		}
		let l = this.#g();
		if (l) return this.#b(n), this.#b(t), l.#v(this), l;
		for (let e of r) e.is_pending && e.is_ready(this) && e.reveal(t);
		this.#w(!0), this.#S(this.#e);
		var u = Vt, d = Ht;
		try {
			Vt = !0, Wt(t, Wt(n));
		} finally {
			Vt = u, Ht = d;
		}
		this.#r?.resolve();
		var f = O;
		if (this.#n.size === 0 && (this.#a.length === 0 || f !== null) && this.#E(), f !== null && k !== null) for (let [e, t] of k.reverted_values) f.previous.get(e)?.wv !== t.wv && k.reverted_values.delete(e);
		return f;
	}
	#m(e) {
		var t = new Set(e), n = /* @__PURE__ */ new Set();
		for (let e of t) {
			var r = e.reactions;
			if (r !== null) for (let e of r) {
				var i = e.f;
				if (i & 2) i & 1024 && C(e, _), t.add(e);
				else {
					var a = e;
					n.has(a) || (n.add(a), !(i & 155648) && !this.is_skipped(a) && this.schedule(a, _));
				}
			}
		}
	}
	#h(e, t, n, r) {
		e.f ^= h;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && a & 1024 || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? i.f ^= h : a & 4 ? t.push(i) : jr(i) && ei(i);
				var s = i.first;
				if (s !== null) {
					i = s;
					continue;
				}
			}
			for (; i !== null;) {
				if ((i.f & 16512) == 128) {
					var c = i.b;
					c.is_pending && c.is_ready(this) && r.push(c);
				}
				var l = i.next;
				if (l !== null) {
					i = l;
					break;
				}
				i = i.parent;
			}
		}
	}
	#g() {
		for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#_(e)) return e;
		return null;
	}
	#_(e) {
		for (let t of this.current.keys()) if (e.current.has(t)) return !0;
		return !1;
	}
	#v(e) {
		for (let t of e.merge_requests) this.merge_requests.add(t);
		e.merge_requests.clear();
		for (let [t, n] of e.current) {
			if (!this.previous.has(t)) {
				let n = e.previous.get(t);
				n && this.previous.set(t, n);
			}
			this.current.set(t, n);
		}
		for (let [t, n] of e.async_deriveds) {
			let e = this.async_deriveds.get(t);
			e && e !== n && n.promise.then(e.resolve, e.reject), this.async_deriveds.set(t, n);
		}
		for (let [n, r] of e.records ?? []) if (!(n.f & 16)) {
			var t = this.records?.get(n);
			(this.records ??= /* @__PURE__ */ new Map()).set(n, r), e.records?.delete(n), Pr(n, t);
		}
		if (e.async_deriveds.clear(), e.#n.size > 0) {
			for (let [t, n] of e.#n) this.#n.set(t, (this.#n.get(t) ?? 0) + n);
			e.#n.clear();
		}
		if (e.#i.size > 0) {
			for (let [t, n] of e.#i) this.#y(t, n);
			e.#i.clear();
		}
		let n = () => e.discard();
		this.oncommit(n), this.ondiscard(n), e.merged = this, e.#E();
	}
	#y(e, t) {
		(t === 2048 || this.#i.get(e) !== 2048) && this.#i.set(e, t);
	}
	#b(e) {
		for (var t = 0; t < e.length; t += 1) {
			var n = e[t], r = n.f & (g | _);
			r !== 0 && (this.#y(n, n.dv === null ? _ : r), C(n, h));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = Gt(this, e);
		a === void 0 && (a = o?.previous.get(e), a === void 0 && e.v !== y && (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & v) !== 0,
			assigned: (e.f & de) !== 0
		}), a !== void 0 && this.previous.set(e, a)), H ? Ot(e) : a !== void 0 && (k?.reverted_values.set(e, a), k?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : Er(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & le) !== 0
		};
		this.current.set(e, s), Vt && (Ht ??= /* @__PURE__ */ new Set()).add(e), A?.set(e, s), j?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && Kt(e, s), n || (Ft = null, It = 0, this.mark(e, g, i), Ft = null, Yt.size > 0 && !Xt && rn());
	}
	deactivate() {
		O = Tt = A = j = M = null;
	}
	flush() {
		var e = Dt(this.previous);
		try {
			if (this.#f(), At.size > 0) for (let e of At) At.delete(e), e.linked && !e.#c && e.#f();
		} finally {
			Pt = 0, kt = null, Mt = null, Nt = null, k = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#S(this.#t);
		for (let e of this.async_deriveds.values()) e.reject(E);
		this.#E(), this.#r?.resolve();
	}
	#x() {
		for (let i = D; i !== null; i = i.next) if (i !== this) {
			var e = i.id < this.id, t = [];
			for (let [r, a] of this.current) {
				var n = i.current.get(r);
				if (n !== void 0) {
					if (e && a.v !== n.v && !n.async) i.current.set(r, a);
					else continue;
				}
				t.push(r);
			}
			if (i.started && i.current.size !== 0) {
				var r = !0;
				for (let e of i.current.keys()) if (!this.current.has(e)) {
					r = !1;
					break;
				}
				r && e ? i.discard() : t.length > 0 && (i.#m(t), At.add(i));
			}
		}
		this.current.clear(), this.previous.clear();
	}
	commit_writes() {
		this.#x(), this.linked && this.prev !== null && this.#T();
	}
	increment(e) {
		var t = this.#n.get(e) ?? 0;
		this.#n.set(e, t + 1);
	}
	decrement(e) {
		var t = this.#n.get(e) ?? 0;
		t === 1 ? this.#n.delete(e) : this.#n.set(e, t - 1), this.#c || (this.#c = !0, S(() => {
			this.#c = !1, this.linked && this.flush();
		}));
	}
	oncommit(e) {
		this.#e.set(e, P?.size ? P : null);
	}
	ondiscard(e) {
		this.#t.set(e, P?.size ? P : null);
	}
	#S(e) {
		ai(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = Dt();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					k = t.parent;
				}
			}
		}), e.clear();
	}
	settled() {
		return (this.#r ??= m()).promise;
	}
	static ensure() {
		if (O === null) {
			let t = O = new e();
			Tt === null && S(() => {
				t.started || t.flush();
			});
		}
		return O;
	}
	activate() {
		O = this, M = this, Rt !== this.id && (Rt = null), A = j = null;
	}
	get_record(e) {
		for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;) t = this.folded[n].records?.get(e);
		return t;
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) {
			var i = ot(), a = r.length;
			if (It += a, It > 1e5 && Ft === null && (Ft = /* @__PURE__ */ new Set()), Ft !== null) {
				if (Ft.has(e)) return;
				Ft.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== K) {
					var l = (c & g) === 0;
					if (c & 131072) this.is_fork || (l && C(s, t), Yt.add(s));
					else if (c & 2) {
						l && C(s, t);
						var u = s;
						j?.delete(u), this.mark(u, _, n);
					} else if (l) {
						var d = s;
						c & 16 && N !== null && (C(d, t), N.add(d)), n === null ? this.schedule(d, t) : (C(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (kt = e, M !== null && M !== this && e !== U) this.#y(e, e.f & 2097152 ? t : _);
		else {
			if (Tt !== this && U === null) {
				if (this.prev !== null || this.next !== null || this.is_fork) {
					this.#y(e, _);
					return;
				}
				t = _;
			}
			this.#C(e, t);
		}
	}
	#C(e, t) {
		e.f & 2048 || C(e, t), this.#a.push(e);
	}
	#w(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [r, i] of t) {
				if (!(r.f & 16386)) {
					var n = !!(r.f & 4194304) && Lr(i) && !Lr(r);
					if (e && !n && (Jr(r, i), r.f & 4194304)) for (let e = D; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(E);
					Xr(r);
				}
				Pr(r, i);
			}
		}
	}
	#T() {
		var e = this.prev, t = D;
		e.next = this.next, this.next === null ? wt = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = D = this, this.id = t.id - 1;
	}
	#E() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? D = t : e.next = t, t === null ? wt = e : t.prev = e, this.linked = !1, this.#w();
		}
	}
};
function Bt() {
	try {
		Be();
	} catch (e) {
		R(e, kt);
	}
}
var Vt = !1, Ht = null, N = null, P = null;
function Ut(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function Wt(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !O?.is_skipped(i) && !Ut(i) && jr(i)) {
			N = /* @__PURE__ */ new Set();
			var a = Sr;
			if (ei(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && lr(i), N?.size > 0) {
				var o = k;
				t !== null && Dt(t);
				var s = P;
				P = new Map(t);
				try {
					for (let e of N) {
						if (e.f & 24576 || O?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) N.has(n) && (N.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || O?.is_skipped(n) || ei(n);
						}
					}
				} finally {
					P = s, N?.clear(), k = o;
				}
			}
			if (Sr !== a && O !== null && Ht !== null) for (let e of Ht) {
				var c = O.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		Ht?.clear();
	}
	return N = null, t;
}
function Gt(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function Kt(e, t) {
	e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | v : e.f & ~v, e.f & 2 && (e.f |= de, Qe(e));
}
function qt(e) {
	var t = A, n = j, r = M;
	A = j = M = null;
	try {
		e();
	} finally {
		A = t, j = n, M = r;
	}
}
function Jt(e, t = !1) {
	if (!(!t && e.f & 32 && e.f & 1024)) {
		C(e, h);
		for (var n = e.first; n !== null;) Jt(n, t), n = n.next;
	}
}
// frontend/node_modules/svelte/src/internal/client/dev/tracing.js
var Yt = /* @__PURE__ */ new Set(), Xt = !1;
function Zt(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: Ne,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function F(e, t) {
	let n = Zt(e, t);
	return br(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function Qt(e, t = !1, n = !0) {
	let r = Zt(e);
	return t || (r.equals = Fe), qe && n && w !== null && w.l !== null && (w.l.s ??= []).push(r), r;
}
function $t(e, t) {
	return tn(e, ai(() => $(e))), t;
}
function en(e) {
	U !== null && (!W || U.f & 131072) && ot() && U.f & 4325394 && (J === null || !J.has(e)) && Ge();
}
function tn(e, t, n = !1) {
	return en(e), I(e, t, n);
}
function I(e, t, n = !1) {
	return nn(e, n ? cn(t) : t, Nt);
}
function nn(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = A?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = zt.ensure();
		(e.f & 67110914) == 2050 && yt(e), a.capture(e, t, r, !1, n), ot() && K !== null && K.f & 1024 && !(K.f & 96) && (Z === null ? xr([e]) : Z.push(e));
	} else H && Ot(e);
	return t;
}
function rn() {
	Xt = !1, qt(an);
}
function an() {
	for (let e of Yt) {
		e.f & 1024 && C(e, _);
		let t;
		try {
			t = jr(e);
		} catch {
			t = !0;
		}
		t && ei(e);
	}
	Yt.clear();
}
function on(e) {
	tn(e, e.v + 1);
}
function sn(e) {
	I(e, e.v + 1);
}
function cn(t) {
	if (typeof t != "object" || !t || fe in t || pe in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ F(0), u = null, d = wr, f = (e) => {
		if (wr === d) return e();
		var t = U, n = wr;
		G(null), Tr(d);
		var r = e();
		return G(t), Tr(n), r;
	};
	return i && r.set("length", /* @__PURE__ */ F(t.length, u)), new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Ue(), en(o);
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ F(n.value, u);
				return r.set(t, e), e;
			}) : I(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			en(o);
			var n = r.get(t);
			if (n === void 0) {
				if (t in e) {
					let e = f(() => /* @__PURE__ */ F(y, u));
					r.set(t, e), sn(o);
				}
			} else I(n, y), sn(o);
			return !0;
		},
		get(e, n, i) {
			if (n === fe) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ F(cn(s ? e[n] : y), u)), r.set(n, o)), o !== void 0) {
				var c = $(o);
				return c === y ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = $(i);
				if (a === y) return;
				if (n && "value" in n) n.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return n;
		},
		has(e, t) {
			if (t === fe) return !0;
			var n = r.get(t), i = n !== void 0 && n.v !== y || Reflect.has(e, t);
			return (n !== void 0 || (K !== null || U !== null) && (!i || a(e, t)?.writable)) && (n === void 0 && (n = f(() => /* @__PURE__ */ F(i ? cn(e[t]) : y, u)), r.set(t, n)), $(n) === y) ? !1 : i;
		},
		set(e, t, n, s) {
			en(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var d = n; d < c.v; d += 1) {
				var p = r.get(d + "");
				p === void 0 ? d in e && (p = f(() => /* @__PURE__ */ F(y, u)), r.set(d + "", p)) : I(p, y);
			}
			if (c === void 0) (!l || a(e, t)?.writable) && (c = f(() => /* @__PURE__ */ F(void 0, u)), I(c, cn(n)), r.set(t, c));
			else {
				l = c.v !== y;
				var m = f(() => cn(n));
				I(c, m);
			}
			var h = Reflect.getOwnPropertyDescriptor(e, t);
			if (h?.set && h.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= g.v && I(g, _ + 1);
				}
				sn(o);
			}
			return !0;
		},
		ownKeys(e) {
			$(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || t.v !== y;
			});
			for (var [n, i] of r) i.v !== y && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			We();
		}
	});
}
// frontend/node_modules/svelte/src/internal/client/dom/operations.js
var ln, un, dn, fn;
function pn() {
	if (ln === void 0) {
		ln = window, un = /Firefox/.test(navigator.userAgent);
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		dn = a(t, "firstChild").get, fn = a(t, "nextSibling").get, u(e) && (e[_e] = void 0, e[ge] = null, e[ve] = void 0, e.__e = void 0), u(n) && (n[ye] = void 0);
	}
}
function mn() {
	return document.createTextNode("");
}
function hn() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function gn(e) {
	return dn.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function _n(e) {
	return fn.call(e);
}
function vn(e, t) {
	if (!b) return /* @__PURE__ */ gn(e);
	var n = /* @__PURE__ */ gn(x);
	if (n === null) n = L(x, mn());
	else if (t && On(n) !== 3) {
		var r = mn();
		return Mn(n, r), De(r), r;
	}
	return t && En(n), De(n), n;
}
function yn(e, t = !1) {
	if (!b) {
		var n = /* @__PURE__ */ gn(e);
		return Dn(n) && In(n) === "" ? /* @__PURE__ */ _n(n) : n;
	}
	if (t) {
		if (On(x) !== 3) {
			var r = mn();
			return x && Mn(x, r), De(r), r;
		}
		En(x);
	}
	return x;
}
function bn(e, t = !1) {
	if (!b) return /* @__PURE__ */ gn(e);
	var n = vn(e, t);
	return ke(e), n;
}
function xn() {
	return P !== null && (K.f & ne) !== 0;
}
function Sn(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Cn() {
	return document.createDocumentFragment();
}
function wn(e = "") {
	return document.createComment(e);
}
function Tn(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function En(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && On(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Dn(e) {
	return e instanceof Comment;
}
function On(e) {
	if (e != null) return e.nodeType;
}
function kn(e) {
	return e.nodeName;
}
function An(e) {
	return e.lastChild;
}
function jn(e) {
	return e.parentNode;
}
function L(e, t) {
	return e.appendChild(t);
}
function Mn(e, t) {
	e.before(t);
}
function Nn(e) {
	e.remove();
}
function Pn(e, t) {
	return e.removeChild(t);
}
function Fn(e, t) {
	e.nodeValue = t;
}
function In(e) {
	return e.nodeValue;
}
function Ln(e, t) {
	return e.getAttribute(t);
}
function Rn(e, t) {
	e.removeAttribute(t);
}
function zn(e, t) {
	e.innerHTML = t;
}
function Bn(e, t) {
	return e.cloneNode(t);
}
function Vn(e, t) {
	return document.importNode(e, t);
}
function Hn(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Un(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function Wn(e, t, n) {
	e.classList.toggle(t, n);
}
// frontend/node_modules/svelte/src/internal/client/error-handling.js
function Gn(e) {
	var t = K;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	R(e, t);
}
function R(e, t) {
	if (e === Se) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
				if (!(t.f & 32768)) throw e;
				try {
					t.b.error(e);
					return;
				} catch (t) {
					e = t;
				}
			}
			t = t.parent;
		}
		throw e;
	}
}
// frontend/node_modules/svelte/src/internal/client/reactivity/effects.js
function Kn(e) {
	K === null && (U === null && ze(e), Re()), H && Le(e);
}
function qn(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function z(e, t) {
	var n = K;
	n !== null && n.f & 8192 && (e |= ee);
	var r = {
		ctx: w,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | g | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: n,
		b: n && n.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null,
		r: st
	}, i = r;
	if (e & 4) Mt === null ? zt.ensure().schedule(r, g) : Mt.push(r);
	else if (t !== null) {
		try {
			ei(r);
		} catch (e) {
			throw V(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= ie));
	}
	if (i !== null && (i.parent = n, n !== null && qn(i, n), U !== null && U.f & 2 && !(e & 64))) {
		var a = U;
		(a.effects ??= []).push(i);
	}
	return r;
}
function Jn() {
	return U !== null && !W;
}
function Yn(e) {
	let t = z(8, null);
	return C(t, h), t.teardown = e, t;
}
function Xn(e) {
	Kn("$effect");
	var t = K.f;
	if (!U && t & 32 && w !== null && !w.i) {
		var n = w;
		(n.e ??= []).push(e);
	} else return Zn(e);
}
function Zn(e) {
	return z(4 | oe, e);
}
function Qn(e) {
	return Kn("$effect.pre"), z(8 | oe, e);
}
function $n(e) {
	zt.ensure();
	let t = z(64 | ae, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? ur(t, () => {
			V(t), n(void 0);
		}) : (V(t), n(void 0));
	});
}
function er(e) {
	return z(4, e);
}
function tr(e) {
	return z(le | ae, e);
}
function nr(e, t = 0) {
	return z(8 | t, e);
}
function rr(e, t = [], n = [], r = []) {
	ct(r, t, n, (t) => {
		z(8, () => {
			e(...t.map($));
		});
	});
}
function ir(e, t = 0) {
	return z(16 | t, e);
}
function B(e) {
	return z(32 | ae, e);
}
function ar(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = H, r = _r, i = k, a = U;
		vr(!0), G(null);
		try {
			t.call(null);
		} catch (t) {
			R(t, e.parent);
		} finally {
			vr(n, r), Et(i), G(a);
		}
	}
}
function or(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		zr(n);
		var r = n.next;
		n.f & 64 ? n.parent = null : V(n, t), n = r;
	}
}
function sr(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || V(t), t = n;
	}
}
function V(e, t = !0) {
	var n = !1;
	try {
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (cr(e.nodes.start, e.nodes.end), n = !0), e.f |= re, or(e, t && !n), $r(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		ar(e);
	} finally {}
	e.f ^= re, e.f |= te;
	var i = e.parent;
	i !== null && i.first !== null && lr(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function cr(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ _n(e);
		Nn(e), e = n;
	}
}
function lr(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function ur(e, t, n = !0) {
	var r = [];
	e.f |= 256, dr(e, r, !0);
	var i = () => {
		n && V(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = k, s = () => {
			if (!--a) {
				var e = k;
				try {
					o && (o.derived_cache.clear(), Et(o)), i();
				} finally {
					o && Et(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function dr(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= ee;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				dr(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function fr(e) {
	e.f &= -257, pr(e, !0);
}
function pr(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= ee, e.f & 1024 || zt.ensure().schedule(e, _);
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			pr(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function mr(e, t) {
	if (e.nodes) try {
		for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
			var i = n === r ? null : /* @__PURE__ */ _n(n);
			L(t, n), n = i;
		}
	} finally {}
}
// frontend/node_modules/svelte/src/internal/client/legacy.js
var hr = null;
// frontend/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function gr(e) {
	var t = U, n = K;
	G(null), q(null);
	try {
		return e();
	} finally {
		G(t), q(n);
	}
}
// frontend/node_modules/svelte/src/internal/client/runtime.js
var H = !1, _r = 0;
function vr(e, t = Sr) {
	H = e, _r = t;
}
var yr = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, U = null, W = !1;
function G(e) {
	U = e;
}
var K = null;
function q(e) {
	K = e;
}
var J = null;
function br(e) {
	U !== null && (U.f & 2097152 || U.f & 2) && (J ??= /* @__PURE__ */ new Set()).add(e);
}
var Y = null, X = 0, Z = null;
function xr(e) {
	Z = e;
}
var Sr = 1, Cr = 0, wr = Cr;
function Tr(e) {
	wr = e;
}
function Er() {
	return ++Sr;
}
function Dr(e) {
	return A === null ? (bt(e), e.wv) : e.f & 2 ? xt(e).wv : (A.get(e) ?? e).wv;
}
function Or(e, t) {
	if (e !== null) {
		for (var n = 0; n < t.length; n++) if (Dr(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function kr(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (A === null ? bt(i) : a = xt(i), a.wv > t) {
				if (a === i ? i.f & 67108864 : !("dv" in a)) return !0;
				if (n === null) n = /* @__PURE__ */ new Set();
				else if (n.has(a)) continue;
				if (kr(a.deps, t, n)) return !0;
				n.add(a);
			}
		} else if (Dr(i) > t) return !0;
	}
	return !1;
}
function Ar(e) {
	return !!(e.f & 4194320) && M?.get_record(e) || e;
}
function jr(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if (t & 67108864) {
		if (kr(e.deps, e.wv)) return !0;
	} else if (t & 2048) return !0;
	else {
		var n = Ar(e), r = n.deps, i = n.dv;
		if (i === null) return !0;
		if (A === null) for (var a = 0, o = i.length; a < o; a++) {
			var s = r[a];
			if (bt(s), s.wv !== i[a]) return !0;
		}
		else if (!Or(r, i)) return !0;
	}
	return t & 512 && C(e, h), !1;
}
function Mr(e, t, n = !0) {
	var r = e.reactions;
	if (r !== null && !(J !== null && J.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		a.f & 2 ? Mr(a, t, !1) : t === a && O.schedule(a, n ? g : _);
	}
}
var Q = null;
function Nr(e) {
	e && gr(() => e.abort(be));
}
function Pr(e, t, n = !1) {
	if (t?.ac) {
		for (var r = D; r !== null; r = r.next) if (r.records?.get(e) === t && (!n || r !== M && !Rr(O, r))) return;
		Nr(t.ac), t.ac = null;
	}
}
function Fr(e, t) {
	var n = O, r = !!(t & 2);
	if (!(r && H)) {
		var i = n === null || !n.is_fork;
		Pr(e, M?.records?.get(e), !0), (r ? A === null || i && Lr(e) : i) && Nr(e.ac);
		for (var a = D; a !== null; a = a.next) Rr(n, a) && Pr(e, a.records?.get(e), !0);
	}
}
function Ir(e) {
	Nr(e.ac), e.ac = Q;
}
function Lr({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function Rr(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (A === null || t.previous.size === 0 || e.folded.includes(t));
}
function zr(e) {
	if (!(e.f & 0x8000000)) return !1;
	e.f ^= ue, Nr(e.ac), e.ac = null;
	for (var t = D; t !== null; t = t.next) {
		var n = t.records?.get(e);
		n?.ac && (Nr(n.ac), n.ac = null);
	}
	return !0;
}
function Br(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : M !== null && M === O;
}
function Vr(e) {
	let t = O;
	var n = Y, r = X, i = Z, a = U, o = J, s = w, c = W, l = wr, u = e.f;
	Y = null, X = 0, Z = null, U = u & 96 ? null : e, J = null, tt(e.ctx), W = !1, wr = ++Cr;
	var d = Q;
	Q = null, u & 0x8000000 && Fr(e, u);
	try {
		e.f |= ce;
		var f = (0, e.fn)();
		if (e.f |= ne, Hr(e, u, f, !1), ot() && Z !== null && !W && (Y !== null || X > 0) && !(e.f & 6146)) for (var p = 0; p < Z.length; p++) Mr(Z[p], e);
		if (a !== null && a !== e) {
			if (Cr++, a.deps !== null) for (let e = 0; e < r; e += 1) a.deps[e].rv = Cr;
			if (n !== null) for (let e of n) e.rv = Cr;
			Z !== null && (i === null ? i = Z : i.push(...Z));
		}
		return f;
	} catch (t) {
		var m = t;
		try {
			m = Gn(t);
		} finally {
			Hr(e, u, m, m === t);
		}
		return m;
	} finally {
		var h = Q?.signal;
		t !== null && h !== void 0 && h.addEventListener("abort", () => {
			if (O !== null) {
				let e = T(t);
				e !== O && e.linked && !e.is_fork && O.merge_requests.add(e);
			}
		}), e.f ^= ce, Y = n, X = r, Z = i, U = a, J = o, tt(s), W = c, wr = l, Q = d;
	}
}
function Hr(e, t, n, r) {
	var i = e.deps, a = X + (Y === null ? 0 : Y.length), o = e.dv;
	if (e.f & 16384) Nr(Q);
	else if (Q !== null && !(e.f & 0x8000000) && (Nr(Q), Q = null), t & 2 && H) {
		for (var s = 0, c = 0; c < a; c++) {
			var l = c < X ? i[c] : Y[c - X];
			s = Math.max(s, ii(l));
		}
		yr = {
			v: n,
			wv: s,
			e: r,
			assigned: (t & de) !== 0
		};
	} else if (t & 2 && A === null && D !== null && D.next !== null && Gr(e, t), Y === null && A === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
		for (var u = 0; u < a; u++) o[u] = i[u].wv;
		o.length !== a && (o.length = a), t & 2 && Ur(e, n, r), (e.ac || Q) && Ir(e);
	} else Wr(e, t, a, n, r);
}
function Ur(e, t, n) {
	var r = e.f & ~de;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = Er(), r = n ? r | v : r & ~v), e.f = r, Qe(e);
}
function Wr(e, t, r, i, a) {
	var o = Br(t);
	if (A !== null && t & 2) {
		var s = A.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(Y !== null || X !== c?.length) && (l = X === 0 ? Y : c.slice(0, X).concat(Y ?? []));
	for (var u = !o && A === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = Kr(f), A !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && A !== null && t & 2 && Gr(e, t);
	var p = o || Yr(e), m = Jn() && !!(e.f & 512), h = e.edges;
	if (p && h !== null) {
		if (Y !== null) {
			e.edges = h = h.slice();
			for (f of Y) n.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
		}
	} else {
		if (h === c) {
			if (h !== null) for (d = X; d < h.length; d++) Qr(e, h[d]);
			if (m && Y !== null) for (f of Y) (f.reactions ??= []).push(e);
		} else {
			var g = new Set(l);
			for (f of h) g.delete(f) || Qr(e, f);
			if (m) for (f of g) (f.reactions ??= []).push(e);
		}
		e.edges = l;
	}
	if (o) {
		var _ = M;
		(_.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
			deps: l,
			dv: u,
			v: i,
			e: a,
			wv: qr(e, _, i, a),
			ac: Q
		} : {
			deps: l,
			dv: u,
			ac: Q
		});
	} else e.deps = l, e.dv = u, (e.ac || Q) && Ir(e), t & 2 && (Ur(e, i, a), M?.records?.delete(e));
}
function Gr(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = e.ac, a = i !== null && O !== null && O.is_fork && !i.signal.aborted, o = D; o !== null; o = o.next) o !== M && !o.records?.has(e) && (i === null || a || Rr(O, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & v) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function Kr(e) {
	return A === null ? e.wv : e.f & 2 ? j.get(e)?.wv ?? -1 : (A.get(e) ?? e).wv;
}
function qr(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return Er();
}
function Jr(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | v : n.f & ~v) & ~de, Qe(n);
	}
	Nr(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Yr(e) {
	for (var t = D; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function Xr(e) {
	var t = e.edges, r = e.deps;
	if (!(t === r || Yr(e))) {
		for (var i of t) r !== null && n.call(r, i) || Qr(e, i);
		e.edges = r;
	}
}
function Zr(e, t) {
	var r = e.reactions ??= [];
	n.call(r, t) || r.push(t);
}
function Qr(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (Y === null || !n.call(Y, r))) {
		var s = r;
		if (s.f & 512 && (s.f ^= 512, j?.delete(s)), s.v !== y && Qe(s), zr(s)) {
			C(s, g), s.dv = null;
			for (var c = D; c !== null; c = c.next) c.records?.delete(s);
			j?.delete(s);
		}
		St(s), $r(s);
	}
}
function $r(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Qr(e, t[n]);
}
function ei(e) {
	var t = e.f;
	if (!(t & 16384)) {
		C(e, h);
		var n = K;
		K = e;
		try {
			t & 16777232 ? sr(e) : or(e), ar(e);
			var r = Vr(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = Sr;
		} finally {
			K = n;
		}
	}
}
function $(e) {
	var t = !!(e.f & 2);
	hr?.add(e);
	var r = null;
	if (U !== null && !W && !(K !== null && K.f & 16384) && (J === null || !J.has(e))) {
		var i = U.deps;
		if (U.f & 2097152) e.rv < Cr && (e.rv = Cr, Y === null && i !== null && i[X] === e ? X++ : Y === null ? Y = [e] : Y.push(e));
		else {
			r = U;
			var a = U.edges;
			a !== null && n.call(a, e) || (U.edges = a === null ? [e] : [...a, e]), Zr(e, U);
		}
	}
	if (H) {
		var o = ri(e);
		if (o !== void 0) {
			if (o.e) throw o.v;
			return o.v;
		}
	}
	var s;
	if (t) {
		var c = e, l = !(c.f & 512) && !W && U !== null && !!(U.f & 512), u = (c.f & ne) === 0;
		l && (c.f |= 512), A === null ? bt(c) : s = xt(c), l && !u && (Ct(c), ni(c));
	} else A !== null && (s = A.get(e));
	if (r !== null && ti(r, e, s === void 0 ? e.wv : s.wv), s !== void 0 && s !== e) {
		if (s.e) throw s.v;
		return s.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function ti(e, t, r) {
	var i = Ar(e), a = i.deps;
	i.dv === null || a !== null && n.call(a, t) || (i.deps = a === null ? [t] : [...a, t], i.dv.push(r));
}
function ni(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) Zr(t, e), t.f & 2 && !(t.f & 512) && (Ct(t), ni(t));
}
function ri(e) {
	var t = e.wv > _r ? void 0 : k?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (k ?? Dt()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? A?.get(n), o = a === void 0 ? (n.f & de) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & v) !== 0,
		assigned: (n.f & de) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = ii(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (yt(n), i = yr, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function ii(e) {
	return (ri(e) ?? A?.get(e) ?? e).wv;
}
function ai(e) {
	var t = W;
	try {
		return W = !0, e();
	} finally {
		W = t;
	}
}
function oi(e) {
	if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
		if (fe in e) si(e);
		else if (!Array.isArray(e)) for (let t in e) {
			let n = e[t];
			typeof n == "object" && n && fe in n && si(n);
		}
	}
}
function si(e, t = /* @__PURE__ */ new Set()) {
	if (typeof e == "object" && e && !(e instanceof EventTarget) && !t.has(e)) {
		t.add(e), e instanceof Date && e.getTime();
		for (let n in e) try {
			si(e[n], t);
		} catch {}
		let n = l(e);
		if (n !== Object.prototype && n !== Array.prototype && n !== Map.prototype && n !== Set.prototype && n !== Date.prototype) {
			let t = o(n);
			for (let n in t) {
				let r = t[n].get;
				if (r) try {
					r.call(e);
				} catch {}
			}
		}
	}
}
[.../* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split(".")];
var ci = ["touchstart", "touchmove"];
function li(e) {
	return ci.includes(e);
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/events.js
var ui = Symbol("events"), di = Symbol("propagation stopped at"), fi = /* @__PURE__ */ new Set(), pi = /* @__PURE__ */ new Set();
function mi(e, t, n, r = {}) {
	var i = st != null;
	function a(...e) {
		if (i) return gr(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || bi.call(t, a), r.capture || a[di] !== t) return gr(() => n?.call(this, a));
	}
	return !i && (e.startsWith("pointer") || e.startsWith("touch") || e === "wheel") ? (a.__removed = !1, S(() => {
		a.__removed || Hn(t, e, a, r);
	})) : Hn(t, e, a, r), a;
}
function hi(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = mi(e, t, n, a);
	st == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && Yn(() => {
		o.__removed = !0, Un(t, e, o, a);
	});
}
var gi = /* @__PURE__ */ new Map();
function _i(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = li(i);
				for (let t of [e, document]) {
					var o = gi.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), gi.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, bi, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r(fi)), pi.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = gi.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, bi), i.delete(r), i.size === 0 && gi.delete(t)) : i.set(r, a);
		}
		pi.delete(n);
	};
}
var vi = null, yi = !1;
function bi(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[di] === t)) {
		n || delete e[di];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		vi = e, yi || (yi = !0, setTimeout(() => {
			yi = !1, vi = null;
		}));
		var c = 0, l = vi === e && e[ui];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[ui] = t;
				return;
			}
			var d = o.indexOf(t);
			if (d === -1) return;
			u <= d && (c = u);
		}
		if (s = o[c] || e.target, s !== t) {
			i(e, "currentTarget", {
				configurable: !0,
				get() {
					return s || r;
				}
			});
			var f = U, p = K;
			G(null), q(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[ui]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[di] = t);
						break;
					}
					c++, s = c < o.length ? o[c] : null;
				}
				if (m) {
					for (let e of h) queueMicrotask(() => {
						throw e;
					});
					throw m;
				}
			} finally {
				e[ui] = t, delete e.currentTarget, G(f), q(p);
			}
		}
	}
}
// frontend/node_modules/svelte/src/internal/client/dom/reconciler.js
var xi = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Si(e) {
	return xi?.createHTML(e) ?? e;
}
function Ci(e) {
	var t = Sn("template");
	return zn(t, Si(e.replaceAll("<!>", "<!---->"))), t.content;
}
// frontend/node_modules/svelte/src/internal/client/dom/template.js
function wi(e, t) {
	var n = K;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function Ti(e, t) {
	var n = !!(t & 1), r = !!(t & 2), i, a = !e.startsWith("<!>");
	return () => {
		if (b) return wi(x, null), x;
		i === void 0 && (i = Ci(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ gn(i)));
		var t = r || un ? Vn(i, !0) : Bn(i, !0);
		return n ? wi(/* @__PURE__ */ gn(t), An(t)) : wi(t, t), t;
	};
}
function Ei() {
	if (b) return wi(x, null), x;
	var e = Cn(), t = wn(""), n = hn();
	return L(e, t), L(e, n), wi(t, n), e;
}
function Di(e, t) {
	if (b) {
		var n = K;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = x), Oe();
	} else e !== null && Mn(e, t);
}
// frontend/node_modules/svelte/src/reactivity/create-subscriber.js
function Oi(e) {
	let t = 0, n = Zt(0), r;
	return () => {
		Jn() && ($(n), nr(() => (t === 0 && (r = ai(() => e(() => on(n)))), t += 1, () => {
			S(() => {
				--t, t === 0 && (r?.(), r = void 0, on(n));
			});
		})));
	};
}
// frontend/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var ki = ie | ae;
function Ai(e, t, n, r) {
	new ji(e, t, n, r);
}
var ji = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = b ? x : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	#l = 0;
	#u = !1;
	#d = [];
	#f = /* @__PURE__ */ new Map();
	#p = null;
	#m = Oi(() => (this.#p = Zt(this.#l), () => {
		this.#p = null;
	}));
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = K;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = K.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = ir(() => {
			if (b) {
				let e = Me(this.#t);
				Oe();
				let t = e === "[!";
				if (e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#g(t);
				} else t ? this.#y() : this.#h();
			} else this.#b();
		}, ki), b && (this.#e = x);
	}
	#h() {
		try {
			this.#a = B(() => this.#r(this.#e));
		} catch (e) {
			this.error(e);
		}
	}
	#g(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#_(e);
		S(r), t && (this.#s = B(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#_(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#v() || (t ? Te() : (t = !0, n && Ke(), this.#s !== null && ur(this.#s, () => {
				this.#s = null;
			}), this.#x(() => {
				this.#b();
			})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#v()) try {
					n = !0, this.#n.onerror?.(e, r), n = !1;
				} catch (e) {
					R(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#v() {
		return (this.#i.f & (te | re)) !== 0;
	}
	#y() {
		let e = this.#n.pending;
		e && (this.is_pending = !0, this.#o = B(() => e(this.#e)), S(() => {
			if (!this.#v()) try {
				var e = this.#c = Cn(), t = hn();
				L(e, t), this.#a = this.#x(() => {
					try {
						return B(() => this.#r(t));
					} catch (e) {
						try {
							this.error(e);
						} catch (e) {
							R(e, this.#i.parent);
						}
						return null;
					}
				}), this.#a !== null && this.#f.size === 0 && (this.is_pending = !1, Mn(this.#e, e), this.#c = null, ur(this.#o, () => {
					this.#o = null;
				}));
			} finally {}
		}));
	}
	#b() {
		try {
			if (this.is_pending = this.has_pending_snippet(), this.#l = 0, this.#a = B(() => {
				this.#r(this.#e);
			}), this.#f.size === 0) this.is_pending = !1;
			else {
				let t = this.#n.pending;
				if (t) {
					var e = this.#c = Cn();
					mr(this.#a, e), this.#o = B(() => t(this.#e));
				}
			}
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#d.push(e);
	}
	has_pending_snippet() {
		return !!this.#n.pending;
	}
	#x(e) {
		var t = K, n = U, r = w;
		q(this.#i), G(this.#i), tt(this.#i.ctx);
		try {
			return zt.ensure(), e();
		} finally {
			q(t), G(n), tt(r);
		}
	}
	is_ready(e) {
		if (e.is_fork && this.#f.size > 0) return !1;
		for (let [t, n] of this.#f) if (!t.is_fork) {
			for (let t of n.keys()) if (e.is_blocked_by(t, this.#a)) return !1;
		}
		return !0;
	}
	reveal(e) {
		this.is_pending = !1;
		for (let t of this.#d) C(t, g), e.push(t);
		if (this.#d.length = 0, this.#o && ur(this.#o, () => {
			this.#o = null;
		}), this.#c) try {
			Mn(this.#e, this.#c), this.#c = null;
		} finally {}
	}
	increment(e, t) {
		var n = this.#f.get(t);
		n === void 0 && this.#f.set(t, n = /* @__PURE__ */ new Map());
		var r = n.get(e) ?? 0;
		n.set(e, r + 1);
	}
	decrement(e, t) {
		var n = this.#f.get(t), r = n.get(e);
		r === 1 ? (n.delete(e), n.size === 0 && this.#f.delete(t), S(() => {
			this.is_pending && !this.#v() && zt.ensure().schedule(this.#i, _);
		})) : n.set(e, r - 1);
	}
	update_effect_pending(e) {
		this.#l += e, !this.#p || this.#u || (this.#u = !0, S(() => {
			this.#u = !1, this.#p && nn(this.#p, this.#l);
		}));
	}
	get_effect_pending() {
		return this.#m(), $(this.#p);
	}
	error(e) {
		if (e === Se || !this.#n.onerror && !this.#n.failed) throw e;
		O?.is_fork ? (this.#a && O.skip_effect(this.#a), this.#o && O.skip_effect(this.#o), this.#s && O.skip_effect(this.#s), O.oncommit(() => {
			this.#v() || this.#S(e);
		})) : this.#S(e);
	}
	#S(e) {
		this.#a &&= (V(this.#a), null), this.#o &&= (V(this.#o), null), this.#s &&= (V(this.#s), null), b && (De(this.#t), Ae(), De(je()));
		let t = this.#n.failed, n = (e) => {
			if (this.#v()) return;
			let { reset: n, invoke_onerror: r } = this.#_(e);
			r(), t && !this.#v() && (this.#s = this.#x(() => {
				try {
					return B(() => {
						var r = K;
						r.b = this, r.f |= 128, t(this.#e, () => e, () => n);
					});
				} catch (e) {
					return R(e, this.#i.parent), null;
				}
			}));
		};
		S(() => {
			if (!this.#v()) {
				var t;
				try {
					t = this.transform_error(e);
				} catch (e) {
					R(e, this.#i && this.#i.parent);
					return;
				}
				typeof t == "object" && t && typeof t.then == "function" ? t.then(n, (e) => R(e, this.#i && this.#i.parent)) : n(t);
			}
		});
	}
};
function Mi(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[ye] ??= In(e)) && (e[ye] = n, Fn(e, `${n}`));
}
function Ni(e, t) {
	return Pi(e, t);
}
function Pi(e, t) {
	return Fi(e, t);
}
function Fi(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = $n(() => {
		var o = n ?? L(t, hn());
		Ai(o, { pending: () => {} }, (t) => {
			rt({});
			var n = w;
			if (a && (n.c = a), i && (r.$$events = i), b && wi(t, null), l = e(t, r) || at(), b && (K.nodes.end = x, x === null || On(x) !== 8 || In(x) !== "]")) throw we(), Se;
			it();
		}, s);
		var u = c ? null : _i(t);
		return () => {
			if (u?.(), o !== n) {
				var e = jn(o);
				e && Pn(e, o);
			}
		};
	});
	return Ii.set(l, u), l;
}
var Ii = /* @__PURE__ */ new WeakMap();
function Li(e, t) {
	let n = Ii.get(e);
	return n ? (Ii.delete(e), n(t)) : Promise.resolve();
}
// frontend/node_modules/svelte/src/internal/client/dom/blocks/branches.js
var Ri = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = st;
	}
	#o = (e) => {
		if (this.#e.has(e)) try {
			var t = this.#e.get(e), n = this.#t.get(t);
			if (n) fr(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (fr(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), Nn(An(r.fragment)), Mn(this.anchor, r.fragment), n = r.effect, n.f &= ~se);
			}
			this.#s(e);
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = Cn();
						mr(r, t), L(t, hn()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else V(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), ur(r, i, !1)) : i();
			}
		} finally {}
	};
	#s = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (V(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = O, r = xn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = Cn(), a = hn();
				L(i, a);
				var o = B(() => t(a));
				o.f |= se, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, B(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else b && (this.anchor = x), this.#o(n);
	}
};
// frontend/node_modules/svelte/src/internal/client/dom/blocks/if.js
function zi(e, t, n = !1) {
	var r;
	b && (r = x, Oe());
	var i = new Ri(e), a = n ? ie : 0;
	function o(e, t) {
		if (b) {
			var n = Me(r);
			if (e !== parseInt(n.substring(1))) {
				var a = je();
				De(a), i.anchor = a, Ee(!1), i.ensure(e, t), Ee(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	ir(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
// frontend/node_modules/svelte/src/internal/shared/attributes.js
var Bi = [..." 	\n\r\f\xA0\v﻿"];
function Vi(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || Bi.includes(r[o - 1])) && (s === r.length || Bi.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
// frontend/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function Hi(e) {
	return (t, ...n) => {
		st != null && Ve();
		var r = e(...n), i;
		b ? (i = x, Oe()) : (i = /* @__PURE__ */ gn(Ci(r.render().trim())), Mn(t, i));
		let a = r.setup?.(i);
		wi(i, i), typeof a == "function" && Yn(a);
	};
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/class.js
function Ui(e, t, n, r, i, a) {
	var o = e[_e];
	if (b || o !== n || o === void 0) {
		var s = Vi(n, r, a);
		b && s === Ln(e, "class") || (s == null ? Rn(e, "class") : t ? e.className = s : Tn(e, "class", s)), e[_e] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && Wn(e, c, l);
	}
	return a;
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var Wi = Symbol("is custom element"), Gi = Symbol("is html"), Ki = xe ? "link" : "LINK";
function qi(e, t, n, r) {
	var i = Ji(e);
	if (!(b && (i[t] = Ln(e, t), t === "src" || t === "srcset" || t === "href" && kn(e) === Ki))) {
		var a = i[t];
		a !== (i[t] = n) && (t === "loading" && (e[he] = n), n == null ? Rn(e, t) : typeof n != "string" && Xi(e).has(t) ? e[t] = n : (!b || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && Tn(e, t, n));
	}
}
function Ji(e) {
	return e[ge] ??= {
		[Wi]: kn(e).includes("-"),
		[Gi]: st == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var Yi = /* @__PURE__ */ new Map();
function Xi(e) {
	var t = Ln(e, "is"), n = t || kn(e), r = Yi.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || Yi.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a), i) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function Zi(e, t) {
	return e === t || e?.[fe] === t;
}
function Qi(e = at(), t, n, r) {
	var i = w.r, a = K;
	return er(() => {
		var o, s;
		return nr(() => {
			o = s, s = r?.() || [], ai(() => {
				Zi(n(...s), e) || (t(e, ...s), o && Zi(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && Zi(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// frontend/node_modules/svelte/src/internal/client/dom/legacy/lifecycle.js
function $i(e = !1) {
	let t = w, n = t.l.u;
	if (!n) return;
	let r = () => oi(t.s);
	if (e) {
		let e = 0, n = {}, i = /* @__PURE__ */ pt(() => {
			let r = !1, i = t.s;
			for (let e in i) i[e] !== n[e] && (n[e] = i[e], r = !0);
			return r && e++, e;
		});
		r = () => $(i);
	}
	n.b.length && Qn(() => {
		ea(t, r), p(n.b);
	}), Xn(() => {
		let e = ai(() => n.m.map(f));
		return () => {
			for (let t of e) typeof t == "function" && t();
		};
	}), n.a.length && Xn(() => {
		ea(t, r), p(n.a);
	});
}
function ea(e, t) {
	if (e.l.s) for (let t of e.l.s) $(t);
	t();
}
// frontend/node_modules/svelte/src/internal/client/reactivity/store.js
var ta = !1;
function na(e) {
	var t = ta;
	try {
		return ta = !1, [e(), ta];
	} finally {
		ta = t;
	}
}
// frontend/node_modules/svelte/src/internal/client/reactivity/props.js
function ra(e, t, n, r) {
	var i = !qe || !!(n & 2), o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ pt(r), $(u)) : (l && (l = !1, c = s ? ai(r) : r), c);
	let f;
	if (o) {
		var p = fe in e || me in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = na(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && He(t), f(m)));
	var g = i ? () => {
		var n = e[t];
		return n === void 0 ? d() : (l = !0, n);
	} : () => {
		var n = e[t];
		return n !== void 0 && (c = void 0), n === void 0 ? c : n;
	};
	if (i && !(n & 4)) return g;
	if (f) {
		var _ = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!i || !t || _ || h) && f(t ? g() : e), e) : g();
		});
	}
	var ee = !1, te = (n & 1 ? pt : _t)(() => (ee = !1, g()));
	o && $(te);
	var ne = K;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? $(te) : i && o ? cn(e) : e;
			return tn(te, n), ee = !0, c !== void 0 && (c = n), e;
		}
		return H && ee || ne.f & 16384 ? te.v : $(te);
	});
}
export { Je as A, Qt as C, nt as D, gt as E, it as O, bn as S, tn as T, ai as _, Ui as a, yn as b, Ni as c, Di as d, Ei as f, $ as g, oi as h, qi as i, ke as j, rt as k, Mi as l, hi as m, $i as n, Hi as o, Ti as p, Qi as r, zi as s, ra as t, Li as u, rr as v, $t as w, pn as x, vn as y };

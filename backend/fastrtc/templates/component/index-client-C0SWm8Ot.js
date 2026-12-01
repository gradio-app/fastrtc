// frontend/node_modules/svelte/src/internal/shared/utils.js
var e = Array.isArray, t = Array.prototype.indexOf, n = Array.prototype.includes, r = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible;
function d(e) {
	return typeof e == "function";
}
var f = () => {};
function p(e) {
	return e();
}
function m(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
function h() {
	var e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
// frontend/node_modules/svelte/src/internal/client/constants.js
var g = 1 << 24, _ = 1024, v = 2048, y = 4096, b = 8192, x = 16384, S = 32768, ee = 1 << 25, C = 65536, te = 1 << 19, ne = 1 << 20, re = 1 << 25, ie = 1 << 21, ae = 1 << 22, oe = 1 << 23, se = 1 << 27, ce = 1 << 26, le = Symbol("$state"), ue = Symbol("component"), de = Symbol("legacy props"), fe = Symbol(""), pe = Symbol("attributes"), me = Symbol("class"), he = Symbol("style"), ge = Symbol("text"), _e = Symbol("form reset"), ve = new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ye = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), be = {}, w = Symbol("uninitialized"), xe = "http://www.w3.org/2000/svg", Se = "http://www.w3.org/1998/Math/MathML";
function Ce() {
	console.warn("https://svelte.dev/e/derived_inert");
}
function we(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function Te() {
	console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ee() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// frontend/node_modules/svelte/src/internal/client/dom/hydration.js
var T = !1;
function E(e) {
	T = e;
}
var D;
function O(e) {
	if (e === null) throw we(), be;
	return D = e;
}
function De() {
	return O(/* @__PURE__ */ An(D));
}
function Oe(e) {
	if (T) {
		if (/* @__PURE__ */ An(D) !== null) throw we(), be;
		D = e;
	}
}
function ke(e = 1) {
	if (T) {
		for (var t = e, n = D; t--;) n = /* @__PURE__ */ An(n);
		D = n;
	}
}
function Ae(e = !0) {
	for (var t = 0, n = D;;) {
		if (Un(n) === 8) {
			var r = Zn(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ An(n);
		e && Jn(n), n = i;
	}
}
function je(e) {
	if (!e || Un(e) !== 8) throw we(), be;
	return Zn(e) ?? "";
}
// frontend/node_modules/svelte/src/internal/client/reactivity/equality.js
function Me(e) {
	return e === this.v;
}
function Ne(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function Pe(e) {
	return !Ne(e, this.v);
}
// frontend/node_modules/svelte/src/internal/shared/errors.js
function Fe(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ie(e, t, n) {
	throw Error("https://svelte.dev/e/each_key_duplicate");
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
// frontend/node_modules/svelte/src/internal/shared/clone.js
var Ye = [];
function Xe(e, t = !1, n = !1) {
	return Ze(e, /* @__PURE__ */ new Map(), "", Ye, null, n);
}
function Ze(t, n, r, i, a = null, o = !1) {
	if (typeof t == "object" && t) {
		var c = n.get(t);
		if (c !== void 0) return c;
		if (t instanceof Map) return new Map(t);
		if (t instanceof Set) return new Set(t);
		if (e(t)) {
			var u = Array(t.length);
			n.set(t, u), a !== null && n.set(a, u);
			for (var d = 0; d < t.length; d += 1) {
				var f = t[d];
				d in t && (u[d] = Ze(f, n, r, i, null, o));
			}
			return u;
		}
		if (l(t) === s) {
			u = {}, n.set(t, u), a !== null && n.set(a, u);
			for (var p of Object.keys(t)) u[p] = Ze(t[p], n, r, i, null, o);
			return u;
		}
		if (t instanceof Date) return t.getTime(), structuredClone(t);
		if (typeof t.toJSON == "function" && !o) return Ze(t.toJSON(), n, r, i, t);
	}
	if (t instanceof EventTarget) return t;
	try {
		return structuredClone(t);
	} catch {
		return t;
	}
}
// frontend/node_modules/svelte/src/internal/client/dom/task.js
var Qe = [];
function $e() {
	var e = Qe;
	Qe = [], m(e);
}
function k(e) {
	if (Qe.length === 0 && !It) {
		var t = Qe;
		queueMicrotask(() => {
			t === Qe && $e();
		});
	}
	Qe.push(e);
}
function et() {
	for (; Qe.length > 0;) $e();
}
// frontend/node_modules/svelte/src/internal/client/reactivity/status.js
var tt = ~(v | y | _);
function A(e, t) {
	e.f = e.f & tt | t;
}
function nt(e) {
	e.f & 512 || e.edges === null ? A(e, _) : A(e, y);
}
// frontend/node_modules/svelte/src/internal/shared/context.js
function rt(e) {
	let t = e.p;
	for (; t !== null && t.c === null;) t = t.p;
	return t?.c ?? null;
}
function it(e, t) {
	return e === null && Fe(t), e.c ??= new Map(rt(e) || void 0);
}
// frontend/node_modules/svelte/src/internal/client/context.js
var j = null;
function at(e) {
	j = e;
}
function ot() {
	return it(j, "getAllContexts");
}
function st(e, t = !1, n) {
	j = {
		p: j,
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
function ct(e) {
	var t = j, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) Sr(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, j = t.p, lt(e);
}
function lt(e = {}) {
	return i(e, ue, { value: !0 }), e;
}
function ut() {
	return !qe || j !== null && j.l === null;
}
// frontend/node_modules/svelte/src/internal/client/custom-renderer/state.js
var M = null;
// frontend/node_modules/svelte/src/internal/client/reactivity/async.js
function dt(e, t, n, r) {
	var i = K, a = t.map(ut() ? gt : xt), o = e.filter((e) => !e.settled);
	if (o.length > 0) {
		var s = ft(), c = ht();
		(o.length === 1 ? o[0].promise : Promise.all(o.map((e) => e.promise))).then(() => {
			if (!(i.f & 16384)) {
				s(o[0].run.get_batch());
				try {
					l();
				} catch (e) {
					hr(e, i);
				}
				pt();
			}
		}).finally(c);
	} else l();
	function l() {
		if (!e.some((e) => e.failed)) {
			if (n.length === 0) r(a);
			else {
				var t = n.map((e) => /* @__PURE__ */ vt(e)), o = null;
				jr(() => {
					for (var e of t) if (yt(e)) {
						Z(e);
						return;
					}
					o === null ? o = H(() => {
						try {
							r([...a, ...t]);
						} catch (e) {
							hr(e, i);
						}
					}) : F.revalidate_branch(o);
				}, C);
			}
		}
	}
}
function ft() {
	var e = K, t = W, n = j, r = F;
	return function(i = r) {
		q(e), G(t), at(n), i !== null && !(e.f & 16384) && N(i).activate();
	};
}
function pt(e = !0) {
	q(null), G(null), at(null), e && F?.deactivate();
}
var mt = null;
function ht() {
	for (var e = K, t = e.b, n = N(F), r = t; r && !r.is_pending;) r = r.parent;
	return n.increment(e), r?.increment(e, n), t?.update_effect_pending(1), () => {
		N(n).decrement(e), r?.decrement(e, n), t?.update_effect_pending(-1);
	};
}
function N(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
/*#__NO_SIDE_EFFECTS__*/
function gt(e) {
	var t = 2 | v;
	return K !== null && (K.f |= te), {
		ctx: j,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: Me,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: w,
		wv: 0,
		parent: K,
		ac: null
	};
}
var _t = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function vt(e, t, n, r) {
	var i = on(w);
	i.f |= ae;
	var a = /* @__PURE__ */ new Set(), o = mt, s = o && F, c = o && [];
	function l(e = !1) {
		var t = c;
		c = e ? null : [], e && (s = null);
		for (let e of t) e();
	}
	return Or(() => {
		var t = K, n = h();
		try {
			var u = e();
			if (u === w) return;
			var d = Promise.resolve(u), f = X?.signal;
			d.then((e) => {
				f?.aborted || n.resolve(e);
			}, (e) => {
				f?.aborted || e === ve && o === null || n.reject(e === ve ? _t : e);
			}).finally(pt);
		} catch (e) {
			n.reject(e);
		}
		var p = F, m = ht();
		p.async_deriveds.get(t)?.reject(_t), a.add(n), p.async_deriveds.set(t, n);
		let g = (e, u = void 0) => {
			if (c !== null && u !== _t && (s ??= p, N(p) !== N(s))) c.push(() => {
				var r = !!(t.f & 16384) || (p.linked ? p.async_deriveds.get(t) !== n : !N(p).linked);
				g(e, r ? _t : u);
			});
			else {
				if (m(), a.delete(n), u) {
					if (c !== null && s !== null && (a.size > 0 || u === _t) && N(s) === N(p) && N(p).async_deriveds.get(t) === n) {
						s = null, l();
						return;
					}
					if (u === _t) return;
				}
				var d = i.equals(e) && !u && !(i.f & 8388608);
				N(p).capture(i, u ?? e, d, !!u), o !== null && (o.switch(p), o.continued.push(() => l(!0)), o = null), r?.(u), r = void 0;
			}
		};
		n.promise.then(g, (e) => g(null, e || "unknown"));
	}), br(() => {
		for (let e of a) e.reject(_t);
	}), i;
}
function yt(e) {
	return (L?.get(e) ?? e).v === w;
}
/*#__NO_SIDE_EFFECTS__*/
function bt(e) {
	let t = /* @__PURE__ */ gt(e);
	return ni(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function xt(e) {
	let t = /* @__PURE__ */ gt(e);
	return t.equals = Pe, t;
}
function St(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) U(t[n]);
	}
}
function Ct(e) {
	var t = K, n = e.parent;
	if (!Xr && n !== null && e.v !== w && n.f & 24576) return Ce(), nt(e), e.v;
	q(n);
	try {
		return St(e), wi(e);
	} finally {
		q(t);
	}
}
function wt(e) {
	var t = e;
	if (mi(t)) {
		var n = R?.records, r = n?.get(t);
		r !== void 0 && di(r.deps, r.dv) ? (n.delete(t), ji(t, r)) : Ct(t);
	}
}
function Tt(e) {
	var t = Nt, n = t.get(e);
	if (n !== void 0) return n;
	var r = R, i = L.get(e), a = i ?? e, o = i === void 0 ? (e.f & ce) !== 0 : i.assigned, s = r.get_record(e);
	return o && !fi((s ?? e).deps, a.wv) ? n = a : s !== void 0 && di(s.deps, s.dv) ? n = s : i === void 0 && !o && e.dv !== null && di(e.deps, e.dv) ? n = e : (Ct(e), n = r.records?.get(e) ?? e), e.f & 512 && t.set(e, n), n;
}
function Et(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), Si(t), t.fn !== null && (t.teardown = f), Ii(t), Pr(t));
}
function Dt(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && Li(t);
}
// frontend/node_modules/svelte/src/internal/client/reactivity/batch.js
var P = null, Ot = null, F = null, kt = null, I = null;
function At(e) {
	I = e;
}
function jt(e) {
	var t = I = {
		reverted_values: new Map(I?.reverted_values),
		derived_cache: /* @__PURE__ */ new Map(),
		parent: I
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function Mt(e) {
	for (var t = I; t !== null; t = t.parent) t.reverted_values.delete(e), t.derived_cache.clear();
}
var L = null, Nt = null, R = null, Pt = null, Ft = /* @__PURE__ */ new Set(), It = !1, Lt = null, Rt = null, zt = 0, Bt = null, Vt = 0, Ht = 1, Ut = null, Wt = class e {
	id = Ht++;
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
		Ot === null ? P = Ot = this : (Ot.next = this, this.prev = Ot), Ot = this;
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
			!(n & 24576) && !this.#u(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, y), this.revalidate_branch(t));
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
					t.f ^= _;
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
		if (F = kt = this, I?.derived_cache.clear(), this.started = !0, Ut = this.id, this.#i.size > 0) {
			for (let [e, t] of this.#i) this.#C(e, t);
			this.#i.clear();
		}
		this.activate();
		for (var t = Lt = [], n = [], r = [], i = Rt = []; this.#a.length > 0;) {
			zt++ > 1e3 && (this.#E(), Kt());
			for (let e of this.#d()) try {
				this.#h(e, t, n, r);
			} catch (t) {
				throw nn(e, !0), this.#l() || this.discard(), t;
			}
			if (this.#a.length > 0) {
				for (let e of n) this.#a.push(e);
				for (let e of t) this.#a.push(e);
				n.length = 0, t.length = 0;
			}
		}
		if (F = null, i.length > 0) {
			var a = e.ensure();
			for (let e of i) e.f & 1024 || a.schedule(e, y);
		}
		if (Lt = null, Rt = null, this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, N).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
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
			for (let e of this.#o) nn(e);
			return i.length > 0 ? F : null;
		}
		let l = this.#g();
		if (l) return this.#b(n), this.#b(t), l.#v(this), l;
		for (let e of r) e.is_pending && e.is_ready(this) && e.reveal(t);
		this.#w(!0), this.#S(this.#e);
		var u = qt, d = Jt;
		try {
			qt = !0, Qt(t, Qt(n));
		} finally {
			qt = u, Jt = d;
		}
		this.#r?.resolve();
		var f = F;
		if (this.#n.size === 0 && (this.#a.length === 0 || f !== null) && this.#E(), f !== null && I !== null) for (let [e, t] of I.reverted_values) f.previous.get(e)?.wv !== t.wv && I.reverted_values.delete(e);
		return f;
	}
	#m(e) {
		var t = new Set(e), n = /* @__PURE__ */ new Set();
		for (let e of t) {
			var r = e.reactions;
			if (r !== null) for (let e of r) {
				var i = e.f;
				if (i & 2) i & 1024 && A(e, y), t.add(e);
				else {
					var a = e;
					n.has(a) || (n.add(a), !(i & 155648) && !this.is_skipped(a) && this.schedule(a, y));
				}
			}
		}
	}
	#h(e, t, n, r) {
		e.f ^= _;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && a & 1024 || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? i.f ^= _ : a & 4 ? t.push(i) : mi(i) && Li(i);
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
			(this.records ??= /* @__PURE__ */ new Map()).set(n, r), e.records?.delete(n), _i(n, t);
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
			var n = e[t], r = n.f & (v | y);
			r !== 0 && (this.#y(n, n.dv === null ? y : r), A(n, _));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = $t(this, e);
		a === void 0 && (a = o?.previous.get(e), a === void 0 && e.v !== w && (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & oe) !== 0,
			assigned: (e.f & ce) !== 0
		}), a !== void 0 && this.previous.set(e, a)), Xr ? Mt(e) : a !== void 0 && (I?.reverted_values.set(e, a), I?.derived_cache.clear());
		var s = {
			v: t,
			wv: n ? e.wv : li(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ae) !== 0
		};
		this.current.set(e, s), qt && (Jt ??= /* @__PURE__ */ new Set()).add(e), L?.set(e, s), Nt?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && en(e, s), n || (Bt = null, Vt = 0, this.mark(e, v, i), Bt = null, rn.size > 0 && !an && mn());
	}
	deactivate() {
		F = kt = L = Nt = R = null;
	}
	flush() {
		var e = jt(this.previous);
		try {
			if (this.#f(), Ft.size > 0) for (let e of Ft) Ft.delete(e), e.linked && !e.#c && e.#f();
		} finally {
			zt = 0, Pt = null, Lt = null, Rt = null, I = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#S(this.#t);
		for (let e of this.async_deriveds.values()) e.reject(_t);
		this.#E(), this.#r?.resolve();
	}
	#x() {
		for (let i = P; i !== null; i = i.next) if (i !== this) {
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
				r && e ? i.discard() : t.length > 0 && (i.#m(t), Ft.add(i));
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
		t === 1 ? this.#n.delete(e) : this.#n.set(e, t - 1), this.#c || (this.#c = !0, k(() => {
			this.#c = !1, this.linked && this.flush();
		}));
	}
	oncommit(e) {
		this.#e.set(e, Xt?.size ? Xt : null);
	}
	ondiscard(e) {
		this.#t.set(e, Xt?.size ? Xt : null);
	}
	#S(e) {
		Q(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = jt();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					I = t.parent;
				}
			}
		}), e.clear();
	}
	settled() {
		return (this.#r ??= h()).promise;
	}
	static ensure() {
		if (F === null) {
			let t = F = new e();
			kt === null && !It && k(() => {
				t.started || t.flush();
			});
		}
		return F;
	}
	activate() {
		F = this, R = this, Ut !== this.id && (Ut = null), L = Nt = null;
	}
	get_record(e) {
		for (var t = this.records?.get(e), n = this.folded.length; t === void 0 && n--;) t = this.folded[n].records?.get(e);
		return t;
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) {
			var i = ut(), a = r.length;
			if (Vt += a, Vt > 1e5 && Bt === null && (Bt = /* @__PURE__ */ new Set()), Bt !== null) {
				if (Bt.has(e)) return;
				Bt.add(e);
			}
			for (var o = 0; o < a; o++) {
				var s = r[o], c = s.f;
				if (i || s !== K) {
					var l = (c & v) === 0;
					if (c & 131072) this.is_fork || (l && A(s, t), rn.add(s));
					else if (c & 2) {
						l && A(s, t);
						var u = s;
						Nt?.delete(u), this.mark(u, y, n);
					} else if (l) {
						var d = s;
						c & 16 && Yt !== null && (A(d, t), Yt.add(d)), n === null ? this.schedule(d, t) : (A(d, t), n.push(d));
					}
				}
			}
		}
	}
	schedule(e, t) {
		if (Pt = e, R !== null && R !== this && e !== W) this.#y(e, e.f & 2097152 ? t : y);
		else {
			if (kt !== this && W === null) {
				if (this.prev !== null || this.next !== null || this.is_fork) {
					this.#y(e, y);
					return;
				}
				t = y;
			}
			this.#C(e, t);
		}
	}
	#C(e, t) {
		e.f & 2048 || A(e, t), this.#a.push(e);
	}
	#w(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [r, i] of t) {
				if (!(r.f & 16386)) {
					var n = !!(r.f & 4194304) && bi(i) && !bi(r);
					if (e && !n && (ji(r, i), r.f & 4194304)) for (let e = P; e !== null; e = e.next) e !== this && !e.records?.has(r) && e.async_deriveds.get(r)?.reject(_t);
					Ni(r);
				}
				_i(r, i);
			}
		}
	}
	#T() {
		var e = this.prev, t = P;
		e.next = this.next, this.next === null ? Ot = e : this.next.prev = e, this.prev = null, this.next = t, t.prev = P = this, this.id = t.id - 1;
	}
	#E() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? P = t : e.next = t, t === null ? Ot = e : t.prev = e, this.linked = !1, this.#w();
		}
	}
};
function Gt(e) {
	var t = It, n = R === F ? null : R;
	It = !0;
	try {
		var r;
		for (e && (Gt(), r = e());;) {
			if (et(), F === null) return r;
			F.flush();
		}
	} finally {
		It = t, R = n;
	}
}
function Kt() {
	try {
		Be();
	} catch (e) {
		hr(e, Pt);
	}
}
var qt = !1, Jt = null, Yt = null, Xt = null;
function Zt(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function Qt(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !F?.is_skipped(i) && !Zt(i) && mi(i)) {
			Yt = /* @__PURE__ */ new Set();
			var a = ai;
			if (Li(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Lr(i), Yt?.size > 0) {
				var o = I;
				t !== null && jt(t);
				var s = Xt;
				Xt = new Map(t);
				try {
					for (let e of Yt) {
						if (e.f & 24576 || F?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) Yt.has(n) && (Yt.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || F?.is_skipped(n) || Li(n);
						}
					}
				} finally {
					Xt = s, Yt?.clear(), I = o;
				}
			}
			if (ai !== a && F !== null && Jt !== null) for (let e of Jt) {
				var c = F.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		Jt?.clear();
	}
	return Yt = null, t;
}
function $t(e, t) {
	for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
	return n;
}
function en(e, t) {
	e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | oe : e.f & ~oe, e.f & 2 && (e.f |= ce, nt(e));
}
function tn(e) {
	var t = L, n = Nt, r = R;
	L = Nt = R = null;
	try {
		e();
	} finally {
		L = t, Nt = n, R = r;
	}
}
function nn(e, t = !1) {
	if (!(!t && e.f & 32 && e.f & 1024)) {
		A(e, _);
		for (var n = e.first; n !== null;) nn(n, t), n = n.next;
	}
}
// frontend/node_modules/svelte/src/internal/client/dev/tracing.js
var rn = /* @__PURE__ */ new Set(), an = !1;
function on(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: Me,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function sn(e, t) {
	let n = on(e, t);
	return ni(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function cn(e, t = !1, n = !0) {
	let r = on(e);
	return t || (r.equals = Pe), qe && n && j !== null && j.l !== null && (j.l.s ??= []).push(r), r;
}
function ln(e, t) {
	return dn(e, Q(() => Z(e))), t;
}
function un(e) {
	W !== null && (!ei || W.f & 131072) && ut() && W.f & 4325394 && (ti === null || !ti.has(e)) && Ge();
}
function dn(e, t, n = !1) {
	return un(e), fn(e, t, n);
}
function fn(e, t, n = !1) {
	return pn(e, n ? yn(t) : t, Rt);
}
function pn(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = L?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = Wt.ensure();
		(e.f & 67110914) == 2050 && Ct(e), a.capture(e, t, r, !1, n), ut() && K !== null && K.f & 1024 && !(K.f & 96) && (ri === null ? ii([e]) : ri.push(e));
	} else Xr && Mt(e);
	return t;
}
function mn() {
	an = !1, tn(hn);
}
function hn() {
	for (let e of rn) {
		e.f & 1024 && A(e, y);
		let t;
		try {
			t = mi(e);
		} catch {
			t = !0;
		}
		t && Li(e);
	}
	rn.clear();
}
function gn(e, t = 1) {
	var n = Z(e), r = t === 1 ? n++ : n--;
	return dn(e, n), r;
}
function _n(e) {
	dn(e, e.v + 1);
}
function vn(e) {
	fn(e, e.v + 1);
}
function yn(t) {
	if (typeof t != "object" || !t || le in t || ue in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ sn(0), u = null, d = si, f = (e) => {
		if (si === d) return e();
		var t = W, n = si;
		G(null), ci(d);
		var r = e();
		return G(t), ci(n), r;
	};
	return i && r.set("length", /* @__PURE__ */ sn(t.length, u)), new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || Ue(), un(o);
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ sn(n.value, u);
				return r.set(t, e), e;
			}) : fn(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			un(o);
			var n = r.get(t);
			if (n === void 0) {
				if (t in e) {
					let e = f(() => /* @__PURE__ */ sn(w, u));
					r.set(t, e), vn(o);
				}
			} else fn(n, w), vn(o);
			return !0;
		},
		get(e, n, i) {
			if (n === le) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ sn(yn(s ? e[n] : w), u)), r.set(n, o)), o !== void 0) {
				var c = Z(o);
				return c === w ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = Z(i);
				if (a === w) return;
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
			if (t === le) return !0;
			var n = r.get(t), i = n !== void 0 && n.v !== w || Reflect.has(e, t);
			return (n !== void 0 || (K !== null || W !== null) && (!i || a(e, t)?.writable)) && (n === void 0 && (n = f(() => /* @__PURE__ */ sn(i ? yn(e[t]) : w, u)), r.set(t, n)), Z(n) === w) ? !1 : i;
		},
		set(e, t, n, s) {
			un(o);
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var d = n; d < c.v; d += 1) {
				var p = r.get(d + "");
				p === void 0 ? d in e && (p = f(() => /* @__PURE__ */ sn(w, u)), r.set(d + "", p)) : fn(p, w);
			}
			if (c === void 0) (!l || a(e, t)?.writable) && (c = f(() => /* @__PURE__ */ sn(void 0, u)), fn(c, yn(n)), r.set(t, c));
			else {
				l = c.v !== w;
				var m = f(() => yn(n));
				fn(c, m);
			}
			var h = Reflect.getOwnPropertyDescriptor(e, t);
			if (h?.set && h.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= g.v && fn(g, _ + 1);
				}
				vn(o);
			}
			return !0;
		},
		ownKeys(e) {
			Z(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || t.v !== w;
			});
			for (var [n, i] of r) i.v !== w && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			We();
		}
	});
}
function bn(e) {
	try {
		if (typeof e == "object" && e && le in e) return e[le];
	} catch {}
	return e;
}
function xn(e, t) {
	return Object.is(bn(e), bn(t));
}
// frontend/node_modules/svelte/src/internal/client/dom/operations.js
var Sn, Cn, wn, Tn;
function En() {
	if (Sn === void 0) {
		Sn = window, Cn = /Firefox/.test(navigator.userAgent);
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		wn = a(t, "firstChild").get, Tn = a(t, "nextSibling").get, u(e) && (e[me] = void 0, e[pe] = null, e[he] = void 0, e.__e = void 0), u(n) && (n[ge] = void 0);
	}
}
function Dn(e) {
	return document.createTextNode(e);
}
function On() {
	return document.createTextNode("");
}
function kn() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function z(e) {
	return wn.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function An(e) {
	return Tn.call(e);
}
function jn(e, t) {
	if (!T) return /* @__PURE__ */ z(e);
	var n = /* @__PURE__ */ z(D);
	if (n === null) n = B(D, On());
	else if (t && Un(n) !== 3) {
		var r = On();
		return V(n, r), O(r), r;
	}
	return t && Vn(n), O(n), n;
}
function Mn(e, t = !1) {
	if (!T) {
		var n = /* @__PURE__ */ z(e);
		return Hn(n) && Zn(n) === "" ? /* @__PURE__ */ An(n) : n;
	}
	if (t) {
		if (Un(D) !== 3) {
			var r = On();
			return D && V(D, r), O(r), r;
		}
		Vn(D);
	}
	return D;
}
function Nn(e, t = !1) {
	if (!T) return /* @__PURE__ */ z(e);
	var n = jn(e, t);
	return Oe(e), n;
}
function Pn(e, t = 1, n = !1) {
	let r = T ? D : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ An(r);
	if (!T) return r;
	if (n) {
		if (Un(r) !== 3) {
			var a = On();
			return r === null ? i && qn(i, a) : V(r, a), O(a), a;
		}
		Vn(r);
	}
	return O(r), r;
}
function Fn(e) {
	e.textContent = "";
}
function In() {
	return Xt !== null && (K.f & S) !== 0;
}
function Ln(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function Rn() {
	return document.createDocumentFragment();
}
function zn(e = "") {
	return document.createComment(e);
}
function Bn(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function Vn(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && Un(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function Hn(e) {
	return e instanceof Comment;
}
function Un(e) {
	if (e != null) return e.nodeType;
}
function Wn(e) {
	return e.nodeName;
}
function Gn(e) {
	return e.lastChild;
}
function Kn(e) {
	return e.parentNode;
}
function B(e, t) {
	return e.appendChild(t);
}
function V(e, t) {
	e.before(t);
}
function qn(e, t) {
	e.after(t);
}
function Jn(e) {
	e.remove();
}
function Yn(e, t) {
	return e.removeChild(t);
}
function Xn(e, t) {
	e.nodeValue = t;
}
function Zn(e) {
	return e.nodeValue;
}
function Qn(e, t) {
	e.value = t ?? "";
}
function $n(e, t) {
	e.checked = t;
}
function er(e, t) {
	let n = e.value;
	e.defaultValue = t, e.value = n;
}
function tr(e, t) {
	let n = e.checked;
	e.defaultChecked = t, e.checked = n;
}
function nr(e, t) {
	return e.getAttribute(t);
}
function rr(e, t) {
	e.removeAttribute(t);
}
function ir(e, t) {
	return e.hasAttribute(t);
}
function ar(e, t) {
	e.innerHTML = t;
}
function or(e, t) {
	return e.cloneNode(t);
}
function sr(e, t) {
	return document.importNode(e, t);
}
function cr(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function lr(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
function ur(e, t, n, r) {
	e.style.setProperty(t, n, r);
}
function dr(e, t) {
	e.style.removeProperty(t);
}
function fr(e, t) {
	e.style.cssText = t;
}
function pr(e, t, n) {
	e.classList.toggle(t, n);
}
// frontend/node_modules/svelte/src/internal/client/error-handling.js
function mr(e) {
	var t = K;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	hr(e, t);
}
function hr(e, t) {
	if (e === be) throw e;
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
function gr(e) {
	K === null && (W === null && ze(e), Re()), Xr && Le(e);
}
function _r(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function vr(e, t) {
	var n = K;
	n !== null && n.f & 8192 && (e |= b);
	var r = {
		ctx: j,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | v | 512,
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
		r: M
	}, i = r;
	if (e & 4) Lt === null ? Wt.ensure().schedule(r, v) : Lt.push(r);
	else if (t !== null) {
		try {
			Li(r);
		} catch (e) {
			throw U(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= C));
	}
	if (i !== null && (i.parent = n, n !== null && _r(i, n), W !== null && W.f & 2 && !(e & 64))) {
		var a = W;
		(a.effects ??= []).push(i);
	}
	return r;
}
function yr() {
	return W !== null && !ei;
}
function br(e) {
	let t = vr(8, null);
	return A(t, _), t.teardown = e, t;
}
function xr(e) {
	gr("$effect");
	var t = K.f;
	if (!W && t & 32 && j !== null && !j.i) {
		var n = j;
		(n.e ??= []).push(e);
	} else return Sr(e);
}
function Sr(e) {
	return vr(4 | ne, e);
}
function Cr(e) {
	return gr("$effect.pre"), vr(8 | ne, e);
}
function wr(e) {
	Wt.ensure();
	let t = vr(64 | te, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? Rr(t, () => {
			U(t), n(void 0);
		}) : (U(t), n(void 0));
	});
}
function Tr(e) {
	return vr(4, e);
}
function Er(e, t) {
	var n = j, r = {
		effect: null,
		ran: !1,
		deps: e
	};
	n.l.$.push(r), r.effect = kr(() => {
		if (e(), !r.ran) {
			r.ran = !0;
			var n = K;
			try {
				q(n.parent), Q(t);
			} finally {
				q(n);
			}
		}
	});
}
function Dr() {
	var e = j;
	kr(() => {
		for (var t of e.l.$) {
			t.deps();
			var n = t.effect;
			n.f & 1024 && n.edges !== null && A(n, y), mi(n) && Li(n), t.ran = !1;
		}
	});
}
function Or(e) {
	return vr(ae | te, e);
}
function kr(e, t = 0) {
	return vr(8 | t, e);
}
function Ar(e, t = [], n = [], r = []) {
	dt(r, t, n, (t) => {
		vr(8, () => {
			e(...t.map(Z));
		});
	});
}
function jr(e, t = 0) {
	return vr(16 | t, e);
}
function Mr(e, t = 0) {
	return vr(g | t, e);
}
function H(e) {
	return vr(32 | te, e);
}
function Nr(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Xr, r = Zr, i = I, a = W;
		Qr(!0), G(null);
		try {
			t.call(null);
		} catch (t) {
			hr(t, e.parent);
		} finally {
			Qr(n, r), At(i), G(a);
		}
	}
}
function Pr(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		Si(n);
		var r = n.next;
		n.f & 64 ? n.parent = null : U(n, t), n = r;
	}
}
function Fr(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || U(t), t = n;
	}
}
function U(e, t = !0) {
	var n = !1;
	try {
		(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (Ir(e.nodes.start, e.nodes.end), n = !0), e.f |= ee, Pr(e, t && !n), Ii(e);
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) e.stop();
		Nr(e);
	} finally {}
	e.f ^= ee, e.f |= x;
	var i = e.parent;
	i !== null && i.first !== null && Lr(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Ir(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ An(e);
		Jn(e), e = n;
	}
}
function Lr(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Rr(e, t, n = !0) {
	var r = [];
	e.f |= 256, zr(e, r, !0);
	var i = () => {
		n && U(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = I, s = () => {
			if (!--a) {
				var e = I;
				try {
					o && (o.derived_cache.clear(), At(o)), i();
				} finally {
					o && At(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function zr(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= b;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				zr(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function Br(e) {
	e.f &= -257, Vr(e, !0);
}
function Vr(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= b, e.f & 1024 || Wt.ensure().schedule(e, y);
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			Vr(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function Hr(e, t) {
	if (e.nodes) try {
		for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
			var i = n === r ? null : /* @__PURE__ */ An(n);
			B(t, n), n = i;
		}
	} finally {}
}
// frontend/node_modules/svelte/src/internal/client/legacy.js
var Ur = null;
// frontend/node_modules/svelte/src/internal/client/dom/elements/misc.js
function Wr(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, k(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function Gr(e) {
	T && /* @__PURE__ */ z(e) !== null && Fn(e);
}
var Kr = !1;
function qr() {
	Kr || (Kr = !0, cr(document, "reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[_e]?.();
		});
	}, { capture: !0 }));
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function Jr(e) {
	var t = W, n = K;
	G(null), q(null);
	try {
		return e();
	} finally {
		G(t), q(n);
	}
}
function Yr(e, t, n, r = n) {
	e.addEventListener(t, () => Jr(n));
	let i = e[_e];
	e[_e] = i ? () => {
		i(), r(!0);
	} : () => r(!0), qr();
}
// frontend/node_modules/svelte/src/internal/client/runtime.js
var Xr = !1, Zr = 0;
function Qr(e, t = ai) {
	Xr = e, Zr = t;
}
var $r = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, W = null, ei = !1;
function G(e) {
	W = e;
}
var K = null;
function q(e) {
	K = e;
}
var ti = null;
function ni(e) {
	W !== null && (W.f & 2097152 || W.f & 2) && (ti ??= /* @__PURE__ */ new Set()).add(e);
}
var J = null, Y = 0, ri = null;
function ii(e) {
	ri = e;
}
var ai = 1, oi = 0, si = oi;
function ci(e) {
	si = e;
}
function li() {
	return ++ai;
}
function ui(e) {
	return L === null ? (wt(e), e.wv) : e.f & 2 ? Tt(e).wv : (L.get(e) ?? e).wv;
}
function di(e, t) {
	if (e !== null) {
		for (var n = 0; n < t.length; n++) if (ui(e[n]) !== t[n]) return !1;
	}
	return !0;
}
function fi(e, t, n = null) {
	if (e !== null) for (var r = 0; r < e.length; r++) {
		var i = e[r];
		if (i.f & 2) {
			var a = i;
			if (L === null ? wt(i) : a = Tt(i), a.wv > t) {
				if (a === i ? i.f & 67108864 : !("dv" in a)) return !0;
				if (n === null) n = /* @__PURE__ */ new Set();
				else if (n.has(a)) continue;
				if (fi(a.deps, t, n)) return !0;
				n.add(a);
			}
		} else if (ui(i) > t) return !0;
	}
	return !1;
}
function pi(e) {
	return !!(e.f & 4194320) && R?.get_record(e) || e;
}
function mi(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if (t & 67108864) {
		if (fi(e.deps, e.wv)) return !0;
	} else if (t & 2048) return !0;
	else {
		var n = pi(e), r = n.deps, i = n.dv;
		if (i === null) return !0;
		if (L === null) for (var a = 0, o = i.length; a < o; a++) {
			var s = r[a];
			if (wt(s), s.wv !== i[a]) return !0;
		}
		else if (!di(r, i)) return !0;
	}
	return t & 512 && A(e, _), !1;
}
function hi(e, t, n = !0) {
	var r = e.reactions;
	if (r !== null && !(ti !== null && ti.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		a.f & 2 ? hi(a, t, !1) : t === a && F.schedule(a, n ? v : y);
	}
}
var X = null;
function gi(e) {
	e && Jr(() => e.abort(ve));
}
function _i(e, t, n = !1) {
	if (t?.ac) {
		for (var r = P; r !== null; r = r.next) if (r.records?.get(e) === t && (!n || r !== R && !xi(F, r))) return;
		gi(t.ac), t.ac = null;
	}
}
function vi(e, t) {
	var n = F, r = !!(t & 2);
	if (!(r && Xr)) {
		var i = n === null || !n.is_fork;
		_i(e, R?.records?.get(e), !0), (r ? L === null || i && bi(e) : i) && gi(e.ac);
		for (var a = P; a !== null; a = a.next) xi(n, a) && _i(e, a.records?.get(e), !0);
	}
}
function yi(e) {
	gi(e.ac), e.ac = X;
}
function bi({ deps: e, dv: t }) {
	return t === null || t.some((t, n) => e[n].wv !== t);
}
function xi(e, t) {
	return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (L === null || t.previous.size === 0 || e.folded.includes(t));
}
function Si(e) {
	if (!(e.f & 0x8000000)) return !1;
	e.f ^= se, gi(e.ac), e.ac = null;
	for (var t = P; t !== null; t = t.next) {
		var n = t.records?.get(e);
		n?.ac && (gi(n.ac), n.ac = null);
	}
	return !0;
}
function Ci(e) {
	return !(e & 4194304) && (e & 32784) != 32784 ? !1 : R !== null && R === F;
}
function wi(e) {
	let t = F;
	var n = J, r = Y, i = ri, a = W, o = ti, s = j, c = ei, l = si, u = e.f;
	J = null, Y = 0, ri = null, W = u & 96 ? null : e, ti = null, at(e.ctx), ei = !1, si = ++oi;
	var d = X;
	X = null, u & 0x8000000 && vi(e, u);
	try {
		e.f |= ie;
		var f = (0, e.fn)();
		if (e.f |= S, Ti(e, u, f, !1), ut() && ri !== null && !ei && (J !== null || Y > 0) && !(e.f & 6146)) for (var p = 0; p < ri.length; p++) hi(ri[p], e);
		if (a !== null && a !== e) {
			if (oi++, a.deps !== null) for (let e = 0; e < r; e += 1) a.deps[e].rv = oi;
			if (n !== null) for (let e of n) e.rv = oi;
			ri !== null && (i === null ? i = ri : i.push(...ri));
		}
		return f;
	} catch (t) {
		var m = t;
		try {
			m = mr(t);
		} finally {
			Ti(e, u, m, m === t);
		}
		return m;
	} finally {
		var h = X?.signal;
		t !== null && h !== void 0 && h.addEventListener("abort", () => {
			if (F !== null) {
				let e = N(t);
				e !== F && e.linked && !e.is_fork && F.merge_requests.add(e);
			}
		}), e.f ^= ie, J = n, Y = r, ri = i, W = a, ti = o, at(s), ei = c, si = l, X = d;
	}
}
function Ti(e, t, n, r) {
	var i = e.deps, a = Y + (J === null ? 0 : J.length), o = e.dv;
	if (e.f & 16384) gi(X);
	else if (X !== null && !(e.f & 0x8000000) && (gi(X), X = null), t & 2 && Xr) {
		for (var s = 0, c = 0; c < a; c++) {
			var l = c < Y ? i[c] : J[c - Y];
			s = Math.max(s, Hi(l));
		}
		$r = {
			v: n,
			wv: s,
			e: r,
			assigned: (t & ce) !== 0
		};
	} else if (t & 2 && L === null && P !== null && P.next !== null && Oi(e, t), J === null && L === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
		for (var u = 0; u < a; u++) o[u] = i[u].wv;
		o.length !== a && (o.length = a), t & 2 && Ei(e, n, r), (e.ac || X) && yi(e);
	} else Di(e, t, a, n, r);
}
function Ei(e, t, n) {
	var r = e.f & ~ce;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = li(), r = n ? r | oe : r & ~oe), e.f = r, nt(e);
}
function Di(e, t, r, i, a) {
	var o = Ci(t);
	if (L !== null && t & 2) {
		var s = L.get(e);
		s !== void 0 && s.wv !== e.wv && (o = !0);
	}
	var c = e.deps, l = c;
	(J !== null || Y !== c?.length) && (l = Y === 0 ? J : c.slice(0, Y).concat(J ?? []));
	for (var u = !o && L === null && e.dv !== null ? e.dv : [], d = 0; d < r; d++) {
		var f = l[d];
		u[d] = ki(f), L !== null && t & 2 && (u[d] !== f.wv || (f.f & 1026) == 2) && (o = !0);
	}
	u.length !== r && (u.length = r), !o && L !== null && t & 2 && Oi(e, t);
	var p = o || Mi(e), m = yr() && !!(e.f & 512), h = e.edges;
	if (p && h !== null) {
		if (J !== null) {
			e.edges = h = h.slice();
			for (f of J) n.call(h, f) || (h.push(f), m && (f.reactions ??= []).push(e));
		}
	} else {
		if (h === c) {
			if (h !== null) for (d = Y; d < h.length; d++) Fi(e, h[d]);
			if (m && J !== null) for (f of J) (f.reactions ??= []).push(e);
		} else {
			var g = new Set(l);
			for (f of h) g.delete(f) || Fi(e, f);
			if (m) for (f of g) (f.reactions ??= []).push(e);
		}
		e.edges = l;
	}
	if (o) {
		var _ = R;
		(_.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
			deps: l,
			dv: u,
			v: i,
			e: a,
			wv: Ai(e, _, i, a),
			ac: X
		} : {
			deps: l,
			dv: u,
			ac: X
		});
	} else e.deps = l, e.dv = u, (e.ac || X) && yi(e), t & 2 && (Ei(e, i, a), R?.records?.delete(e));
}
function Oi(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) {
		for (var r, i = e.ac, a = i !== null && F !== null && F.is_fork && !i.signal.aborted, o = P; o !== null; o = o.next) o !== R && !o.records?.has(e) && (i === null || a || xi(F, o)) && (r ??= {
			deps: e.deps,
			dv: n.slice(),
			v: e.v,
			wv: e.wv,
			e: (t & oe) !== 0
		}, (o.records ??= /* @__PURE__ */ new Map()).set(e, r));
		a && r !== void 0 && (r.ac = i, e.ac = null);
	}
}
function ki(e) {
	return L === null ? e.wv : e.f & 2 ? Nt.get(e)?.wv ?? -1 : (L.get(e) ?? e).wv;
}
function Ai(e, t, n, r) {
	if (!r) {
		var i = t.get_record(e);
		if (i !== void 0 && !i.e && e.equals.call(i, n)) return i.wv;
		if (!(e.f & 8388608) && e.equals(n)) return e.wv;
	}
	return li();
}
function ji(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | oe : n.f & ~oe) & ~ce, nt(n);
	}
	gi(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function Mi(e) {
	for (var t = P; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function Ni(e) {
	var t = e.edges, r = e.deps;
	if (!(t === r || Mi(e))) {
		for (var i of t) r !== null && n.call(r, i) || Fi(e, i);
		e.edges = r;
	}
}
function Pi(e, t) {
	var r = e.reactions ??= [];
	n.call(r, t) || r.push(t);
}
function Fi(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (J === null || !n.call(J, r))) {
		var s = r;
		if (s.f & 512 && (s.f ^= 512, Nt?.delete(s)), s.v !== w && nt(s), Si(s)) {
			A(s, v), s.dv = null;
			for (var c = P; c !== null; c = c.next) c.records?.delete(s);
			Nt?.delete(s);
		}
		Et(s), Ii(s);
	}
}
function Ii(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) Fi(e, t[n]);
}
function Li(e) {
	var t = e.f;
	if (!(t & 16384)) {
		A(e, _);
		var n = K;
		K = e;
		try {
			t & 16777232 ? Fr(e) : Pr(e), Nr(e);
			var r = wi(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = ai;
		} finally {
			K = n;
		}
	}
}
async function Ri() {
	await Promise.resolve(), Gt();
}
function Z(e) {
	var t = !!(e.f & 2);
	Ur?.add(e);
	var r = null;
	if (W !== null && !ei && !(K !== null && K.f & 16384) && (ti === null || !ti.has(e))) {
		var i = W.deps;
		if (W.f & 2097152) e.rv < oi && (e.rv = oi, J === null && i !== null && i[Y] === e ? Y++ : J === null ? J = [e] : J.push(e));
		else {
			r = W;
			var a = W.edges;
			a !== null && n.call(a, e) || (W.edges = a === null ? [e] : [...a, e]), Pi(e, W);
		}
	}
	if (Xr) {
		var o = Vi(e);
		if (o !== void 0) {
			if (o.e) throw o.v;
			return o.v;
		}
	}
	var s;
	if (t) {
		var c = e, l = !(c.f & 512) && !ei && W !== null && !!(W.f & 512), u = (c.f & S) === 0;
		l && (c.f |= 512), L === null ? wt(c) : s = Tt(c), l && !u && (Dt(c), Bi(c));
	} else L !== null && (s = L.get(e));
	if (r !== null && zi(r, e, s === void 0 ? e.wv : s.wv), s !== void 0 && s !== e) {
		if (s.e) throw s.v;
		return s.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function zi(e, t, r) {
	var i = pi(e), a = i.deps;
	i.dv === null || a !== null && n.call(a, t) || (i.deps = a === null ? [t] : [...a, t], i.dv.push(r));
}
function Bi(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) Pi(t, e), t.f & 2 && !(t.f & 512) && (Dt(t), Bi(t));
}
function Vi(e) {
	var t = e.wv > Zr ? void 0 : I?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = e, r = (I ?? jt()).derived_cache, i = r.get(n);
	if (i !== void 0) return i;
	var a = t ?? L?.get(n), o = a === void 0 ? (n.f & ce) !== 0 : a.assigned, s = a === void 0 && !o ? n.dv : null, c = n.deps ?? [], l = o || s !== null, u = s?.length ?? c.length;
	a ??= {
		v: n.v,
		wv: n.wv,
		e: (n.f & oe) !== 0,
		assigned: (n.f & ce) !== 0
	};
	for (var d = 0; l && d < u; d++) {
		var f = Hi(c[d]);
		l = s === null ? f <= a.wv : f === s[d];
	}
	return l ? i = a : (Ct(n), i = $r, a.wv < i.wv && !a.e && !i.e && n.equals.call(a, i.v) && (i.wv = a.wv)), r.set(n, i), i;
}
function Hi(e) {
	return (Vi(e) ?? L?.get(e) ?? e).wv;
}
function Q(e) {
	var t = ei;
	try {
		return ei = !0, e();
	} finally {
		ei = t;
	}
}
function Ui(e) {
	if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
		if (le in e) Wi(e);
		else if (!Array.isArray(e)) for (let t in e) {
			let n = e[t];
			typeof n == "object" && n && le in n && Wi(n);
		}
	}
}
function Wi(e, t = /* @__PURE__ */ new Set()) {
	if (typeof e == "object" && e && !(e instanceof EventTarget) && !t.has(e)) {
		t.add(e), e instanceof Date && e.getTime();
		for (let n in e) try {
			Wi(e[n], t);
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
// frontend/node_modules/svelte/src/utils.js
function Gi(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var Ki = [
	"beforeinput",
	"click",
	"change",
	"dblclick",
	"contextmenu",
	"focusin",
	"focusout",
	"input",
	"keydown",
	"keyup",
	"mousedown",
	"mousemove",
	"mouseout",
	"mouseover",
	"mouseup",
	"pointerdown",
	"pointermove",
	"pointerout",
	"pointerover",
	"pointerup",
	"touchend",
	"touchmove",
	"touchstart"
];
function qi(e) {
	return Ki.includes(e);
}
var Ji = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), Yi = {
	formnovalidate: "formNoValidate",
	ismap: "isMap",
	nomodule: "noModule",
	playsinline: "playsInline",
	readonly: "readOnly",
	defaultvalue: "defaultValue",
	defaultchecked: "defaultChecked",
	srcobject: "srcObject",
	novalidate: "noValidate",
	allowfullscreen: "allowFullscreen",
	disablepictureinpicture: "disablePictureInPicture",
	disableremoteplayback: "disableRemotePlayback"
};
function Xi(e) {
	return e = e.toLowerCase(), Yi[e] ?? e;
}
[...Ji];
var Zi = ["touchstart", "touchmove"];
function Qi(e) {
	return Zi.includes(e);
}
var $i = [
	"textarea",
	"script",
	"style",
	"title"
];
function ea(e) {
	return $i.includes(e);
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/events.js
var ta = Symbol("events"), na = Symbol("propagation stopped at"), ra = /* @__PURE__ */ new Set(), ia = /* @__PURE__ */ new Set();
function aa(e, t, n, r = {}) {
	var i = M != null;
	function a(...e) {
		if (i) return Jr(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || pa.call(t, a), r.capture || a[na] !== t) return Jr(() => n?.call(this, a));
	}
	return !i && (e.startsWith("pointer") || e.startsWith("touch") || e === "wheel") ? (a.__removed = !1, k(() => {
		a.__removed || cr(t, e, a, r);
	})) : cr(t, e, a, r), a;
}
function oa(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = aa(e, t, n, a);
	M == null && (t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && br(() => {
		o.__removed = !0, lr(t, e, o, a);
	});
}
function sa(e, t, n) {
	(t[ta] ??= {})[e] = n;
}
function ca(e) {
	for (var t = 0; t < e.length; t++) ra.add(e[t]);
	for (var n of ia) n(e);
}
var la = /* @__PURE__ */ new Map();
function ua(e) {
	var t = /* @__PURE__ */ new Set(), n = (n) => {
		for (var r = 0; r < n.length; r++) {
			var i = n[r];
			if (!t.has(i)) {
				t.add(i);
				var a = Qi(i);
				for (let t of [e, document]) {
					var o = la.get(t);
					o === void 0 && (o = /* @__PURE__ */ new Map(), la.set(t, o));
					var s = o.get(i);
					s === void 0 ? (t.addEventListener(i, pa, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
				}
			}
		}
	};
	return n(r(ra)), ia.add(n), () => {
		for (var r of t) for (let t of [e, document]) {
			var i = la.get(t), a = i.get(r);
			--a == 0 ? (t.removeEventListener(r, pa), i.delete(r), i.size === 0 && la.delete(t)) : i.set(r, a);
		}
		ia.delete(n);
	};
}
var da = null, fa = !1;
function pa(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[na] === t)) {
		n || delete e[na];
		var r = t.ownerDocument, a = e.type, o = e.composedPath?.() || [], s = o[0] || e.target;
		da = e, fa || (fa = !0, setTimeout(() => {
			fa = !1, da = null;
		}));
		var c = 0, l = da === e && e[ta];
		if (l) {
			var u = o.indexOf(l);
			if (u !== -1 && (t === document || t === window)) {
				e[ta] = t;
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
			var f = W, p = K;
			G(null), q(null);
			try {
				for (var m, h = []; s !== null && s !== t;) {
					try {
						var g = s[ta]?.[a];
						g == null || s.disabled && e.target !== s || g.call(s, e);
					} catch (e) {
						m ? h.push(e) : m = e;
					}
					if (e.cancelBubble) {
						n || (e[na] = t);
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
				e[ta] = t, delete e.currentTarget, G(f), q(p);
			}
		}
	}
}
// frontend/node_modules/svelte/src/internal/client/dom/reconciler.js
var ma = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function ha(e) {
	return ma?.createHTML(e) ?? e;
}
function ga(e) {
	var t = Ln("template");
	return ar(t, ha(e.replaceAll("<!>", "<!---->"))), t.content;
}
// frontend/node_modules/svelte/src/internal/client/dom/template.js
function $(e, t) {
	var n = K;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function _a(e, t) {
	var n = !!(t & 1), r = !!(t & 2), i, a = !e.startsWith("<!>");
	return () => {
		if (T) return $(D, null), D;
		i === void 0 && (i = ga(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ z(i)));
		var t = r || Cn ? sr(i, !0) : or(i, !0);
		return n ? $(/* @__PURE__ */ z(t), Gn(t)) : $(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function va(e, t, n = "svg") {
	var r = !e.startsWith("<!>"), i = !!(t & 1), a = `<${n}>${r ? e : "<!>" + e}</${n}>`, o;
	return () => {
		if (T) return $(D, null), D;
		if (!o) {
			var e = /* @__PURE__ */ z(ga(a));
			if (i) for (o = Rn(); /* @__PURE__ */ z(e);) B(o, /* @__PURE__ */ z(e));
			else o = /* @__PURE__ */ z(e);
		}
		var t = or(o, !0);
		return i ? $(/* @__PURE__ */ z(t), Gn(t)) : $(t, t), t;
	};
}
/*#__NO_SIDE_EFFECTS__*/
function ya(e, t) {
	return /* @__PURE__ */ va(e, t, "svg");
}
function ba(e = "") {
	if (!T) {
		var t = Dn(e + "");
		return $(t, t), t;
	}
	var n = D;
	return Un(n) === 3 ? Vn(n) : (V(n, n = On()), O(n)), $(n, n), n;
}
function xa() {
	if (T) return $(D, null), D;
	var e = Rn(), t = zn(""), n = kn();
	return B(e, t), B(e, n), $(t, n), e;
}
function Sa(e, t) {
	if (T) {
		var n = K;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = D), De();
	} else e !== null && V(e, t);
}
// frontend/node_modules/svelte/src/reactivity/create-subscriber.js
function Ca(e) {
	let t = 0, n = on(0), r;
	return () => {
		yr() && (Z(n), kr(() => (t === 0 && (r = Q(() => e(() => _n(n)))), t += 1, () => {
			k(() => {
				--t, t === 0 && (r?.(), r = void 0, _n(n));
			});
		})));
	};
}
// frontend/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var wa = C | te;
function Ta(e, t, n, r) {
	new Ea(e, t, n, r);
}
var Ea = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = T ? D : null;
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
	#m = Ca(() => (this.#p = on(this.#l), () => {
		this.#p = null;
	}));
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = K;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = K.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = jr(() => {
			if (T) {
				let e = je(this.#t);
				De();
				let t = e === "[!";
				if (e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#g(t);
				} else t ? this.#y() : this.#h();
			} else this.#b();
		}, wa), T && (this.#e = D);
	}
	#h() {
		try {
			this.#a = H(() => this.#r(this.#e));
		} catch (e) {
			this.error(e);
		}
	}
	#g(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#_(e);
		k(r), t && (this.#s = H(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#_(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#v() || (t ? Ee() : (t = !0, n && Ke(), this.#s !== null && Rr(this.#s, () => {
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
					hr(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#v() {
		return (this.#i.f & (x | ee)) !== 0;
	}
	#y() {
		let e = this.#n.pending;
		e && (this.is_pending = !0, this.#o = H(() => e(this.#e)), k(() => {
			if (!this.#v()) try {
				var e = this.#c = Rn(), t = kn();
				B(e, t), this.#a = this.#x(() => {
					try {
						return H(() => this.#r(t));
					} catch (e) {
						try {
							this.error(e);
						} catch (e) {
							hr(e, this.#i.parent);
						}
						return null;
					}
				}), this.#a !== null && this.#f.size === 0 && (this.is_pending = !1, V(this.#e, e), this.#c = null, Rr(this.#o, () => {
					this.#o = null;
				}));
			} finally {}
		}));
	}
	#b() {
		try {
			if (this.is_pending = this.has_pending_snippet(), this.#l = 0, this.#a = H(() => {
				this.#r(this.#e);
			}), this.#f.size === 0) this.is_pending = !1;
			else {
				let t = this.#n.pending;
				if (t) {
					var e = this.#c = Rn();
					Hr(this.#a, e), this.#o = H(() => t(this.#e));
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
		var t = K, n = W, r = j;
		q(this.#i), G(this.#i), at(this.#i.ctx);
		try {
			return Wt.ensure(), e();
		} finally {
			q(t), G(n), at(r);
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
		for (let t of this.#d) A(t, v), e.push(t);
		if (this.#d.length = 0, this.#o && Rr(this.#o, () => {
			this.#o = null;
		}), this.#c) try {
			V(this.#e, this.#c), this.#c = null;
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
		r === 1 ? (n.delete(e), n.size === 0 && this.#f.delete(t), k(() => {
			this.is_pending && !this.#v() && Wt.ensure().schedule(this.#i, y);
		})) : n.set(e, r - 1);
	}
	update_effect_pending(e) {
		this.#l += e, !this.#p || this.#u || (this.#u = !0, k(() => {
			this.#u = !1, this.#p && pn(this.#p, this.#l);
		}));
	}
	get_effect_pending() {
		return this.#m(), Z(this.#p);
	}
	error(e) {
		if (e === be || !this.#n.onerror && !this.#n.failed) throw e;
		F?.is_fork ? (this.#a && F.skip_effect(this.#a), this.#o && F.skip_effect(this.#o), this.#s && F.skip_effect(this.#s), F.oncommit(() => {
			this.#v() || this.#S(e);
		})) : this.#S(e);
	}
	#S(e) {
		this.#a &&= (U(this.#a), null), this.#o &&= (U(this.#o), null), this.#s &&= (U(this.#s), null), T && (O(this.#t), ke(), O(Ae()));
		let t = this.#n.failed, n = (e) => {
			if (this.#v()) return;
			let { reset: n, invoke_onerror: r } = this.#_(e);
			r(), t && !this.#v() && (this.#s = this.#x(() => {
				try {
					return H(() => {
						var r = K;
						r.b = this, r.f |= 128, t(this.#e, () => e, () => n);
					});
				} catch (e) {
					return hr(e, this.#i.parent), null;
				}
			}));
		};
		k(() => {
			if (!this.#v()) {
				var t;
				try {
					t = this.transform_error(e);
				} catch (e) {
					hr(e, this.#i && this.#i.parent);
					return;
				}
				typeof t == "object" && t && typeof t.then == "function" ? t.then(n, (e) => hr(e, this.#i && this.#i.parent)) : n(t);
			}
		});
	}
}, Da = !0;
function Oa(e) {
	Da = e;
}
function ka(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[ge] ??= Zn(e)) && (e[ge] = n, Xn(e, `${n}`));
}
function Aa(e, t) {
	return ja(e, t);
}
function ja(e, t) {
	return Ma(e, t);
}
function Ma(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = wr(() => {
		var u = n ?? B(t, kn());
		Ta(u, { pending: () => {} }, (t) => {
			st({});
			var n = j;
			if (a && (n.c = a), i && (r.$$events = i), T && $(t, null), Da = o, l = e(t, r) || lt(), Da = !0, T && (K.nodes.end = D, D === null || Un(D) !== 8 || Zn(D) !== "]")) throw we(), be;
			ct();
		}, s);
		var d = c ? null : ua(t);
		return () => {
			if (d?.(), u !== n) {
				var e = Kn(u);
				e && Yn(e, u);
			}
		};
	});
	return Na.set(l, u), l;
}
var Na = /* @__PURE__ */ new WeakMap();
function Pa(e, t) {
	let n = Na.get(e);
	return n ? (Na.delete(e), n(t)) : Promise.resolve();
}
// frontend/node_modules/svelte/src/internal/client/dom/blocks/branches.js
var Fa = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = M;
	}
	#o = (e) => {
		if (this.#e.has(e)) try {
			var t = this.#e.get(e), n = this.#t.get(t);
			if (n) Br(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (Br(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), Jn(Gn(r.fragment)), V(this.anchor, r.fragment), n = r.effect, n.f &= ~re);
			}
			this.#s(e);
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = Rn();
						Hr(r, t), B(t, kn()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else U(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), Rr(r, i, !1)) : i();
			}
		} finally {}
	};
	#s = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (U(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = F, r = In();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = Rn(), a = kn();
				B(i, a);
				var o = H(() => t(a));
				o.f |= re, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, H(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#o), n.ondiscard(this.#s);
		} else T && (this.anchor = D), this.#o(n);
	}
};
// frontend/node_modules/svelte/src/internal/client/dom/blocks/if.js
function Ia(e, t, n = !1) {
	var r;
	T && (r = D, De());
	var i = new Fa(e), a = n ? C : 0;
	function o(e, t) {
		if (T) {
			var n = je(r);
			if (e !== parseInt(n.substring(1))) {
				var a = Ae();
				O(a), i.anchor = a, E(!1), i.ensure(e, t), E(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	jr(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
// frontend/node_modules/clsx/dist/clsx.mjs
function La(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = La(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Ra() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = La(e)) && (r && (r += " "), r += t);
	return r;
}
// frontend/node_modules/svelte/src/internal/shared/attributes.js
function za(e) {
	return typeof e == "object" ? Ra(e) : e ?? "";
}
var Ba = [..." 	\n\r\f\xA0\v﻿"];
function Va(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || Ba.includes(r[o - 1])) && (s === r.length || Ba.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function Ha(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function Ua(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function Wa(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(Ua)), i && c.push(...Object.keys(i).map(Ua));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = Ua(e.substring(l, u).trim());
							if (!c.includes(p)) {
								f !== ";" && d++;
								var m = e.substring(l, d).trim();
								n += " " + m + ";";
							}
						}
						l = d + 1, u = -1;
					}
				}
			}
		}
		return r && (n += Ha(r)), i && (n += Ha(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// frontend/node_modules/svelte/src/internal/client/dom/blocks/each.js
function Ga(e, t) {
	return t;
}
function Ka(e, t, n) {
	for (var i = [], a = t.length, o, s = 0; s < a; s++) {
		let n = t[s];
		Rr(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					Ja(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
				}
			} else i.push(n);
		}, !1);
	}
	if (i.length === a) {
		var c = n !== null && e.pending.size === 0;
		if (c) {
			var l = n, u = Kn(l);
			Fn(u), B(u, l), e.items.clear();
		}
		Ja(e, t, !c);
	} else {
		o = {
			pending: new Set(t),
			done: new Set(i)
		};
		for (let e of i) o.pending.delete(e);
		(e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
	}
}
function qa(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function Ja(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? qa(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= re, Hr(a, Rn()), a !== e.effect.last && (io(e, a.prev, a.next), io(e, e.effect.last, a), io(e, a, null))) : U(t[i], n);
	}
}
function Ya(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var Xa = /* @__PURE__ */ new WeakMap(), Za = {};
function Qa() {
	var e = Xa.get(M ?? Za);
	if (e) return e;
	var t = kn();
	return Xa.set(M ?? Za, t), t;
}
function $a(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = T ? O(/* @__PURE__ */ z(u)) : B(u, kn());
	}
	T && De();
	var d = null, f = /* @__PURE__ */ xt(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(v.effect.f & 16384)) {
			try {
				v.pending.delete(e);
				var t = Z(f);
				v.fallback = d, to(v, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= re, ro(d, null, c)) : Br(d) : Rr(d, () => {
					d = null;
				}));
			} finally {}
			_();
		}
	}
	function g(e) {
		v.pending.delete(e), v.effect.f & 16384 || _();
	}
	function _() {
		for (var e, t = v.effect.last; t !== null;) {
			var n = t.prev;
			if (t.f & 32 && t !== d) {
				if (!(t.f & 33554432)) break;
				e ??= qa(v), !e.has(t) && !Ya(v, t) && U(t);
			}
			t = n;
		}
	}
	var v = {
		effect: jr(() => {
			var e = Z(f), t = e.length;
			let r = !1;
			T && je(c) === "[!" != (t === 0) && (c = Ae(), O(c), E(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = F, v = In(), y = 0; y < t; y += 1) {
				T && Un(D) === 8 && Zn(D) === "]" && (c = D, r = !0, E(!1));
				var b = e[y], x = a(b, y), S = m ? null : l.get(x);
				S ? (S.v && pn(S.v, b), S.i && pn(S.i, y), v && _.unskip_effect(S.e)) : (S = no(l, m ? c : Qa(), b, x, y, o, n, i), m || (S.e.f |= re, v && _.unskip_new_effect(S.e)), l.set(x, S)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = H(() => s(c)) : (d = H(() => s(Qa())), d.f |= re, v && _.unskip_new_effect(d))), v && d !== null && (t === 0 ? _.unskip_effect(d) : _.skip_effect(d)), t > u.size && Ie("", "", ""), T && t > 0 && O(Ae()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && E(!0), Z(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, T && (c = D);
}
function eo(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function to(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = eo(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), _ = c.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (Br(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= re, _ === l) ro(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), io(e, d, _), io(e, _, y), ro(_, y, n), d = _, p = [], m = [], l = eo(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var S = p[0], ee = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) ro(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					io(e, S.prev, ee.next), io(e, d, S), io(e, ee, b), l = b, d = ee, --v, p = [], m = [];
				} else u.delete(_), ro(_, l, n), io(e, _.prev, _.next), io(e, _, d === null ? e.effect.first : d.next), io(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = eo(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = eo(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (Ja(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var C = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || C.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && C.push(l), l = eo(l.next);
		var te = C.length;
		if (te > 0) {
			var ne = i & 4 && s === 0 ? n : null;
			if (o) {
				for (v = 0; v < te; v += 1) C[v].nodes?.a?.measure();
				for (v = 0; v < te; v += 1) C[v].nodes?.a?.fix();
			}
			Ka(e, C, ne);
		}
	}
	o && k(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function no(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? on(n) : /* @__PURE__ */ cn(n, !1, !1) : null, l = o & 2 ? on(i) : null;
	return {
		v: c,
		i: l,
		e: H(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function ro(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ An(r);
		if (V(a, r), r === i) return;
		r = o;
	}
}
function io(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// frontend/node_modules/svelte/src/internal/client/dom/blocks/html.js
function ao(e, t, n = !1, r = !1, i = !1, a = !1, o) {
	var s = e, c = "";
	if (n) {
		var l = e;
		T && (s = O(/* @__PURE__ */ z(l)));
	}
	Ar(() => {
		var e = K;
		if (c === (c = t() ?? "")) T && De();
		else if (n && !T) e.nodes = null, ar(l, c), c !== "" && $(/* @__PURE__ */ z(l), Gn(l));
		else if (e.nodes !== null && (Ir(e.nodes.start, e.nodes.end), e.nodes = null), c !== "") {
			if (T) {
				Zn(D);
				for (var a = De(), o = a; a !== null && (Un(a) !== 8 || Zn(a) !== "");) o = a, a = /* @__PURE__ */ An(a);
				if (a === null) throw we(), be;
				$(D, o), s = O(a);
			} else {
				var u = Ln(r ? "svg" : i ? "math" : "template", r ? xe : i ? Se : void 0);
				ar(u, c);
				var d = r || i ? u : u.content;
				if ($(/* @__PURE__ */ z(d), Gn(d)), r || i) for (; /* @__PURE__ */ z(d);) V(s, /* @__PURE__ */ z(d));
				else V(s, d);
			}
		}
	});
}
// frontend/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function oo(e, t, ...n) {
	var r = new Fa(e);
	jr(() => {
		let e = t() ?? null;
		r.ensure(e, e && ((t) => e(t, ...n)));
	}, C);
}
function so(e) {
	return (t, ...n) => {
		M != null && Ve();
		var r = e(...n), i;
		T ? (i = D, De()) : (i = /* @__PURE__ */ z(ga(r.render().trim())), V(t, i));
		let a = r.setup?.(i);
		$(i, i), typeof a == "function" && br(a);
	};
}
// frontend/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function co(e, t, n) {
	var r;
	T && (r = D, De());
	var i = new Fa(e);
	jr(() => {
		var e = t() ?? null;
		if (T && je(r) === "[" != (e !== null)) {
			var a = Ae();
			O(a), i.anchor = a, E(!1), i.ensure(e, e && ((t) => n(t, e))), E(!0);
		} else i.ensure(e, e && ((t) => n(t, e)));
	}, C);
}
// frontend/node_modules/svelte/src/internal/client/timing.js
var lo = () => performance.now(), uo = {
	tick: (e) => requestAnimationFrame(e),
	now: () => lo(),
	tasks: /* @__PURE__ */ new Set()
};
// frontend/node_modules/svelte/src/internal/client/loop.js
function fo() {
	let e = uo.now();
	uo.tasks.forEach((t) => {
		t.c(e) || (uo.tasks.delete(t), t.f());
	}), uo.tasks.size !== 0 && uo.tick(fo);
}
function po(e) {
	let t;
	return uo.tasks.size === 0 && uo.tick(fo), {
		promise: new Promise((n) => {
			uo.tasks.add(t = {
				c: e,
				f: n
			});
		}),
		abort() {
			uo.tasks.delete(t);
		}
	};
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/transitions.js
function mo(e, t) {
	Jr(() => {
		e.dispatchEvent(new CustomEvent(t));
	});
}
function ho(e) {
	if (e === "float") return "cssFloat";
	if (e === "offset") return "cssOffset";
	if (e.startsWith("--")) return e;
	let t = e.split("-");
	return t.length === 1 ? t[0] : t[0] + t.slice(1).map((e) => e[0].toUpperCase() + e.slice(1)).join("");
}
function go(e) {
	let t = {}, n = e.split(";");
	for (let e of n) {
		let [n, r] = e.split(":");
		if (!n || r === void 0) break;
		let i = ho(n.trim());
		t[i] = r.trim();
	}
	return t;
}
var _o = (e) => e;
function vo(e, t, n, r) {
	var i = !!(e & 1), a = !!(e & 2), o = i && a, s = !!(e & 4), c = o ? "both" : i ? "in" : "out", l, u = t.inert, d = t.style.overflow, f, p;
	function m() {
		return Jr(() => l ??= n()(t, r?.() ?? {}, { direction: c }));
	}
	var h = {
		is_global: s,
		in() {
			t.inert = u, i ? (a || f?.abort(), f = yo(t, m(), p, 1, () => {
				mo(t, "introstart");
			}, () => {
				mo(t, "introend"), f?.abort(), f = l = void 0, t.style.overflow = d;
			})) : (p?.abort(), p?.reset?.());
		},
		out(e) {
			a ? (t.inert = !0, p = yo(t, m(), f, 0, () => {
				mo(t, "outrostart");
			}, () => {
				mo(t, "outroend"), e?.();
			})) : (e?.(), l = void 0);
		},
		stop: () => {
			f?.abort(), p?.abort();
		}
	}, g = K;
	if ((g.nodes.t ??= []).push(h), i && Da) {
		var _ = s;
		if (!_) {
			for (var v = g.parent; v && v.f & 65536;) for (; (v = v.parent) && !(v.f & 16););
			_ = !v || !!(v.f & 32768);
		}
		_ && Tr(() => {
			Q(() => h.in());
		});
	}
}
function yo(e, t, n, r, i, a) {
	var o = r === 1, s = !1;
	if (d(t)) {
		var c;
		return k(() => {
			s || (c = yo(e, t({ direction: o ? "in" : "out" }), n, r, i, a));
		}), {
			abort: () => {
				s = !0, c?.abort();
			},
			deactivate: () => c?.deactivate(),
			reset: () => c?.reset(),
			t: () => c?.t() ?? 1 - r
		};
	}
	n?.deactivate();
	let { delay: l = 0, duration: u = 0, css: p, tick: m, easing: h = _o } = t ?? {};
	var g, _ = () => 1 - r;
	function v() {
		_ = () => r, m?.(r, 1 - r), a();
	}
	function y() {
		i();
		var t = n?.t() ?? 1 - r;
		n?.abort();
		var a = r - t, s = u * Math.abs(a);
		if (s === 0) {
			if (p && !o) {
				var c = go(p(r, 1 - r));
				g = e.animate([c], {
					duration: 0,
					fill: "forwards"
				});
			}
			v();
		} else {
			var l = [], d = !1;
			if (p) for (var f = Math.ceil(s / (1e3 / 60)), y = 0; y <= f; y += 1) {
				var b = t + a * h(y / f), x = go(p(b, 1 - b));
				l.push(x), d ||= x.overflow === "hidden";
			}
			d && (e.style.overflow = "hidden"), _ = () => {
				var e = g.currentTime;
				return t + a * h(e / s);
			}, m && po(() => {
				if (g.playState !== "running") return !1;
				var e = _();
				return m(e, 1 - e), !0;
			}), g = e.animate(l, {
				duration: s,
				fill: "forwards"
			}), g.onfinish = v;
		}
	}
	return !u && !l ? y() : k(() => {
		if (!s) {
			var t = [];
			if (o && n === void 0 && (m && m(0, 1), p)) {
				var r = go(p(0, 1));
				t.push(r, r);
			}
			g = e.animate(t, {
				duration: l,
				fill: "forwards"
			}), g.onfinish = () => {
				g.cancel(), y();
			};
		}
	}), {
		abort: () => {
			s = !0, g && (g.cancel(), g.effect = null, g.onfinish = f);
		},
		deactivate: () => {
			a = f;
		},
		reset: () => {
			r === 0 && m?.(1, 0);
		},
		t: () => _()
	};
}
// frontend/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function bo(e, t, n, r, i, a) {
	let o = T;
	T && De();
	var s = null;
	T && Un(D) === 1 && (s = D, De());
	var c = T ? D : e, l = new Fa(c, !1);
	jr(() => {
		let e = t() || null;
		var a = i ? i() : n || e === "svg" ? xe : void 0;
		if (e === null) l.ensure(null, null), Oa(!0);
		else return l.ensure(e, (t) => {
			if (e) {
				var n = T;
				if (s = T ? s : Ln(e, a), $(s, s), r) {
					var i = null;
					T && ea(e) && B(s, i = zn(""));
					var o = T ? /* @__PURE__ */ z(s) : B(s, kn());
					T && (o === null ? E(!1) : O(o)), r(s, o), i && Yn(s, i);
				}
				K.nodes.end = s, n || V(t, s);
			}
			T && O(t);
		}), Oa(!0), () => {
			e && Oa(!1);
		};
	}, C), br(() => {
		Oa(!0);
	}), o && (E(!0), O(c));
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/actions.js
function xo(e, t, n) {
	Tr(() => {
		var r = Q(() => t(e, n?.()) || {});
		if (n && r?.update) {
			var i = !1, a = {};
			kr(() => {
				var e = n();
				Ui(e), i && Ne(a, e) && (a = e, r.update(e));
			}), i = !0;
		}
		if (r?.destroy) return () => r.destroy();
	});
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function So(e, t) {
	var n = void 0, r;
	Mr(() => {
		n !== (n = t()) && (r &&= (U(r), null), n && (r = H(() => {
			Tr(() => n(e));
		})));
	});
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/class.js
function Co(e, t, n, r, i, a) {
	var o = e[me];
	if (T || o !== n || o === void 0) {
		var s = Va(n, r, a);
		T && s === nr(e, "class") || (s == null ? rr(e, "class") : t ? e.className = s : Bn(e, "class", s)), e[me] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && pr(e, c, l);
	}
	return a;
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/style.js
function wo(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? dr(e, i) : ur(e, i, a, r));
	}
}
function To(e, t, n, r) {
	var i = e[he];
	if (T || i !== t) {
		var a = Wa(t, r);
		T && a === nr(e, "style") || (a == null ? rr(e, "style") : fr(e, a)), e[he] = t;
	} else r && (Array.isArray(r) ? (wo(e, n?.[0], r[0]), wo(e, n?.[1], r[1], "important")) : wo(e, n, r));
	return r;
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function Eo(e, t) {
	t ? ir(e, "selected") || Bn(e, "selected", "") : rr(e, "selected");
}
function Do(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, Oo(e, !n || "__value" in e));
}
function Oo(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = jo(c);
			Eo(c, i ? a.includes(l) : xn(l, r));
		}
		if (n) {
			if (s !== null) for (c of t.options) {
				var u = s.has(c);
				c.selected !== u && (c.selected = u);
			}
			else t.selectedIndex !== o && (t.selectedIndex = o);
		}
	}
}
function ko(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return Te();
		for (var i of t.options) i.selected = n.includes(jo(i));
	} else {
		for (i of t.options) if (xn(jo(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function Ao(e) {
	var t = new MutationObserver((t) => {
		t.every(Mo) || ("__defaultValue" in e && Oo(e, !1), "__value" in e && ko(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), br(() => {
		t.disconnect();
	});
}
function jo(e) {
	return "__value" in e ? e.__value : e.value;
}
function Mo(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var No = Symbol("class"), Po = Symbol("style"), Fo = Symbol("is custom element"), Io = Symbol("is html"), Lo = ye ? "link" : "LINK", Ro = ye ? "input" : "INPUT", zo = ye ? "option" : "OPTION", Bo = ye ? "select" : "SELECT", Vo = ye ? "progress" : "PROGRESS";
function Ho(e) {
	if (T) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, ir(e, "value")) {
					var n = e.value;
					Uo(e, "value", null), e.value = n;
				}
				if (ir(e, "checked")) {
					var r = e.checked;
					Uo(e, "checked", null), e.checked = r;
				}
			}
		};
		e[_e] = n, k(n), qr();
	}
}
function Uo(e, t, n, r) {
	var i = Ko(e);
	if (!(T && (i[t] = nr(e, t), t === "src" || t === "srcset" || t === "href" && Wn(e) === Lo))) {
		var a = i[t];
		a !== (i[t] = n) && (t === "loading" && (e[fe] = n), n == null ? rr(e, t) : typeof n != "string" && Jo(e).has(t) ? e[t] = n : (!T || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && Bn(e, t, n));
	}
}
function Wo(e, t, n, r, i = !1, a = !1) {
	T && i && Wn(e) === Ro && ("defaultValue" in n || "defaultChecked" in n || Ho(e));
	var o = Ko(e), s = o[Fo], c = !o[Io];
	let l = T && s;
	l && E(!1);
	var u = t || {}, d = Wn(e) === zo, f = Wn(e) === Bo;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = za(n.class) : (r || n[No]) && (n.class = null), n[Po] && (n.style ??= null);
		var m = Jo(e);
		if (M == null && Wn(e) === Ro && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, Uo(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") Co(e, M == null && e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[No], n[No]), u[i] = l, u[No] = n[No];
			else if (i === "style") To(e, l, t?.[Po], n[Po]), u[i] = l, u[Po] = n[Po];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && ir(e, i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$" && !(_ !== "on" && i.length > 2 && _.toLowerCase() === "on")) {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = M == null && qi(r);
							if (Gi(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								lr(e, r, u[n], t), u[n] = null;
							}
							if (v) sa(r, e, l), ca([r]);
							else if (l != null) {
								function a(...e) {
									u[i].apply(this, e);
								}
								u[n] = aa(r, e, a, t);
							}
						} else if (i === "style") Uo(e, i, l);
						else if (i === "autofocus") M == null ? Wr(e, !!l) : l ? Bn(e, i, l) : rr(e, i);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || e.value !== l || l === 0 && e.nodeName === Vo) && Qn(e, l);
						else if (i === "selected" && d) Eo(e, l);
						else {
							var y = i;
							c || (y = Xi(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, (y === "value" || y === "checked") && M == null) {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										rr(n, y), er(n, e), Qn(n, n.__value = r ? e : null);
									} else {
										let e = n.defaultChecked;
										rr(n, y), tr(n, e), $n(n, r ? e : !1);
									}
								} else rr(e, i), y === "value" && (e.__value = null);
							} else b && M != null ? (y === "defaultValue" ? er(e, l) : tr(e, l), y in o && (o[y] = w)) : b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = w)) : typeof l != "function" && Uo(e, y, l, a);
						}
					}
				}
			}
		}
	} finally {
		l && E(!0);
	}
	return u;
}
function Go(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	dt(i, n, r, (n) => {
		var r = void 0, i = {}, c = Wn(e) === Bo, l = !1;
		if (Mr(() => {
			var u = t(...n.map(Z)), d = Wo(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && Do(f, u.defaultValue), "value" in u && ko(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || U(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && U(i[t]), i[t] = H(() => So(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			Tr(() => {
				var e = r;
				"defaultValue" in e && Do(u, e.defaultValue), ko(u, e.value, !0), Ao(u);
			});
		}
		l = !0;
	});
}
function Ko(e) {
	return e[pe] ??= {
		[Fo]: Wn(e).includes("-"),
		[Io]: M == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var qo = /* @__PURE__ */ new Map();
function Jo(e) {
	var t = nr(e, "is"), n = t || Wn(e), r = qo.get(n);
	if (r) return r;
	r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || qo.set(n, r);
	for (var i, a = e, s = Element.prototype; s !== a;) {
		for (var c in i = o(a), i) i[c].set && c !== "innerHTML" && c !== "textContent" && c !== "innerText" && r.add(c);
		a = l(a);
	}
	return r;
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/customizable-select.js
var Yo = null;
function Xo() {
	if (Yo === null) {
		var e = Ln("select");
		e.innerHTML = ha("<option><span>t</span></option>"), Yo = e.firstChild?.firstChild?.nodeType === 1;
	}
	return Yo;
}
function Zo(e, t) {
	var n = T;
	Xo() || (E(!1), e.textContent = "", e.append(zn("")));
	try {
		t();
	} finally {
		n && (T ? Oe(e) : (E(!0), O(e)));
	}
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function Qo(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	Yr(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = $o(e) ? es(a) : a, n(a), F !== null && r.add(F), await Ri(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (T && e.defaultValue !== e.value || Q(t) == null && e.value) && (n($o(e) ? es(e.value) : e.value), F !== null && r.add(F)), kr(() => {
		var n = t();
		e === document.activeElement && r.has(R) || $o(e) && n === es(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function $o(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function es(e) {
	return e === "" ? null : +e;
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/bindings/props.js
function ts(e, t, n) {
	var r = a(e, t);
	r && r.set && (e[t] = n, br(() => {
		e[t] = null;
	}));
}
// frontend/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function ns(e, t) {
	return e === t || e?.[le] === t;
}
function rs(e = lt(), t, n, r) {
	var i = j.r, a = K;
	return Tr(() => {
		var o, s;
		return kr(() => {
			o = s, s = r?.() || [], Q(() => {
				ns(n(...s), e) || (t(e, ...s), o && ns(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && ns(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// frontend/node_modules/svelte/src/internal/client/dom/legacy/event-modifiers.js
function is(e) {
	return function(...t) {
		return t[0].stopPropagation(), e?.apply(this, t);
	};
}
// frontend/node_modules/svelte/src/internal/client/dom/legacy/lifecycle.js
function as(e = !1) {
	let t = j, n = t.l.u;
	if (!n) return;
	let r = () => Ui(t.s);
	if (e) {
		let e = 0, n = {}, i = /* @__PURE__ */ gt(() => {
			let r = !1, i = t.s;
			for (let e in i) i[e] !== n[e] && (n[e] = i[e], r = !0);
			return r && e++, e;
		});
		r = () => Z(i);
	}
	n.b.length && Cr(() => {
		os(t, r), m(n.b);
	}), xr(() => {
		let e = Q(() => n.m.map(p));
		return () => {
			for (let t of e) typeof t == "function" && t();
		};
	}), n.a.length && xr(() => {
		os(t, r), m(n.a);
	});
}
function os(e, t) {
	if (e.l.s) for (let t of e.l.s) Z(t);
	t();
}
// frontend/node_modules/svelte/src/internal/client/dom/legacy/misc.js
function ss(t, n) {
	var r = t.$$events?.[n.type];
	for (var i of e(r) ? r.slice() : r == null ? [] : [r]) i.call(this, n);
}
// frontend/node_modules/svelte/src/store/utils.js
function cs(e, t, n) {
	if (e == null) return t(void 0), n && n(void 0), f;
	let r = Q(() => e.subscribe(t, n));
	return r.unsubscribe ? () => r.unsubscribe() : r;
}
// frontend/node_modules/svelte/src/store/shared/index.js
var ls = [];
function us(e, t = f) {
	let n = null, r = /* @__PURE__ */ new Set();
	function i(t) {
		if (Ne(e, t) && (e = t, n)) {
			let t = !ls.length;
			for (let t of r) t[1](), ls.push(t, e);
			if (t) {
				for (let e = 0; e < ls.length; e += 2) ls[e][0](ls[e + 1]);
				ls.length = 0;
			}
		}
	}
	function a(t) {
		i(t(e));
	}
	function o(o, s = f) {
		let c = [o, s];
		return r.add(c), r.size === 1 && (n = t(i, a) || f), o(e), () => {
			r.delete(c), r.size === 0 && n && (n(), n = null);
		};
	}
	return {
		set: i,
		update: a,
		subscribe: o
	};
}
function ds(e) {
	let t;
	return cs(e, (e) => t = e)(), t;
}
// frontend/node_modules/svelte/src/internal/client/reactivity/store.js
var fs = !1, ps = Symbol("unmounted");
function ms(e, t, n) {
	let r = n[t] ??= {
		store: null,
		source: /* @__PURE__ */ cn(void 0),
		unsubscribe: f
	};
	if (r.store !== e && !(ps in n)) {
		if (r.unsubscribe(), r.store = e ?? null, e == null) r.source.v = void 0, r.unsubscribe = f;
		else {
			var i = !0;
			r.unsubscribe = cs(e, (e) => {
				i ? r.source.v = e : dn(r.source, e);
			}), i = !1;
		}
	}
	return e && ps in n ? ds(e) : Z(r.source);
}
function hs() {
	let e = {};
	function t() {
		br(() => {
			for (var t in e) e[t].unsubscribe();
			i(e, ps, {
				enumerable: !1,
				value: !0
			});
		});
	}
	return [e, t];
}
function gs(e) {
	var t = fs;
	try {
		return fs = !1, [e(), fs];
	} finally {
		fs = t;
	}
}
// frontend/node_modules/svelte/src/internal/client/reactivity/props.js
var _s = {
	get(e, t) {
		if (!e.exclude.has(t)) return e.props[t];
	},
	set(e, t) {
		return !1;
	},
	getOwnPropertyDescriptor(e, t) {
		if (!e.exclude.has(t) && t in e.props) return {
			enumerable: !0,
			configurable: !0,
			value: e.props[t]
		};
	},
	has(e, t) {
		return !e.exclude.has(t) && t in e.props;
	},
	ownKeys(e) {
		return Reflect.ownKeys(e.props).filter((t) => !e.exclude.has(t));
	}
};
/*#__NO_SIDE_EFFECTS__*/
function vs(e, t, n) {
	return new Proxy({
		props: e,
		exclude: t
	}, _s);
}
var ys = {
	get(e, t) {
		if (!e.exclude.includes(t)) return Z(e.version), t in e.special ? e.special[t]() : e.props[t];
	},
	set(e, t, n) {
		if (!(t in e.special)) {
			var r = K;
			try {
				q(e.parent_effect), e.special[t] = Cs({ get [t]() {
					return e.props[t];
				} }, t, 4);
			} finally {
				q(r);
			}
		}
		return e.special[t](n), gn(e.version), !0;
	},
	getOwnPropertyDescriptor(e, t) {
		if (!e.exclude.includes(t) && t in e.props) return {
			enumerable: !0,
			configurable: !0,
			value: e.props[t]
		};
	},
	deleteProperty(e, t) {
		return e.exclude.includes(t) || (e.exclude.push(t), gn(e.version)), !0;
	},
	has(e, t) {
		return !e.exclude.includes(t) && t in e.props;
	},
	ownKeys(e) {
		return Reflect.ownKeys(e.props).filter((t) => !e.exclude.includes(t));
	}
};
function bs(e, t) {
	return new Proxy({
		props: e,
		exclude: t,
		special: {},
		version: on(0),
		parent_effect: K
	}, ys);
}
var xs = {
	get(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (d(r) && (r = r()), typeof r == "object" && r && t in r) return r[t];
		}
	},
	set(e, t, n) {
		let r = e.props.length;
		for (; r--;) {
			let i = e.props[r];
			d(i) && (i = i());
			let o = a(i, t);
			if (o && o.set) return o.set(n), !0;
		}
		return !1;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = e.props.length;
		for (; n--;) {
			let r = e.props[n];
			if (d(r) && (r = r()), typeof r == "object" && r && t in r) {
				let e = a(r, t);
				return e && !e.configurable && (e.configurable = !0), e;
			}
		}
	},
	has(e, t) {
		if (t === le || t === de) return !1;
		for (let n of e.props) if (d(n) && (n = n()), n != null && t in n) return !0;
		return !1;
	},
	ownKeys(e) {
		let t = [];
		for (let n of e.props) if (d(n) && (n = n()), n) {
			for (let e in n) t.includes(e) || t.push(e);
			for (let e of Object.getOwnPropertySymbols(n)) t.includes(e) || t.push(e);
		}
		return t;
	}
};
function Ss(...e) {
	return new Proxy({ props: e }, xs);
}
function Cs(e, t, n, r) {
	var i = !qe || !!(n & 2), o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ gt(r), Z(u)) : (l && (l = !1, c = s ? Q(r) : r), c);
	let f;
	if (o) {
		var p = le in e || de in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = gs(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && He(t), f(m)));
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
	var v = !1, y = (n & 1 ? gt : xt)(() => (v = !1, g()));
	o && Z(y);
	var b = K;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? Z(y) : i && o ? yn(e) : e;
			return dn(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return Xr && v || b.f & 16384 ? y.v : Z(y);
	});
}
// frontend/node_modules/svelte/src/index-client.js
function ws(e) {
	j === null && Fe("onMount"), qe && j.l !== null ? Os(j).m.push(e) : xr(() => {
		let t = Q(e);
		if (typeof t == "function") return t;
	});
}
function Ts(e) {
	j === null && Fe("onDestroy"), ws(() => () => Q(e));
}
function Es(e, t, { bubbles: n = !1, cancelable: r = !1 } = {}) {
	return new CustomEvent(e, {
		detail: t,
		bubbles: n,
		cancelable: r
	});
}
function Ds() {
	let t = j;
	return t === null && Fe("createEventDispatcher"), (n, r, i) => {
		let a = t.s.$$events?.[n];
		if (a) {
			let o = e(a) ? a.slice() : [a], s = Es(n, r, i);
			for (let e of o) e.call(t.x, s);
			return !s.defaultPrevented;
		}
		return !0;
	};
}
function Os(e) {
	var t = e.l;
	return t.u ??= {
		a: [],
		b: [],
		m: []
	};
}
export { Ri as $, po as A, ka as B, Uo as C, ct as Ct, xo as D, ke as Dt, Co as E, Je as Et, ao as F, _a as G, Ca as H, $a as I, ca as J, ya as K, Ga as L, co as M, so as N, bo as O, Oe as Ot, oo as P, Z as Q, Ia as R, Ho as S, ot as St, To as T, Xe as Tt, Sa as U, Pa as V, xa as W, oa as X, sa as Y, Ui as Z, Qo as _, ln as _t, Cs as a, Er as at, Po as b, xt as bt, hs as c, xr as ct, us as d, Mn as dt, Q as et, ss as f, En as ft, ts as g, cn as gt, rs as h, yn as ht, bs as i, yr as it, uo as j, vo as k, f as kt, ms as l, Cr as lt, is as m, Pn as mt, Ts as n, Gr as nt, vs as o, Dr as ot, as as p, Nn as pt, ba as q, ws as r, Tr as rt, Ss as s, Ar as st, Ds as t, Wr as tt, ds as u, jn as ut, Zo as v, dn as vt, Eo as w, st as wt, Go as x, bt as xt, No as y, sn as yt, Aa as z };

import { A as e, C as t, E as n, O as r, S as i, T as a, _ as o, a as s, b as c, d as l, f as u, g as d, h as f, i as p, j as m, k as h, l as g, m as _, n as v, p as y, r as b, s as x, t as S, v as C, w, x as T, y as E } from "./index-client-F67byr0E.js";
// frontend/node_modules/svelte/src/internal/flags/legacy.js
T(), e();
// frontend/node_modules/@ffmpeg/ffmpeg/dist/esm/const.js
var D;
(function(e) {
	e.LOAD = "LOAD", e.EXEC = "EXEC", e.FFPROBE = "FFPROBE", e.WRITE_FILE = "WRITE_FILE", e.READ_FILE = "READ_FILE", e.DELETE_FILE = "DELETE_FILE", e.RENAME = "RENAME", e.CREATE_DIR = "CREATE_DIR", e.LIST_DIR = "LIST_DIR", e.DELETE_DIR = "DELETE_DIR", e.ERROR = "ERROR", e.DOWNLOAD = "DOWNLOAD", e.PROGRESS = "PROGRESS", e.LOG = "LOG", e.MOUNT = "MOUNT", e.UNMOUNT = "UNMOUNT";
})(D ||= {});
// frontend/node_modules/@ffmpeg/ffmpeg/dist/esm/types.js
var O;
(function(e) {
	e.MEMFS = "MEMFS", e.NODEFS = "NODEFS", e.NODERAWFS = "NODERAWFS", e.IDBFS = "IDBFS", e.WORKERFS = "WORKERFS", e.PROXYFS = "PROXYFS";
})(O ||= {});
// frontend/shared/utils.ts
var k = () => !0;
// frontend/node_modules/@gradio/client/dist/browser.js
function A(e) {
	return e.includes(".dev.") ? `https://moon-${e.split(".")[1]}.dev.spaces.huggingface.tech` : e.endsWith(".hf.space") ? "https://huggingface.co" : null;
}
var j = "gradio-console", M = 4096, N = 1e4, P = "[Unserializable]", F = 100, I = 1e3, L = [
	"log",
	"info",
	"warn",
	"error",
	"debug"
], R = "https://huggingface.co", z = /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/;
function B(e, t) {
	return typeof e == "string" ? e === R || z.test(e) ? !0 : typeof t == "string" && t.includes(".dev.") ? e === A(t) : !1 : !1;
}
function V(e, t = {}) {
	try {
		let t = e.parent;
		if (!t || t === e) return null;
	} catch {
		return null;
	}
	let n = G(), r = "", i = null;
	f(t);
	let a = !0, o = !1, s = 0, c = 0, l = !1, u = null, d = [];
	function f(e) {
		!r && typeof e.gradio_version == "string" && (r = e.gradio_version), typeof e.untrack == "function" && (i = e.untrack);
	}
	function p(e) {
		if (!o && a) {
			o = !0;
			try {
				e();
			} catch {} finally {
				o = !1;
			}
		}
	}
	function m(e, t) {
		p(() => {
			let n = Date.now(), r = i ? i(t) : t(), a = {
				seq: ++s,
				ts: n,
				level: e,
				text: K(r.text)
			};
			typeof r.stack == "string" && (a.stack = K(r.stack)), d.push(a), d.length > 100 && (c += d.length - 100, d.splice(0, d.length - 100));
		});
	}
	function h(t) {
		p(() => {
			let i = t?.data;
			if (typeof i != "object" || !i || i.protocol !== "gradio-console" || i.type !== "get") return;
			let a = e.parent;
			if (!a || t.source !== a) return;
			let o = t.origin;
			if (!B(o, e.location.hostname)) return;
			l = !0, u !== null && (clearTimeout(u), u = null), b();
			let s = {
				protocol: j,
				version: 1,
				type: "state",
				session_id: n,
				gradio_version: r,
				dropped: c,
				entries: d.slice()
			};
			(typeof i.id == "string" || typeof i.id == "number") && (s.id = i.id), a.postMessage(s, o);
		});
	}
	function g(e) {
		let t, n, r = "";
		try {
			t = e?.error, n = e?.message, e?.filename && (r = ` (${e.filename}:${e.lineno}:${e.colno})`);
		} catch {}
		m("exception", () => t == null ? { text: (typeof n == "string" && n ? n : "Unknown error") + r } : q([t]));
	}
	function _(e) {
		let t;
		try {
			t = e?.reason;
		} catch {
			t = void 0;
		}
		m("rejection", () => q([t]));
	}
	let v = /* @__PURE__ */ new Map(), y = !1;
	function b() {
		y = !0;
		for (let t of L) if (!v.has(t)) try {
			let n = e.console, r = n[t];
			if (typeof r != "function") continue;
			let i = function(...e) {
				try {
					return r.apply(this, e);
				} finally {
					y && m(t, () => q(e));
				}
			};
			try {
				Object.defineProperty(i, "name", { value: r.name });
			} catch {}
			n[t] = i, v.set(t, {
				wrapped: i,
				original: r
			});
		} catch {}
	}
	function x() {
		y = !1;
		for (let [t, { wrapped: n, original: r }] of v) try {
			e.console[t] === n && (e.console[t] = r, v.delete(t));
		} catch {}
	}
	function S() {
		u !== null || l || !a || (u = setTimeout(() => {
			u = null, l || x();
		}, N));
	}
	b();
	let C = [], w = [
		["message", h],
		["error", g],
		["unhandledrejection", _],
		["load", S]
	];
	for (let [t, n] of w) try {
		e.addEventListener(t, n), C.push(() => e.removeEventListener(t, n));
	} catch {}
	try {
		e.document?.readyState === "complete" && S();
	} catch {}
	return {
		session_id: n,
		configure: f,
		uninstall() {
			a = !1, u !== null && clearTimeout(u), u = null, x();
			for (let e of C) try {
				e();
			} catch {}
		}
	};
}
var H = Symbol.for("gradio.console_forward");
function U(e = {}) {
	try {
		if (typeof window > "u" || typeof window.addEventListener != "function") return null;
		let t = window, n = t[H];
		if (n !== void 0) return n?.configure(e), n;
		let r = V(window, e);
		return t[H] = r, r;
	} catch {
		return null;
	}
}
function W() {
	try {
		if (typeof window > "u" || A(window.location.hostname) === null) return;
		U();
	} catch {}
}
function G() {
	try {
		let e = globalThis.crypto;
		if (e && typeof e.randomUUID == "function") return e.randomUUID();
	} catch {}
	return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
}
function K(e) {
	return e.length > 4096 ? e.slice(0, M) : e;
}
function q(e) {
	let t = [], n, r = !1;
	for (let i of e) {
		if (!r && i instanceof Error) {
			r = !0;
			try {
				typeof i.stack == "string" && (n = i.stack);
			} catch {}
		}
		t.push(J(i));
	}
	let i = { text: K(t.join(" ")) };
	return n !== void 0 && (i.stack = K(n)), i;
}
function J(e) {
	try {
		return typeof e == "string" ? e : e instanceof Error ? `${e.name}: ${e.message}` : Y(e) ?? String(e);
	} catch {
		try {
			return String(e);
		} catch {
			return P;
		}
	}
}
function Y(e) {
	let t = 0;
	return JSON.stringify(e, (e, n) => {
		if (++t > I) return "…";
		if (typeof n != "object" || !n) return n;
		if (ArrayBuffer.isView(n) || n instanceof ArrayBuffer) {
			let e = "length" in n ? n.length : n.byteLength;
			return `[${n.constructor?.name ?? "ArrayBuffer"} length ${e}]`;
		}
		if (Array.isArray(n) && n.length > F) {
			let e = n.slice(0, F);
			return e.push(`…[${n.length - F} more]`), e;
		}
		return n;
	});
}
typeof process < "u" && process.versions && process.versions.node, TransformStream;
var X = "gradio:run-history:";
`${X}`, `${X}`, `${X}`, W();
// frontend/Example.svelte
var Z = y("<div><video></video></div>", 2), Q = y("<div> </div>");
function $(e, y) {
	h(y, !1);
	var T = this && this.__awaiter || function(e, t, n, r) {
		function i(e) {
			return e instanceof n ? e : new n(function(t) {
				t(e);
			});
		}
		return new (n ||= Promise)(function(n, a) {
			function o(e) {
				try {
					c(r.next(e));
				} catch (e) {
					a(e);
				}
			}
			function s(e) {
				try {
					c(r.throw(e));
				} catch (e) {
					a(e);
				}
			}
			function c(e) {
				e.done ? n(e.value) : i(e.value).then(o, s);
			}
			c((r = r.apply(e, t || [])).next());
		});
	};
	let D = S(y, "type", 8), O = S(y, "selected", 8, !1), A = S(y, "value", 8);
	S(y, "loop", 8);
	let j = t();
	function M() {
		return T(this, void 0, void 0, function* () {
			w(j, d(j).muted = !0), w(j, d(j).playsInline = !0), w(j, d(j).controls = !1), d(j).setAttribute("muted", ""), yield d(j).play(), d(j).pause();
		});
	}
	v();
	var N = u(), P = c(N), F = (e) => {
		var t = u(), r = c(t), h = (e) => {
			var t = Z();
			let r;
			var i = E(t), c = n(() => d(j).play.bind(d(j))), u = n(() => d(j).pause.bind(d(j)));
			b(i, (e) => a(j, e), () => d(j)), m(t), C(() => {
				r = s(t, 1, "container svelte-s3apn9", null, r, {
					table: D() === "table",
					gallery: D() === "gallery",
					selected: O()
				}), p(i, "src", (f(A()), o(() => A()?.video.url)));
			}), _("loadeddata", i, M), _("mouseover", i, function(...e) {
				d(c)?.apply(this, e);
			}), _("mouseout", i, function(...e) {
				d(u)?.apply(this, e);
			}), l(e, t);
		}, v = n(() => (f(k), o(k))), y = (e) => {
			var t = Q(), n = i(t, !0);
			C(() => g(n, A())), l(e, t);
		};
		x(r, (e) => {
			d(v) ? e(h) : e(y, -1);
		}), l(e, t);
	};
	x(P, (e) => {
		A() && e(F);
	}), l(e, N), r();
}
export { $ as default };

import { $ as e, A as t, B as n, C as r, Ct as i, D as a, Dt as o, E as s, Et as c, F as l, G as u, H as d, I as f, J as p, K as m, L as h, M as g, O as _, Ot as v, P as y, Q as b, R as x, S, T as C, Tt as w, U as T, W as E, X as D, Y as O, Z as k, _ as A, _t as j, a as M, at as N, b as ee, bt as te, c as P, ct as F, d as I, dt as L, et as R, f as ne, ft as z, g as B, gt as V, h as re, ht as H, i as U, it as ie, j as ae, k as oe, kt as W, l as se, lt as ce, m as G, mt as K, n as le, nt as q, o as ue, ot as de, p as fe, pt as pe, q as J, r as me, rt as he, s as ge, st as Y, t as _e, tt as ve, u as ye, ut as X, v as be, vt as Z, w as xe, wt as Se, x as Ce, xt as Q, y as we, yt as $ } from "./index-client-C0SWm8Ot.js";
// frontend/node_modules/svelte/src/internal/flags/legacy.js
z(), c();
// frontend/node_modules/@gradio/atoms/dist/src/Block.svelte
var Te = m("<svg class=\"resize-handle svelte-1stq1b1\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 10 10\"><line x1=\"1\" y1=\"9\" x2=\"9\" y2=\"1\" stroke=\"gray\" stroke-width=\"0.5\" class=\"svelte-1stq1b1\"></line><line x1=\"5\" y1=\"9\" x2=\"9\" y2=\"5\" stroke=\"gray\" stroke-width=\"0.5\" class=\"svelte-1stq1b1\"></line></svg>"), Ee = u("<!> <!>", 1), De = u("<div class=\"placeholder svelte-1stq1b1\"></div>");
function Oe(e, t) {
	Se(t, !0);
	let n = M(t, "height", 3, void 0), r = M(t, "min_height", 3, void 0), a = M(t, "max_height", 3, void 0), o = M(t, "width", 3, void 0), s = M(t, "elem_id", 3, ""), c = M(t, "elem_classes", 19, () => []), l = M(t, "variant", 3, "solid"), u = M(t, "border_mode", 3, "base"), d = M(t, "padding", 3, !0), f = M(t, "type", 3, "normal"), p = M(t, "test_id", 3, void 0), m = M(t, "explicit_call", 3, !1), h = M(t, "container", 3, !0), g = M(t, "visible", 3, !0), v = M(t, "allow_overflow", 3, !0), S = M(t, "overflow_behavior", 3, "auto"), w = M(t, "scale", 3, null), D = M(t, "min_width", 3, 0), k = M(t, "flex", 3, !1), A = M(t, "resizable", 3, !1), j = M(t, "rtl", 3, !1), N = M(t, "fullscreen", 15, !1), te = M(t, "label", 3, void 0), P = N(), I = $(void 0), R = Q(() => f() === "fieldset" ? "fieldset" : "div"), ne = Q(() => g() ? k() : !1), z = $(0), B = $(0), V = $(null), H = null, U = null, ie = null;
	function ae(e) {
		N() && e.key === "Escape" && N(!1);
	}
	function oe(e) {
		let t = e.getRootNode();
		return e.closest(".gradio-container") ?? (t instanceof ShadowRoot ? t : document.body);
	}
	function se(e) {
		let t = document.createElement("div");
		t.style.cssText = "position: fixed; top: 0; left: 0; width: 100%; height: 100%; visibility: hidden; pointer-events: none;", e.appendChild(t);
		let n = t.getBoundingClientRect();
		return t.remove(), n;
	}
	function ce(e, t) {
		let n = e.parentNode;
		if (!n || n === t) return !1;
		let r = se(n), i = se(t);
		return Math.abs(r.top - i.top) > 1 || Math.abs(r.left - i.left) > 1 || Math.abs(r.width - i.width) > 1 || Math.abs(r.height - i.height) > 1;
	}
	function G(e, t) {
		e.parentNode && e.parentNode !== t && (H = e.parentNode, ie = e, U = document.createComment("fullscreen block"), H.insertBefore(U, e), t.appendChild(e));
	}
	function le() {
		if (!H || !ie) return;
		let e = U && U.parentNode === H ? U : null;
		H.insertBefore(ie, e), e?.remove(), H = null, U = null, ie = null;
	}
	F(() => {
		let e = b(I);
		if (N() !== P && e) {
			if (P = N(), N()) {
				Z(V, e.getBoundingClientRect(), !0), Z(z, e.offsetHeight, !0), Z(B, e.offsetWidth, !0);
				let t = oe(e);
				ce(e, t) && G(e, t), window.addEventListener("keydown", ae);
			} else le(), Z(V, null), window.removeEventListener("keydown", ae);
		}
	}), F(() => () => {
		window.removeEventListener("keydown", ae), le();
	});
	let q = (e) => {
		if (e !== void 0) {
			if (typeof e == "number") return e + "px";
			if (typeof e == "string") return e;
		}
	}, ue = (e) => {
		let t = b(I);
		if (!t) return;
		let n = e.clientY, r = (e) => {
			let r = e.clientY - n;
			n = e.clientY, t.style.height = `${t.offsetHeight + r}px`;
		}, i = () => {
			window.removeEventListener("mousemove", r), window.removeEventListener("mouseup", i);
		};
		window.addEventListener("mousemove", r), window.addEventListener("mouseup", i);
	};
	var de = E(), fe = L(de), pe = (e) => {
		var i = Ee(), f = L(i);
		_(f, () => b(R), !1, (e, i) => {
			re(e, (e) => Z(I, e, !0), () => b(I)), Ce(e, (e, t, n, r, i) => ({
				"data-testid": p(),
				id: s(),
				class: `block ${e ?? ""}`,
				dir: j() ? "rtl" : "ltr",
				"aria-label": te(),
				style: "",
				[we]: {
					hidden: g() === "hidden",
					padded: d(),
					flex: b(ne),
					border_focus: u() === "focus",
					border_contrast: u() === "contrast",
					"hide-container": !m() && !h(),
					fullscreen: N(),
					animating: N() && b(V) !== null,
					"auto-margin": w() === null
				},
				[ee]: {
					height: t,
					"min-height": n,
					"max-height": r,
					"--start-top": b(V) ? `${b(V).top}px` : "0px",
					"--start-left": b(V) ? `${b(V).left}px` : "0px",
					"--start-width": b(V) ? `${b(V).width}px` : "0px",
					"--start-height": b(V) ? `${b(V).height}px` : "0px",
					width: i,
					"border-style": l(),
					overflow: v() ? S() : "hidden",
					"flex-grow": w(),
					"min-width": `calc(min(${D()}px, 100%))`
				}
			}), [
				() => c()?.join(" ") || "",
				() => N() ? void 0 : q(n()),
				() => N() ? void 0 : q(r()),
				() => N() ? void 0 : q(a()),
				() => N() ? void 0 : typeof o() == "number" ? `calc(min(${o()}px, 100%))` : q(o())
			], void 0, void 0, "svelte-1stq1b1");
			var f = Ee(), _ = L(f);
			y(_, () => t.children ?? W);
			var C = K(_, 2), E = (e) => {
				var t = Te();
				O("mousedown", t, ue), T(e, t);
			};
			x(C, (e) => {
				A() && e(E);
			}), T(i, f);
		});
		var E = K(f, 2), k = (e) => {
			var t = De();
			let n;
			Y(() => n = C(t, "", n, {
				height: b(z) + "px",
				width: b(B) + "px"
			})), T(e, t);
		};
		x(E, (e) => {
			N() && e(k);
		}), T(e, i);
	};
	x(fe, (e) => {
		(g() === !0 || g() === "hidden") && e(pe);
	}), T(e, de), i();
}
p(["mousedown"]);
// frontend/node_modules/@gradio/atoms/dist/src/inline-markdown.js
var ke = /`([^`]+)`/g, Ae = /\[([^\]]+)\]\(([^)]+)\)/g, je = /\*\*(.+?)\*\*/g, Me = /__(.+?)__/g, Ne = /\*(.+?)\*/g, Pe = /(?<!\w)_(.+?)_(?!\w)/g, Fe = /^\w+:/;
function Ie(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Le(e, t, n) {
	let r = n.trim();
	return Fe.test(r) ? /^https?:/i.test(r) ? `<a href="${r}" target="_blank" rel="noopener noreferrer">${t}</a>` : t : `<a href="${r}" target="_blank" rel="noopener noreferrer">${t}</a>`;
}
function Re(e) {
	let t = Ie(e);
	return t = t.replace(ke, "<code>$1</code>"), t = t.replace(Ae, Le), t = t.replace(je, "<strong>$1</strong>"), t = t.replace(Me, "<strong>$1</strong>"), t = t.replace(Ne, "<em>$1</em>"), t = t.replace(Pe, "<em>$1</em>"), t = t.replace(/\n/g, "<br>"), t;
}
// frontend/node_modules/@gradio/atoms/dist/src/Info.svelte
var ze = u("<div class=\"info-text svelte-1i9kj8o\"></div>");
function Be(e, t) {
	Se(t, !0);
	var n = ze();
	l(n, () => Re(t.info), !0), v(n), T(e, n), i();
}
// frontend/node_modules/@gradio/atoms/dist/src/BlockTitle.svelte
var Ve = u("<span data-testid=\"block-info\"><!></span> <!>", 1);
function He(e, t) {
	let n = M(t, "show_label", 3, !0), i = M(t, "info", 3, void 0), a = M(t, "rtl", 3, !1);
	var o = Ve(), c = L(o);
	let l;
	var u = X(c);
	y(u, () => t.children ?? W), v(c);
	var d = K(c, 2), f = (e) => {
		Be(e, { get info() {
			return i();
		} });
	};
	x(d, (e) => {
		i() && e(f);
	}), Y(() => {
		r(c, "dir", a() ? "rtl" : "ltr"), l = s(c, 1, "svelte-1ho2byj", null, l, {
			hide: !n(),
			"has-info": i() != null,
			"sr-only": !n()
		}), c.dir = c.dir;
	}), T(e, o);
}
// frontend/node_modules/@gradio/atoms/dist/src/BlockLabel.svelte
var Ue = u("<label data-testid=\"block-label\"><span class=\"svelte-1fzogyz\"><!></span> </label>");
function We(e, t) {
	let i = M(t, "label", 3, null), a = M(t, "show_label", 3, !0), o = M(t, "disable", 3, !1), c = M(t, "float", 3, !0), l = M(t, "rtl", 3, !1);
	var u = Ue();
	let d;
	var f = X(u), p = X(f);
	g(p, () => t.Icon, (e, t) => {
		t(e, {});
	}), v(f);
	var m = K(f);
	v(u), Y(() => {
		r(u, "dir", l() ? "rtl" : "ltr"), d = s(u, 1, "svelte-1fzogyz", null, d, {
			hide: !a(),
			"sr-only": !a(),
			float: c(),
			"hide-label": o()
		}), n(m, ` ${i() ?? ""}`), u.dir = u.dir;
	}), T(e, u);
}
// frontend/node_modules/@gradio/atoms/dist/src/IconButton.svelte
var Ge = u("<span class=\"svelte-vvirtv\"> </span>"), Ke = u("<button><!> <div><!> <!></div></button>");
function qe(e, t) {
	let i = M(t, "label", 3, ""), a = M(t, "show_label", 3, !1), o = M(t, "pending", 3, !1), c = M(t, "size", 3, "small"), l = M(t, "padded", 3, !0), u = M(t, "highlight", 3, !1), d = M(t, "disabled", 3, !1), f = M(t, "hasPopup", 3, !1), p = M(t, "color", 3, "var(--block-label-text-color)"), m = M(t, "transparent", 3, !1), h = M(t, "background", 3, "var(--block-background-fill)"), _ = M(t, "border", 3, "transparent"), S = Q(() => u() ? "var(--color-accent)" : p());
	var w = Ke();
	let D, k;
	var A = X(w), j = (e) => {
		var t = Ge(), r = pe(t, !0);
		Y(() => n(r, i())), T(e, t);
	};
	x(A, (e) => {
		a() && e(j);
	});
	var N = K(A, 2);
	let ee;
	var te = X(N);
	g(te, () => t.Icon, (e, t) => {
		t(e, {});
	});
	var P = K(te, 2), F = (e) => {
		var n = E(), r = L(n);
		y(r, () => t.children), T(e, n);
	};
	x(P, (e) => {
		t.children && e(F);
	}), v(N), v(w), Y(() => {
		D = s(w, 1, "icon-button svelte-vvirtv", null, D, {
			pending: o(),
			padded: l(),
			highlight: u(),
			transparent: m()
		}), w.disabled = d(), r(w, "aria-label", i()), r(w, "aria-haspopup", f()), r(w, "title", i()), k = C(w, "", k, {
			"--border-color": _(),
			color: !d() && b(S) ? b(S) : "var(--block-label-text-color)",
			"--bg-color": d() ? "auto" : h()
		}), ee = s(N, 1, "svelte-vvirtv", null, ee, {
			"x-small": c() === "x-small",
			small: c() === "small",
			large: c() === "large",
			medium: c() === "medium"
		});
	}), O("click", w, function(...e) {
		t.onclick?.apply(this, e);
	}), T(e, w);
}
p(["click"]);
// frontend/node_modules/@gradio/atoms/dist/src/Empty.svelte
var Je = u("<div aria-label=\"Empty value\"><div class=\"icon svelte-1xcwp1t\"><!></div></div>");
function Ye(e, t) {
	let n = M(t, "size", 3, "small"), r = M(t, "unpadded_box", 3, !1), i = $(void 0), a = Q(() => o(b(i)));
	function o(e) {
		if (!e) return !1;
		let { height: t } = e.getBoundingClientRect(), { height: n } = e.parentElement?.getBoundingClientRect() || { height: t };
		return t > n + 2;
	}
	var c = Je();
	let l;
	var u = X(c), d = X(u);
	y(d, () => t.children ?? W), v(u), v(c), re(c, (e) => Z(i, e), () => b(i)), Y(() => l = s(c, 1, "empty svelte-1xcwp1t", null, l, {
		small: n() === "small",
		large: n() === "large",
		unpadded_box: r(),
		small_parent: b(a)
	})), T(e, c);
}
// frontend/node_modules/@gradio/icons/dist/src/Check.svelte
var Xe = m("<svg width=\"100%\" height=\"100%\" stroke-width=\"1.5\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" color=\"currentColor\"><path d=\"M5 13L9 17L19 7\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>");
function Ze(e) {
	var t = Xe();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/Circle.svelte
var Qe = m("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"feather feather-circle\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle></svg>");
function $e(e) {
	var t = Qe();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/Clear.svelte
var et = m("<svg width=\"100%\" height=\"100%\" viewBox=\"0 0 24 24\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" xml:space=\"preserve\" stroke=\"currentColor\" style=\"fill-rule:evenodd;clip-rule:evenodd;stroke-linecap:round;stroke-linejoin:round;\"><g transform=\"matrix(1.14096,-0.140958,-0.140958,1.14096,-0.0559523,0.0559523)\"><path d=\"M18,6L6.087,17.913\" style=\"fill:none;fill-rule:nonzero;stroke-width:2px;\"></path></g><path d=\"M4.364,4.364L19.636,19.636\" style=\"fill:none;fill-rule:nonzero;stroke-width:2px;\"></path></svg>");
function tt(e) {
	var t = et();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/Copy.svelte
var nt = m("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 33 33\" color=\"currentColor\" aria-hidden=\"true\" width=\"100%\" height=\"100%\"><path fill=\"currentColor\" d=\"M28 10v18H10V10h18m0-2H10a2 2 0 0 0-2 2v18a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2Z\"></path><path fill=\"currentColor\" d=\"M4 18H2V4a2 2 0 0 1 2-2h14v2H4Z\"></path></svg>");
function rt(e) {
	var t = nt();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/DropdownArrow.svelte
var it = m("<svg class=\"dropdown-arrow svelte-gtiaeq\" xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" viewBox=\"0 0 18 18\"><path d=\"M5 8l4 4 4-4z\"></path></svg>");
function at(e) {
	var t = it();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/ImagePaste.svelte
var ot = m("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" viewBox=\"0 0 256 256\"><path fill=\"currentColor\" d=\"M200 32h-36.26a47.92 47.92 0 0 0-71.48 0H56a16 16 0 0 0-16 16v168a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16m-72 0a32 32 0 0 1 32 32H96a32 32 0 0 1 32-32m72 184H56V48h26.75A47.9 47.9 0 0 0 80 64v8a8 8 0 0 0 8 8h80a8 8 0 0 0 8-8v-8a47.9 47.9 0 0 0-2.75-16H200Z\"></path></svg>");
function st(e) {
	var t = ot();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/Microphone.svelte
var ct = m("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"feather feather-mic\"><path d=\"M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z\"></path><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"></path><line x1=\"12\" y1=\"19\" x2=\"12\" y2=\"23\"></line><line x1=\"8\" y1=\"23\" x2=\"16\" y2=\"23\"></line></svg>");
function lt(e) {
	var t = ct();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/Music.svelte
var ut = m("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"feather feather-music\"><path d=\"M9 18V5l12-2v13\"></path><circle cx=\"6\" cy=\"18\" r=\"3\"></circle><circle cx=\"18\" cy=\"16\" r=\"3\"></circle></svg>");
function dt(e) {
	var t = ut();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/Send.svelte
var ft = m("<svg viewBox=\"0 0 22 24\" width=\"100%\" height=\"100%\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g id=\"SVGRepo_bgCarrier\" stroke-width=\"0\"></g><g id=\"SVGRepo_tracerCarrier\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></g><g id=\"SVGRepo_iconCarrier\"><path d=\"M19.1168 12.1484C19.474 12.3581 19.9336 12.2384 20.1432 11.8811C20.3528 11.5238 20.2331 11.0643 19.8758 10.8547L19.1168 12.1484ZM6.94331 4.13656L6.55624 4.77902L6.56378 4.78344L6.94331 4.13656ZM5.92408 4.1598L5.50816 3.5357L5.50816 3.5357L5.92408 4.1598ZM5.51031 5.09156L4.76841 5.20151C4.77575 5.25101 4.78802 5.29965 4.80505 5.34671L5.51031 5.09156ZM7.12405 11.7567C7.26496 12.1462 7.69495 12.3477 8.08446 12.2068C8.47397 12.0659 8.67549 11.6359 8.53458 11.2464L7.12405 11.7567ZM19.8758 12.1484C20.2331 11.9388 20.3528 11.4793 20.1432 11.122C19.9336 10.7648 19.474 10.6451 19.1168 10.8547L19.8758 12.1484ZM6.94331 18.8666L6.56375 18.2196L6.55627 18.2241L6.94331 18.8666ZM5.92408 18.8433L5.50815 19.4674H5.50815L5.92408 18.8433ZM5.51031 17.9116L4.80505 17.6564C4.78802 17.7035 4.77575 17.7521 4.76841 17.8016L5.51031 17.9116ZM8.53458 11.7567C8.67549 11.3672 8.47397 10.9372 8.08446 10.7963C7.69495 10.6554 7.26496 10.8569 7.12405 11.2464L8.53458 11.7567ZM19.4963 12.2516C19.9105 12.2516 20.2463 11.9158 20.2463 11.5016C20.2463 11.0873 19.9105 10.7516 19.4963 10.7516V12.2516ZM7.82931 10.7516C7.4151 10.7516 7.07931 11.0873 7.07931 11.5016C7.07931 11.9158 7.4151 12.2516 7.82931 12.2516V10.7516ZM19.8758 10.8547L7.32284 3.48968L6.56378 4.78344L19.1168 12.1484L19.8758 10.8547ZM7.33035 3.49414C6.76609 3.15419 6.05633 3.17038 5.50816 3.5357L6.34 4.78391C6.40506 4.74055 6.4893 4.73863 6.55627 4.77898L7.33035 3.49414ZM5.50816 3.5357C4.95998 3.90102 4.67184 4.54987 4.76841 5.20151L6.25221 4.98161C6.24075 4.90427 6.27494 4.82727 6.34 4.78391L5.50816 3.5357ZM4.80505 5.34671L7.12405 11.7567L8.53458 11.2464L6.21558 4.83641L4.80505 5.34671ZM19.1168 10.8547L6.56378 18.2197L7.32284 19.5134L19.8758 12.1484L19.1168 10.8547ZM6.55627 18.2241C6.4893 18.2645 6.40506 18.2626 6.34 18.2192L5.50815 19.4674C6.05633 19.8327 6.76609 19.8489 7.33035 19.509L6.55627 18.2241ZM6.34 18.2192C6.27494 18.1759 6.24075 18.0988 6.25221 18.0215L4.76841 17.8016C4.67184 18.4532 4.95998 19.1021 5.50815 19.4674L6.34 18.2192ZM6.21558 18.1667L8.53458 11.7567L7.12405 11.2464L4.80505 17.6564L6.21558 18.1667ZM19.4963 10.7516H7.82931V12.2516H19.4963V10.7516Z\" fill=\"currentColor\"></path></g></svg>");
function pt(e) {
	var t = ft();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/Square.svelte
var mt = m("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" viewBox=\"0 0 24 24\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"feather feather-square\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" ry=\"2\"></rect></svg>");
function ht(e, t) {
	let n = M(t, "fill", 8, "currentColor"), i = M(t, "stroke_width", 8, 1.5);
	var a = mt();
	Y(() => {
		r(a, "fill", n()), r(a, "stroke-width", `${i()}`);
	}), T(e, a);
}
// frontend/node_modules/@gradio/icons/dist/src/Upload.svelte
var gt = m("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"90%\" height=\"90%\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"feather feather-upload\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path><polyline points=\"17 8 12 3 7 8\"></polyline><line x1=\"12\" y1=\"3\" x2=\"12\" y2=\"15\"></line></svg>");
function _t(e) {
	var t = gt();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/Video.svelte
var vt = m("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"feather feather-video\"><polygon points=\"23 7 16 12 23 17 23 7\"></polygon><rect x=\"1\" y=\"5\" width=\"15\" height=\"14\" rx=\"2\" ry=\"2\"></rect></svg>");
function yt(e) {
	var t = vt();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/VolumeHigh.svelte
var bt = m("<svg width=\"100%\" height=\"100%\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" fill=\"none\" stroke=\"currentColor\" xmlns=\"http://www.w3.org/2000/svg\" color=\"currentColor\"><title>High volume</title><path d=\"M1 13.8571V10.1429C1 9.03829 1.89543 8.14286 3 8.14286H5.9C6.09569 8.14286 6.28708 8.08544 6.45046 7.97772L12.4495 4.02228C13.1144 3.5839 14 4.06075 14 4.85714V19.1429C14 19.9392 13.1144 20.4161 12.4495 19.9777L6.45046 16.0223C6.28708 15.9146 6.09569 15.8571 5.9 15.8571H3C1.89543 15.8571 1 14.9617 1 13.8571Z\" stroke-width=\"1.5\"></path><path d=\"M17.5 7.5C17.5 7.5 19 9 19 11.5C19 14 17.5 15.5 17.5 15.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><path d=\"M20.5 4.5C20.5 4.5 23 7 23 11.5C23 16 20.5 18.5 20.5 18.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>");
function xt(e) {
	var t = bt();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/VolumeMuted.svelte
var St = m("<svg width=\"100%\" height=\"100%\" viewBox=\"0 0 24 24\" stroke-width=\"1.5\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" stroke=\"currentColor\" color=\"currentColor\"><title>Muted volume</title><g clip-path=\"url(#clip0_3173_16686)\"><path d=\"M18 14L20.0005 12M22 10L20.0005 12M20.0005 12L18 10M20.0005 12L22 14\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><path d=\"M2 13.8571V10.1429C2 9.03829 2.89543 8.14286 4 8.14286H6.9C7.09569 8.14286 7.28708 8.08544 7.45046 7.97772L13.4495 4.02228C14.1144 3.5839 15 4.06075 15 4.85714V19.1429C15 19.9392 14.1144 20.4161 13.4495 19.9777L7.45046 16.0223C7.28708 15.9146 7.09569 15.8571 6.9 15.8571H4C2.89543 15.8571 2 14.9617 2 13.8571Z\" stroke-width=\"1.5\"></path></g><defs><clipPath id=\"clip0_3173_16686\"><rect width=\"24\" height=\"24\" fill=\"white\"></rect></clipPath></defs></svg>");
function Ct(e) {
	var t = St();
	T(e, t);
}
// frontend/node_modules/@gradio/icons/dist/src/Spinner.svelte
var wt = m("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" viewBox=\"0 0 50 50\" class=\"svelte-3g80w1\"><circle cx=\"25\" cy=\"25\" r=\"20\" fill=\"none\" stroke-width=\"3.0\" stroke-linecap=\"round\" stroke-dasharray=\"94.2477796076938 94.2477796076938\" stroke-dashoffset=\"0\" class=\"svelte-3g80w1\"><animateTransform attributeName=\"transform\" type=\"rotate\" from=\"0 25 25\" to=\"360 25 25\" repeatCount=\"indefinite\" class=\"svelte-3g80w1\"></animateTransform></circle></svg>");
function Tt(e) {
	var t = wt();
	T(e, t);
}
// frontend/node_modules/@gradio/theme/dist/src/colors.js
var Et = [
	{
		color: "red",
		primary: 600,
		secondary: 100
	},
	{
		color: "green",
		primary: 600,
		secondary: 100
	},
	{
		color: "blue",
		primary: 600,
		secondary: 100
	},
	{
		color: "yellow",
		primary: 500,
		secondary: 100
	},
	{
		color: "purple",
		primary: 600,
		secondary: 100
	},
	{
		color: "teal",
		primary: 600,
		secondary: 100
	},
	{
		color: "orange",
		primary: 600,
		secondary: 100
	},
	{
		color: "cyan",
		primary: 600,
		secondary: 100
	},
	{
		color: "lime",
		primary: 500,
		secondary: 100
	},
	{
		color: "pink",
		primary: 600,
		secondary: 100
	}
], Dt = {
	inherit: "inherit",
	current: "currentColor",
	transparent: "transparent",
	black: "#000",
	white: "#fff",
	slate: {
		50: "#f8fafc",
		100: "#f1f5f9",
		200: "#e2e8f0",
		300: "#cbd5e1",
		400: "#94a3b8",
		500: "#64748b",
		600: "#475569",
		700: "#334155",
		800: "#1e293b",
		900: "#0f172a",
		950: "#020617"
	},
	gray: {
		50: "#f9fafb",
		100: "#f3f4f6",
		200: "#e5e7eb",
		300: "#d1d5db",
		400: "#9ca3af",
		500: "#6b7280",
		600: "#4b5563",
		700: "#374151",
		800: "#1f2937",
		900: "#111827",
		950: "#030712"
	},
	zinc: {
		50: "#fafafa",
		100: "#f4f4f5",
		200: "#e4e4e7",
		300: "#d4d4d8",
		400: "#a1a1aa",
		500: "#71717a",
		600: "#52525b",
		700: "#3f3f46",
		800: "#27272a",
		900: "#18181b",
		950: "#09090b"
	},
	neutral: {
		50: "#fafafa",
		100: "#f5f5f5",
		200: "#e5e5e5",
		300: "#d4d4d4",
		400: "#a3a3a3",
		500: "#737373",
		600: "#525252",
		700: "#404040",
		800: "#262626",
		900: "#171717",
		950: "#0a0a0a"
	},
	stone: {
		50: "#fafaf9",
		100: "#f5f5f4",
		200: "#e7e5e4",
		300: "#d6d3d1",
		400: "#a8a29e",
		500: "#78716c",
		600: "#57534e",
		700: "#44403c",
		800: "#292524",
		900: "#1c1917",
		950: "#0c0a09"
	},
	red: {
		50: "#fef2f2",
		100: "#fee2e2",
		200: "#fecaca",
		300: "#fca5a5",
		400: "#f87171",
		500: "#ef4444",
		600: "#dc2626",
		700: "#b91c1c",
		800: "#991b1b",
		900: "#7f1d1d",
		950: "#450a0a"
	},
	orange: {
		50: "#fff7ed",
		100: "#ffedd5",
		200: "#fed7aa",
		300: "#fdba74",
		400: "#fb923c",
		500: "#f97316",
		600: "#ea580c",
		700: "#c2410c",
		800: "#9a3412",
		900: "#7c2d12",
		950: "#431407"
	},
	amber: {
		50: "#fffbeb",
		100: "#fef3c7",
		200: "#fde68a",
		300: "#fcd34d",
		400: "#fbbf24",
		500: "#f59e0b",
		600: "#d97706",
		700: "#b45309",
		800: "#92400e",
		900: "#78350f",
		950: "#451a03"
	},
	yellow: {
		50: "#fefce8",
		100: "#fef9c3",
		200: "#fef08a",
		300: "#fde047",
		400: "#facc15",
		500: "#eab308",
		600: "#ca8a04",
		700: "#a16207",
		800: "#854d0e",
		900: "#713f12",
		950: "#422006"
	},
	lime: {
		50: "#f7fee7",
		100: "#ecfccb",
		200: "#d9f99d",
		300: "#bef264",
		400: "#a3e635",
		500: "#84cc16",
		600: "#65a30d",
		700: "#4d7c0f",
		800: "#3f6212",
		900: "#365314",
		950: "#1a2e05"
	},
	green: {
		50: "#f0fdf4",
		100: "#dcfce7",
		200: "#bbf7d0",
		300: "#86efac",
		400: "#4ade80",
		500: "#22c55e",
		600: "#16a34a",
		700: "#15803d",
		800: "#166534",
		900: "#14532d",
		950: "#052e16"
	},
	emerald: {
		50: "#ecfdf5",
		100: "#d1fae5",
		200: "#a7f3d0",
		300: "#6ee7b7",
		400: "#34d399",
		500: "#10b981",
		600: "#059669",
		700: "#047857",
		800: "#065f46",
		900: "#064e3b",
		950: "#022c22"
	},
	teal: {
		50: "#f0fdfa",
		100: "#ccfbf1",
		200: "#99f6e4",
		300: "#5eead4",
		400: "#2dd4bf",
		500: "#14b8a6",
		600: "#0d9488",
		700: "#0f766e",
		800: "#115e59",
		900: "#134e4a",
		950: "#042f2e"
	},
	cyan: {
		50: "#ecfeff",
		100: "#cffafe",
		200: "#a5f3fc",
		300: "#67e8f9",
		400: "#22d3ee",
		500: "#06b6d4",
		600: "#0891b2",
		700: "#0e7490",
		800: "#155e75",
		900: "#164e63",
		950: "#083344"
	},
	sky: {
		50: "#f0f9ff",
		100: "#e0f2fe",
		200: "#bae6fd",
		300: "#7dd3fc",
		400: "#38bdf8",
		500: "#0ea5e9",
		600: "#0284c7",
		700: "#0369a1",
		800: "#075985",
		900: "#0c4a6e",
		950: "#082f49"
	},
	blue: {
		50: "#eff6ff",
		100: "#dbeafe",
		200: "#bfdbfe",
		300: "#93c5fd",
		400: "#60a5fa",
		500: "#3b82f6",
		600: "#2563eb",
		700: "#1d4ed8",
		800: "#1e40af",
		900: "#1e3a8a",
		950: "#172554"
	},
	indigo: {
		50: "#eef2ff",
		100: "#e0e7ff",
		200: "#c7d2fe",
		300: "#a5b4fc",
		400: "#818cf8",
		500: "#6366f1",
		600: "#4f46e5",
		700: "#4338ca",
		800: "#3730a3",
		900: "#312e81",
		950: "#1e1b4b"
	},
	violet: {
		50: "#f5f3ff",
		100: "#ede9fe",
		200: "#ddd6fe",
		300: "#c4b5fd",
		400: "#a78bfa",
		500: "#8b5cf6",
		600: "#7c3aed",
		700: "#6d28d9",
		800: "#5b21b6",
		900: "#4c1d95",
		950: "#2e1065"
	},
	purple: {
		50: "#faf5ff",
		100: "#f3e8ff",
		200: "#e9d5ff",
		300: "#d8b4fe",
		400: "#c084fc",
		500: "#a855f7",
		600: "#9333ea",
		700: "#7e22ce",
		800: "#6b21a8",
		900: "#581c87",
		950: "#3b0764"
	},
	fuchsia: {
		50: "#fdf4ff",
		100: "#fae8ff",
		200: "#f5d0fe",
		300: "#f0abfc",
		400: "#e879f9",
		500: "#d946ef",
		600: "#c026d3",
		700: "#a21caf",
		800: "#86198f",
		900: "#701a75",
		950: "#4a044e"
	},
	pink: {
		50: "#fdf2f8",
		100: "#fce7f3",
		200: "#fbcfe8",
		300: "#f9a8d4",
		400: "#f472b6",
		500: "#ec4899",
		600: "#db2777",
		700: "#be185d",
		800: "#9d174d",
		900: "#831843",
		950: "#500724"
	},
	rose: {
		50: "#fff1f2",
		100: "#ffe4e6",
		200: "#fecdd3",
		300: "#fda4af",
		400: "#fb7185",
		500: "#f43f5e",
		600: "#e11d48",
		700: "#be123c",
		800: "#9f1239",
		900: "#881337",
		950: "#4c0519"
	}
};
Et.reduce((e, { color: t, primary: n, secondary: r }) => ({
	...e,
	[t]: {
		primary: Dt[t][n],
		secondary: Dt[t][r]
	}
}), {});
// frontend/node_modules/svelte/src/store/index-client.js
function Ot(e) {
	let t, n = d((n) => {
		let r = !1, i = e.subscribe((e) => {
			t = e, r && n();
		});
		return r = !0, i;
	});
	function r() {
		return ie() ? (n(), t) : ye(e);
	}
	return "set" in e ? {
		get current() {
			return r();
		},
		set current(t) {
			e.set(t);
		}
	} : { get current() {
		return r();
	} };
}
var kt = [
	"label",
	"info",
	"placeholder",
	"description",
	"title",
	"value"
], At = /* @__PURE__ */ "elem_id.elem_classes.visible.interactive.server_fns.server.id.target.theme_mode.version.root.autoscroll.max_file_size.formatter.client.load_component.scale.min_width.theme.padding.loading_status.label.show_label.validation_error.show_progress.api_prefix.container.attached_events.register_component.unregister_component.dispatcher".split(".");
function jt(e) {
	return typeof e == "string" && e.includes("__i18n__");
}
var Mt = class {
	load_component;
	#e = $(H({}));
	get shared() {
		return b(this.#e);
	}
	set shared(e) {
		Z(this.#e, e, !0);
	}
	#t = $(H({}));
	get props() {
		return b(this.#t);
	}
	set props(e) {
		Z(this.#t, e, !0);
	}
	#n = $((e) => e);
	get i18n() {
		return b(this.#n);
	}
	set i18n(e) {
		Z(this.#n, e, !0);
	}
	i18n_store;
	_i18n_from_store;
	translatable_props = {};
	dispatcher;
	last_update = null;
	shared_props = At;
	mounted = !1;
	old_value;
	register_component;
	unregister_component;
	set_data_callback;
	get_data_callback;
	registered_id = null;
	last_shared_props;
	last_props;
	constructor(e, t) {
		for (let t in e.shared_props) this.shared[t] = e.shared_props[t];
		for (let t in e.props) t !== "i18n_store" && (this.props[t] = e.props[t]);
		if (t) for (let e in t) this.props[e] === void 0 && (this.props[e] = t[e]);
		this.i18n = this.props.i18n ?? ((e) => e), this.i18n_store = e.props.i18n_store, this._i18n_from_store = this.i18n_store ? Ot(this.i18n_store) : void 0;
		for (let t of kt) this.shared[t] = this._translate_and_store("shared", t, e.shared_props[t]), this.props[t] = this._translate_and_store("props", t, e.props[t]);
		this.load_component = this.shared.load_component, this.register_component = this.shared.register_component || (() => {}), this.unregister_component = this.shared.unregister_component || (() => {}), this.dispatcher = this.shared.dispatcher || (() => {}), this.set_data_callback = this.set_data.bind(this), this.get_data_callback = this.get_data.bind(this), this.register_component(this.shared.id, this.set_data_callback, this.get_data_callback), this.registered_id = this.shared.id, this.last_shared_props = e.shared_props, this.last_props = e.props, F(() => {
			let t = e.shared_props.id;
			if (this.last_shared_props !== e.shared_props) {
				for (let t in e.shared_props) {
					let n = e.shared_props[t];
					n !== void 0 && (this._is_i18n_managed(`shared.${t}`, n) || (this.shared[t] = n));
				}
				this.last_shared_props = e.shared_props;
			}
			if (this.last_props !== e.props) {
				for (let t in e.props) {
					if (t === "i18n_store") continue;
					let n = e.props[t];
					n !== void 0 && (this._is_i18n_managed(`props.${t}`, n) || (this.props[t] = n));
				}
				this.last_props = e.props;
			}
			this.registered_id !== null && this.registered_id !== t && this.unregister_component(this.registered_id, this.set_data_callback), this.register_component(t, this.set_data_callback, this.get_data_callback), this.registered_id = t, R(() => {
				this.shared.id = t;
			});
		}), F(() => () => {
			this.registered_id !== null && this.unregister_component(this.registered_id, this.set_data_callback);
		}), F(() => {
			if (this.i18n_store) return this.i18n_store.subscribe(() => {
				for (let [e, t] of Object.entries(this.translatable_props)) {
					let [n, r] = e.split("."), i = this.i18n(t);
					n === "shared" ? this.shared[r] = i : this.props[r] = i;
				}
			});
		});
	}
	_is_i18n_managed(e, t) {
		let n = this.translatable_props[e];
		return n ? t === n || (delete this.translatable_props[e], !1) : !1;
	}
	_translate_and_store(e, t, n) {
		if (typeof n != "string") return n;
		let r = this.i18n(n);
		return r !== n && (this.translatable_props[`${e}.${t}`] = n), r;
	}
	live_i18n = (e) => (this._i18n_from_store?.current, this.i18n(e));
	dispatch(e, t) {
		this.dispatcher(this.shared.id, e, t);
	}
	async get_data() {
		return w(this.props);
	}
	update(e) {
		this.set_data(e);
	}
	set_data(e) {
		for (let t in e) {
			let n = e[t], r = jt(n) ? this._translate_and_store(this.shared_props.includes(t) ? "shared" : "props", t, n) : n;
			if (this.shared_props.includes(t)) {
				let e = t;
				this.shared[e] = r;
			} else this.props[t] = r;
		}
	}
	watch_for_change() {
		F(() => {
			this.mounted ||= (this.old_value = this.props.value, !0), this.old_value != this.props.value && (this.old_value = this.props.value, this.dispatch("change"));
		});
	}
}, Nt = /^(#\s*)(.+)$/m;
function Pt(e) {
	let t = e.trim(), n = t.match(Nt);
	if (!n) return [!1, t || !1];
	let [r, , i] = n, a = i.trim();
	if (t === r) return [a, !1];
	let o = n.index === void 0 ? 0 : n.index + r.length;
	return [a, t.substring(o).trim() || !1];
}
// frontend/node_modules/@gradio/atoms/dist/src/UploadText.svelte
var Ft = u("<h2 class=\"svelte-cmuu9m\"> </h2>"), It = u("<p class=\"svelte-cmuu9m\"> </p>"), Lt = u("<!> <!>", 1), Rt = u("<span class=\"or svelte-cmuu9m\"> </span> ", 1), zt = u(" <!>", 1), Bt = u("<span class=\"or svelte-cmuu9m\"> </span> <span> </span>", 1), Vt = u("<span> </span> <!>", 1), Ht = u("<div class=\"prompt svelte-cmuu9m\"><!></div>"), Ut = u("<div data-testid=\"upload-text\"><span data-testid=\"upload-icon\"><!></span> <!></div>");
function Wt(e, t) {
	Se(t, !0);
	let a = M(t, "type", 3, "file"), o = M(t, "message", 3, void 0), c = M(t, "mode", 3, "full"), l = M(t, "hovered", 3, !1), u = M(t, "placeholder", 3, void 0), d = {
		image: "upload_text.drop_image",
		video: "upload_text.drop_video",
		audio: "upload_text.drop_audio",
		file: "upload_text.drop_file",
		csv: "upload_text.drop_csv",
		gallery: "upload_text.drop_gallery",
		clipboard: "upload_text.paste_clipboard"
	}, f = Q(() => u() ? Pt(u()) : [!1, !1]), p = Q(() => b(f)[0]), m = Q(() => b(f)[1]), h, g = $("full");
	function _(e) {
		e <= 0 || Z(g, e <= 48 ? "minimal" : e <= 160 ? "compact" : "full", !0);
	}
	F(() => {
		let e = h.closest(".block") ?? h;
		if (!e.style.height && !e.style.maxHeight) return;
		let t, n = new ResizeObserver(() => {
			cancelAnimationFrame(t), t = requestAnimationFrame(() => {
				_(e.getBoundingClientRect().height);
			});
		});
		return _(e.getBoundingClientRect().height), n.observe(e), () => {
			cancelAnimationFrame(t), n.disconnect();
		};
	});
	var y = Ut();
	let S;
	var C = X(y);
	let w;
	var D = X(C), O = (e) => {
		st(e, {});
	}, k = (e) => {
		_t(e, {});
	};
	x(D, (e) => {
		a() === "clipboard" ? e(O) : e(k, -1);
	}), v(C);
	var A = K(C, 2), j = (e) => {
		var r = E(), i = L(r), s = (e) => {
			var t = Lt(), r = L(t), i = (e) => {
				var t = Ft(), r = pe(t, !0);
				Y(() => n(r, b(p))), T(e, t);
			};
			x(r, (e) => {
				b(p) && e(i);
			});
			var a = K(r, 2), o = (e) => {
				var t = It(), r = pe(t, !0);
				Y(() => n(r, b(m))), T(e, t);
			};
			x(a, (e) => {
				b(m) && e(o);
			}), T(e, t);
		}, l = (e) => {
			var r = zt(), i = L(r), s = K(i), l = (e) => {
				var r = Rt(), i = L(r), a = pe(i), s = K(i);
				Y((e, t) => {
					n(a, `- ${e ?? ""} -`), n(s, ` ${t ?? ""}`);
				}, [() => t.i18n("common.or"), () => o() || t.i18n("upload_text.click_to_upload")]), T(e, r);
			};
			x(s, (e) => {
				c() !== "short" && e(l);
			}), Y((e) => n(i, `${e ?? ""} `), [() => t.i18n(d[a()] || d.file)]), T(e, r);
		};
		x(i, (e) => {
			b(p) || b(m) ? e(s) : e(l, -1);
		}), T(e, r);
	}, N = (e) => {
		var r = Ht(), i = X(r), s = (e) => {
			var t = Lt(), r = L(t), i = (e) => {
				var t = Ft(), r = pe(t, !0);
				Y(() => n(r, b(p))), T(e, t);
			};
			x(r, (e) => {
				b(p) && e(i);
			});
			var a = K(r, 2), o = (e) => {
				var t = It(), r = pe(t, !0);
				Y(() => n(r, b(m))), T(e, t);
			};
			x(a, (e) => {
				b(m) && e(o);
			}), T(e, t);
		}, l = (e) => {
			var r = Vt(), i = L(r), s = pe(i, !0), l = K(i);
			l.nodeValue = "  ";
			var u = K(l), f = (e) => {
				var r = Bt(), i = L(r), a = pe(i, !0), s = K(i, 1, !0);
				s.nodeValue = " ";
				var c = K(s), l = pe(c, !0);
				Y((e, t) => {
					n(a, e), n(l, t);
				}, [() => t.i18n("common.or"), () => o() || t.i18n("upload_text.click_to_upload")]), T(e, r);
			};
			x(u, (e) => {
				c() !== "short" && e(f);
			}), Y((e) => n(s, e), [() => t.i18n(d[a()] || d.file)]), T(e, r);
		};
		x(i, (e) => {
			b(p) || b(m) ? e(s) : e(l, -1);
		}), v(r), T(e, r);
	};
	x(A, (e) => {
		b(g) === "full" ? e(j) : e(N, -1);
	}), v(y), re(y, (e) => h = e, () => h), Y(() => {
		S = s(y, 1, "wrap svelte-cmuu9m", null, S, {
			compact: b(g) === "compact",
			minimal: b(g) === "minimal"
		}), r(y, "data-upload-density", b(g)), w = s(C, 1, "icon-wrap svelte-cmuu9m", null, w, { hovered: l() });
	}), T(e, y), i();
}
// frontend/node_modules/@gradio/atoms/dist/src/SelectSource.svelte
p(["click"]);
// frontend/node_modules/@gradio/atoms/dist/src/CustomButton.svelte
var Gt = u("<span class=\"custom-button-label svelte-g7x491\"> </span>"), Kt = u("<button class=\"custom-button svelte-g7x491\"><!></button>");
function qt(e, t) {
	Se(t, !0);
	var a = Kt(), o = X(a), s = (e) => {
		var r = Gt(), i = pe(r, !0);
		Y(() => n(i, t.button.value)), T(e, r);
	};
	x(o, (e) => {
		t.button.value && e(s);
	}), v(a), Y(() => {
		r(a, "title", t.button.value || ""), r(a, "aria-label", t.button.value || "Custom action");
	}), O("click", a, () => t.on_click(t.button.id)), T(e, a), i();
}
p(["click"]);
// frontend/node_modules/@gradio/atoms/dist/src/IconButtonWrapper.svelte
var Jt = u("<div><!> <!></div>");
function Yt(e, t) {
	Se(t, !0);
	let n = M(t, "top_panel", 3, !0), r = M(t, "display_top_corner", 3, !1), a = M(t, "show_background", 3, !0), o = M(t, "buttons", 3, null), c = M(t, "on_custom_button_click", 3, null);
	var l = Jt(), u = X(l), d = (e) => {
		var n = E(), r = L(n);
		y(r, () => t.children), T(e, n);
	};
	x(u, (e) => {
		t.children && e(d);
	});
	var p = K(u, 2), m = (e) => {
		var t = E(), n = L(t);
		f(n, 17, o, h, (e, t) => {
			var n = E(), r = L(n), i = (e) => {
				qt(e, {
					get button() {
						return b(t);
					},
					on_click: (e) => {
						c() && c()(e);
					}
				});
			};
			x(r, (e) => {
				typeof b(t) != "string" && e(i);
			}), T(e, n);
		}), T(e, t);
	};
	x(p, (e) => {
		o() && e(m);
	}), v(l), Y(() => s(l, 1, `icon-button-wrapper ${n() ? "top-panel" : ""} ${r() ? "display-top-corner" : "hide-top-corner"} ${a() ? "" : "no-background"}`, "svelte-1f7yqtk")), T(e, l), i();
}
// frontend/node_modules/@gradio/statustracker/dist/static/utils.js
function Xt(e) {
	let t = [
		"",
		"k",
		"M",
		"G",
		"T",
		"P",
		"E",
		"Z"
	], n = 0;
	for (; e > 1e3 && n < t.length - 1;) e /= 1e3, n++;
	let r = t[n];
	return (Number.isInteger(e) ? e : e.toFixed(1)) + r;
}
// frontend/node_modules/svelte/src/motion/utils.js
function Zt(e) {
	return Object.prototype.toString.call(e) === "[object Date]";
}
// frontend/node_modules/svelte/src/motion/spring.js
function Qt(e, t, n, r) {
	if (typeof n == "number" || Zt(n)) {
		let i = r - n, a = (n - t) / (e.dt || 1 / 60), o = (a + (e.opts.stiffness * i - e.opts.damping * a) * e.inv_mass) * e.dt;
		return Math.abs(o) < e.opts.precision && Math.abs(i) < e.opts.precision ? r : (e.settled = !1, Zt(n) ? new Date(n.getTime() + o) : n + o);
	}
	if (Array.isArray(n)) return n.map((i, a) => Qt(e, t[a], n[a], r[a]));
	if (typeof n == "object") {
		let i = {};
		for (let a in n) i[a] = Qt(e, t[a], n[a], r[a]);
		return i;
	}
	throw Error(`Cannot spring ${typeof n} values`);
}
function $t(e, n = {}) {
	let r = I(e), { stiffness: i = .15, damping: a = .8, precision: o = .01 } = n, s, c, l, u = e, d = e, f = 1, p = 0, m = !1;
	function h(n, i = {}) {
		d = n;
		let a = l = {};
		return e == null || i.hard || g.stiffness >= 1 && g.damping >= 1 ? (m = !0, s = ae.now(), u = n, r.set(e = d), Promise.resolve()) : (i.soft && (p = 1 / ((i.soft === !0 ? .5 : +i.soft) * 60), f = 0), c ||= (s = ae.now(), m = !1, t((t) => {
			if (m) return m = !1, c = null, !1;
			f = Math.min(f + p, 1);
			let n = Math.min(t - s, 1e3 / 30), i = {
				inv_mass: f,
				opts: g,
				settled: !0,
				dt: n * 60 / 1e3
			}, a = Qt(i, u, e, d);
			return s = t, u = e, r.set(e = a), i.settled && (c = null), !i.settled;
		})), new Promise((e) => {
			c.promise.then(() => {
				a === l && e();
			});
		}));
	}
	let g = {
		set: h,
		update: (t, n) => h(t(d, e), n),
		subscribe: r.subscribe,
		stiffness: i,
		damping: a,
		precision: o
	};
	return g;
}
// frontend/node_modules/@gradio/statustracker/dist/static/Loader.svelte
var en = u("<div><svg viewBox=\"-1200 -1200 3000 3000\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" class=\"svelte-m6d381\"><g><path d=\"M255.926 0.754768L509.702 139.936V221.027L255.926 81.8465V0.754768Z\" fill=\"#FF7C00\" fill-opacity=\"0.4\" class=\"svelte-m6d381\"></path><path d=\"M509.69 139.936L254.981 279.641V361.255L509.69 221.55V139.936Z\" fill=\"#FF7C00\" class=\"svelte-m6d381\"></path><path d=\"M0.250138 139.937L254.981 279.641V361.255L0.250138 221.55V139.937Z\" fill=\"#FF7C00\" fill-opacity=\"0.4\" class=\"svelte-m6d381\"></path><path d=\"M255.923 0.232622L0.236328 139.936V221.55L255.923 81.8469V0.232622Z\" fill=\"#FF7C00\" class=\"svelte-m6d381\"></path></g><g><path d=\"M255.926 141.5L509.702 280.681V361.773L255.926 222.592V141.5Z\" fill=\"#FF7C00\" fill-opacity=\"0.4\" class=\"svelte-m6d381\"></path><path d=\"M509.69 280.679L254.981 420.384V501.998L509.69 362.293V280.679Z\" fill=\"#FF7C00\" class=\"svelte-m6d381\"></path><path d=\"M0.250138 280.681L254.981 420.386V502L0.250138 362.295V280.681Z\" fill=\"#FF7C00\" fill-opacity=\"0.4\" class=\"svelte-m6d381\"></path><path d=\"M255.923 140.977L0.236328 280.68V362.294L255.923 222.591V140.977Z\" fill=\"#FF7C00\" class=\"svelte-m6d381\"></path></g></svg></div>");
function tn(e, t) {
	Se(t, !0);
	let n = () => se(u, "$top", a), r = () => se(d, "$bottom", a), [a, o] = P();
	var c = this && this.__awaiter || function(e, t, n, r) {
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
	let l = M(t, "margin", 3, !0), u = $t([0, 0]), d = $t([0, 0]), f = $(!1);
	function p() {
		return c(this, void 0, void 0, function* () {
			yield Promise.all([u.set([125, 140]), d.set([-125, -140])]), yield Promise.all([u.set([-125, 140]), d.set([125, -140])]), yield Promise.all([u.set([-125, 0]), d.set([125, -0])]), yield Promise.all([u.set([125, 0]), d.set([-125, 0])]);
		});
	}
	function m() {
		return c(this, void 0, void 0, function* () {
			yield p(), b(f) || m();
		});
	}
	function h() {
		return c(this, void 0, void 0, function* () {
			yield Promise.all([u.set([125, 0]), d.set([-125, 0])]), m();
		});
	}
	F(() => (h(), () => {
		Z(f, !0);
	}));
	var g = en();
	let _;
	var y = X(g), x = X(y), S = K(x);
	v(y), v(g), Y(() => {
		_ = s(g, 1, "svelte-m6d381", null, _, { margin: l() }), C(x, `transform: translate(${n()[0] ?? ""}px, ${n()[1] ?? ""}px);`), C(S, `transform: translate(${r()[0] ?? ""}px, ${r()[1] ?? ""}px);`);
	}), T(e, g), i(), o();
}
// frontend/node_modules/@gradio/statustracker/dist/static/index.svelte
var nn = function(e, t, n, r) {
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
}, rn = [], an = !1, on = typeof window < "u" ? window.requestAnimationFrame : (e) => {}, sn = /* @__PURE__ */ new Set();
function cn(t) {
	return nn(this, arguments, void 0, function* (t, n = !0) {
		if (!(window.__gradio_mode__ === "website" || window.__gradio_mode__ !== "app" && n !== !0)) {
			if (rn.push(t), !an) an = !0;
			else return;
			yield e(), on(() => {
				let e = [0, 0];
				for (let t = 0; t < rn.length; t++) {
					let n = rn[t].getBoundingClientRect();
					(t === 0 || n.top + window.scrollY <= e[0]) && (e[0] = n.top + window.scrollY, e[1] = t);
				}
				window.scrollTo({
					top: e[0] - 20,
					behavior: "smooth"
				}), an = !1, rn = [];
			});
		}
	});
}
var ln = u("<div class=\"validation-error svelte-124hqw6\"> <button class=\"svelte-124hqw6\"><!></button></div>"), un = u("<div class=\"eta-bar svelte-124hqw6\"></div>"), dn = u("<!> ", 1), fn = u("<!> <!> <!> <!>", 1), pn = u("<div class=\"progress-level svelte-124hqw6\"><div class=\"progress-level-inner svelte-124hqw6\"><!></div> <div class=\"progress-bar-wrap svelte-124hqw6\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\"><div class=\"progress-bar svelte-124hqw6\"></div></div></div>"), mn = u("<p class=\"loading svelte-124hqw6\"> </p> <!>", 1), hn = u("<!> <div><!> <!></div> <!> <!>", 1), gn = u("<div class=\"clear-status svelte-124hqw6\"><!></div> <span class=\"error svelte-124hqw6\"> </span> <!>", 1), _n = u("<div> <!> </div>"), vn = u("<div data-testid=\"status-tracker\"><!> <!></div> <!>", 1);
function yn(e, t) {
	Se(t, !0);
	let a = M(t, "eta", 3, null), o = M(t, "component_id", 3, null), c = M(t, "fn_index", 3, null), l = M(t, "scroll_to_output", 3, !1), u = M(t, "timer", 3, !0), d = M(t, "show_progress", 3, "full"), p = M(t, "message", 3, null), m = M(t, "progress", 3, null), g = M(t, "time_start", 3, null), _ = M(t, "eta_total", 3, null), S = M(t, "variant", 3, "default"), w = M(t, "loading_text", 3, "Loading..."), D = M(t, "absolute", 3, !0), O = M(t, "translucent", 3, !1), k = M(t, "border", 3, !1), A = M(t, "validation_error", 7, null), j = M(t, "show_validation_error", 3, !0), N = M(t, "type", 3, null), ee = M(t, "used_cache", 3, null), te = M(t, "cache_duration", 3, null), P = M(t, "avg_time", 3, null), I = M(t, "cache_event_id", 3, null), ne, z = !1, B = $(0), V = $(null), H = $(null), U = $(!1), ie = $(null), ae = $(!1), oe = $(!1), se = $(null), ce = $(null), G = $("from cache"), le = $(!1), q = null, ue = null, de = null;
	function fe() {
		q && clearTimeout(q), ue && clearTimeout(ue), q = null, ue = null, Z(ae, !1), Z(oe, !1);
	}
	let me = Q(() => !(j() && A()) && (N() === "input" || !t.status || t.status === "complete" || d() === "hidden" || t.status == "streaming")), he = $(0), ge = Q(() => b(H) === null || b(H) <= 0 || !b(he) ? 0 : Math.min(b(he) / b(H), 1)), _e = Q(() => b(he).toFixed(1)), ve = Q(() => m() == null), ye = Q(() => a() !== null && a() !== void 0 ? a() : b(V));
	function be() {
		on(() => {
			Z(he, (performance.now() - b(B)) / 1e3), z && be();
		});
	}
	let xe = Q(() => {
		let e = null;
		e = m() == null ? null : m().map((e) => {
			if (e.index != null && e.length != null) return e.index / e.length;
			if (e.progress != null) return e.progress;
		});
		let t, n = "";
		return e ? (t = e[e.length - 1], n = t === 0 ? "0" : "150ms") : t = void 0, {
			progress_level: e,
			last_progress_level: t,
			progress_bar_transition: n
		};
	}), Ce = Q(() => {
		if (b(xe).last_progress_level == null) return null;
		let e = Math.round(Math.min(Math.max(b(xe).last_progress_level, 0), 1) * 100), t = `${e}%`, n = m() === null || m() === void 0 ? void 0 : m()[m().length - 1];
		return n?.index != null && n?.length != null && (t = `${Xt(n.index)} / ${Xt(n.length)}`, n.unit && (t += ` ${n.unit}`)), n?.desc && (t = `${n.desc}: ${t}`), {
			valuenow: e,
			valuetext: t
		};
	});
	function we() {
		z || (g() ?? Z(V, Z(ie, null), !0), Z(B, g() !== null && g() !== void 0 ? g() : performance.now(), !0), z = !0, be());
	}
	function Te() {
		Z(V, Z(ie, null), !0), z &&= !1;
	}
	F(() => {
		t.status === "pending" ? we() : R(() => {
			Te();
		});
	}), F(() => {
		t.status === "pending" && g() != null && z && Z(B, g());
	}), F(() => {
		ne && l() && (t.status === "pending" || t.status === "complete") && cn(ne, t.autoscroll);
	}), F(() => {
		_() == null ? b(ye) != null && b(V) !== b(ye) && (Z(H, (performance.now() - b(B)) / 1e3 + b(ye)), Z(ie, b(H).toFixed(1), !0), Z(V, b(ye), !0)) : (Z(H, _()), Z(ie, _().toFixed(1), !0), a() != null && Z(V, a()));
	});
	function Ee() {
		Z(U, !1);
	}
	F(() => {
		R(() => {
			Ee();
		}), t.status === "error" && p() && Z(U, !0);
	}), F(() => {
		if (t.status === "complete" && N() === "output" && ee() && te() != null) {
			let e = I() == null ? null : `${(o() !== null && o() !== void 0 ? o() : c()) ?? "unknown"}:${c() !== null && c() !== void 0 ? c() : "unknown"}:${I()}`;
			if (e === de || e != null && sn.has(e)) return;
			de = e, e != null && sn.add(e), Z(se, te().toFixed(1), !0), Z(G, ee() === "full" ? "from cache" : "used cache", !0), Z(le, P() != null && P() > te() && P() > 0, !0), Z(ce, b(le) ? P().toFixed(1) : null, !0), Z(ae, !0), Z(oe, !1), q && clearTimeout(q), ue && clearTimeout(ue), q = setTimeout(() => {
				Z(oe, !0), ue = setTimeout(() => {
					Z(ae, !1), Z(oe, !1);
				}, 500);
			}, 1750);
		} else N() === "output" && !ee() && fe();
	});
	var De = vn(), Oe = L(De);
	let ke, Ae;
	var je = X(Oe), Me = (e) => {
		var r = ln(), i = X(r), a = K(i), o = X(a);
		{
			let e = Q(() => t.i18n ? t.i18n("common.clear") : "Clear");
			qe(o, {
				get Icon() {
					return tt;
				},
				get label() {
					return b(e);
				},
				disabled: !1,
				size: "x-small",
				background: "var(--background-fill-primary)",
				color: "var(--error-background-text)",
				border: "var(--border-color-primary)",
				onclick: () => A(null)
			});
		}
		v(a), v(r), Y(() => n(i, `${A() ?? ""} `)), T(e, r);
	};
	x(je, (e) => {
		A() && j() && e(Me);
	});
	var Ne = K(je, 2), Pe = (e) => {
		var i = hn(), o = L(i), c = (e) => {
			var t = un();
			let n;
			Y(() => n = C(t, "", n, { transform: `translateX(${(b(ge) || 0) * 100 - 100}%)` })), T(e, t);
		};
		x(o, (e) => {
			S() === "default" && b(ve) && d() === "full" && e(c);
		});
		var l = K(o, 2);
		let p;
		var g = X(l), _ = (e) => {
			var t = E(), r = L(t);
			f(r, 17, m, h, (e, t) => {
				var r = E(), i = L(r), a = (e) => {
					var r = dn(), i = L(r), a = (e) => {
						var r = J();
						Y((e, t) => n(r, `${e ?? ""}/${t ?? ""}`), [() => Xt(b(t).index || 0), () => Xt(b(t).length)]), T(e, r);
					}, o = (e) => {
						var r = J();
						Y((e) => n(r, e), [() => Xt(b(t).index || 0)]), T(e, r);
					};
					x(i, (e) => {
						b(t).length == null ? e(o, -1) : e(a);
					});
					var s = K(i);
					Y(() => n(s, ` ${b(t).unit ?? ""} |  `)), T(e, r);
				};
				x(i, (e) => {
					b(t).index != null && e(a);
				}), T(e, r);
			}), T(e, t);
		}, D = (e) => {
			var r = J();
			Y(() => n(r, `queue: ${t.queue_position + 1}/${t.queue_size ?? ""} |`)), T(e, r);
		}, O = (e) => {
			var t = J("processing |");
			T(e, t);
		};
		x(g, (e) => {
			m() ? e(_) : t.queue_position !== null && t.queue_size !== void 0 && t.queue_position >= 0 ? e(D, 1) : t.queue_position === 0 && e(O, 2);
		});
		var k = K(g, 2), A = (e) => {
			var t = J();
			Y(() => n(t, `${b(_e) ?? ""}${a() ? `/${b(ie)}` : ""}s`)), T(e, t);
		};
		x(k, (e) => {
			u() && e(A);
		}), v(l);
		var j = K(l, 2), M = (e) => {
			var i = pn(), a = X(i), o = X(a), s = (e) => {
				var t = E(), r = L(t);
				f(r, 17, m, h, (e, t, r) => {
					var i = E(), a = L(i), o = (e) => {
						var i = fn(), a = L(i), o = (e) => {
							var t = J("\xA0/");
							T(e, t);
						};
						x(a, (e) => {
							r !== 0 && e(o);
						});
						var s = K(a, 2), c = (e) => {
							var r = J();
							Y(() => n(r, b(t).desc)), T(e, r);
						};
						x(s, (e) => {
							b(t).desc != null && e(c);
						});
						var l = K(s, 2), u = (e) => {
							var t = J("-");
							T(e, t);
						};
						x(l, (e) => {
							b(t).desc != null && b(xe).progress_level && b(xe).progress_level[r] != null && e(u);
						});
						var d = K(l, 2), f = (e) => {
							var t = J();
							Y((e) => n(t, `${e ?? ""}%`), [() => (100 * (b(xe).progress_level[r] || 0)).toFixed(1)]), T(e, t);
						};
						x(d, (e) => {
							b(xe).progress_level != null && e(f);
						}), T(e, i);
					};
					x(a, (e) => {
						(b(t).desc != null || b(xe).progress_level && b(xe).progress_level[r] != null) && e(o);
					}), T(e, i);
				}), T(e, t);
			};
			x(o, (e) => {
				m() != null && e(s);
			}), v(a);
			var c = K(a, 2), l = X(c);
			let u;
			v(c), v(i), Y((e) => {
				r(c, "aria-label", e), r(c, "aria-valuenow", b(Ce)?.valuenow), r(c, "aria-valuetext", b(Ce)?.valuetext), u = C(l, "", u, {
					width: `${b(xe).last_progress_level * 100}%`,
					transition: b(xe).progress_bar_transition
				});
			}, [() => m()?.[m().length - 1]?.desc || t.i18n("common.progress")]), T(e, i);
		}, N = (e) => {
			{
				let t = Q(() => S() === "default");
				tn(e, { get margin() {
					return b(t);
				} });
			}
		};
		x(j, (e) => {
			b(xe).last_progress_level == null ? d() === "full" && e(N, 1) : e(M);
		});
		var ee = K(j, 2), te = (e) => {
			var r = mn(), i = L(r), a = pe(i, !0), o = K(i, 2);
			y(o, () => t.additional_loading_text ?? W), Y(() => n(a, w())), T(e, r);
		};
		x(ee, (e) => {
			u() || e(te);
		}), Y(() => p = s(l, 1, "progress-text svelte-124hqw6", null, p, {
			"meta-text-center": S() === "center",
			"meta-text": S() === "default"
		})), T(e, i);
	}, Fe = (e) => {
		var r = gn(), i = L(r), a = X(i);
		{
			let e = Q(() => t.i18n("common.clear"));
			qe(a, {
				get Icon() {
					return tt;
				},
				get label() {
					return b(e);
				},
				disabled: !1,
				onclick: () => {
					t.on_clear_status?.();
				}
			});
		}
		v(i);
		var o = K(i, 2), s = pe(o, !0), c = K(o, 2);
		y(c, () => t.error_details ?? W), Y((e) => n(s, e), [() => t.i18n("common.error")]), T(e, r);
	};
	x(Ne, (e) => {
		t.status === "pending" ? e(Pe) : t.status === "error" && e(Fe, 1);
	}), v(Oe), re(Oe, (e) => ne = e, () => ne);
	var Ie = K(Oe, 2), Le = (e) => {
		var t = _n();
		let r, i;
		var a = X(t), o = K(a), c = (e) => {
			var t = J();
			Y(() => n(t, `~${b(ce) ?? ""}s
			→ `)), T(e, t);
		};
		x(o, (e) => {
			b(le) && e(c);
		});
		var l = K(o);
		v(t), Y(() => {
			r = s(t, 1, "cache-indicator svelte-124hqw6", null, r, { "fade-out": b(oe) }), i = C(t, "", i, { position: D() ? "absolute" : "static" }), n(a, `⚡ ${b(G) ?? ""}: `), n(l, `${b(se) ?? ""}s`);
		}), T(e, t);
	};
	x(Ie, (e) => {
		b(ae) && e(Le);
	}), Y(() => {
		ke = s(Oe, 1, `wrap ${S() ?? ""} ${d() ?? ""}`, "svelte-124hqw6", ke, {
			"no-click": A() && j(),
			hide: b(me),
			translucent: S() === "center" && (t.status === "pending" || t.status === "error") || O() || d() === "minimal" || A(),
			generating: t.status === "generating" && d() === "full",
			border: k()
		}), Ae = C(Oe, "", Ae, {
			position: D() ? "absolute" : "static",
			padding: D() ? "0" : "var(--size-8) 0"
		});
	}), T(e, De), i();
}
// frontend/node_modules/amuchina/dist/utils.js
var bn = (e) => JSON.parse(JSON.stringify(e)), xn = (e) => e.nodeType === 1, Sn = (e) => Qn.has(e.tagName), Cn = (e) => "action" in e, wn = (e) => e.tagName === "IFRAME", Tn = (e) => "formAction" in e, En = (e) => "protocol" in e, Dn = (() => {
	let e = /^(?:\w+script|data):/i;
	return (t) => e.test(t);
})(), On = (() => {
	let e = /(?:script|data):/i;
	return (t) => e.test(t);
})(), kn = (e) => {
	let t = {};
	for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n];
		for (let e in r) t[e] = t[e] ? t[e].concat(r[e]) : r[e];
	}
	return t;
}, An = (e, t) => {
	let n = e.firstChild;
	for (; n;) {
		let r = n.nextSibling;
		xn(n) && (t(n, e), n.parentNode && An(n, t)), n = r;
	}
}, jn = (e, t) => {
	let n = document.createNodeIterator(e, NodeFilter.SHOW_ELEMENT), r;
	for (; r = n.nextNode();) {
		let e = r.parentNode;
		e && t(r, e);
	}
}, Mn = (e, t) => globalThis.document && globalThis.document.createNodeIterator ? jn(e, t) : An(e, t), Nn = /* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.bgsound.big.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.datalist.dd.del.details.dfn.dialog.dir.div.dl.dt.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.keygen.label.layer.legend.li.link.listing.main.map.mark.marquee.menu.meta.meter.nav.nobr.ol.optgroup.option.output.p.picture.popup.pre.progress.q.rb.rp.rt.rtc.ruby.s.samp.section.select.selectmenu.small.source.span.strike.strong.style.sub.summary.sup.table.tbody.td.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split("."), Pn = [
	"basefont",
	"command",
	"data",
	"iframe",
	"image",
	"plaintext",
	"portal",
	"slot",
	"textarea",
	"title",
	"xmp"
], Fn = /* @__PURE__ */ new Set([...Nn, ...Pn]), In = /* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence".split("."), Ln = [
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"fedropshadow",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
], Rn = /* @__PURE__ */ new Set([...In, ...Ln]), zn = /* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover".split("."), Bn = [
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
], Vn = /* @__PURE__ */ new Set([...zn, ...Bn]), Hn = /* @__PURE__ */ "abbr.accept.accept-charset.accesskey.action.align.alink.allow.allowfullscreen.alt.anchor.archive.as.async.autocapitalize.autocomplete.autocorrect.autofocus.autopictureinpicture.autoplay.axis.background.behavior.bgcolor.border.bordercolor.capture.cellpadding.cellspacing.challenge.char.charoff.charset.checked.cite.class.classid.clear.code.codebase.codetype.color.cols.colspan.compact.content.contenteditable.controls.controlslist.conversiondestination.coords.crossorigin.csp.data.datetime.declare.decoding.default.defer.dir.direction.dirname.disabled.disablepictureinpicture.disableremoteplayback.disallowdocumentaccess.download.draggable.elementtiming.enctype.end.enterkeyhint.event.exportparts.face.for.form.formaction.formenctype.formmethod.formnovalidate.formtarget.frame.frameborder.headers.height.hidden.high.href.hreflang.hreftranslate.hspace.http-equiv.id.imagesizes.imagesrcset.importance.impressiondata.impressionexpiry.incremental.inert.inputmode.integrity.invisible.ismap.keytype.kind.label.lang.language.latencyhint.leftmargin.link.list.loading.longdesc.loop.low.lowsrc.manifest.marginheight.marginwidth.max.maxlength.mayscript.media.method.min.minlength.multiple.muted.name.nohref.nomodule.nonce.noresize.noshade.novalidate.nowrap.object.open.optimum.part.pattern.ping.placeholder.playsinline.policy.poster.preload.pseudo.readonly.referrerpolicy.rel.reportingorigin.required.resources.rev.reversed.role.rows.rowspan.rules.sandbox.scheme.scope.scopes.scrollamount.scrolldelay.scrolling.select.selected.shadowroot.shadowrootdelegatesfocus.shape.size.sizes.slot.span.spellcheck.src.srclang.srcset.standby.start.step.style.summary.tabindex.target.text.title.topmargin.translate.truespeed.trusttoken.type.usemap.valign.value.valuetype.version.virtualkeyboardpolicy.vlink.vspace.webkitdirectory.width.wrap".split("."), Un = ["allowpaymentrequest", "is"];
[...Hn, ...Un];
var Wn = /* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-rendering.textlength.type.u1.u2.unicode.values.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split("."), Gn = [];
[...Wn, ...Gn];
var Kn = /* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnsalign.columnlines.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lspace.lquote.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split("."), qn = [];
[...Kn, ...qn];
var Jn = {
	HTML: "http://www.w3.org/1999/xhtml",
	SVG: "http://www.w3.org/2000/svg",
	MATH: "http://www.w3.org/1998/Math/MathML"
}, Yn = {
	[Jn.HTML]: Fn,
	[Jn.SVG]: Rn,
	[Jn.MATH]: Vn
};
Jn.HTML, Jn.SVG, Jn.MATH;
var Xn = {
	[Jn.HTML]: "html",
	[Jn.SVG]: "svg",
	[Jn.MATH]: "math"
}, Zn = {
	[Jn.HTML]: "",
	[Jn.SVG]: "svg:",
	[Jn.MATH]: "math:"
}, Qn = /* @__PURE__ */ new Set([
	"A",
	"AREA",
	"BUTTON",
	"FORM",
	"IFRAME",
	"INPUT"
]), $n = {
	allowComments: !0,
	allowCustomElements: !1,
	allowUnknownMarkup: !1,
	allowElements: [
		...Nn,
		...In.map((e) => `svg:${e}`),
		...zn.map((e) => `math:${e}`)
	],
	allowAttributes: kn([
		Object.fromEntries(Hn.map((e) => [e, ["*"]])),
		Object.fromEntries(Wn.map((e) => [e, ["svg:*"]])),
		Object.fromEntries(Kn.map((e) => [e, ["math:*"]]))
	])
}, er = function(e, t, n, r, i) {
	if (r === "m") throw TypeError("Private method is not writable");
	if (r === "a" && !i) throw TypeError("Private accessor was defined without a setter");
	if (typeof t == "function" ? e !== t || !i : !t.has(e)) throw TypeError("Cannot write private member to an object whose class did not declare it");
	return r === "a" ? i.call(e, n) : i ? i.value = n : t.set(e, n), n;
}, tr = function(e, t, n, r) {
	if (n === "a" && !r) throw TypeError("Private accessor was defined without a getter");
	if (typeof t == "function" ? e !== t || !r : !t.has(e)) throw TypeError("Cannot read private member from an object whose class did not declare it");
	return n === "m" ? r : n === "a" ? r.call(e) : r ? r.value : t.get(e);
}, nr, rr, ir, ar = class {
	constructor(e = {}) {
		nr.set(this, void 0), rr.set(this, void 0), ir.set(this, void 0), this.getConfiguration = () => bn(tr(this, nr, "f")), this.sanitize = (e) => {
			let t = tr(this, rr, "f"), n = tr(this, ir, "f");
			return Mn(e, (e, r) => {
				let i = e.namespaceURI || Jn.HTML, a = r.namespaceURI || Jn.HTML, o = Yn[i], s = Xn[i], c = Zn[i], l = e.tagName.toLowerCase(), u = `${c}${l}`, d = `${c}*`;
				if (!o.has(l) || !t.has(u) || i !== a && l !== s) r.removeChild(e);
				else {
					let t = e.getAttributeNames(), r = t.length;
					if (r) {
						for (let i = 0; i < r; i++) {
							let r = t[i], a = n[r];
							a && (a.has(d) || a.has(u)) || e.removeAttribute(r);
						}
						if (Sn(e)) {
							if (En(e)) {
								let t = e.getAttribute("href");
								t && On(t) && Dn(e.protocol) && e.removeAttribute("href");
							} else Cn(e) ? Dn(e.action) && e.removeAttribute("action") : Tn(e) ? Dn(e.formAction) && e.removeAttribute("formaction") : wn(e) && (Dn(e.src) && e.removeAttribute("formaction"), e.setAttribute("sandbox", "allow-scripts"));
						}
					}
				}
			}), e;
		}, this.sanitizeFor = (e, t) => {
			throw Error("\"sanitizeFor\" is not implemented yet");
		};
		let { allowComments: t, allowCustomElements: n, allowUnknownMarkup: r, blockElements: i, dropElements: a, dropAttributes: o } = e;
		if (t === !1) throw Error("A false \"allowComments\" is not supported yet");
		if (n) throw Error("A true \"allowCustomElements\" is not supported yet");
		if (r) throw Error("A true \"allowUnknownMarkup\" is not supported yet");
		if (i) throw Error("\"blockElements\" is not supported yet, use \"allowElements\" instead");
		if (a) throw Error("\"dropElements\" is not supported yet, use \"allowElements\" instead");
		if (o) throw Error("\"dropAttributes\" is not supported yet, use \"allowAttributes\" instead");
		er(this, nr, bn($n), "f");
		let { allowElements: s, allowAttributes: c } = e;
		s && (tr(this, nr, "f").allowElements = e.allowElements), c && (tr(this, nr, "f").allowAttributes = e.allowAttributes), er(this, rr, new Set(tr(this, nr, "f").allowElements), "f"), er(this, ir, Object.fromEntries(Object.entries(tr(this, nr, "f").allowAttributes || {}).map(([e, t]) => [e, new Set(t)])), "f");
	}
};
nr = /* @__PURE__ */ new WeakMap(), rr = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap(), ar.getDefaultConfiguration = () => bn($n);
// frontend/node_modules/@gradio/sanitize/dist/browser.js
var or = ar.getDefaultConfiguration();
or.allowElements = (or.allowElements ?? []).filter((e) => e !== "style" && e !== "svg:style" && e !== "link" && e !== "meta"), new ar(or);
// frontend/node_modules/svelte/src/transition/index.js
var sr = (e) => e;
function cr(e, { delay: t = 0, duration: n = 400, easing: r = sr } = {}) {
	let i = +getComputedStyle(e).opacity;
	return {
		delay: t,
		duration: n,
		easing: r,
		css: (e) => `opacity: ${e * i}`
	};
}
// frontend/node_modules/@gradio/statustracker/dist/static/ToastContent.svelte
p([
	"touchstart",
	"touchmove",
	"touchend",
	"click",
	"keydown"
]);
// frontend/node_modules/@gradio/statustracker/dist/static/StreamingBar.svelte
var lr = u("<div class=\"streaming-bar svelte-xj6qzf\"></div>");
function ur(e, t) {
	var n = E(), r = L(n), i = (e) => {
		var n = lr();
		let r;
		Y(() => r = C(n, "", r, { "animation-duration": `${t.time_limit ?? ""}s` })), T(e, n);
	};
	x(r, (e) => {
		t.time_limit && e(i);
	}), T(e, n);
}
// frontend/shared/WebcamPermissions.svelte
var dr = u("<button class=\"svelte-14lgq9o\"><div class=\"wrap svelte-14lgq9o\"><span class=\"icon-wrap svelte-14lgq9o\"><!></span> </div></button>");
function fr(e, t) {
	Se(t, !1);
	let r = V(), a = M(t, "icon", 8, yt), o = _e();
	N(() => (k(a()), yt), () => {
		Z(r, a() === yt ? "Click to Access Webcam" : "Click to Access Microphone");
	}), de(), fe();
	var s = dr();
	C(s, "", {}, { height: "100%" });
	var c = X(s), l = X(c), u = X(l);
	g(u, a, (e, t) => {
		t(e, {});
	}), v(l);
	var d = K(l);
	v(c), v(s), Y(() => n(d, ` ${b(r) ?? ""}`)), D("click", s, () => o("click")), T(e, s), i();
}
// frontend/shared/stream_utils.ts
function pr() {
	return navigator.mediaDevices.enumerateDevices();
}
function mr(e, t) {
	t.srcObject = e, t.muted = !0, t.play();
}
async function hr(e, t, n, r) {
	let i = r || {
		width: { ideal: 1280 },
		height: { ideal: 720 }
	}, a = {
		video: n ? {
			deviceId: { exact: n },
			...i
		} : i,
		audio: e
	};
	return navigator.mediaDevices.getUserMedia(a).then((e) => (mr(e, t), e));
}
function gr(e, t = "videoinput") {
	return e.filter((e) => e.kind === t);
}
// frontend/shared/webrtc_utils.ts
function _r(e, t) {
	return e.addEventListener("icegatheringstatechange", () => {
		console.debug(e.iceGatheringState);
	}, !1), e.addEventListener("iceconnectionstatechange", () => {
		console.debug(e.iceConnectionState);
	}, !1), e.addEventListener("signalingstatechange", () => {
		console.debug(e.signalingState);
	}, !1), e.addEventListener("track", (e) => {
		console.debug("track event listener"), t && t.srcObject !== e.streams[0] && (console.debug("streams", e.streams), t.srcObject = e.streams[0], console.debug("node.srcOject", t.srcObject), e.track.kind === "audio" && (t.volume = 1, t.muted = !1, t.autoplay = !0, t.play().catch((e) => console.debug("Autoplay failed:", e))));
	}), e;
}
async function vr(e, t, n, r, i, a = "video", o = () => {}, s = {}, c = () => {}, l = () => {}) {
	t = _r(t, n);
	let u = t.createDataChannel("text");
	return u.onopen = () => {
		console.debug("Data channel is open"), u.send("handshake");
	}, u.onmessage = (e) => {
		console.debug("Received message:", e.data);
		let t;
		try {
			t = JSON.parse(e.data);
		} catch {
			console.debug("Error parsing JSON");
		}
		(e.data === "change" || e.data === "tick" || e.data === "stopword" || t?.type === "warning" || t?.type === "error" || t?.type === "send_input" || t?.type === "fetch_output" || t?.type === "stopword" || t?.type === "end_stream" || t?.type === "update_connection") && o(t ?? e.data), c(t ?? e.data);
	}, e ? e.getTracks().forEach(async (n) => {
		console.debug("Track stream callback", n);
		let r = t.addTrack(n, e), i = {
			...r.getParameters(),
			...s
		};
		await r.setParameters(i), console.debug("sender params", r.getParameters());
	}) : (console.debug("Creating transceiver!"), t.addTransceiver(a, { direction: "recvonly" })), await br(t, r, i, l), t;
}
function yr(e, t, n = () => {}) {
	return new Promise((r, i) => {
		e(t).then((e) => {
			console.debug("data", e), e?.status === "failed" && (n(e), console.debug("rejecting"), i("error")), r(e);
		});
	});
}
async function br(e, t, n, r = () => {}) {
	return e.onicecandidate = ({ candidate: e }) => {
		e && (console.debug("Sending ICE candidate", e), t({
			candidate: e.toJSON(),
			webrtc_id: n,
			type: "ice-candidate"
		}).catch((e) => console.error("Error sending ICE candidate:", e)));
	}, e.createOffer().then((t) => e.setLocalDescription(t)).then(() => {
		var i = e.localDescription;
		return yr(t, {
			sdp: i.sdp,
			type: i.type,
			webrtc_id: n
		}, r);
	}).then((e) => e).then((t) => e.setRemoteDescription(t));
}
function xr(e) {
	console.debug("Stopping peer connection"), e.getTransceivers && e.getTransceivers().forEach((e) => {
		e.stop && e.stop();
	}), e.getSenders() && e.getSenders().forEach((e) => {
		console.log("sender", e), e.track && e.track.stop && e.track.stop();
	}), setTimeout(() => {
		e.close();
	}, 500);
}
// frontend/shared/PulsingIcon.svelte
var Sr = u("<div class=\"pulse-ring svelte-qwbhxc\"></div>"), Cr = u("<img alt=\"Audio visualization icon\"/>"), wr = u("<div class=\"svelte-qwbhxc\"></div>"), Tr = u("<div class=\"svelte-qwbhxc\"><!></div>"), Er = u("<div class=\"gradio-webrtc-icon-wrapper svelte-qwbhxc\"><div class=\"gradio-webrtc-pulsing-icon-container svelte-qwbhxc\"><!> <div class=\"gradio-webrtc-pulsing-icon svelte-qwbhxc\"><!></div></div></div>");
function Dr(e, t) {
	Se(t, !1);
	let n = V(), a = M(t, "stream_state", 8, "closed"), o = M(t, "audio_source_callback", 8), c = M(t, "icon", 8, void 0);
	M(t, "icon_button_color", 8, "var(--color-accent)");
	let l = M(t, "pulse_color", 8, "var(--color-accent)"), u = M(t, "icon_radius", 8, 50), d = M(t, "pulse_intensity_threshold", 8, 0), p = M(t, "full_screen", 8, !0), m, _, y, S, w = V(1), D = V(0);
	le(() => {
		S && cancelAnimationFrame(S), m && m.close();
	});
	function O() {
		m = new (window.AudioContext || window.webkitAudioContext)(), _ = m.createAnalyser(), m.createMediaStreamSource(o()()).connect(_), _.fftSize = 64, _.smoothingTimeConstant = .8, y = new Uint8Array(_.frequencyBinCount), A();
	}
	function A() {
		_.getByteFrequencyData(y);
		let e = Array.from(y).reduce((e, t) => e + t, 0) / y.length / 255;
		Z(w, 1 + e * .15), Z(D, e), S = requestAnimationFrame(A);
	}
	N(() => k(a()), () => {
		a() === "open" && O();
	}), N(() => b(D), () => {
		Z(n, 1 + b(D) * 10);
	}), de(), fe();
	var j = Er(), ee = X(j), te = X(ee), P = (e) => {
		var t = E(), r = L(t);
		f(r, 0, () => [
			,
			,
			,
		], h, (e, t, r) => {
			var i = Sr();
			let a;
			Y(() => a = C(i, "", a, {
				background: l(),
				"animation-delay": `${r * .4}s`,
				"--max-scale": b(n),
				opacity: .5 * b(D)
			})), T(e, i);
		}), T(e, t);
	};
	x(te, (e) => {
		b(D) > d() && e(P);
	});
	var F = K(te, 2);
	let I;
	var R = X(F), ne = (e) => {
		var t = Cr();
		let n, i;
		Y(() => {
			r(t, "src", c()), n = s(t, 1, "icon-image svelte-qwbhxc", null, n, { "full-screen": p() || p() === null }), i = C(t, "", i, { "border-radius": `${u()}%` });
		}), T(e, t);
	}, z = (e) => {
		var t = wr();
		T(e, t);
	}, B = (e) => {
		var t = Tr(), n = X(t);
		g(n, c, (e, t) => {
			t(e, {});
		}), v(t), T(e, t);
	};
	x(R, (e) => {
		typeof c() == "string" ? e(ne) : c() === void 0 ? e(z, 1) : e(B, -1);
	}), v(F), v(ee), v(j), Y(() => I = C(F, "", I, {
		transform: `scale(${b(w)})`,
		background: "none"
	})), T(e, j), i();
}
// frontend/shared/Webcam.svelte
var Or = u("<div><!></div>"), kr = u("<div title=\"grant webcam access\" style=\"height: 100%\"><!></div>"), Ar = u("<div class=\"icon-with-text svelte-1u6j5e8\"><div class=\"icon color-primary svelte-1u6j5e8\" title=\"spinner\"><!></div> </div>"), jr = u("<div class=\"icon-with-text svelte-1u6j5e8\"><div class=\"icon color-primary svelte-1u6j5e8\" title=\"stop recording\"><!></div> </div>"), Mr = u("<div class=\"icon-with-text svelte-1u6j5e8\"><div class=\"icon color-primary svelte-1u6j5e8\" title=\"start recording\"><!></div> </div>"), Nr = u("<button class=\"icon svelte-1u6j5e8\" aria-label=\"select input source\"><!></button>"), Pr = u("<option class=\"svelte-1u6j5e8\"> </option>"), Fr = u("<button class=\"inset-icon svelte-1u6j5e8\"><!></button><!>", 1), Ir = u("<select class=\"select-wrap svelte-1u6j5e8\" aria-label=\"select source\"><!></select>"), Lr = u("<div class=\"button-wrap svelte-1u6j5e8\"><button class=\"svelte-1u6j5e8\"><!></button> <!></div> <!>", 1), Rr = u("<div><!> <!>  <video></video> <!></div>", 2);
function zr(e, t) {
	Se(t, !1);
	var o = this && this.__awaiter || function(e, t, n, r) {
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
	let c = V(), l = V([]), u = V(null), d = V(null), p = M(t, "time_limit", 8, null), m = V("closed"), g = M(t, "on_change_cb", 8), _ = M(t, "reject_cb", 8), y = M(t, "mode", 8);
	Math.random().toString(36).substring(2);
	let S = M(t, "rtp_params", 24, () => ({})), C = M(t, "icon", 8, void 0), w = M(t, "icon_button_color", 8, "var(--color-accent)"), O = M(t, "icon_radius", 8, 50), A = M(t, "pulse_color", 8, "var(--color-accent)"), j = M(t, "button_labels", 8), ee = M(t, "connection_state", 8, "unset"), P = M(t, "full_screen", 8, !0), F = (e) => {
		e === "closed" ? (Z(d, null), Z(m, "closed")) : e === "waiting" ? Z(m, "waiting") : Z(m, "open");
	}, I = M(t, "track_constraints", 8, null), ne = M(t, "rtc_configuration", 12);
	M(t, "stream_every", 8, 1);
	let z = M(t, "server", 8), H = M(t, "include_audio", 8), U = M(t, "i18n", 8), ie = _e();
	me(() => {
		document.createElement("canvas"), P() && W();
	});
	let ae = (e) => o(void 0, void 0, void 0, function* () {
		let t = e.target.value;
		yield hr(H(), b(c), t, I()).then((e) => o(void 0, void 0, void 0, function* () {
			ce = e, Z(u, b(l).find((e) => e.deviceId === t) || null), Z(ve, !1);
		}));
	});
	function W() {
		return o(this, void 0, void 0, function* () {
			try {
				hr(H(), b(c), null, I()).then((e) => o(this, void 0, void 0, function* () {
					Z(le, !0), Z(l, yield pr()), ce = e;
				})).then(() => gr(b(l))).then((e) => {
					Z(l, e);
					let t = ce.getTracks().map((e) => e.getSettings()?.deviceId)[0];
					Z(u, t && e.find((e) => e.deviceId === t) || b(l)[0]);
				}), navigator.mediaDevices && navigator.mediaDevices.getUserMedia || ie("error", U()("image.no_webcam_support"));
			} catch (e) {
				if (e instanceof DOMException && e.name == "NotAllowedError") ie("error", U()("image.allow_webcam_access"));
				else throw e;
			}
		});
	}
	let se = (e) => {
		e.type === "end_stream" ? (g()(e), Z(m, "closed"), xr(q), W()) : (console.debug("calling on_change_cb with msg", e), g()(e));
	}, ce, le = V(!1), q, ue = M(t, "webrtc_id", 12);
	function J() {
		return o(this, void 0, void 0, function* () {
			if (b(m) === "closed") {
				ie("start_recording"), yield z().turn().then((e) => {
					e.error ? ie("error", e.error) : (ne(e), console.info("rtc_configuration", e));
				}), q = new RTCPeerConnection(ne()), q.addEventListener("connectionstatechange", (e) => o(this, void 0, void 0, function* () {
					switch (q.connectionState) {
						case "connected":
							Z(m, "open"), Z(d, p()), ie("tick");
							break;
						case "disconnected":
							Z(m, "closed"), Z(d, null), xr(q), yield W();
							break;
						case "failed": Z(m, "closed"), Z(d, null), ie("error", "Connection failed!"), xr(q);
					}
				})), Z(m, "waiting"), ue(Math.random().toString(36).substring(2));
				let e = setTimeout(() => {
					g()({ type: "connection_timeout" });
				}, 1e4);
				vr(ce, q, y() === "send" ? null : b(c), z().offer, ue(), "video", se, S(), void 0, _()).then((t) => {
					clearTimeout(e), q = t;
				}).catch(() => {
					clearTimeout(e), console.info("catching"), Z(m, "closed");
				});
			} else ie("stop_recording"), xr(q), Z(m, "closed"), Z(d, null), yield W();
		});
	}
	function ge(e) {
		return o(this, void 0, void 0, function* () {
			(e === "open" && b(le) && b(m) === "closed" || e === "closed" && b(le) && b(m) === "open") && (yield J(), e = "unset");
		});
	}
	let ve = V(!1);
	function ye(e, t) {
		let n = (n) => {
			e && !e.contains(n.target) && !n.defaultPrevented && t(n);
		};
		return document.addEventListener("click", n, !0), { destroy() {
			document.removeEventListener("click", n, !0);
		} };
	}
	function Ce(e) {
		e.preventDefault(), e.stopPropagation(), Z(ve, !1);
	}
	let Q = () => b(c).srcObject;
	N(() => k(ee()), () => {
		ge(ee());
	}), de();
	var we = {
		modify_stream: F,
		click_outside: ye
	};
	fe();
	var $ = Rr();
	let Te;
	var Ee = X($);
	ur(Ee, { get time_limit() {
		return b(d);
	} });
	var De = K(Ee, 2), Oe = (e) => {
		var t = Or();
		let n;
		var r = X(t);
		{
			let e = te(() => C() || lt);
			Dr(r, {
				get stream_state() {
					return b(m);
				},
				audio_source_callback: Q,
				get icon() {
					return b(e);
				},
				get icon_button_color() {
					return w();
				},
				get pulse_color() {
					return A();
				},
				get icon_radius() {
					return O();
				}
			});
		}
		v(t), Y(() => n = s(t, 1, "audio-indicator svelte-1u6j5e8", null, n, { "full-screen": P() || P() === null })), T(e, t);
	};
	x(De, (e) => {
		b(m) === "open" && H() && e(Oe);
	});
	var ke = K(De, 2);
	ke.autoplay = !0, ke.playsInline = !0;
	let Ae;
	re(ke, (e) => Z(c, e), () => b(c));
	var je = K(ke, 2), Me = (e) => {
		var t = kr();
		fr(X(t), { $$events: { click: async () => W() } }), v(t), oe(1, t, () => cr, () => ({
			delay: 100,
			duration: 200
		})), T(e, t);
	}, Ne = (e) => {
		var t = Lr(), i = L(t), o = X(i);
		r(o, "aria-label", "start stream");
		var s = X(o), c = (e) => {
			var t = Ar(), r = X(t);
			Tt(X(r), {}), v(r);
			var i = K(r);
			v(t), Y((e) => n(i, ` ${e ?? ""}`), [() => (k(j()), k(U()), R(() => j().waiting || U()("audio.waiting")))]), T(e, t);
		}, d = (e) => {
			var t = jr(), r = X(t);
			ht(X(r), {}), v(r);
			var i = K(r);
			v(t), Y((e) => n(i, ` ${e ?? ""}`), [() => (k(j()), k(U()), R(() => j().stop || U()("audio.stop")))]), T(e, t);
		}, p = (e) => {
			var t = Mr(), r = X(t);
			$e(X(r), {}), v(r);
			var i = K(r);
			v(t), Y((e) => n(i, ` ${e ?? ""}`), [() => (k(j()), k(U()), R(() => j().start || U()("audio.record")))]), T(e, t);
		};
		x(s, (e) => {
			b(m) === "waiting" ? e(c) : b(m) === "open" ? e(d, 1) : e(p, -1);
		}), v(o);
		var g = K(o, 2), _ = (e) => {
			var t = Nr();
			at(X(t), {}), v(t), D("click", t, () => Z(ve, !0)), T(e, t);
		};
		x(g, (e) => {
			e(_);
		}), v(i);
		var y = K(i, 2), S = (e) => {
			var t = Ir();
			be(t, () => {
				var e = X(t), r = Fr(), i = L(r);
				at(X(i), {}), v(i);
				var a = K(i), o = (e) => {
					var t = Pr(), r = pe(t, !0);
					t.value = t.__value = "", Y((e) => n(r, e), [() => (k(U()), R(() => U()("common.no_devices")))]), T(e, t);
				}, s = (e) => {
					var t = E(), r = L(t);
					f(r, 1, () => b(l), h, (e, t) => {
						var r = Pr(), i = pe(r, !0), a = {};
						Y(() => {
							xe(r, (b(u), b(t), R(() => b(u).deviceId === b(t).deviceId))), n(i, (b(t), R(() => b(t).label))), a !== (a = (b(t), R(() => b(t).deviceId))) && (r.value = (r.__value = a) ?? "");
						}), T(e, r);
					}), T(e, t);
				};
				x(a, (e) => {
					b(l), R(() => b(l).length === 0) ? e(o) : e(s, -1);
				}), D("click", i, G(() => Z(ve, !1))), T(e, r);
			}), a(t, (e, t) => ye?.(e, t), () => Ce), he(() => D("change", t, ae)), T(e, t);
		};
		x(y, (e) => {
			b(ve) && b(u) && e(S);
		}), D("click", o, J), T(e, t);
	};
	return x(je, (e) => {
		!b(le) && !P() ? e(Me) : e(Ne, -1);
	}), v($), Y(() => {
		Te = s($, 1, "wrap svelte-1u6j5e8", null, Te, { "full-screen": P() || P() === null }), Ae = s(ke, 1, "svelte-1u6j5e8", null, Ae, {
			hide: !b(le),
			flip: b(m) != "open" || b(m) === "open" && H()
		});
	}), T(e, $), B(t, "modify_stream", F), B(t, "click_outside", ye), i(we);
}
// frontend/shared/InteractiveVideo.svelte
var Br = u("<!> <div data-testid=\"video\" class=\"video-container svelte-nahhs6\"><!></div>", 1);
function Vr(e, t) {
	Se(t, !1);
	let n = M(t, "value", 12, null), r = M(t, "label", 8, void 0), a = M(t, "show_label", 8, !0), o = M(t, "include_audio", 8), s = M(t, "i18n", 8);
	M(t, "active_source", 8, "webcam"), M(t, "handle_reset_value", 8, () => {}), M(t, "stream_handler", 8);
	let c = M(t, "time_limit", 8, null), l = M(t, "button_labels", 8), u = M(t, "server", 8), d = M(t, "rtc_configuration", 8), f = M(t, "track_constraints", 24, () => ({})), p = M(t, "mode", 8), m = M(t, "on_change_cb", 8), h = M(t, "reject_cb", 8), g = M(t, "rtp_params", 24, () => ({})), _ = M(t, "icon", 8, void 0), y = M(t, "icon_button_color", 8, "var(--color-accent)"), x = M(t, "pulse_color", 8, "var(--color-accent)"), S = M(t, "icon_radius", 8, 50), C = M(t, "connection_state", 8, "unset"), w = M(t, "full_screen", 8, !0), E = _e();
	N(() => {}, () => {
		E("drag", !1);
	}), de(), fe();
	var D = Br(), O = L(D);
	{
		let e = te(() => a() && !w()), t = te(() => r() || "Video");
		We(O, {
			get show_label() {
				return b(e);
			},
			get Icon() {
				return yt;
			},
			get label() {
				return b(t);
			}
		});
	}
	var k = K(O, 2);
	zr(X(k), {
		get rtc_configuration() {
			return d();
		},
		get include_audio() {
			return o();
		},
		get time_limit() {
			return c();
		},
		get track_constraints() {
			return f();
		},
		get mode() {
			return p();
		},
		get rtp_params() {
			return g();
		},
		get on_change_cb() {
			return m();
		},
		get icon() {
			return _();
		},
		get icon_button_color() {
			return y();
		},
		get pulse_color() {
			return x();
		},
		get icon_radius() {
			return S();
		},
		get button_labels() {
			return l();
		},
		get i18n() {
			return s();
		},
		stream_every: .5,
		get server() {
			return u();
		},
		get reject_cb() {
			return h();
		},
		get connection_state() {
			return C();
		},
		get full_screen() {
			return w();
		},
		get webrtc_id() {
			return n();
		},
		set webrtc_id(e) {
			n(e);
		},
		$$events: {
			error: function(e) {
				ne.call(this, t, e);
			},
			start_recording: function(e) {
				ne.call(this, t, e);
			},
			stop_recording: function(e) {
				ne.call(this, t, e);
			},
			tick: function(e) {
				ne.call(this, t, e);
			}
		},
		$$legacy: !0
	}), v(k), T(e, D), i();
}
// frontend/node_modules/@ffmpeg/ffmpeg/dist/esm/const.js
var Hr;
(function(e) {
	e.LOAD = "LOAD", e.EXEC = "EXEC", e.FFPROBE = "FFPROBE", e.WRITE_FILE = "WRITE_FILE", e.READ_FILE = "READ_FILE", e.DELETE_FILE = "DELETE_FILE", e.RENAME = "RENAME", e.CREATE_DIR = "CREATE_DIR", e.LIST_DIR = "LIST_DIR", e.DELETE_DIR = "DELETE_DIR", e.ERROR = "ERROR", e.DOWNLOAD = "DOWNLOAD", e.PROGRESS = "PROGRESS", e.LOG = "LOG", e.MOUNT = "MOUNT", e.UNMOUNT = "UNMOUNT";
})(Hr ||= {});
// frontend/node_modules/@ffmpeg/ffmpeg/dist/esm/types.js
var Ur;
(function(e) {
	e.MEMFS = "MEMFS", e.NODEFS = "NODEFS", e.NODERAWFS = "NODERAWFS", e.IDBFS = "IDBFS", e.WORKERFS = "WORKERFS", e.PROXYFS = "PROXYFS";
})(Ur ||= {});
// frontend/shared/utils.ts
var Wr = (e) => {
	let t = [
		"B",
		"KB",
		"MB",
		"GB",
		"PB"
	], n = 0;
	for (; e > 1024;) e /= 1024, n++;
	let r = t[n];
	return e.toFixed(1) + " " + r;
}, Gr = () => !0;
function Kr(e, { autoplay: t }) {
	async function n() {
		t && await e.play();
	}
	return e.addEventListener("loadeddata", n), { destroy() {
		e.removeEventListener("loadeddata", n);
	} };
}
// frontend/node_modules/@gradio/client/dist/browser.js
function qr(e) {
	return e.includes(".dev.") ? `https://moon-${e.split(".")[1]}.dev.spaces.huggingface.tech` : e.endsWith(".hf.space") ? "https://huggingface.co" : null;
}
var Jr = "gradio-console", Yr = 4096, Xr = 1e4, Zr = "[Unserializable]", Qr = 100, $r = 1e3, ei = [
	"log",
	"info",
	"warn",
	"error",
	"debug"
], ti = "https://huggingface.co", ni = /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/;
function ri(e, t) {
	return typeof e == "string" ? e === ti || ni.test(e) ? !0 : typeof t == "string" && t.includes(".dev.") ? e === qr(t) : !1 : !1;
}
function ii(e, t = {}) {
	try {
		let t = e.parent;
		if (!t || t === e) return null;
	} catch {
		return null;
	}
	let n = ci(), r = "", i = null;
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
				text: li(r.text)
			};
			typeof r.stack == "string" && (a.stack = li(r.stack)), d.push(a), d.length > 100 && (c += d.length - 100, d.splice(0, d.length - 100));
		});
	}
	function h(t) {
		p(() => {
			let i = t?.data;
			if (typeof i != "object" || !i || i.protocol !== "gradio-console" || i.type !== "get") return;
			let a = e.parent;
			if (!a || t.source !== a) return;
			let o = t.origin;
			if (!ri(o, e.location.hostname)) return;
			l = !0, u !== null && (clearTimeout(u), u = null), b();
			let s = {
				protocol: Jr,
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
		m("exception", () => t == null ? { text: (typeof n == "string" && n ? n : "Unknown error") + r } : ui([t]));
	}
	function _(e) {
		let t;
		try {
			t = e?.reason;
		} catch {
			t = void 0;
		}
		m("rejection", () => ui([t]));
	}
	let v = /* @__PURE__ */ new Map(), y = !1;
	function b() {
		y = !0;
		for (let t of ei) if (!v.has(t)) try {
			let n = e.console, r = n[t];
			if (typeof r != "function") continue;
			let i = function(...e) {
				try {
					return r.apply(this, e);
				} finally {
					y && m(t, () => ui(e));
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
		}, Xr));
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
var ai = Symbol.for("gradio.console_forward");
function oi(e = {}) {
	try {
		if (typeof window > "u" || typeof window.addEventListener != "function") return null;
		let t = window, n = t[ai];
		if (n !== void 0) return n?.configure(e), n;
		let r = ii(window, e);
		return t[ai] = r, r;
	} catch {
		return null;
	}
}
function si() {
	try {
		if (typeof window > "u" || qr(window.location.hostname) === null) return;
		oi();
	} catch {}
}
function ci() {
	try {
		let e = globalThis.crypto;
		if (e && typeof e.randomUUID == "function") return e.randomUUID();
	} catch {}
	return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
}
function li(e) {
	return e.length > 4096 ? e.slice(0, Yr) : e;
}
function ui(e) {
	let t = [], n, r = !1;
	for (let i of e) {
		if (!r && i instanceof Error) {
			r = !0;
			try {
				typeof i.stack == "string" && (n = i.stack);
			} catch {}
		}
		t.push(di(i));
	}
	let i = { text: li(t.join(" ")) };
	return n !== void 0 && (i.stack = li(n)), i;
}
function di(e) {
	try {
		return typeof e == "string" ? e : e instanceof Error ? `${e.name}: ${e.message}` : fi(e) ?? String(e);
	} catch {
		try {
			return String(e);
		} catch {
			return Zr;
		}
	}
}
function fi(e) {
	let t = 0;
	return JSON.stringify(e, (e, n) => {
		if (++t > $r) return "…";
		if (typeof n != "object" || !n) return n;
		if (ArrayBuffer.isView(n) || n instanceof ArrayBuffer) {
			let e = "length" in n ? n.length : n.byteLength;
			return `[${n.constructor?.name ?? "ArrayBuffer"} length ${e}]`;
		}
		if (Array.isArray(n) && n.length > Qr) {
			let e = n.slice(0, Qr);
			return e.push(`…[${n.length - Qr} more]`), e;
		}
		return n;
	});
}
typeof process < "u" && process.versions && process.versions.node, TransformStream;
var pi = "gradio:run-history:";
`${pi}`, `${pi}`, `${pi}`, si();
// frontend/Example.svelte
var mi = u("<div><video></video></div>", 2), hi = u("<div> </div>");
function gi(e, t) {
	Se(t, !1);
	var a = this && this.__awaiter || function(e, t, n, r) {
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
	let o = M(t, "type", 8), c = M(t, "selected", 8, !1), l = M(t, "value", 8);
	M(t, "loop", 8);
	let u = V();
	function d() {
		return a(this, void 0, void 0, function* () {
			j(u, b(u).muted = !0), j(u, b(u).playsInline = !0), j(u, b(u).controls = !1), b(u).setAttribute("muted", ""), yield b(u).play(), b(u).pause();
		});
	}
	fe();
	var f = E(), p = L(f), m = (e) => {
		var t = E(), i = L(t), a = (e) => {
			var t = mi();
			let n;
			var i = X(t), a = Q(() => b(u).play.bind(b(u))), f = Q(() => b(u).pause.bind(b(u)));
			re(i, (e) => Z(u, e), () => b(u)), v(t), Y(() => {
				n = s(t, 1, "container svelte-s3apn9", null, n, {
					table: o() === "table",
					gallery: o() === "gallery",
					selected: c()
				}), r(i, "src", (k(l()), R(() => l()?.video.url)));
			}), D("loadeddata", i, d), D("mouseover", i, function(...e) {
				b(a)?.apply(this, e);
			}), D("mouseout", i, function(...e) {
				b(f)?.apply(this, e);
			}), T(e, t);
		}, f = Q(() => (k(Gr), R(Gr))), p = (e) => {
			var t = hi(), r = pe(t, !0);
			Y(() => n(r, l())), T(e, t);
		};
		x(i, (e) => {
			b(f) ? e(a) : e(p, -1);
		}), T(e, t);
	};
	x(p, (e) => {
		l() && e(m);
	}), T(e, f), i();
}
// frontend/shared/StaticVideo.svelte
var _i = u("<!> <!> <div class=\"wrap svelte-1uhvun6\"><video crossorigin=\"anonymous\"><track kind=\"captions\"/></video></div>", 3);
function vi(e, t) {
	let n = U(t, [
		"children",
		"$$slots",
		"$$events",
		"$$legacy"
	]);
	Se(t, !1);
	var a = this && this.__awaiter || function(e, t, n, r) {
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
	let o = M(t, "value", 12, null), c = M(t, "label", 8, void 0), l = M(t, "show_label", 8, !0), u = M(t, "rtc_configuration", 12, null), d = M(t, "on_change_cb", 8), f = M(t, "server", 8), p = V(), m = V(Math.random().toString(36).substring(2)), h = V(), g = _e(), _ = (e) => {
		e.type === "end_stream" ? (d()(e), Z(y, "closed"), xr(b(h))) : (console.debug("calling on_change_cb with msg", e), d()(e));
	}, y = V("closed");
	N(() => (k(o()), b(m), k(f()), k(u()), b(h), k(d()), b(p)), () => {
		if (o() === "start_webrtc_stream") {
			Z(m, Math.random().toString(36).substring(2)), f().turn().then((e) => {
				u(e);
			}).catch((e) => {
				g("error", e);
			}), o(b(m)), Z(h, new RTCPeerConnection(u())), b(h).addEventListener("connectionstatechange", (e) => a(void 0, void 0, void 0, function* () {
				switch (b(h).connectionState) {
					case "connected":
						Z(y, "open"), g("tick");
						break;
					case "disconnected":
						xr(b(h));
						break;
					case "failed": Z(y, "closed"), g("error", "Connection failed!"), xr(b(h));
				}
			}));
			let e = setTimeout(() => {
				d()({ type: "connection_timeout" });
			}, 1e4);
			vr(null, b(h), b(p), f().offer, b(m), "video", _).then((t) => {
				clearTimeout(e), Z(h, t);
			}).catch(() => {
				clearTimeout(e), g("error", "Too many concurrent users. Come back later!");
			});
		}
	}), de(), fe();
	var S = _i(), C = L(S);
	{
		let e = te(() => c() || "Video");
		We(C, {
			get show_label() {
				return l();
			},
			get Icon() {
				return yt;
			},
			get label() {
				return b(e);
			}
		});
	}
	var w = K(C, 2), E = (e) => {
		Ye(e, {
			unpadded_box: !0,
			size: "large",
			children: (e, t) => {
				yt(e, {});
			},
			$$slots: { default: !0 }
		});
	};
	x(w, (e) => {
		o() === "__webrtc_value__" && e(E);
	});
	var O = K(w, 2), A = X(O), j = Q(() => g.bind(null, "loadeddata")), ee = Q(() => g.bind(null, "click")), P = Q(() => g.bind(null, "play")), F = Q(() => g.bind(null, "pause")), I = Q(() => g.bind(null, "ended")), z = Q(() => g.bind(null, "mouseover")), B = Q(() => g.bind(null, "mouseout")), H = Q(() => g.bind(null, "focus")), ie = Q(() => g.bind(null, "blur"));
	A.autoplay = !0;
	let ae;
	re(A, (e) => Z(p, e), () => b(p)), v(O), Y(() => {
		r(A, "data-testid", (k(n), R(() => n["data-testid"]))), ae = s(A, 1, "svelte-1uhvun6", null, ae, { hidden: o() === "__webrtc_value__" });
	}), D("loadeddata", A, function(...e) {
		b(j)?.apply(this, e);
	}), D("click", A, function(...e) {
		b(ee)?.apply(this, e);
	}), D("play", A, function(...e) {
		b(P)?.apply(this, e);
	}), D("pause", A, function(...e) {
		b(F)?.apply(this, e);
	}), D("ended", A, function(...e) {
		b(I)?.apply(this, e);
	}), D("mouseover", A, function(...e) {
		b(z)?.apply(this, e);
	}), D("mouseout", A, function(...e) {
		b(B)?.apply(this, e);
	}), D("focus", A, function(...e) {
		b(H)?.apply(this, e);
	}), D("blur", A, function(...e) {
		b(ie)?.apply(this, e);
	}), D("load", A, function(e) {
		ne.call(this, t, e);
	}), T(e, S), i();
}
// frontend/shared/AudioWave.svelte
var yi = u("<div><div><!></div></div>"), bi = u("<div><svg><defs class=\"svelte-1tmxr3k\"><linearGradient id=\"waveGradient1\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\" class=\"svelte-1tmxr3k\"><stop offset=\"0%\" style=\"stop-color:var(--color-accent);stop-opacity:0.8\" class=\"svelte-1tmxr3k\"></stop><stop offset=\"50%\" style=\"stop-color:var(--color-accent);stop-opacity:0.9\" class=\"svelte-1tmxr3k\"></stop><stop offset=\"100%\" style=\"stop-color:var(--color-accent);stop-opacity:0.8\" class=\"svelte-1tmxr3k\"></stop></linearGradient><linearGradient id=\"waveGradient2\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\" class=\"svelte-1tmxr3k\"><stop offset=\"0%\" style=\"stop-color:var(--color-accent);stop-opacity:0.6\" class=\"svelte-1tmxr3k\"></stop><stop offset=\"50%\" style=\"stop-color:var(--color-accent);stop-opacity:0.7\" class=\"svelte-1tmxr3k\"></stop><stop offset=\"100%\" style=\"stop-color:var(--color-accent);stop-opacity:0.6\" class=\"svelte-1tmxr3k\"></stop></linearGradient><linearGradient id=\"waveGradient3\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\" class=\"svelte-1tmxr3k\"><stop offset=\"0%\" style=\"stop-color:var(--color-accent);stop-opacity:0.4\" class=\"svelte-1tmxr3k\"></stop><stop offset=\"50%\" style=\"stop-color:var(--color-accent);stop-opacity:0.5\" class=\"svelte-1tmxr3k\"></stop><stop offset=\"100%\" style=\"stop-color:var(--color-accent);stop-opacity:0.4\" class=\"svelte-1tmxr3k\"></stop></linearGradient><filter id=\"glow\" class=\"svelte-1tmxr3k\"><feGaussianBlur stdDeviation=\"2\" result=\"coloredBlur\" class=\"svelte-1tmxr3k\"></feGaussianBlur><feMerge class=\"svelte-1tmxr3k\"><feMergeNode in=\"coloredBlur\" class=\"svelte-1tmxr3k\"></feMergeNode><feMergeNode in=\"SourceGraphic\" class=\"svelte-1tmxr3k\"></feMergeNode></feMerge></filter></defs><path class=\"wave-path wave-layer-3 svelte-1tmxr3k\" stroke=\"url(#waveGradient3)\" stroke-width=\"1.5\" fill=\"none\" filter=\"url(#glow)\"></path><path class=\"wave-path wave-layer-2 svelte-1tmxr3k\" stroke=\"url(#waveGradient2)\" stroke-width=\"2\" fill=\"none\" filter=\"url(#glow)\"></path><path class=\"wave-path wave-layer-1 svelte-1tmxr3k\" stroke=\"url(#waveGradient1)\" stroke-width=\"2.5\" fill=\"none\" filter=\"url(#glow)\"></path></svg></div>"), xi = u("<div><!></div>");
function Si(e, t) {
	Se(t, !1);
	let n = V(), r = V(), a = M(t, "stream_state", 8, "closed"), o = M(t, "audio_source_callback", 8), c = M(t, "icon", 8, void 0), l = M(t, "icon_button_color", 8, "var(--color-accent)"), u = M(t, "pulse_color", 8, "var(--color-accent)"), d = M(t, "pending", 8, !1), f = M(t, "icon_radius", 8, 50), p = M(t, "full_screen", 8, !0), m, h, g, _, y = M(t, "pulseScale", 8, 1), S = V(), w = [], E = [], D = 0, O;
	le(() => {
		_ && cancelAnimationFrame(_), O && cancelAnimationFrame(O), m && m.close();
	});
	function A() {
		O && cancelAnimationFrame(O), w = Array(b(n)).fill(.1), E = Array(b(n)).fill(0), j();
	}
	function j() {
		D += .012;
		for (let e = 0; e < b(n); e++) {
			let t = .15 + Math.sin(D * .5 + e * .3) * .05;
			w[e] = t, E[e] = D * (.3 + e * .05);
		}
		P(), (a() === "closed" || a() === "waiting") && (O = requestAnimationFrame(j));
	}
	function ee() {
		O && cancelAnimationFrame(O), m = new (window.AudioContext || window.webkitAudioContext)(), h = m.createAnalyser(), m.createMediaStreamSource(o()()).connect(h), h.fftSize = 128, h.smoothingTimeConstant = .85, g = new Uint8Array(h.frequencyBinCount), w = Array(b(n)).fill(0), E = Array(b(n)).fill(0), te();
	}
	function te() {
		h.getByteFrequencyData(g), D += .016;
		for (let e = 0; e < b(n); e++) {
			let t = Math.floor(e / b(n) * g.length), r = g[t] / 255 * .8 + .2;
			w[e] = r, E[e] = D * (.5 + e * .1);
		}
		P(), _ = requestAnimationFrame(te);
	}
	function P() {
		b(S) && b(S).querySelectorAll(".wave-path").forEach((e, t) => {
			let n = F(t);
			e.setAttribute("d", n);
		});
	}
	function F(e) {
		let t = (b(S) === null || b(S) === void 0 ? void 0 : b(S).clientWidth) || 400, n = (p() ? 300 : 64) / 2, r = `M 0 ${n}`;
		for (let i = 0; i <= 100; i++) {
			let a = i / 100 * t, o = i / 100 * Math.PI * 4, s = 1 + e * .3, c = E[e] || 0, l = p() ? 60 : 20, u = 0;
			for (let e = 0; e < Math.min(4, w.length); e++) {
				let t = 1 / (e + 1);
				u += (w[e] || 0) * t;
			}
			u = u * l * (.6 + e * .1);
			let d = Math.sin(o * s + c) * u, f = Math.cos(o * s * 1.3 + c * .7) * u * .3, m = n + d + f;
			i === 0 ? r = `M ${a} ${m}` : r += ` L ${a} ${m}`;
		}
		return r;
	}
	N(() => (k(p()), k(c())), () => {
		Z(n, p() && !c() ? 32 : 16);
	}), N(() => k(c()), () => {
		Z(r, c() ? "128px" : "100%");
	}), N(() => k(a()), () => {
		a() === "open" && ee();
	}), N(() => k(a()), () => {
		(a() === "closed" || a() === "waiting") && A();
	}), de(), fe();
	var I = xi();
	let L;
	var R = X(I), ne = (e) => {
		var t = yi();
		let n;
		var r = X(t);
		let i, d;
		Dr(X(r), {
			get stream_state() {
				return a();
			},
			get pulse_color() {
				return u();
			},
			get icon() {
				return c();
			},
			get icon_button_color() {
				return l();
			},
			get icon_radius() {
				return f();
			},
			get audio_source_callback() {
				return o();
			}
		}), v(r), v(t), Y(() => {
			n = s(t, 1, "gradio-webrtc-icon-container svelte-1tmxr3k", null, n, { "full-screen": p() }), i = s(r, 1, "gradio-webrtc-icon svelte-1tmxr3k", null, i, { "full-screen": p() }), d = C(r, "", d, {
				transform: `scale(${y()})`,
				background: l()
			});
		}), T(e, t);
	}, z = (e) => {
		var t = bi();
		let n, i;
		var a = X(t);
		let o;
		v(t), re(t, (e) => Z(S, e), () => b(S)), Y(() => {
			n = s(t, 1, "wave-container svelte-1tmxr3k", null, n, { "full-screen": p() }), i = C(t, "", i, { width: b(r) }), o = s(a, 0, "wave-svg svelte-1tmxr3k", null, o, { "full-screen": p() });
		}), T(e, t);
	};
	x(R, (e) => {
		c() && !d() ? e(ne) : e(z, -1);
	}), v(I), Y(() => L = s(I, 1, "gradio-webrtc-waveContainer svelte-1tmxr3k", null, L, { "full-screen": p() })), T(e, I), i();
}
// frontend/shared/StaticAudio.svelte
var Ci = u("<div class=\"audio-container svelte-1uz81fl\"><!></div>"), wi = u("<!> <audio></audio> <!> <!>", 1);
function Ti(e, t) {
	Se(t, !1);
	var n = this && this.__awaiter || function(e, t, n, r) {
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
	let r = M(t, "value", 12, null), a = M(t, "label", 8, void 0), o = M(t, "show_label", 8, !0), c = M(t, "rtc_configuration", 8, null), l = M(t, "i18n", 8), u = M(t, "on_change_cb", 8), d = M(t, "icon", 8, void 0), f = M(t, "icon_button_color", 8, "var(--color-accent)"), p = M(t, "pulse_color", 8, "var(--color-accent)"), m = M(t, "icon_radius", 8, 50), h = M(t, "server", 8), g = V("closed"), _ = V(), y, S = Math.random().toString(36).substring(2), C = (e) => {
		e.type === "end_stream" ? (u()(e), Z(g, "closed"), xr(y)) : (console.debug("calling on_change_cb with msg", e), u()(e));
	}, w = _e();
	function E(e) {
		return n(this, void 0, void 0, function* () {
			if (e === "start_webrtc_stream") {
				Z(g, "waiting"), S = Math.random().toString(36).substring(2), e = S, y = new RTCPeerConnection(c()), y.addEventListener("connectionstatechange", (e) => n(this, void 0, void 0, function* () {
					switch (y.connectionState) {
						case "connected":
							console.info("connected"), Z(g, "open"), w("tick");
							break;
						case "disconnected":
							console.info("closed"), xr(y);
							break;
						case "failed": Z(g, "closed"), w("error", "Connection failed!"), xr(y);
					}
				}));
				let t = setTimeout(() => {
					u()({ type: "connection_timeout" });
				}, 1e4);
				vr(null, y, b(_), h().offer, S, "audio", C).then((e) => {
					clearTimeout(t), y = e;
				}).catch(() => {
					clearTimeout(t), console.info("catching"), w("error", "Too many concurrent users. Come back later!");
				});
			}
			return e;
		});
	}
	N(() => k(r()), () => {
		E(r()).then((e) => {
			r(e);
		});
	}), de(), fe();
	var O = wi(), A = L(O);
	{
		let e = te(() => (k(a()), k(l()), R(() => a() || l()("audio.audio"))));
		We(A, {
			get show_label() {
				return o();
			},
			get Icon() {
				return dt;
			},
			float: !1,
			get label() {
				return b(e);
			}
		});
	}
	var j = K(A, 2);
	s(j, 1, "standard-player svelte-1uz81fl", null, {}, { hidden: !0 }), re(j, (e) => Z(_, e), () => b(_));
	var ee = K(j, 2), P = (e) => {
		var t = Ci();
		Si(X(t), {
			audio_source_callback: () => b(_).srcObject,
			get stream_state() {
				return b(g);
			},
			get icon() {
				return d();
			},
			get icon_button_color() {
				return f();
			},
			get pulse_color() {
				return p();
			},
			get icon_radius() {
				return m();
			}
		}), v(t), T(e, t);
	};
	x(ee, (e) => {
		r() !== "__webrtc_value__" && e(P);
	});
	var F = K(ee, 2), I = (e) => {
		Ye(e, {
			size: "small",
			children: (e, t) => {
				dt(e, {});
			},
			$$slots: { default: !0 }
		});
	};
	x(F, (e) => {
		r() === "__webrtc_value__" && e(I);
	}), D("load", j, function(e) {
		ne.call(this, t, e);
	}), D("ended", j, () => w("stop")), D("play", j, () => w("play")), T(e, O), i();
}
// frontend/shared/MicrophoneMuted.svelte
var Ei = m("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100%\" height=\"100%\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"feather feather-mic\"><path d=\"M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z\"></path><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"></path><line x1=\"12\" y1=\"19\" x2=\"12\" y2=\"23\"></line><line x1=\"8\" y1=\"23\" x2=\"16\" y2=\"23\"></line><line x1=\"1\" y1=\"1\" x2=\"23\" y2=\"23\"></line></svg>");
function Di(e) {
	var t = Ei();
	T(e, t);
}
// frontend/node_modules/@gradio/textbox/dist/shared/Textbox.svelte
var Oi = u("<div class=\"validation-error svelte-1pdydt5\"> </div>"), ki = u(" <!>", 1), Ai = u("<input data-testid=\"textbox\" type=\"text\"/>"), ji = u("<input data-testid=\"password\" type=\"password\" autocomplete=\"\"/>"), Mi = u("<input data-testid=\"textbox\" type=\"email\" autocomplete=\"email\"/>"), Ni = u("<textarea data-testid=\"textbox\"></textarea>"), Pi = u("<button data-testid=\"submit-button\"><!></button>"), Fi = u("<button data-testid=\"stop-button\"><!></button>"), Ii = u("<label><!> <!> <div class=\"input-container svelte-1pdydt5\"><!> <!> <!></div></label>");
function Li(t, c) {
	Se(c, !0);
	var l = this && this.__awaiter || function(e, t, n, r) {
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
	let u = M(c, "value", 15, ""), d = M(c, "value_is_output", 15, !1), f = M(c, "lines", 3, 1), p = M(c, "placeholder", 3, ""), m = M(c, "info", 3, void 0), h = M(c, "disabled", 3, !1), g = M(c, "show_label", 3, !0), _ = M(c, "container", 3, !0), y = M(c, "max_lines", 3, void 0), w = M(c, "type", 3, "text"), k = M(c, "buttons", 3, null), j = M(c, "oncustombuttonclick", 3, null), N = M(c, "submit_btn", 3, null), ee = M(c, "stop_btn", 3, null), te = M(c, "rtl", 3, !1), P = M(c, "autofocus", 3, !1), I = M(c, "text_align", 3, void 0), R = M(c, "autoscroll", 3, !0), ne = M(c, "max_length", 3, void 0), z = M(c, "html_attributes", 3, null), B = M(c, "validation_error", 3, void 0), V, H = $(!1), U, ie = $(!1), ae = $(0), oe = $(!1), W = $(1), se = !N();
	F(() => {
		y() === void 0 || y() === null ? w() === "text" ? Z(W, Math.max(f(), 20), !0) : Z(W, 1) : Z(W, Math.max(y(), f()), !0);
	}), F(() => {
		u(), B(), V && f() !== b(W) && b(W) > 1 && be({ target: V });
	}), F(() => {
		u() === null && u("");
	}), ce(() => {
		!b(oe) && V && V.offsetHeight + V.scrollTop > V.scrollHeight - 100 && Z(ie, !0);
	});
	let G = () => {
		b(ie) && R() && !b(oe) && V.scrollTo(0, V.scrollHeight);
	};
	function le() {
		return l(this, void 0, void 0, function* () {
			yield e(), c.onchange === null || c.onchange === void 0 || c.onchange(u());
		});
	}
	F(() => {
		P() && V && V.focus(), b(ie) && R() && G(), d(!1);
	}), F(() => {
		u(), le();
	});
	function ue() {
		return l(this, void 0, void 0, function* () {
			if ("clipboard" in navigator) {
				try {
					yield navigator.clipboard.writeText(u()), c.oncopy === null || c.oncopy === void 0 || c.oncopy({ value: u() });
				} catch (e) {
					console.error("COPYING CLIPBOARD FAILED", e);
				}
				de();
			}
		});
	}
	function de() {
		Z(H, !0), U && clearTimeout(U), U = setTimeout(() => {
			Z(H, !1);
		}, 1e3);
	}
	function fe(e) {
		let t = e.target, n = t.value, r = [t.selectionStart, t.selectionEnd];
		c.onselect === null || c.onselect === void 0 || c.onselect({
			value: n.substring(...r),
			index: r
		});
	}
	function me(t) {
		return l(this, void 0, void 0, function* () {
			(t.key === "Enter" && t.shiftKey && f() > 1 || t.key === "Enter" && !t.shiftKey && f() === 1 && b(W) >= 1) && (t.preventDefault(), yield e(), c.onsubmit === null || c.onsubmit === void 0 || c.onsubmit()), yield e(), c.oninput === null || c.oninput === void 0 || c.oninput(u());
		});
	}
	function ge(e) {
		let t = e.target, n = t.scrollTop;
		n < b(ae) && Z(oe, !0), Z(ae, n, !0), n >= t.scrollHeight - t.clientHeight && Z(oe, !1);
	}
	function _e() {
		c.onstop === null || c.onstop === void 0 || c.onstop();
	}
	function ye() {
		c.onsubmit === null || c.onsubmit === void 0 || c.onsubmit();
	}
	function be(t) {
		return l(this, void 0, void 0, function* () {
			if (yield e(), f() === b(W)) return;
			let n = t.target, r = window.getComputedStyle(n), i = parseFloat(r.paddingTop), a = parseFloat(r.paddingBottom), o = parseFloat(r.lineHeight), s = b(W) !== void 0 && i + a + o * b(W), c = i + a + f() * o;
			n.style.height = "1px";
			let l;
			l = s && n.scrollHeight > s ? s : n.scrollHeight < c ? c : n.scrollHeight, n.style.height = `${l}px`, xe(n);
		});
	}
	function xe(e) {
		e.scrollHeight > e.clientHeight + parseFloat(window.getComputedStyle(e).lineHeight) ? e.style.overflowY = "scroll" : e.style.overflowY = "hidden";
	}
	function Ce(e, t) {
		if (!(f() === b(W) || f() === 1 && b(W) === 1)) return e.addEventListener("input", be), t.trim() && (e.style.overflowY = "scroll", be({ target: e })), { destroy: () => e.removeEventListener("input", be) };
	}
	var we = Ii();
	let Te;
	var Ee = X(we), De = (e) => {
		Yt(e, {
			get buttons() {
				return k();
			},
			get on_custom_button_click() {
				return j();
			},
			children: (e, t) => {
				var n = E(), r = L(n), i = (e) => {
					{
						let t = Q(() => b(H) ? Ze : rt), n = Q(() => b(H) ? "Copied" : "Copy");
						qe(e, {
							get Icon() {
								return b(t);
							},
							onclick: ue,
							get label() {
								return b(n);
							}
						});
					}
				}, a = Q(() => k().some((e) => typeof e == "string" && e === "copy"));
				x(r, (e) => {
					b(a) && e(i);
				}), T(e, n);
			},
			$$slots: { default: !0 }
		});
	};
	x(Ee, (e) => {
		g() && k() && k().length > 0 && e(De);
	});
	var Oe = K(Ee, 2);
	{
		let e = Q(() => B() ? !0 : g());
		He(Oe, {
			get show_label() {
				return b(e);
			},
			get info() {
				return m();
			},
			children: (e, t) => {
				o();
				var r = ki(), i = L(r), a = K(i), s = (e) => {
					var t = Oi(), r = pe(t, !0);
					Y(() => n(r, B())), T(e, t);
				};
				x(a, (e) => {
					B() && e(s);
				}), Y(() => n(i, `${c.label ?? ""} `)), T(e, r);
			},
			$$slots: { default: !0 }
		});
	}
	var ke = K(Oe, 2), Ae = X(ke), je = (e) => {
		var t = E(), n = L(t), i = (e) => {
			var t = Ai();
			S(t);
			let n;
			ve(t, P()), re(t, (e) => V = e, () => V), Y(() => {
				n = s(t, 1, "scroll-hide svelte-1pdydt5", null, n, { "validation-error": B() }), r(t, "dir", te() ? "rtl" : "ltr"), r(t, "placeholder", p()), t.disabled = h(), r(t, "maxlength", ne()), C(t, I() ? "text-align: " + I() : ""), r(t, "autocapitalize", z()?.autocapitalize), r(t, "autocorrect", z()?.autocorrect), r(t, "spellcheck", z()?.spellcheck), r(t, "autocomplete", z()?.autocomplete), r(t, "tabindex", z()?.tabindex), r(t, "enterkeyhint", z()?.enterkeyhint), r(t, "lang", z()?.lang), t.dir = t.dir;
			}), D("keypress", t, me), D("blur", t, () => c.onblur?.()), D("select", t, fe), D("focus", t, () => c.onfocus?.()), A(t, u), T(e, t);
		}, a = (e) => {
			var t = ji();
			S(t);
			let n;
			ve(t, P()), re(t, (e) => V = e, () => V), Y(() => {
				n = s(t, 1, "scroll-hide svelte-1pdydt5", null, n, { "validation-error": B() }), r(t, "placeholder", p()), t.disabled = h(), r(t, "maxlength", ne()), r(t, "autocapitalize", z()?.autocapitalize), r(t, "autocorrect", z()?.autocorrect), r(t, "spellcheck", z()?.spellcheck), r(t, "tabindex", z()?.tabindex), r(t, "enterkeyhint", z()?.enterkeyhint), r(t, "lang", z()?.lang);
			}), D("keypress", t, me), D("blur", t, () => c.onblur?.()), D("select", t, fe), D("focus", t, () => c.onfocus?.()), A(t, u), T(e, t);
		}, o = (e) => {
			var t = Mi();
			S(t);
			let n;
			ve(t, P()), re(t, (e) => V = e, () => V), Y(() => {
				n = s(t, 1, "scroll-hide svelte-1pdydt5", null, n, { "validation-error": B() }), r(t, "placeholder", p()), t.disabled = h(), r(t, "maxlength", ne()), r(t, "autocapitalize", z()?.autocapitalize), r(t, "autocorrect", z()?.autocorrect), r(t, "spellcheck", z()?.spellcheck), r(t, "tabindex", z()?.tabindex), r(t, "enterkeyhint", z()?.enterkeyhint), r(t, "lang", z()?.lang);
			}), D("keypress", t, me), D("blur", t, () => c.onblur?.()), D("select", t, fe), D("focus", t, () => c.onfocus?.()), A(t, u), T(e, t);
		};
		x(n, (e) => {
			w() === "text" ? e(i) : w() === "password" ? e(a, 1) : w() === "email" && e(o, 2);
		}), T(e, t);
	}, Me = (e) => {
		var t = Ni();
		q(t), ve(t, P());
		let n;
		a(t, (e, t) => Ce?.(e, t), u), he(() => A(t, u)), re(t, (e) => V = e, () => V), Y(() => {
			r(t, "dir", te() ? "rtl" : "ltr"), r(t, "placeholder", p()), r(t, "rows", f()), t.disabled = h(), r(t, "maxlength", ne()), C(t, I() ? "text-align: " + I() : ""), r(t, "autocapitalize", z()?.autocapitalize), r(t, "autocorrect", z()?.autocorrect), r(t, "spellcheck", z()?.spellcheck), r(t, "autocomplete", z()?.autocomplete), r(t, "tabindex", z()?.tabindex), r(t, "enterkeyhint", z()?.enterkeyhint), r(t, "lang", z()?.lang), n = s(t, 1, "svelte-1pdydt5", null, n, {
				"no-label": !g() && (N() || ee()),
				"validation-error": B()
			}), t.dir = t.dir;
		}), D("keypress", t, me), D("blur", t, () => c.onblur?.()), D("select", t, fe), D("focus", t, () => c.onfocus?.()), D("scroll", t, ge), T(e, t);
	};
	x(Ae, (e) => {
		f() === 1 && b(W) === 1 ? e(je) : e(Me, -1);
	});
	var Ne = K(Ae, 2), Pe = (e) => {
		var t = Pi();
		let r;
		var i = X(t), a = (e) => {
			pt(e, {});
		}, o = (e) => {
			var t = J();
			Y(() => n(t, N())), T(e, t);
		};
		x(i, (e) => {
			N() === !0 ? e(a) : e(o, -1);
		}), v(t), Y(() => r = s(t, 1, "submit-button svelte-1pdydt5", null, r, { "padded-button": N() !== !0 })), O("click", t, ye), T(e, t);
	};
	x(Ne, (e) => {
		N() && e(Pe);
	});
	var Fe = K(Ne, 2), Ie = (e) => {
		var t = Fi();
		let r;
		var i = X(t), a = (e) => {
			ht(e, {
				fill: "none",
				stroke_width: 2.5
			});
		}, o = (e) => {
			var t = J();
			Y(() => n(t, ee())), T(e, t);
		};
		x(i, (e) => {
			ee() === !0 ? e(a) : e(o, -1);
		}), v(t), Y(() => r = s(t, 1, "stop-button svelte-1pdydt5", null, r, { "padded-button": ee() !== !0 })), O("click", t, _e), T(e, t);
	};
	x(Fe, (e) => {
		ee() && e(Ie);
	}), v(ke), v(we), Y(() => Te = s(we, 1, "svelte-1pdydt5", null, Te, {
		container: _(),
		show_textbox_border: se
	})), T(t, we), i();
}
p(["click"]);
// frontend/shared/TextboxWithMic.svelte
var Ri = u("<div class=\"button svelte-1lb6c3q\"><!></div>"), zi = u("<button><div class=\"icon\"><!></div></button>"), Bi = u("<div class=\"input-container svelte-1lb6c3q\"><!> <!> <button><div class=\"icon\"><!></div></button> <!> <button aria-label=\"stop stream\"><div class=\"icon\"><!></div></button></div>");
function Vi(e, t) {
	Se(t, !1);
	var n = this && this.__awaiter || function(e, t, n, r) {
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
	let a = M(t, "value", 12, null), o = M(t, "access_mic", 8), c = M(t, "start_stream", 8), l = M(t, "audio_source_callback", 8), u = M(t, "input_audio_source_callback", 8), d = M(t, "toggleMuteMicrophone", 8), f = M(t, "toggleMute", 8), p = M(t, "on_change_cb", 8), m = M(t, "icon_button_color", 8, "var(--color-accent)"), h = M(t, "pulse_color", 8, "var(--color-accent)"), g = M(t, "stream_state", 8, "closed"), _ = M(t, "mode", 8, "send-receive"), y = M(t, "pending", 8, !1), S = M(t, "is_muted", 8, !1), w = M(t, "is_mic_muted", 8, !1);
	function E() {
		g() === "open" ? d()() : (o()(), c()());
	}
	function O() {
		return n(this, void 0, void 0, function* () {
			yield c()();
		});
	}
	N(() => k(a()), () => {
		console.log("value", a());
	}), de(), fe(), Oe(e, {
		children: (e, t) => {
			var n = Bi(), i = X(n);
			{
				let e = te(() => !y());
				Li(i, {
					label: "",
					show_label: !1,
					root: void 0,
					info: void 0,
					get submit_btn() {
						return b(e);
					},
					get disabled() {
						return y();
					},
					onsubmit: async () => {
						if (g() === "closed") for (await c()(); g() !== "open";) await new Promise((e) => setTimeout(e, 100));
						p()({
							type: "submit",
							data: {
								value: {
									webrtc_id: a().webrtc_id,
									textbox: a().textbox
								},
								is_value_data: !0
							}
						}), console.debug("textbox called submit"), a(a().textbox = "", !0);
					},
					get value() {
						return a().textbox;
					},
					set value(e) {
						a(a().textbox = e, !0);
					},
					$$legacy: !0
				});
			}
			var o = K(i, 2), d = (e) => {
				var t = Ri();
				Tt(X(t), {}), v(t), Y(() => C(t, `fill: ${m()}; stroke: ${m()}; color: ${m()};`)), T(e, t);
			};
			x(o, (e) => {
				y() && e(d);
			});
			var k = K(o, 2);
			s(k, 1, "button svelte-1lb6c3q", null, {}, { "padded-button": !1 });
			var A = X(k), j = X(A), M = (e) => {
				{
					let t = te(() => w() ? Di : lt);
					Dr(e, {
						get audio_source_callback() {
							return u();
						},
						stream_state: "open",
						get icon() {
							return b(t);
						},
						get icon_button_color() {
							return m();
						},
						get pulse_color() {
							return h();
						},
						pulse_intensity_threshold: .99
					});
				}
			}, N = (e) => {
				lt(e, {});
			};
			x(j, (e) => {
				g() === "open" ? e(M) : e(N, -1);
			}), v(A), v(k);
			var ee = K(k, 2), P = (e) => {
				var t = zi();
				let n;
				var i = X(t), a = X(i), o = (e) => {
					{
						let t = te(() => S() ? Ct : xt);
						Dr(e, {
							get audio_source_callback() {
								return l();
							},
							stream_state: "open",
							get icon() {
								return b(t);
							},
							get icon_button_color() {
								return m();
							},
							get pulse_color() {
								return h();
							},
							pulse_intensity_threshold: .8
						});
					}
				}, c = (e) => {
					Ct(e, {});
				}, u = (e) => {
					xt(e, {});
				};
				x(a, (e) => {
					g() === "open" ? e(o) : S() ? e(c, 1) : e(u, -1);
				}), v(i), v(t), Y(() => {
					n = s(t, 1, "button svelte-1lb6c3q", null, n, { hidden: g() === "closed" }), r(t, "aria-label", S() ? "unmute audio" : "mute audio"), C(i, `fill: ${m()}; stroke: ${m()}; color: ${m()};`);
				}), D("click", t, function(...e) {
					f()?.apply(this, e);
				}), T(e, t);
			};
			x(ee, (e) => {
				_() === "send-receive" && e(P);
			});
			var F = K(ee, 2);
			let I;
			var L = X(F);
			ht(X(L), { fill: "none" }), v(L), v(F), v(n), Y(() => {
				C(A, `fill: ${m()}; stroke: ${m()}; color: ${m()};`), I = s(F, 1, "button svelte-1lb6c3q", null, I, { hidden: g() === "closed" }), C(L, `fill: ${m()}; stroke: ${m()}; color: ${m()};`);
			}), D("click", k, E), D("click", F, O), T(e, n);
		},
		$$slots: { default: !0 }
	}), i();
}
// frontend/shared/InteractiveAudio.svelte
var Hi = u("<div title=\"grant webcam access\" style=\"height: 100%; background-color: var(--block-background-fill)\" class=\"svelte-1otl2kv\"><!></div>"), Ui = u("<div class=\"icon-with-text svelte-1otl2kv\"><div class=\"icon color-primary svelte-1otl2kv\" title=\"spinner\"><!></div> </div>"), Wi = u("<div class=\"icon svelte-1otl2kv\" title=\"stop recording\"><!></div>"), Gi = u("<div class=\"icon color-primary svelte-1otl2kv\" title=\"start recording\"><!></div>"), Ki = u("<div class=\"icon-with-text svelte-1otl2kv\"><!> </div>"), qi = u("<div class=\"icon-with-text svelte-1otl2kv\"><div class=\"icon color-primary svelte-1otl2kv\" title=\"start recording\"><!></div> </div>"), Ji = u("<button class=\"icon svelte-1otl2kv\" aria-label=\"select input source\"><!></button>"), Yi = u("<button class=\"mute-button svelte-1otl2kv\"><div class=\"icon svelte-1otl2kv\"><!></div></button>"), Xi = u("<option class=\"svelte-1otl2kv\"> </option>"), Zi = u("<select aria-label=\"select source\"><!></select>"), Qi = u("<!> <!> <div><button class=\"svelte-1otl2kv\"><!></button> <!> <!> <!> <!></div>", 1), $i = u("<!> <div><audio></audio> <!></div>", 1);
function ea(e, t) {
	Se(t, !1);
	var o = this && this.__awaiter || function(e, t, n, r) {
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
	let c = M(t, "mode", 8), l = M(t, "value", 12, null), u = M(t, "label", 8, void 0), d = M(t, "show_label", 8, !0), p = M(t, "rtc_configuration", 12, null), m = M(t, "i18n", 8), g = M(t, "time_limit", 8, null), _ = M(t, "track_constraints", 24, () => ({})), y = M(t, "rtp_params", 24, () => ({})), S = M(t, "on_change_cb", 8), w = M(t, "reject_cb", 8), O = M(t, "icon", 8, void 0), A = M(t, "icon_button_color", 8, "var(--color-accent)"), ee = M(t, "pulse_color", 8, "var(--color-accent)"), P = M(t, "icon_radius", 8, 50), F = M(t, "button_labels", 8), I = M(t, "variant", 8, "wave"), z = M(t, "connection_state", 12, "unset"), B = M(t, "full_screen", 8, !0), H = V(!1), U = V(!1), ie = V();
	me(() => {
		(l() === null || l() === void 0 ? void 0 : l().webrtc_id) === "__webrtc_value__" && Z(ie, new Audio("https://huggingface.co/datasets/freddyaboulton/bucket/resolve/main/pop-sounds.mp3"));
	});
	let ae = (e) => {
		e === "stopword" ? (Z(U, !0), setTimeout(() => {
			Z(U, !1);
		}, 3e3)) : e.type === "end_stream" ? (Z(G, "closed"), xr(q), S()(e)) : (console.debug("calling on_change_cb with msg", e), S()(e));
	}, W = V(!1), se = V(null), ce = M(t, "server", 8), G = V("closed"), le = V(), q, ue = null, J, ge = V(), ve = V(null), ye = V(!1), be = V(!1), Ce = V(!1), we = V(), $ = () => c() === "send" ? J : b(le).srcObject, Te = _e();
	function Ee() {
		return o(this, void 0, void 0, function* () {
			try {
				let e = b(ve) ? Object.assign({ deviceId: { exact: b(ve).deviceId } }, _()) : _();
				J = yield navigator.mediaDevices.getUserMedia({ audio: e });
			} catch (e) {
				if (!navigator.mediaDevices) {
					Te("error", m()("audio.no_device_support"));
					return;
				}
				if (e instanceof DOMException && e.name == "NotAllowedError") {
					Te("error", m()("audio.allow_recording_access"));
					return;
				}
				throw e;
			}
			Z(ge, gr(yield pr(), "audioinput")), Z(ye, !0);
			let e = J.getTracks().map((e) => e.getSettings()?.deviceId)[0];
			Z(ve, e && b(ge).find((t) => t.deviceId === e) || b(ge)[0]);
		});
	}
	function De() {
		return o(this, void 0, void 0, function* () {
			if (b(G) === "open") {
				Te("stop_recording"), xr(q), Z(G, "closed"), Z(se, null), yield Ee(), yield ce().quit_output_stream({ webrtc_id: ue });
				return;
			}
			Te("start_recording"), ue = Math.random().toString(36).substring(2), l(l().webrtc_id = ue, !0), Z(G, "waiting"), yield ce().turn().then((e) => {
				e.error ? Te("error", e.error) : (p(e), console.info("rtc_configuration", e));
			}), q = new RTCPeerConnection(p()), console.info("created"), q.addEventListener("connectionstatechange", (e) => o(this, void 0, void 0, function* () {
				switch (q.connectionState) {
					case "connected":
						console.info("connected"), Z(G, "open"), Z(se, g());
						break;
					case "disconnected":
						console.info("closed"), Z(G, "closed"), Z(se, null), xr(q);
						break;
					case "failed": console.info("failed"), Z(G, "closed"), Z(se, null), Te("error", "Connection failed!"), xr(q);
				}
			})), J = null;
			try {
				yield Ee();
			} catch (e) {
				if (!navigator.mediaDevices) {
					Te("error", m()("audio.no_device_support"));
					return;
				}
				if (e instanceof DOMException && e.name == "NotAllowedError") {
					Te("error", m()("audio.allow_recording_access"));
					return;
				}
				throw e;
			}
			if (J == null) return;
			let e = (e) => {
				e.type === "log" && e.data === "pause_detected" ? Z(H, !0) : e.type === "log" && e.data === "response_starting" && Z(H, !1);
			}, t = setTimeout(() => {
				ae({ type: "connection_timeout" });
			}, 1e4);
			vr(J, q, c() === "send" ? null : b(le), ce().offer, ue, "audio", ae, y(), e, w()).then((e) => {
				clearTimeout(t), q = e;
			}).catch(() => {
				console.info("catching"), clearTimeout(t), Z(G, "closed");
			});
		});
	}
	function Oe(e) {
		e.preventDefault(), e.stopPropagation(), Z(W, !1);
	}
	function ke(e, t) {
		let n = (n) => {
			e && !e.contains(n.target) && !n.defaultPrevented && t(n);
		};
		return document.addEventListener("click", n, !0), { destroy() {
			document.removeEventListener("click", n, !0);
		} };
	}
	let Ae = (e) => o(void 0, void 0, void 0, function* () {
		let t = e.target.value;
		J = yield navigator.mediaDevices.getUserMedia({ audio: Object.assign({ deviceId: { exact: t } }, _()) }), Z(ve, b(ge).find((e) => e.deviceId === t) || null), Z(W, !1);
	});
	function je() {
		b(le) && (j(le, b(le).muted = !b(le).muted), Z(be, b(le).muted));
	}
	function Me() {
		if (J && J.getAudioTracks().length > 0) {
			let e = J.getAudioTracks()[0];
			e.enabled = !e.enabled, Z(Ce, !e.enabled);
		}
	}
	function Ne() {
		return J;
	}
	N(() => (b(U), b(ie)), () => {
		b(U) && b(ie).play();
	}), N(() => (k(z()), b(ye), b(G)), () => {
		z() === "open" && b(ye) && b(G) === "closed" ? (console.log("opening connection"), De(), z("unset")) : z() === "closed" && b(ye) && b(G) === "open" && (console.log("closing connection"), De(), z("unset"));
	}), de(), fe();
	var Pe = $i(), Fe = L(Pe), Ie = (e) => {
		{
			let t = te(() => d() && !B()), n = te(() => (k(u()), k(m()), R(() => u() || m()("audio.audio"))));
			We(e, {
				get show_label() {
					return b(t);
				},
				get Icon() {
					return dt;
				},
				float: !1,
				get label() {
					return b(n);
				}
			});
		}
	};
	x(Fe, (e) => {
		I() !== "textbox" && e(Ie);
	});
	var Le = K(Fe, 2);
	let Re;
	var ze = X(Le);
	s(ze, 1, "standard-player svelte-1otl2kv", null, {}, { hidden: !0 }), re(ze, (e) => Z(le, e), () => b(le));
	var Be = K(ze, 2), Ve = (e) => {
		Vi(e, {
			start_stream: De,
			access_mic: Ee,
			audio_source_callback: $,
			input_audio_source_callback: Ne,
			toggleMuteMicrophone: Me,
			toggleMute: je,
			get on_change_cb() {
				return S();
			},
			get mode() {
				return c();
			},
			get icon_button_color() {
				return A();
			},
			get pulse_color() {
				return ee();
			},
			get pending() {
				return b(H);
			},
			get value() {
				return l();
			},
			set value(e) {
				l(e);
			},
			get stream_state() {
				return b(G);
			},
			set stream_state(e) {
				Z(G, e);
			},
			get is_muted() {
				return b(be);
			},
			set is_muted(e) {
				Z(be, e);
			},
			get is_mic_muted() {
				return b(Ce);
			},
			set is_mic_muted(e) {
				Z(Ce, e);
			},
			$$legacy: !0
		});
	}, He = (e) => {
		var t = Hi();
		fr(X(t), {
			get icon() {
				return lt;
			},
			$$events: { click: async () => Ee() }
		}), v(t), oe(1, t, () => cr, () => ({
			delay: 100,
			duration: 200
		})), T(e, t);
	}, Ue = (e) => {
		var t = Qi(), i = L(t);
		Si(i, {
			audio_source_callback: $,
			get stream_state() {
				return b(G);
			},
			get icon() {
				return O();
			},
			get icon_button_color() {
				return A();
			},
			get pulse_color() {
				return ee();
			},
			get pending() {
				return b(H);
			},
			get icon_radius() {
				return P();
			},
			get full_screen() {
				return B();
			}
		});
		var o = K(i, 2);
		ur(o, { get time_limit() {
			return b(se);
		} });
		var l = K(o, 2);
		let u;
		var d = X(l);
		r(d, "aria-label", "start stream");
		var p = X(d), g = (e) => {
			var t = Ui(), r = X(t);
			Tt(X(r), {}), v(r);
			var i = K(r);
			v(t), Y(() => n(i, ` ${k(F()), R(() => F().waiting || "Connecting...") ?? ""}`)), T(e, t);
		}, _ = (e) => {
			var t = Ki(), r = X(t), i = (e) => {
				var t = Wi();
				Dr(X(t), {
					audio_source_callback: Ne,
					stream_state: "open",
					get icon() {
						return $e;
					},
					get icon_button_color() {
						return A();
					},
					get pulse_color() {
						return ee();
					},
					get full_screen() {
						return B();
					}
				}), v(t), Y(() => C(t, `fill: ${A()}; stroke: ${A()}; color: ${A()};`)), T(e, t);
			}, a = (e) => {
				var t = Gi();
				$e(X(t), {}), v(t), T(e, t);
			};
			x(r, (e) => {
				c() === "send-receive" ? e(i) : e(a, -1);
			});
			var o = K(r);
			v(t), Y((e) => n(o, ` ${e ?? ""}`), [() => (k(F()), k(m()), R(() => F().stop || m()("audio.stop")))]), T(e, t);
		}, y = (e) => {
			var t = qi(), r = X(t);
			$e(X(r), {}), v(r);
			var i = K(r);
			v(t), Y((e) => n(i, ` ${e ?? ""}`), [() => (k(F()), k(m()), R(() => F().start || m()("audio.record")))]), T(e, t);
		};
		x(p, (e) => {
			b(G) === "waiting" ? e(g) : b(G) === "open" ? e(_, 1) : e(y, -1);
		}), v(d), re(d, (e) => Z(we, e), () => b(we));
		var S = K(d, 2), w = (e) => {
			var t = Ji();
			at(X(t), {}), v(t), D("click", t, () => Z(W, !0)), T(e, t);
		};
		x(S, (e) => {
			b(G) === "closed" && e(w);
		});
		var j = K(S, 2), M = (e) => {
			var t = Yi(), n = X(t), i = X(n), a = (e) => {
				Ct(e, {});
			}, o = (e) => {
				xt(e, {});
			};
			x(i, (e) => {
				b(be) ? e(a) : e(o, -1);
			}), v(n), v(t), Y(() => {
				r(t, "aria-label", b(be) ? "unmute audio" : "mute audio"), C(n, `fill: ${A()}; stroke: ${A()}; color: ${A()};`);
			}), D("click", t, je), T(e, t);
		};
		x(j, (e) => {
			b(G) === "open" && c() === "send-receive" && e(M);
		});
		var N = K(j, 2), te = (e) => {
			var t = Yi(), n = X(t), i = X(n), a = (e) => {
				Di(e, {});
			}, o = (e) => {
				lt(e, {});
			};
			x(i, (e) => {
				b(Ce) ? e(a) : e(o, -1);
			}), v(n), v(t), Y(() => {
				r(t, "aria-label", b(Ce) ? "unmute mic" : "mute mic"), C(n, `fill: ${A()}; stroke: ${A()}; color: ${A()};`);
			}), D("click", t, Me), T(e, t);
		}, I = Q(() => (b(G), k(c()), R(() => b(G) === "open" && c().includes("send"))));
		x(N, (e) => {
			b(I) && e(te);
		});
		var ne = K(N, 2), z = (e) => {
			var t = Zi();
			let r;
			var i = X(t), o = (e) => {
				var t = Xi(), r = pe(t, !0);
				t.value = t.__value = "", Y((e) => n(r, e), [() => (k(m()), R(() => m()("common.no_devices")))]), T(e, t);
			}, c = (e) => {
				var t = E(), r = L(t);
				f(r, 1, () => b(ge), h, (e, t) => {
					var r = Xi(), i = pe(r, !0), a = {};
					Y(() => {
						xe(r, (b(ve), b(t), R(() => b(ve).deviceId === b(t).deviceId))), n(i, (b(t), R(() => b(t).label))), a !== (a = (b(t), R(() => b(t).deviceId))) && (r.value = (r.__value = a) ?? "");
					}), T(e, r);
				}), T(e, t);
			};
			x(i, (e) => {
				b(ge), R(() => b(ge).length === 0) ? e(o) : e(c, -1);
			}), v(t), a(t, (e, t) => ke?.(e, t), () => Oe), he(() => D("change", t, Ae)), Y(() => r = s(t, 1, "select-wrap svelte-1otl2kv", null, r, { "full-screen": B() || B() === null })), T(e, t);
		};
		x(ne, (e) => {
			b(W) && b(ve) && e(z);
		}), v(l), Y(() => u = s(l, 1, "button-wrap svelte-1otl2kv", null, u, {
			pulse: b(U),
			"full-screen": B() || B() === null
		})), D("click", d, De), T(e, t);
	};
	x(Be, (e) => {
		I() === "textbox" ? e(Ve) : !b(ye) && !(B() || B() === null) ? e(He, 1) : e(Ue, -1);
	}), v(Le), Y(() => Re = s(Le, 1, "audio-container svelte-1otl2kv", null, Re, { "full-screen": (B() || B() === null) && I() !== "textbox" })), D("load", ze, function(e) {
		ne.call(this, t, e);
	}), D("ended", ze, () => Te("stop")), D("play", ze, () => Te("play")), D("start_recording", ze, function(e) {
		ne.call(this, t, e);
	}), D("stop_recording", ze, function(e) {
		ne.call(this, t, e);
	}), T(e, Pe), i();
}
// frontend/Index.svelte
var ta = /* @__PURE__ */ new Set([
	"$$slots",
	"$$events",
	"$$legacy"
]), na = u("<!> <!>", 1);
function ra(e, t) {
	Se(t, !0);
	let n = new Mt(ue(t, ta), {
		modality: "video",
		mode: "send-receive",
		rtp_params: {},
		track_constraints: {},
		icon_button_color: "var(--color-accent)",
		pulse_color: "var(--color-accent)",
		icon_radius: 50,
		variant: "wave",
		connection_state: "unset",
		full_screen: !1,
		time_limit: null
	});
	(n.props.value === null || n.props.value === void 0) && (n.props.value = n.props.variant === "textbox" || (n.props.mode === "send-receive" || n.props.mode == "send") && n.props.modality === "audio" ? {
		textbox: "",
		webrtc_id: "__webrtc_value__"
	} : "__webrtc_value__");
	let r = Q(() => n.shared.server), a = (e) => {
		e?.type === "info" || e?.type === "warning" || e?.type === "error" ? n.dispatch(e?.type === "error" ? "error" : "warning", e?.data || e?.message) : e?.type === "end_stream" ? n.dispatch("warning", e.data) : e?.type === "fetch_output" ? n.dispatch("state_change") : e?.type === "send_input" ? n.dispatch("tick") : e?.type === "submit" ? n.dispatch("submit", e.data) : e?.type === "connection_timeout" ? n.dispatch("warning", "Taking a while to connect. Are you on a VPN?") : e?.type === "update_connection" && (n.props.connection_state = e.data), e.type === "state_change" && n.dispatch(e === "change" ? "state_change" : "tick");
	}, o = (e) => {
		e.status === "failed" && e.meta?.error === "concurrency_limit_reached" ? n.dispatch("error", "Too many concurrent connections. Please try again later!") : e.status === "failed" && e.meta?.error === "connection_already_exists" ? n.dispatch("error", "Connection already exists") : n.dispatch("error", "Unexpected server error");
	};
	{
		let t = Q(() => !n.props.full_screen);
		Oe(e, {
			get visible() {
				return n.shared.visible;
			},
			variant: "solid",
			border_mode: "base",
			padding: !1,
			get elem_id() {
				return n.shared.elem_id;
			},
			get elem_classes() {
				return n.shared.elem_classes;
			},
			get height() {
				return n.props.height;
			},
			get width() {
				return n.props.width;
			},
			get container() {
				return b(t);
			},
			get scale() {
				return n.shared.scale;
			},
			get min_width() {
				return n.shared.min_width;
			},
			allow_overflow: !1,
			children: (e, t) => {
				var i = na(), s = L(i);
				yn(s, ge({
					get autoscroll() {
						return n.shared.autoscroll;
					},
					get i18n() {
						return n.i18n;
					}
				}, () => n.shared.loading_status, { on_clear_status: () => n.dispatch("clear_status", n.shared.loading_status) }));
				var c = K(s, 2), l = (e) => {
					vi(e, {
						on_change_cb: a,
						get label() {
							return n.shared.label;
						},
						get show_label() {
							return n.shared.show_label;
						},
						get server() {
							return b(r);
						},
						get rtc_configuration() {
							return n.props.rtc_configuration;
						},
						get value() {
							return n.props.value;
						},
						set value(e) {
							n.props.value = e;
						},
						$$events: {
							tick: () => n.dispatch("tick"),
							error: ({ detail: e }) => n.dispatch("error", e)
						}
					});
				}, u = (e) => {
					Ti(e, {
						on_change_cb: a,
						get label() {
							return n.shared.label;
						},
						get show_label() {
							return n.shared.show_label;
						},
						get server() {
							return b(r);
						},
						get rtc_configuration() {
							return n.props.rtc_configuration;
						},
						get icon() {
							return n.props.icon;
						},
						get icon_button_color() {
							return n.props.icon_button_color;
						},
						get pulse_color() {
							return n.props.pulse_color;
						},
						get icon_radius() {
							return n.props.icon_radius;
						},
						get i18n() {
							return n.i18n;
						},
						get value() {
							return n.props.value;
						},
						set value(e) {
							n.props.value = e;
						},
						$$events: {
							tick: () => n.dispatch("tick"),
							error: ({ detail: e }) => n.dispatch("error", e)
						}
					});
				}, d = (e) => {
					{
						let t = Q(() => n.props.modality === "audio-video");
						Vr(e, {
							get label() {
								return n.shared.label;
							},
							get show_label() {
								return n.shared.show_label;
							},
							active_source: "webcam",
							get include_audio() {
								return b(t);
							},
							get server() {
								return b(r);
							},
							get rtc_configuration() {
								return n.props.rtc_configuration;
							},
							get time_limit() {
								return n.props.time_limit;
							},
							get mode() {
								return n.props.mode;
							},
							get track_constraints() {
								return n.props.track_constraints;
							},
							get rtp_params() {
								return n.props.rtp_params;
							},
							on_change_cb: a,
							reject_cb: o,
							get icon() {
								return n.props.icon;
							},
							get icon_button_color() {
								return n.props.icon_button_color;
							},
							get pulse_color() {
								return n.props.pulse_color;
							},
							get icon_radius() {
								return n.props.icon_radius;
							},
							get button_labels() {
								return n.props.button_labels;
							},
							get connection_state() {
								return n.props.connection_state;
							},
							get full_screen() {
								return n.props.full_screen;
							},
							get i18n() {
								return n.i18n;
							},
							stream_handler: (...e) => n.shared.client.stream(...e),
							get value() {
								return n.props.value;
							},
							set value(e) {
								n.props.value = e;
							},
							$$events: {
								clear: () => n.dispatch("clear"),
								play: () => n.dispatch("play"),
								pause: () => n.dispatch("pause"),
								upload: () => n.dispatch("upload"),
								stop: () => n.dispatch("stop"),
								end: () => n.dispatch("end"),
								start_recording: () => n.dispatch("start_recording"),
								stop_recording: () => n.dispatch("stop_recording"),
								tick: () => n.dispatch("tick"),
								error: ({ detail: e }) => n.dispatch("error", e)
							},
							children: (e, t) => {
								Wt(e, {
									get i18n() {
										return n.i18n;
									},
									type: "video"
								});
							},
							$$slots: { default: !0 }
						});
					}
				}, f = (e) => {
					ea(e, {
						on_change_cb: a,
						get label() {
							return n.shared.label;
						},
						get show_label() {
							return n.shared.show_label;
						},
						get server() {
							return b(r);
						},
						get rtc_configuration() {
							return n.props.rtc_configuration;
						},
						get time_limit() {
							return n.props.time_limit;
						},
						get track_constraints() {
							return n.props.track_constraints;
						},
						get mode() {
							return n.props.mode;
						},
						get rtp_params() {
							return n.props.rtp_params;
						},
						get i18n() {
							return n.i18n;
						},
						get icon() {
							return n.props.icon;
						},
						reject_cb: o,
						get icon_button_color() {
							return n.props.icon_button_color;
						},
						get icon_radius() {
							return n.props.icon_radius;
						},
						get pulse_color() {
							return n.props.pulse_color;
						},
						get button_labels() {
							return n.props.button_labels;
						},
						get variant() {
							return n.props.variant;
						},
						get connection_state() {
							return n.props.connection_state;
						},
						get full_screen() {
							return n.props.full_screen;
						},
						get value() {
							return n.props.value;
						},
						set value(e) {
							n.props.value = e;
						},
						$$events: {
							start_recording: () => n.dispatch("start_recording"),
							stop_recording: () => n.dispatch("stop_recording"),
							tick: () => n.dispatch("tick"),
							error: ({ detail: e }) => n.dispatch("error", e),
							warning: ({ detail: e }) => n.dispatch("warning", e)
						}
					});
				};
				x(c, (e) => {
					n.props.mode == "receive" && n.props.modality === "video" ? e(l) : n.props.mode == "receive" && n.props.modality === "audio" ? e(u, 1) : (n.props.mode === "send-receive" || n.props.mode == "send") && (n.props.modality === "video" || n.props.modality == "audio-video") ? e(d, 2) : (n.props.mode === "send-receive" || n.props.mode === "send") && n.props.modality === "audio" && e(f, 3);
				}), T(e, i);
			},
			$$slots: { default: !0 }
		});
	}
	i();
}
// frontend/index.ts
var ia = ra;
export { gi as BaseExample, Vr as BaseInteractiveVideo, ia as default, Kr as loaded, Gr as playable, Wr as prettyBytes };

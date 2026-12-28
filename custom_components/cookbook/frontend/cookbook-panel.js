// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, _ = g ? g.emptyScript : "", ee = h.reactiveElementPolyfillSupport, v = (e, t) => e, te = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, y = (e, t) => !l(e, t), ne = {
	attribute: !0,
	type: String,
	converter: te,
	reflect: !1,
	useDefault: !1,
	hasChanged: y
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var re = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ne) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? ne;
	}
	static _$Ei() {
		if (this.hasOwnProperty(v("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(v("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(v("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? te : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? te : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? y)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
re.elementStyles = [], re.shadowRootOptions = { mode: "open" }, re[v("elementProperties")] = /* @__PURE__ */ new Map(), re[v("finalized")] = /* @__PURE__ */ new Map(), ee?.({ ReactiveElement: re }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var ie = globalThis, ae = (e) => e, b = ie.trustedTypes, oe = b ? b.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, x = "$lit$", S = `lit$${Math.random().toFixed(9).slice(2)}$`, se = "?" + S, ce = `<${se}>`, C = document, le = () => C.createComment(""), ue = (e) => e === null || typeof e != "object" && typeof e != "function", de = Array.isArray, et = (e) => de(e) || typeof e?.[Symbol.iterator] == "function", tt = "[ 	\n\f\r]", nt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, rt = /-->/g, it = />/g, at = RegExp(`>|${tt}(?:([^\\s"'>=/]+)(${tt}*=${tt}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), ot = /'/g, st = /"/g, ct = /^(?:script|style|textarea|title)$/i, w = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), lt = Symbol.for("lit-noChange"), T = Symbol.for("lit-nothing"), ut = /* @__PURE__ */ new WeakMap(), dt = C.createTreeWalker(C, 129);
function en(e, t) {
	if (!de(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return oe === void 0 ? t : oe.createHTML(t);
}
var tn = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = nt;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === nt ? c[1] === "!--" ? o = rt : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = at) : (ct.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = at) : o = it : o === at ? c[0] === ">" ? (o = i ?? nt, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? at : c[3] === "\"" ? st : ot) : o === st || o === ot ? o = at : o === rt || o === it ? o = nt : (o = at, i = void 0);
		let d = o === at && e[t + 1].startsWith("/>") ? " " : "";
		a += o === nt ? n + ce : l >= 0 ? (r.push(s), n.slice(0, l) + x + n.slice(l) + S + d) : n + S + (l === -2 ? t : d);
	}
	return [en(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, nn = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = tn(t, n);
		if (this.el = e.createElement(l, r), dt.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = dt.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(x)) {
					let t = u[o++], n = i.getAttribute(e).split(S), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? cn : r[1] === "?" ? ln : r[1] === "@" ? un : sn
					}), i.removeAttribute(e);
				} else e.startsWith(S) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ct.test(i.tagName)) {
					let e = i.textContent.split(S), t = e.length - 1;
					if (t > 0) {
						i.textContent = b ? b.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], le()), dt.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], le());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === se) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(S, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += S.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = C.createElement("template");
		return n.innerHTML = e, n;
	}
};
function rn(e, t, n = e, r) {
	if (t === lt) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ue(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = rn(e, i._$AS(e, t.values), i, r)), t;
}
var an = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? C).importNode(t, !0);
		dt.currentNode = r;
		let i = dt.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new on(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new dn(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = dt.nextNode(), a++);
		}
		return dt.currentNode = C, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, on = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = T, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = rn(this, e, t), ue(e) ? e === T || e == null || e === "" ? (this._$AH !== T && this._$AR(), this._$AH = T) : e !== this._$AH && e !== lt && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? et(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== T && ue(this._$AH) ? this._$AA.nextSibling.data = e : this.T(C.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = nn.createElement(en(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new an(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = ut.get(e.strings);
		return t === void 0 && ut.set(e.strings, t = new nn(e)), t;
	}
	k(t) {
		de(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(le()), this.O(le()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = ae(e).nextSibling;
			ae(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, sn = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = T, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = T;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = rn(this, e, t, 0), (a = !ue(e) || e !== this._$AH && e !== lt) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = rn(this, r[n + o], t, o)) === lt && (s = this._$AH[o]), a ||= !ue(s) || s !== this._$AH[o], s === T ? e = T : e !== T && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === T ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, cn = class extends sn {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === T ? void 0 : e;
	}
}, ln = class extends sn {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== T);
	}
}, un = class extends sn {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = rn(this, e, t, 0) ?? T) === lt) return;
		let n = this._$AH, r = e === T && n !== T || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== T && (n === T || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, dn = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		rn(this, e);
	}
}, er = {
	M: x,
	P: S,
	A: se,
	C: 1,
	L: tn,
	R: an,
	D: et,
	V: rn,
	I: on,
	H: sn,
	N: ln,
	U: un,
	B: cn,
	F: dn
};
(0, ie.litHtmlPolyfillSupport)?.(nn, on), (ie.litHtmlVersions ??= []).push("3.3.3");
var tr = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new on(t.insertBefore(le(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, nr = globalThis, E = class extends re {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = tr(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return lt;
	}
};
E._$litElement$ = !0, E.finalized = !0, nr.litElementHydrateSupport?.({ LitElement: E }), (0, nr.litElementPolyfillSupport)?.({ LitElement: E }), (nr.litElementVersions ??= []).push("4.2.2");
var rr = {
	back: "Back",
	loading: "Loading…",
	search_placeholder: "Search a recipe or an ingredient",
	clear_search: "Clear search",
	all_categories: "All",
	no_recipes: "No recipes yet",
	no_recipes_hint: "Recipes you create or import will appear here.",
	no_results: "No recipe matches your search.",
	prep_time: "Prep",
	cook_time: "Cook",
	total_time: "Total",
	servings: "Serves",
	ingredients: "Ingredients",
	steps: "Steps",
	notes: "Notes",
	view_source: "View original recipe",
	updated_by: "Last edited by {name} on {date}",
	updated_on: "Last edited on {date}",
	print: "Print",
	delete: "Delete",
	cancel: "Cancel",
	delete_confirm_title: "Delete this recipe?",
	delete_confirm_text: "“{name}” will be permanently deleted.",
	larger_text: "Larger text",
	keep_awake: "Keep screen on",
	reset_checks: "Uncheck all",
	recipe_not_found: "This recipe does not exist or has been deleted.",
	page_not_found: "Page not found.",
	back_to_list: "Back to recipes",
	error: "Something went wrong: {message}",
	error_connection_lost: "the connection to Home Assistant was lost, try again once reconnected",
	error_network: "the network is unreachable, check the connection",
	error_http: "the server answered with HTTP error {status}",
	error_unknown: "unknown error",
	duration_h_min: "{h} h {m} min",
	duration_h: "{h} h",
	duration_min: "{m} min",
	new_recipe: "New recipe",
	edit: "Edit",
	edit_recipe: "Edit recipe",
	save: "Save",
	saving: "Saving…",
	name: "Name",
	name_required: "The name is required.",
	description: "Description",
	categories: "Categories",
	category_placeholder: "Add a category",
	remove_category: "Remove {name}",
	times: "Times (minutes)",
	total_auto: "auto: {value}",
	ingredient_placeholder: "e.g. 200 g flour",
	step_placeholder: "Describe the step",
	section_placeholder: "Section name (e.g. Dough)",
	add_ingredient: "Add an ingredient",
	add_step: "Add a step",
	add_section: "Add a section",
	move_up: "Move up",
	move_down: "Move down",
	remove_line: "Remove line",
	drag: "Drag to reorder",
	editor_hint: "Enter adds a line; you can paste several lines at once.",
	source_url: "Source URL",
	source_url_invalid: "The URL must start with http:// or https://",
	minutes_invalid: "Enter a whole number of minutes.",
	conflict_text: "{name} modified this recipe in the meantime.",
	conflict_text_anonymous: "This recipe was modified in the meantime.",
	conflict_reload: "Load the saved version",
	conflict_overwrite: "Overwrite with my changes",
	leave_title: "Leave without saving?",
	leave_text: "Your changes will be lost.",
	leave_confirm: "Leave",
	servings_unit: "Unit",
	servings_unit_default: "people",
	servings_unit_suggestions: "people,servings,pieces,portions,ramekins",
	servings_invalid: "Enter a whole number between 1 and 1000.",
	fewer_servings: "One less",
	more_servings: "One more",
	scaled_notice: "Quantities adapted for {count} {unit} (recipe for {original})",
	scaled_reset: "Back to {original}",
	import: "Import",
	import_recipe: "Import from a website",
	import_hint: "Paste the address of a recipe page (Marmiton and most recipe sites) to fill in the form, or type the recipe below.",
	import_url: "Recipe address",
	analyzing: "Analyzing…",
	imported_from: "Imported from {site}: check, then save.",
	duplicate_text: "This recipe is already in the cookbook: “{name}”.",
	duplicate_open: "Open the recipe",
	import_error_invalid_url: "The address must start with http:// or https://",
	import_error_blocked_url: "Addresses of the local network cannot be imported.",
	import_error_fetch_failed: "The site could not be reached ({message}).",
	import_error_not_a_recipe: "No recipe was found on this page.",
	import_error_too_large: "This page is too large to be imported.",
	import_another: "Import another address",
	import_replace_title: "Replace what you typed?",
	import_replace_text: "The imported recipe will replace what you have already typed.",
	import_replace_confirm: "Replace",
	duplicate_source_text: "Another recipe already has this source URL: “{name}”.",
	duplicate_source_field: "Already used by another recipe.",
	photo: "Photo",
	add_photo: "Add a photo",
	replace_photo: "Replace",
	remove_photo: "Remove",
	photo_drop_hint: "or drop an image here",
	photo_invalid: "Accepted formats: JPEG, PNG, WebP.",
	photo_too_large: "The photo exceeds 15 MB.",
	photo_failed: "The recipe is saved, but the photo could not be added ({message}). Save again to retry."
}, ir = {
	en: rr,
	fr: {
		back: "Retour",
		loading: "Chargement…",
		search_placeholder: "Rechercher une recette ou un ingrédient",
		clear_search: "Effacer la recherche",
		all_categories: "Toutes",
		no_recipes: "Aucune recette pour l'instant",
		no_recipes_hint: "Les recettes que vous créerez ou importerez apparaîtront ici.",
		no_results: "Aucune recette ne correspond à votre recherche.",
		prep_time: "Préparation",
		cook_time: "Cuisson",
		total_time: "Total",
		servings: "Pour",
		ingredients: "Ingrédients",
		steps: "Étapes",
		notes: "Notes",
		view_source: "Voir la recette d'origine",
		updated_by: "Modifiée par {name} le {date}",
		updated_on: "Modifiée le {date}",
		print: "Imprimer",
		delete: "Supprimer",
		cancel: "Annuler",
		delete_confirm_title: "Supprimer cette recette ?",
		delete_confirm_text: "« {name} » sera définitivement supprimée.",
		larger_text: "Texte agrandi",
		keep_awake: "Garder l'écran allumé",
		reset_checks: "Tout décocher",
		recipe_not_found: "Cette recette n'existe pas ou a été supprimée.",
		page_not_found: "Page introuvable.",
		back_to_list: "Retour aux recettes",
		error: "Une erreur est survenue : {message}",
		error_connection_lost: "la connexion à Home Assistant a été perdue, réessayez une fois reconnecté",
		error_network: "le réseau est injoignable, vérifiez la connexion",
		error_http: "le serveur a répondu avec l'erreur HTTP {status}",
		error_unknown: "erreur inconnue",
		duration_h_min: "{h} h {m} min",
		duration_h: "{h} h",
		duration_min: "{m} min",
		new_recipe: "Nouvelle recette",
		edit: "Modifier",
		edit_recipe: "Modifier la recette",
		save: "Enregistrer",
		saving: "Enregistrement…",
		name: "Nom",
		name_required: "Le nom est obligatoire.",
		description: "Description",
		categories: "Catégories",
		category_placeholder: "Ajouter une catégorie",
		remove_category: "Retirer {name}",
		times: "Temps (minutes)",
		total_auto: "auto : {value}",
		ingredient_placeholder: "ex. 200 g de farine",
		step_placeholder: "Décrivez l'étape",
		section_placeholder: "Nom de la section (ex. Pâte)",
		add_ingredient: "Ajouter un ingrédient",
		add_step: "Ajouter une étape",
		add_section: "Ajouter une section",
		move_up: "Monter",
		move_down: "Descendre",
		remove_line: "Supprimer la ligne",
		drag: "Glisser pour déplacer",
		editor_hint: "Entrée ajoute une ligne ; vous pouvez coller plusieurs lignes d'un coup.",
		source_url: "URL source",
		source_url_invalid: "L'URL doit commencer par http:// ou https://",
		minutes_invalid: "Indiquez un nombre entier de minutes.",
		conflict_text: "{name} a modifié cette recette entre-temps.",
		conflict_text_anonymous: "Cette recette a été modifiée entre-temps.",
		conflict_reload: "Charger la version enregistrée",
		conflict_overwrite: "Écraser avec mes modifications",
		leave_title: "Quitter sans enregistrer ?",
		leave_text: "Vos modifications seront perdues.",
		leave_confirm: "Quitter",
		servings_unit: "Unité",
		servings_unit_default: "personnes",
		servings_unit_suggestions: "personnes,parts,pièces,portions,ramequins,verrines",
		servings_invalid: "Indiquez un nombre entier entre 1 et 1000.",
		fewer_servings: "Une de moins",
		more_servings: "Une de plus",
		scaled_notice: "Quantités adaptées pour {count} {unit} (recette pour {original})",
		scaled_reset: "Revenir à {original}",
		import: "Importer",
		import_recipe: "Importer depuis un site",
		import_hint: "Collez l'adresse d'une page de recette (Marmiton et la plupart des sites de cuisine) pour remplir le formulaire, ou saisissez la recette ci-dessous.",
		import_url: "Adresse de la recette",
		analyzing: "Analyse…",
		imported_from: "Importée depuis {site} : vérifiez, puis enregistrez.",
		duplicate_text: "Cette recette est déjà dans le livre : « {name} ».",
		duplicate_open: "Voir la recette",
		import_error_invalid_url: "L'adresse doit commencer par http:// ou https://",
		import_error_blocked_url: "Les adresses du réseau local ne peuvent pas être importées.",
		import_error_fetch_failed: "Le site n'a pas pu être joint ({message}).",
		import_error_not_a_recipe: "Aucune recette n'a été trouvée sur cette page.",
		import_error_too_large: "Cette page est trop lourde pour être importée.",
		import_another: "Importer une autre adresse",
		import_replace_title: "Remplacer votre saisie ?",
		import_replace_text: "La recette importée remplacera ce que vous avez déjà saisi.",
		import_replace_confirm: "Remplacer",
		duplicate_source_text: "Une autre recette a déjà cette URL source : « {name} ».",
		duplicate_source_field: "Déjà utilisée par une autre recette.",
		photo: "Photo",
		add_photo: "Ajouter une photo",
		replace_photo: "Remplacer",
		remove_photo: "Retirer",
		photo_drop_hint: "ou déposez une image ici",
		photo_invalid: "Formats acceptés : JPEG, PNG, WebP.",
		photo_too_large: "La photo dépasse 15 Mo.",
		photo_failed: "La recette est enregistrée, mais la photo n'a pas pu être ajoutée ({message}). Enregistrez à nouveau pour réessayer."
	}
};
function ar(e) {
	let t = (e?.locale?.language ?? e?.language ?? "en").split("-")[0];
	return t in ir ? t : "en";
}
function or(e) {
	let t = ir[ar(e)];
	return (e, n = {}) => Object.entries(n).reduce((e, [t, n]) => e.replaceAll(`{${t}}`, String(n)), t[e] ?? rr[e] ?? e);
}
// src/router.ts
var sr = "/cookbook";
function cr(e) {
	let t = e.split("/").filter(Boolean).map(decodeURIComponent);
	return t.length === 0 ? { name: "list" } : t.length === 1 && t[0] === "new" ? { name: "new" } : t.length === 1 && t[0] === "import" ? { name: "import" } : t.length === 2 && t[0] === "recipe" ? {
		name: "recipe",
		id: t[1]
	} : t.length === 2 && t[0] === "edit" ? {
		name: "edit",
		id: t[1]
	} : { name: "not-found" };
}
function lr(e) {
	return `${sr}/recipe/${encodeURIComponent(e)}`;
}
function ur(e) {
	return `${sr}/edit/${encodeURIComponent(e)}`;
}
var dr = `${sr}/new`;
function D(e, t = {}) {
	t.replace ? history.replaceState(history.state, "", e) : history.pushState(null, "", e), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: t.replace ?? !1 } }));
}
var ei = "";
function ti(e) {
	ei = e;
}
function ni() {
	return `${sr}${ei}`;
}
// src/styles.ts
var O = o`
  :host {
    color: var(--primary-text-color);
    --cb-radius: var(--ha-card-border-radius, 12px);
    --cb-gap: 16px;
  }
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 36px;
    padding: 0 14px;
    border: 1px solid var(--divider-color);
    border-radius: 18px;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 14px;
    cursor: pointer;
  }
  .btn:hover {
    background: var(--secondary-background-color);
  }
  .btn.primary {
    border-color: var(--primary-color);
    background: var(--primary-color);
    color: var(--text-primary-color);
  }
  .btn.danger {
    border-color: var(--error-color);
    color: var(--error-color);
  }
  .btn.danger.primary {
    background: var(--error-color);
    color: var(--text-primary-color);
  }
  .btn ha-icon {
    --mdc-icon-size: 18px;
  }
  .btn[aria-pressed="true"] {
    border-color: var(--primary-color);
    color: var(--primary-color);
  }
  .chip {
    display: inline-flex;
    align-items: center;
    padding: 2px 10px;
    border-radius: 12px;
    background: var(--secondary-background-color);
    color: var(--secondary-text-color);
    font-size: 12px;
  }
  .card {
    border-radius: var(--cb-radius);
    background: var(--card-background-color);
    box-shadow: var(--ha-card-box-shadow, none);
    border: 1px solid var(--ha-card-border-color, var(--divider-color));
  }
  .muted {
    color: var(--secondary-text-color);
  }
  .message {
    margin: 48px auto;
    max-width: 480px;
    text-align: center;
    color: var(--secondary-text-color);
  }
  .error {
    color: var(--error-color);
  }
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }
`;
// src/api.ts
function ri(e) {
	return typeof e == "object" && !!e && "code" in e;
}
var ii = class {
	constructor(e) {
		this.hass = e;
	}
	async list(e) {
		return (await this.hass.callWS({
			type: "cookbook/list",
			...e ? { category: e } : {}
		})).recipes;
	}
	async search(e, t) {
		return (await this.hass.callWS({
			type: "cookbook/search",
			query: e,
			...t ? { category: t } : {}
		})).recipes;
	}
	async categories() {
		return (await this.hass.callWS({ type: "cookbook/categories" })).categories;
	}
	get(e) {
		return this.hass.callWS({
			type: "cookbook/get",
			recipe_id: e
		});
	}
	create(e) {
		return this.hass.callWS({
			type: "cookbook/create",
			...e
		});
	}
	update(e, t, n) {
		return this.hass.callWS({
			type: "cookbook/update",
			recipe_id: e,
			...n ? { expected_updated_at: n } : {},
			...t
		});
	}
	scrape(e) {
		return this.hass.callWS({
			type: "cookbook/scrape",
			url: e
		});
	}
	async uploadImage(e, t) {
		let n = new FormData();
		return n.append("file", t), this.imageRequest(e, {
			method: "POST",
			body: n
		});
	}
	removeImage(e) {
		return this.imageRequest(e, { method: "DELETE" });
	}
	importImage(e, t) {
		return this.hass.callWS({
			type: "cookbook/import_image",
			recipe_id: e,
			url: t
		});
	}
	async imageRequest(e, t) {
		let n = await this.hass.fetchWithAuth(`/api/cookbook/recipes/${encodeURIComponent(e)}/image`, t), r = await n.json().catch(() => ({}));
		if (!n.ok) throw {
			code: r.code ?? `http_${n.status}`,
			message: r.message ?? n.statusText
		};
		return r;
	}
	async delete(e) {
		await this.hass.callWS({
			type: "cookbook/delete",
			recipe_id: e
		});
	}
}, ai = {
	œ: "oe",
	Œ: "oe",
	æ: "ae",
	Æ: "ae"
};
function oi(e) {
	return (ai[e] ?? e).normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
}
function k(e) {
	return [...e].map(oi).join("");
}
function si(e, t) {
	let n = k(t).split(/\s+/).filter(Boolean), r = [...e], i = "", a = [];
	r.forEach((e, t) => {
		let n = oi(e);
		i += n;
		for (let e = 0; e < n.length; e++) a.push(t);
	});
	let o = Array(r.length).fill(!1);
	for (let e of n) for (let t = i.indexOf(e); t !== -1; t = i.indexOf(e, t + e.length)) for (let n = t; n < t + e.length; n++) o[a[n]] = !0;
	let s = [];
	return r.forEach((e, t) => {
		let n = s.at(-1);
		n && n.match === o[t] ? n.text += e : s.push({
			text: e,
			match: o[t]
		});
	}), s;
}
// src/components/category-input.ts
var ci = class extends E {
	constructor(...e) {
		super(...e), this.value = [], this.suggestions = [], this.placeholder = "", this.removeLabel = (e) => e, this.open = !1, this.query = "", this.active = -1;
	}
	static {
		this.properties = {
			value: { attribute: !1 },
			suggestions: { attribute: !1 },
			placeholder: {},
			removeLabel: { attribute: !1 },
			open: { state: !0 },
			query: { state: !0 },
			active: { state: !0 }
		};
	}
	get input() {
		return this.renderRoot.querySelector("input");
	}
	get filtered() {
		let e = k(this.query.trim()), t = this.suggestions.filter((e) => !this.value.some((t) => k(t) === k(e)));
		if (!e) return t;
		let n = t.filter((t) => k(t).startsWith(e)), r = t.filter((t) => !k(t).startsWith(e) && k(t).includes(e));
		return [...n, ...r];
	}
	emit(e) {
		this.value = e, this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: e } }));
	}
	add(e) {
		let t = e.trim();
		if (!t || this.value.some((e) => k(e) === k(t))) return;
		let n = this.suggestions.find((e) => k(e) === k(t));
		this.emit([...this.value, n ?? t]);
	}
	removeAt(e) {
		this.emit(this.value.filter((t, n) => n !== e));
	}
	clearInput() {
		this.input.value = "", this.query = "", this.active = -1;
	}
	commit() {
		this.add(this.input.value), this.clearInput();
	}
	pick(e) {
		this.add(e), this.clearInput(), this.input.focus();
	}
	move(e) {
		let t = this.filtered.length;
		this.open = !0, t && (this.active = this.active < 0 ? e > 0 ? 0 : t - 1 : (this.active + e + t) % t);
	}
	onKeydown(e) {
		if (e.isComposing) return;
		let t = this.open ? this.filtered[this.active] : void 0;
		e.key === "Enter" || e.key === "," ? (e.preventDefault(), t ? this.pick(t) : this.commit()) : e.key === "ArrowDown" || e.key === "ArrowUp" ? (e.preventDefault(), this.move(e.key === "ArrowDown" ? 1 : -1)) : e.key === "Escape" && this.open ? (e.preventDefault(), e.stopPropagation(), this.open = !1, this.active = -1) : e.key === "Backspace" && !this.input.value && this.value.length && this.removeAt(this.value.length - 1);
	}
	onInput() {
		this.query = this.input.value, this.active = -1, this.open = !0;
	}
	onBlur() {
		this.commit(), this.open = !1;
	}
	updated() {
		this.renderRoot.querySelector(".option.active")?.scrollIntoView?.({ block: "nearest" });
	}
	render() {
		let e = this.filtered, t = this.open && e.length > 0;
		return w`
      <div class="field">
        ${this.value.map((e, t) => w`<span class="chip">
            ${e}
            <button aria-label=${this.removeLabel(e)} @click=${() => this.removeAt(t)}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </span>`)}
        <input
          role="combobox"
          autocomplete="off"
          aria-autocomplete="list"
          aria-controls="suggestions"
          aria-expanded=${t ? "true" : "false"}
          aria-activedescendant=${t && this.active >= 0 ? `option-${this.active}` : ""}
          placeholder=${this.placeholder}
          aria-label=${this.placeholder}
          @keydown=${this.onKeydown}
          @input=${this.onInput}
          @focus=${() => this.open = !0}
          @click=${() => this.open = !0}
          @blur=${this.onBlur}
        />
        <ul id="suggestions" role="listbox" aria-label=${this.placeholder} ?hidden=${!t}>
          ${e.map((e, t) => w`<li
              id="option-${t}"
              class="option ${t === this.active ? "active" : ""}"
              role="option"
              aria-selected=${t === this.active ? "true" : "false"}
              @mousedown=${(e) => e.preventDefault()}
              @mousemove=${() => this.active = t}
              @click=${() => this.pick(e)}
            >
              ${e}
            </li>`)}
        </ul>
      </div>
    `;
	}
	static {
		this.styles = [O, o`
      .field {
        position: relative;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        padding: 6px 8px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        background: var(--card-background-color);
      }
      .field:focus-within {
        outline: 2px solid var(--primary-color);
        outline-offset: -1px;
      }
      .chip {
        gap: 2px;
        padding-right: 2px;
        font-size: 14px;
        color: var(--primary-text-color);
      }
      .chip button {
        display: inline-flex;
        padding: 2px;
        border: 0;
        border-radius: 50%;
        background: none;
        color: var(--secondary-text-color);
        cursor: pointer;
        --mdc-icon-size: 14px;
      }
      input {
        flex: 1;
        min-width: 120px;
        padding: 4px;
        border: 0;
        outline: 0;
        background: transparent;
        color: var(--primary-text-color);
        font: inherit;
        font-size: 15px;
      }
      ul {
        position: absolute;
        top: calc(100% + 4px);
        left: 0;
        right: 0;
        z-index: 5;
        max-height: 240px;
        margin: 0;
        padding: 4px 0;
        overflow-y: auto;
        list-style: none;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        background: var(--card-background-color);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      }
      ul[hidden] {
        display: none;
      }
      .option {
        padding: 8px 12px;
        color: var(--primary-text-color);
        cursor: pointer;
      }
      .option.active {
        background: var(--secondary-background-color);
      }
    `];
	}
};
customElements.get("cookbook-category-input") || customElements.define("cookbook-category-input", ci);
// src/components/confirm-dialog.ts
var li = class extends E {
	constructor(...e) {
		super(...e), this.open = !1, this.heading = "", this.text = "", this.confirmLabel = "OK", this.cancelLabel = "Cancel", this.onKeydown = (e) => {
			this.open && e.key === "Escape" && this.fire("cancel");
		};
	}
	static {
		this.properties = {
			open: {
				type: Boolean,
				reflect: !0
			},
			heading: {},
			text: {},
			confirmLabel: { attribute: "confirm-label" },
			cancelLabel: { attribute: "cancel-label" }
		};
	}
	connectedCallback() {
		super.connectedCallback(), window.addEventListener("keydown", this.onKeydown);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.removeEventListener("keydown", this.onKeydown);
	}
	updated(e) {
		e.has("open") && this.open && this.renderRoot.querySelector(".cancel")?.focus();
	}
	fire(e) {
		this.dispatchEvent(new CustomEvent(e, {
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		return this.open ? w`
      <div class="backdrop" @click=${() => this.fire("cancel")}></div>
      <div class="dialog card" role="alertdialog" aria-modal="true" aria-labelledby="heading">
        <h2 id="heading">${this.heading}</h2>
        <p>${this.text}</p>
        <div class="actions">
          <button class="btn cancel" @click=${() => this.fire("cancel")}>${this.cancelLabel}</button>
          <button class="btn danger primary confirm" @click=${() => this.fire("confirm")}>
            ${this.confirmLabel}
          </button>
        </div>
      </div>
    ` : w``;
	}
	static {
		this.styles = [O, o`
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 10;
        background: rgba(0, 0, 0, 0.5);
      }
      .dialog {
        position: fixed;
        z-index: 11;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: min(420px, calc(100vw - 32px));
        padding: 24px;
      }
      h2 {
        margin: 0 0 8px;
        font-size: 20px;
        font-weight: 500;
      }
      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 24px;
      }
    `];
	}
};
customElements.get("cookbook-confirm-dialog") || customElements.define("cookbook-confirm-dialog", li);
// node_modules/lit-html/directive.js
var ui = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, di = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), ea = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, { I: ta } = er, na = (e) => e, ra = () => document.createComment(""), ia = (e, t, n) => {
	let r = e._$AA.parentNode, i = t === void 0 ? e._$AB : t._$AA;
	if (n === void 0) n = new ta(r.insertBefore(ra(), i), r.insertBefore(ra(), i), e, e.options);
	else {
		let t = n._$AB.nextSibling, a = n._$AM, o = a !== e;
		if (o) {
			let t;
			n._$AQ?.(e), n._$AM = e, n._$AP !== void 0 && (t = e._$AU) !== a._$AU && n._$AP(t);
		}
		if (t !== i || o) {
			let e = n._$AA;
			for (; e !== t;) {
				let t = na(e).nextSibling;
				na(r).insertBefore(e, i), e = t;
			}
		}
	}
	return n;
}, aa = (e, t, n = e) => (e._$AI(t, n), e), oa = {}, sa = (e, t = oa) => e._$AH = t, ca = (e) => e._$AH, la = (e) => {
	e._$AR(), e._$AA.remove();
}, ua = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	for (let i = t; i <= n; i++) r.set(e[i], i);
	return r;
}, da = di(class extends ea {
	constructor(e) {
		if (super(e), e.type !== ui.CHILD) throw Error("repeat() can only be used in text expressions");
	}
	dt(e, t, n) {
		let r;
		n === void 0 ? n = t : t !== void 0 && (r = t);
		let i = [], a = [], o = 0;
		for (let t of e) i[o] = r ? r(t, o) : o, a[o] = n(t, o), o++;
		return {
			values: a,
			keys: i
		};
	}
	render(e, t, n) {
		return this.dt(e, t, n).values;
	}
	update(e, [t, n, r]) {
		let i = ca(e), { values: a, keys: o } = this.dt(t, n, r);
		if (!Array.isArray(i)) return this.ut = o, a;
		let s = this.ut ??= [], c = [], l, u, d = 0, f = i.length - 1, p = 0, m = a.length - 1;
		for (; d <= f && p <= m;) if (i[d] === null) d++;
		else if (i[f] === null) f--;
		else if (s[d] === o[p]) c[p] = aa(i[d], a[p]), d++, p++;
		else if (s[f] === o[m]) c[m] = aa(i[f], a[m]), f--, m--;
		else if (s[d] === o[m]) c[m] = aa(i[d], a[m]), ia(e, c[m + 1], i[d]), d++, m--;
		else if (s[f] === o[p]) c[p] = aa(i[f], a[p]), ia(e, i[d], i[f]), f--, p++;
		else if (l === void 0 && (l = ua(o, p, m), u = ua(s, d, f)), l.has(s[d])) {
			if (l.has(s[f])) {
				let t = u.get(o[p]), n = t === void 0 ? null : i[t];
				if (n === null) {
					let t = ia(e, i[d]);
					aa(t, a[p]), c[p] = t;
				} else c[p] = aa(n, a[p]), ia(e, i[d], n), i[t] = null;
				p++;
			} else la(i[f]), f--;
		} else la(i[d]), d++;
		for (; p <= m;) {
			let t = ia(e, c[m + 1]);
			aa(t, a[p]), c[p++] = t;
		}
		for (; d <= f;) {
			let e = i[d++];
			e !== null && la(e);
		}
		return this.ut = o, sa(e, c), lt;
	}
});
// node_modules/sortablejs/modular/sortable.core.esm.js
function eo(e, t, n) {
	return (t = function(e) {
		var t = ao(e, "string");
		return typeof t == "symbol" ? t : t + "";
	}(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function to() {
	return (to = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}).apply(null, arguments);
}
function no(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function A(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? no(Object(n), !0).forEach(function(t) {
			eo(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : no(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ro(e, t) {
	if (e == null) return {};
	var n, r, i = io(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function io(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function ao(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function oo(e) {
	"@babel/helpers - typeof";
	return oo = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, oo(e);
}
function j(e) {
	if (typeof window < "u" && window.navigator) return !!/*@__PURE__*/ navigator.userAgent.match(e);
}
var so = j(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), co = j(/Edge/i), lo = j(/firefox/i), uo = j(/safari/i) && !j(/chrome/i) && !j(/android/i), es = j(/iP(ad|od|hone)/i), ts = j(/chrome/i) && j(/android/i), ns = {
	capture: !1,
	passive: !1
};
function M(e, t, n) {
	e.addEventListener(t, n, !so && ns);
}
function N(e, t, n) {
	e.removeEventListener(t, n, !so && ns);
}
function rs(e, t) {
	if (t) {
		if (t[0] === ">" && (t = t.substring(1)), e) try {
			if (e.matches) return e.matches(t);
			if (e.msMatchesSelector) return e.msMatchesSelector(t);
			if (e.webkitMatchesSelector) return e.webkitMatchesSelector(t);
		} catch {}
		return !1;
	}
}
function is(e) {
	return e.host && e !== document && e.host.nodeType && e.host !== e ? e.host : e.parentNode;
}
function P(e, t, n, r) {
	if (e) {
		n ||= document;
		do {
			if (t != null && (t[0] === ">" ? e.parentNode === n && rs(e, t) : rs(e, t)) || r && e === n) return e;
			if (e === n) break;
		} while (e = is(e));
	}
	return null;
}
var as = /\s+/g;
function F(e, t, n) {
	e && t && (e.classList ? e.classList[n ? "add" : "remove"](t) : e.className = ((" " + e.className + " ").replace(as, " ").replace(" " + t + " ", " ") + (n ? " " + t : "")).replace(as, " "));
}
function I(e, t, n) {
	var r = e && e.style;
	if (r) {
		if (n === void 0) return document.defaultView && document.defaultView.getComputedStyle ? n = document.defaultView.getComputedStyle(e, "") : e.currentStyle && (n = e.currentStyle), t === void 0 ? n : n[t];
		!(t in r) && t.indexOf("webkit") === -1 && (t = "-webkit-" + t), r[t] = n + (typeof n == "string" ? "" : "px");
	}
}
function os(e, t) {
	var n = "";
	if (typeof e == "string") n = e;
	else do {
		var r = I(e, "transform");
		r && r !== "none" && (n = r + " " + n);
	} while (!t && (e = e.parentNode));
	var i = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
	return i && new i(n);
}
function ss(e, t, n) {
	if (e) {
		var r = e.getElementsByTagName(t), i = 0, a = r.length;
		if (n) for (; i < a; i++) n(r[i], i);
		return r;
	}
	return [];
}
function L() {
	return document.scrollingElement || document.documentElement;
}
function R(e, t, n, r, i) {
	if (e.getBoundingClientRect || e === window) {
		var a, o, s, c, l, u, d;
		if (e !== window && e.parentNode && e !== L() ? (a = e.getBoundingClientRect(), o = a.top, s = a.left, c = a.bottom, l = a.right, u = a.height, d = a.width) : (s = o = 0, c = window.innerHeight, l = window.innerWidth, u = window.innerHeight, d = window.innerWidth), (t || n) && e !== window && (i ||= e.parentNode, !so)) do
			if (i && i.getBoundingClientRect && (I(i, "transform") !== "none" || n && I(i, "position") !== "static")) {
				var f = i.getBoundingClientRect();
				o -= f.top + parseInt(I(i, "border-top-width")), s -= f.left + parseInt(I(i, "border-left-width")), c = o + a.height, l = s + a.width;
				break;
			}
		while (i = i.parentNode);
		if (r && e !== window) {
			var p = os(i || e), m = p && p.a, h = p && p.d;
			p && (o /= h, s /= m, d /= m, u /= h, c = o + u, l = s + d);
		}
		return {
			top: o,
			left: s,
			bottom: c,
			right: l,
			width: d,
			height: u
		};
	}
}
function cs(e, t, n) {
	for (var r = tc(e, !0), i = R(e)[t]; r;) {
		var a = R(r)[n];
		if (!(n === "top" || n === "left" ? i >= a : i <= a)) return r;
		if (r === L()) break;
		r = tc(r, !1);
	}
	return !1;
}
function ls(e, t, n, r) {
	for (var i = 0, a = 0, o = e.children; a < o.length;) {
		if (o[a].style.display !== "none" && o[a] !== Q.ghost && (r || o[a] !== Q.dragged) && P(o[a], n.draggable, e, !1)) {
			if (i === t) return o[a];
			i++;
		}
		a++;
	}
	return null;
}
function us(e, t) {
	for (var n = e.lastElementChild; n && (n === Q.ghost || I(n, "display") === "none" || t && !rs(n, t));) n = n.previousElementSibling;
	return n || null;
}
function z(e, t) {
	var n = 0;
	if (!e || !e.parentNode) return -1;
	for (; e = e.previousElementSibling;) e.nodeName.toUpperCase() !== "TEMPLATE" && e !== Q.clone && (!t || rs(e, t)) && n++;
	return n;
}
function ds(e) {
	var t = 0, n = 0, r = L();
	if (e) do {
		var i = os(e), a = i.a, o = i.d;
		t += e.scrollLeft * a, n += e.scrollTop * o;
	} while (e !== r && (e = e.parentNode));
	return [t, n];
}
function ec(e, t) {
	for (var n in e) if (e.hasOwnProperty(n)) {
		for (var r in t) if (t.hasOwnProperty(r) && t[r] === e[n][r]) return Number(n);
	}
	return -1;
}
function tc(e, t) {
	if (!e || !e.getBoundingClientRect) return L();
	var n = e, r = !1;
	do
		if (n.clientWidth < n.scrollWidth || n.clientHeight < n.scrollHeight) {
			var i = I(n);
			if (n.clientWidth < n.scrollWidth && (i.overflowX == "auto" || i.overflowX == "scroll") || n.clientHeight < n.scrollHeight && (i.overflowY == "auto" || i.overflowY == "scroll")) {
				if (!n.getBoundingClientRect || n === document.body) return L();
				if (r || t) return n;
				r = !0;
			}
		}
	while (n = n.parentNode);
	return L();
}
function nc(e, t) {
	return Math.round(e.top) === Math.round(t.top) && Math.round(e.left) === Math.round(t.left) && Math.round(e.height) === Math.round(t.height) && Math.round(e.width) === Math.round(t.width);
}
var rc;
function ic(e) {
	var t = window.Polymer, n = window.jQuery || window.Zepto;
	return t && t.dom ? t.dom(e).cloneNode(!0) : n ? n(e).clone(!0)[0] : e.cloneNode(!0);
}
function ac(e, t, n) {
	var r = {};
	return Array.from(e.children).forEach(function(i) {
		if (P(i, t.draggable, e, !1) && !i.animated && i !== n) {
			var a = R(i);
			r.left = Math.min(r.left ?? 1e400, a.left), r.top = Math.min(r.top ?? 1e400, a.top), r.right = Math.max(r.right ?? -1e400, a.right), r.bottom = Math.max(r.bottom ?? -1e400, a.bottom);
		}
	}), r.width = r.right - r.left, r.height = r.bottom - r.top, r.x = r.left, r.y = r.top, r;
}
var B = "Sortable" + (/* @__PURE__ */ new Date()).getTime();
function oc() {
	var e = [], t;
	return {
		captureAnimationState: function() {
			e = [], this.options.animation && [].slice.call(this.el.children).forEach(function(t) {
				if (I(t, "display") !== "none" && t !== Q.ghost) {
					e.push({
						target: t,
						rect: R(t)
					});
					var n = A({}, e[e.length - 1].rect);
					if (t.thisAnimationDuration) {
						var r = os(t, !0);
						r && (n.top -= r.f, n.left -= r.e);
					}
					t.fromRect = n;
				}
			});
		},
		addAnimationState: function(t) {
			e.push(t);
		},
		removeAnimationState: function(t) {
			e.splice(ec(e, { target: t }), 1);
		},
		animateAll: function(n) {
			var r = this;
			if (!this.options.animation) clearTimeout(t), typeof n == "function" && n();
			else {
				var i = !1, a = 0;
				e.forEach(function(e) {
					var t = 0, n = e.target, o = n.fromRect, s = R(n), c = n.prevFromRect, l = n.prevToRect, u = e.rect, d = os(n, !0);
					d && (s.top -= d.f, s.left -= d.e), n.toRect = s, n.thisAnimationDuration && nc(c, s) && !nc(o, s) && (u.top - s.top) / (u.left - s.left) === (o.top - s.top) / (o.left - s.left) && (t = sc(u, c, l, r.options)), nc(s, o) || (n.prevFromRect = o, n.prevToRect = s, t ||= r.options.animation, r.animate(n, u, s, t)), t && (i = !0, a = Math.max(a, t), clearTimeout(n.animationResetTimer), n.animationResetTimer = setTimeout(function() {
						n.animationTime = 0, n.prevFromRect = null, n.fromRect = null, n.prevToRect = null, n.thisAnimationDuration = null;
					}, t), n.thisAnimationDuration = t);
				}), clearTimeout(t), i ? t = setTimeout(function() {
					typeof n == "function" && n();
				}, a) : typeof n == "function" && n(), e = [];
			}
		},
		animate: function(e, t, n, r) {
			if (r) {
				I(e, "transition", ""), I(e, "transform", "");
				var i = os(this.el), a = i && i.a, o = i && i.d, s = (t.left - n.left) / (a || 1), c = (t.top - n.top) / (o || 1);
				e.animatingX = !!s, e.animatingY = !!c, I(e, "transform", "translate3d(" + s + "px," + c + "px,0)"), this.forRepaintDummy = e.offsetWidth, I(e, "transition", "transform " + r + "ms" + (this.options.easing ? " " + this.options.easing : "")), I(e, "transform", "translate3d(0,0,0)"), typeof e.animated == "number" && clearTimeout(e.animated), e.animated = setTimeout(function() {
					I(e, "transition", ""), I(e, "transform", ""), e.animated = !1, e.animatingX = !1, e.animatingY = !1;
				}, r);
			}
		}
	};
}
function sc(e, t, n, r) {
	return Math.sqrt((t.top - e.top) ** 2 + (t.left - e.left) ** 2) / Math.sqrt((t.top - n.top) ** 2 + (t.left - n.left) ** 2) * r.animation;
}
var cc = [], lc = { initializeByDefault: !0 }, uc = {
	mount: function(e) {
		for (var t in lc) lc.hasOwnProperty(t) && !(t in e) && (e[t] = lc[t]);
		cc.forEach(function(t) {
			if (t.pluginName === e.pluginName) throw `Sortable: Cannot mount plugin ${e.pluginName} more than once`;
		}), cc.push(e);
	},
	pluginEvent: function(e, t, n) {
		var r = this;
		this.eventCanceled = !1, n.cancel = function() {
			r.eventCanceled = !0;
		};
		var i = e + "Global";
		cc.forEach(function(r) {
			t[r.pluginName] && (t[r.pluginName][i] && t[r.pluginName][i](A({ sortable: t }, n)), t.options[r.pluginName] && t[r.pluginName][e] && t[r.pluginName][e](A({ sortable: t }, n)));
		});
	},
	initializePlugins: function(e, t, n, r) {
		for (var i in cc.forEach(function(r) {
			var i = r.pluginName;
			if (e.options[i] || r.initializeByDefault) {
				var a = new r(e, t, e.options);
				a.sortable = e, a.options = e.options, e[i] = a, to(n, a.defaults);
			}
		}), e.options) if (e.options.hasOwnProperty(i)) {
			var a = this.modifyOption(e, i, e.options[i]);
			a !== void 0 && (e.options[i] = a);
		}
	},
	getEventProperties: function(e, t) {
		var n = {};
		return cc.forEach(function(r) {
			typeof r.eventProperties == "function" && to(n, r.eventProperties.call(t[r.pluginName], e));
		}), n;
	},
	modifyOption: function(e, t, n) {
		var r;
		return cc.forEach(function(i) {
			e[i.pluginName] && i.optionListeners && typeof i.optionListeners[t] == "function" && (r = i.optionListeners[t].call(e[i.pluginName], n));
		}), r;
	}
};
function dc(e) {
	var t = e.sortable, n = e.rootEl, r = e.name, i = e.targetEl, a = e.cloneEl, o = e.toEl, s = e.fromEl, c = e.oldIndex, l = e.newIndex, u = e.oldDraggableIndex, d = e.newDraggableIndex, f = e.originalEvent, p = e.putSortable, m = e.extraEventProperties;
	if (t ||= n && n[B]) {
		var h, g = t.options, _ = "on" + r.charAt(0).toUpperCase() + r.substr(1);
		window.CustomEvent && !so && !co ? h = new CustomEvent(r, {
			bubbles: !0,
			cancelable: !0
		}) : (h = document.createEvent("Event")).initEvent(r, !0, !0), h.to = o || n, h.from = s || n, h.item = i || n, h.clone = a, h.oldIndex = c, h.newIndex = l, h.oldDraggableIndex = u, h.newDraggableIndex = d, h.originalEvent = f, h.pullMode = p ? p.lastPutMode : void 0;
		var ee = A(A({}, m), uc.getEventProperties(r, t));
		for (var v in ee) h[v] = ee[v];
		n && n.dispatchEvent(h), g[_] && g[_].call(t, h);
	}
}
var el = ["evt"], V = function(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r = n.evt, i = ro(n, el);
	uc.pluginEvent.bind(Q)(e, t, A({
		dragEl: U,
		parentEl: W,
		ghostEl: G,
		rootEl: K,
		nextEl: tl,
		lastDownEl: nl,
		cloneEl: q,
		cloneHidden: rl,
		dragStarted: iu,
		putSortable: Y,
		activeSortable: Q.active,
		originalEvent: r,
		oldIndex: il,
		oldDraggableIndex: al,
		newIndex: J,
		newDraggableIndex: ol,
		hideGhostForTarget: ud,
		unhideGhostForTarget: dd,
		cloneNowHidden: function() {
			rl = !0;
		},
		cloneNowShown: function() {
			rl = !1;
		},
		dispatchSortableEvent: function(e) {
			H({
				sortable: t,
				name: e,
				originalEvent: r
			});
		}
	}, i));
};
function H(e) {
	dc(A({
		putSortable: Y,
		cloneEl: q,
		targetEl: U,
		rootEl: K,
		oldIndex: il,
		oldDraggableIndex: al,
		newIndex: J,
		newDraggableIndex: ol
	}, e));
}
var U, W, G, K, tl, nl, q, rl, il, J, al, ol, sl, Y, cl = !1, ll = !1, ul = [], dl, X, eu, tu, nu, ru, iu, au, ou, su = !1, cu = !1, lu, Z, uu = [], du = !1, ed = [], td = typeof document < "u", nd = es, rd = co || so ? "cssFloat" : "float", id = td && !ts && !es && "draggable" in document.createElement("div"), ad = function() {
	if (td) {
		if (so) return !1;
		var e = document.createElement("x");
		return e.style.cssText = "pointer-events:auto", e.style.pointerEvents === "auto";
	}
}(), od = function(e, t) {
	var n = I(e), r = parseInt(n.width) - parseInt(n.paddingLeft) - parseInt(n.paddingRight) - parseInt(n.borderLeftWidth) - parseInt(n.borderRightWidth), i = ls(e, 0, t), a = ls(e, 1, t), o = i && I(i), s = a && I(a), c = o && parseInt(o.marginLeft) + parseInt(o.marginRight) + R(i).width, l = s && parseInt(s.marginLeft) + parseInt(s.marginRight) + R(a).width;
	if (n.display === "flex") return n.flexDirection === "column" || n.flexDirection === "column-reverse" ? "vertical" : "horizontal";
	if (n.display === "grid") return n.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
	if (i && o.float && o.float !== "none") {
		var u = o.float === "left" ? "left" : "right";
		return a && (s.clear === "both" || s.clear === u) ? "vertical" : "horizontal";
	}
	return i && (o.display === "block" || o.display === "flex" || o.display === "table" || o.display === "grid" || c >= r && n[rd] === "none" || a && n[rd] === "none" && c + l > r) ? "vertical" : "horizontal";
}, sd = function(e, t, n) {
	var r = n ? e.left : e.top, i = n ? e.right : e.bottom, a = n ? e.width : e.height, o = n ? t.left : t.top, s = n ? t.right : t.bottom, c = n ? t.width : t.height;
	return r === o || i === s || r + a / 2 === o + c / 2;
}, cd = function(e, t) {
	var n;
	return ul.some(function(r) {
		var i = r[B].options.emptyInsertThreshold;
		if (i && !us(r)) {
			var a = R(r), o = e >= a.left - i && e <= a.right + i, s = t >= a.top - i && t <= a.bottom + i;
			if (o && s) return n = r;
		}
	}), n;
}, ld = function(e) {
	function t(e, n) {
		return function(r, i, a, o) {
			var s = r.options.group.name && i.options.group.name && r.options.group.name === i.options.group.name;
			if (e == null && (n || s)) return !0;
			if (e == null || e === !1) return !1;
			if (n && e === "clone") return e;
			if (typeof e == "function") return t(e(r, i, a, o), n)(r, i, a, o);
			var c = (n ? r : i).options.group.name;
			return e === !0 || typeof e == "string" && e === c || e.join && e.indexOf(c) > -1;
		};
	}
	var n = {}, r = e.group;
	r && oo(r) == "object" || (r = { name: r }), n.name = r.name, n.checkPull = t(r.pull, !0), n.checkPut = t(r.put), n.revertClone = r.revertClone, e.group = n;
}, ud = function() {
	!ad && G && I(G, "display", "none");
}, dd = function() {
	!ad && G && I(G, "display", "");
};
td && !ts && document.addEventListener("click", function(e) {
	if (ll) return e.preventDefault(), e.stopPropagation && e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation(), ll = !1, !1;
}, !0);
var ef = function(e) {
	if (U) {
		e = e.touches ? e.touches[0] : e;
		var t = cd(e.clientX, e.clientY);
		if (t) {
			var n = {};
			for (var r in e) e.hasOwnProperty(r) && (n[r] = e[r]);
			n.target = n.rootEl = t, n.preventDefault = void 0, n.stopPropagation = void 0, t[B]._onDragOver(n);
		}
	}
}, tf = function(e) {
	U && U.parentNode[B]._isOutsideThisEl(e.target);
};
function Q(e, t) {
	if (!(e && e.nodeType && e.nodeType === 1)) throw `Sortable: \`el\` must be an HTMLElement, not ${{}.toString.call(e)}`;
	this.el = e, this.options = t = to({}, t), e[B] = this;
	var n = {
		group: null,
		sort: !0,
		disabled: !1,
		store: null,
		handle: null,
		draggable: /^[uo]l$/i.test(e.nodeName) ? ">li" : ">*",
		swapThreshold: 1,
		invertSwap: !1,
		invertedSwapThreshold: null,
		removeCloneOnHide: !0,
		direction: function() {
			return od(e, this.options);
		},
		ghostClass: "sortable-ghost",
		chosenClass: "sortable-chosen",
		dragClass: "sortable-drag",
		ignore: "a, img",
		filter: null,
		preventOnFilter: !0,
		animation: 0,
		easing: null,
		setData: function(e, t) {
			e.setData("Text", t.textContent);
		},
		dropBubble: !1,
		dragoverBubble: !1,
		dataIdAttr: "data-id",
		delay: 0,
		delayOnTouchOnly: !1,
		touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
		forceFallback: !1,
		fallbackClass: "sortable-fallback",
		fallbackOnBody: !1,
		fallbackTolerance: 0,
		fallbackOffset: {
			x: 0,
			y: 0
		},
		supportPointer: Q.supportPointer !== !1 && "PointerEvent" in window && (!uo || es),
		emptyInsertThreshold: 5
	};
	for (var r in uc.initializePlugins(this, e, n), n) !(r in t) && (t[r] = n[r]);
	for (var i in ld(t), this) i.charAt(0) === "_" && typeof this[i] == "function" && (this[i] = this[i].bind(this));
	this.nativeDraggable = !t.forceFallback && id, this.nativeDraggable && (this.options.touchStartThreshold = 1), t.supportPointer ? M(e, "pointerdown", this._onTapStart) : (M(e, "mousedown", this._onTapStart), M(e, "touchstart", this._onTapStart)), this.nativeDraggable && (M(e, "dragover", this), M(e, "dragenter", this)), ul.push(this.el), t.store && t.store.get && this.sort(t.store.get(this) || []), to(this, oc());
}
Q.prototype = {
	constructor: Q,
	_isOutsideThisEl: function(e) {
		!this.el.contains(e) && e !== this.el && (au = null);
	},
	_getDirection: function(e, t) {
		return typeof this.options.direction == "function" ? this.options.direction.call(this, e, t, U) : this.options.direction;
	},
	_onTapStart: function(e) {
		if (e.cancelable) {
			var t = this, n = this.el, r = this.options, i = r.preventOnFilter, a = e.type, o = e.touches && e.touches[0] || e.pointerType && e.pointerType === "touch" && e, s = (o || e).target, c = e.target.shadowRoot && (e.path && e.path[0] || e.composedPath && e.composedPath()[0]) || s, l = r.filter;
			if (df(n), !U && !(/mousedown|pointerdown/.test(a) && e.button !== 0 || r.disabled) && !c.isContentEditable && !(!this.nativeDraggable && uo && s && s.tagName.toUpperCase() === "SELECT") && !((s = P(s, r.draggable, n, !1)) && s.animated) && nl !== s) {
				if (il = z(s), al = z(s, r.draggable), typeof l == "function") {
					if (l.call(this, e, s, this)) {
						H({
							sortable: t,
							rootEl: c,
							name: "filter",
							targetEl: s,
							toEl: n,
							fromEl: n
						}), V("filter", t, { evt: e }), i && e.preventDefault();
						return;
					}
				} else if (l &&= l.split(",").some(function(r) {
					if (r = P(c, r.trim(), n, !1)) return H({
						sortable: t,
						rootEl: r,
						name: "filter",
						targetEl: s,
						fromEl: n,
						toEl: n
					}), V("filter", t, { evt: e }), !0;
				})) {
					i && e.preventDefault();
					return;
				}
				(!r.handle || P(c, r.handle, n, !1)) && this._prepareDragStart(e, o, s);
			}
		}
	},
	_prepareDragStart: function(e, t, n) {
		var r = this, i = r.el, a = r.options, o = i.ownerDocument, s;
		if (n && !U && n.parentNode === i) {
			var c = R(n);
			if (K = i, U = n, W = U.parentNode, tl = U.nextSibling, nl = n, sl = a.group, Q.dragged = U, dl = {
				target: U,
				clientX: (t || e).clientX,
				clientY: (t || e).clientY
			}, nu = dl.clientX - c.left, ru = dl.clientY - c.top, this._lastX = (t || e).clientX, this._lastY = (t || e).clientY, U.style["will-change"] = "all", s = function() {
				V("delayEnded", r, { evt: e }), Q.eventCanceled ? r._onDrop() : (r._disableDelayedDragEvents(), !lo && r.nativeDraggable && (U.draggable = !0), r._triggerDragStart(e, t), H({
					sortable: r,
					name: "choose",
					originalEvent: e
				}), F(U, a.chosenClass, !0));
			}, a.ignore.split(",").forEach(function(e) {
				ss(U, e.trim(), af);
			}), M(o, "dragover", ef), M(o, "mousemove", ef), M(o, "touchmove", ef), a.supportPointer ? (M(o, "pointerup", r._onDrop), !this.nativeDraggable && M(o, "pointercancel", r._onDrop)) : (M(o, "mouseup", r._onDrop), M(o, "touchend", r._onDrop), M(o, "touchcancel", r._onDrop)), lo && this.nativeDraggable && (this.options.touchStartThreshold = 4, U.draggable = !0), V("delayStart", this, { evt: e }), a.delay && (!a.delayOnTouchOnly || t) && (!this.nativeDraggable || !(co || so))) {
				if (Q.eventCanceled) {
					this._onDrop();
					return;
				}
				a.supportPointer ? (M(o, "pointerup", r._disableDelayedDrag), M(o, "pointercancel", r._disableDelayedDrag)) : (M(o, "mouseup", r._disableDelayedDrag), M(o, "touchend", r._disableDelayedDrag), M(o, "touchcancel", r._disableDelayedDrag)), M(o, "mousemove", r._delayedDragTouchMoveHandler), M(o, "touchmove", r._delayedDragTouchMoveHandler), a.supportPointer && M(o, "pointermove", r._delayedDragTouchMoveHandler), r._dragStartTimer = setTimeout(s, a.delay);
			} else s();
		}
	},
	_delayedDragTouchMoveHandler: function(e) {
		var t = e.touches ? e.touches[0] : e;
		Math.max(Math.abs(t.clientX - this._lastX), Math.abs(t.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
	},
	_disableDelayedDrag: function() {
		U && af(U), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
	},
	_disableDelayedDragEvents: function() {
		var e = this.el.ownerDocument;
		N(e, "mouseup", this._disableDelayedDrag), N(e, "touchend", this._disableDelayedDrag), N(e, "touchcancel", this._disableDelayedDrag), N(e, "pointerup", this._disableDelayedDrag), N(e, "pointercancel", this._disableDelayedDrag), N(e, "mousemove", this._delayedDragTouchMoveHandler), N(e, "touchmove", this._delayedDragTouchMoveHandler), N(e, "pointermove", this._delayedDragTouchMoveHandler);
	},
	_triggerDragStart: function(e, t) {
		t ||= e.pointerType == "touch" && e, !this.nativeDraggable || t ? this.options.supportPointer ? M(document, "pointermove", this._onTouchMove) : t ? M(document, "touchmove", this._onTouchMove) : M(document, "mousemove", this._onTouchMove) : (M(U, "dragend", this), M(K, "dragstart", this._onDragStart));
		try {
			document.selection ? ep(function() {
				document.selection.empty();
			}) : window.getSelection().removeAllRanges();
		} catch {}
	},
	_dragStarted: function(e, t) {
		if (cl = !1, K && U) {
			V("dragStarted", this, { evt: t }), this.nativeDraggable && M(document, "dragover", tf);
			var n = this.options;
			!e && F(U, n.dragClass, !1), F(U, n.ghostClass, !0), Q.active = this, e && this._appendGhost(), H({
				sortable: this,
				name: "start",
				originalEvent: t
			});
		} else this._nulling();
	},
	_emulateDragOver: function() {
		if (X) {
			this._lastX = X.clientX, this._lastY = X.clientY, ud();
			for (var e = document.elementFromPoint(X.clientX, X.clientY), t = e; e && e.shadowRoot && (e = e.shadowRoot.elementFromPoint(X.clientX, X.clientY)) !== t;) t = e;
			if (U.parentNode[B]._isOutsideThisEl(e), t) do {
				if (t[B] && t[B]._onDragOver({
					clientX: X.clientX,
					clientY: X.clientY,
					target: e,
					rootEl: t
				}) && !this.options.dragoverBubble) break;
				e = t;
			} while (t = is(t));
			dd();
		}
	},
	_onTouchMove: function(e) {
		if (dl) {
			var t = this.options, n = t.fallbackTolerance, r = t.fallbackOffset, i = e.touches ? e.touches[0] : e, a = G && os(G, !0), o = G && a && a.a, s = G && a && a.d, c = nd && Z && ds(Z), l = (i.clientX - dl.clientX + r.x) / (o || 1) + (c ? c[0] - uu[0] : 0) / (o || 1), u = (i.clientY - dl.clientY + r.y) / (s || 1) + (c ? c[1] - uu[1] : 0) / (s || 1);
			if (!Q.active && !cl) {
				if (n && Math.max(Math.abs(i.clientX - this._lastX), Math.abs(i.clientY - this._lastY)) < n) return;
				this._onDragStart(e, !0);
			}
			if (G) {
				a ? (a.e += l - (eu || 0), a.f += u - (tu || 0)) : a = {
					a: 1,
					b: 0,
					c: 0,
					d: 1,
					e: l,
					f: u
				};
				var d = `matrix(${a.a},${a.b},${a.c},${a.d},${a.e},${a.f})`;
				I(G, "webkitTransform", d), I(G, "mozTransform", d), I(G, "msTransform", d), I(G, "transform", d), eu = l, tu = u, X = i;
			}
			e.cancelable && e.preventDefault();
		}
	},
	_appendGhost: function() {
		if (!G) {
			var e = this.options.fallbackOnBody ? document.body : K, t = R(U, !0, nd, !0, e), n = this.options;
			if (nd) {
				for (Z = e; I(Z, "position") === "static" && I(Z, "transform") === "none" && Z !== document;) Z = Z.parentNode;
				Z !== document.body && Z !== document.documentElement ? (Z === document && (Z = L()), t.top += Z.scrollTop, t.left += Z.scrollLeft) : Z = L(), uu = ds(Z);
			}
			G = U.cloneNode(!0), F(G, n.ghostClass, !1), F(G, n.fallbackClass, !0), F(G, n.dragClass, !0), I(G, "transition", ""), I(G, "transform", ""), I(G, "box-sizing", "border-box"), I(G, "margin", 0), I(G, "top", t.top), I(G, "left", t.left), I(G, "width", t.width), I(G, "height", t.height), I(G, "opacity", "0.8"), I(G, "position", nd ? "absolute" : "fixed"), I(G, "zIndex", "100000"), I(G, "pointerEvents", "none"), Q.ghost = G, e.appendChild(G), I(G, "transform-origin", nu / parseInt(G.style.width) * 100 + "% " + ru / parseInt(G.style.height) * 100 + "%");
		}
	},
	_onDragStart: function(e, t) {
		var n = this, r = e.dataTransfer, i = n.options;
		V("dragStart", this, { evt: e }), Q.eventCanceled ? this._onDrop() : (V("setupClone", this), Q.eventCanceled || ((q = ic(U)).removeAttribute("id"), q.draggable = !1, q.style["will-change"] = "", this._hideClone(), F(q, this.options.chosenClass, !1), Q.clone = q), n.cloneId = ep(function() {
			V("clone", n), Q.eventCanceled || (n.options.removeCloneOnHide || K.insertBefore(q, U), n._hideClone(), H({
				sortable: n,
				name: "clone"
			}));
		}), !t && F(U, i.dragClass, !0), t ? (ll = !0, n._loopId = setInterval(n._emulateDragOver, 50)) : (N(document, "mouseup", n._onDrop), N(document, "touchend", n._onDrop), N(document, "touchcancel", n._onDrop), r && (r.effectAllowed = "move", i.setData && i.setData.call(n, r, U)), M(document, "drop", n), I(U, "transform", "translateZ(0)")), cl = !0, n._dragStartId = ep(n._dragStarted.bind(n, t, e)), M(document, "selectstart", n), iu = !0, window.getSelection().removeAllRanges(), uo && I(document.body, "user-select", "none"));
	},
	_onDragOver: function(e) {
		var t = this.el, n = e.target, r, i, a, o = this.options, s = o.group, c = Q.active, l = sl === s, u = o.sort, d = Y || c, f, p = this, m = !1;
		if (du) return;
		function h(o, s) {
			V(o, p, A({
				evt: e,
				isOwner: l,
				axis: f ? "vertical" : "horizontal",
				revert: a,
				dragRect: r,
				targetRect: i,
				canSort: u,
				fromSortable: d,
				target: n,
				completed: _,
				onMove: function(n, i) {
					return rf(K, t, U, r, n, R(n), e, i);
				},
				changed: ee
			}, s));
		}
		function g() {
			h("dragOverAnimationCapture"), p.captureAnimationState(), p !== d && d.captureAnimationState();
		}
		function _(r) {
			return h("dragOverCompleted", { insertion: r }), r && (l ? c._hideClone() : c._showClone(p), p !== d && (F(U, Y ? Y.options.ghostClass : c.options.ghostClass, !1), F(U, o.ghostClass, !0)), Y !== p && p !== Q.active ? Y = p : p === Q.active && Y && (Y = null), d === p && (p._ignoreWhileAnimating = n), p.animateAll(function() {
				h("dragOverAnimationComplete"), p._ignoreWhileAnimating = null;
			}), p !== d && (d.animateAll(), d._ignoreWhileAnimating = null)), (n === U && !U.animated || n === t && !n.animated) && (au = null), !o.dragoverBubble && !e.rootEl && n !== document && (U.parentNode[B]._isOutsideThisEl(e.target), !r && ef(e)), !o.dragoverBubble && e.stopPropagation && e.stopPropagation(), m = !0;
		}
		function ee() {
			J = z(U), ol = z(U, o.draggable), H({
				sortable: p,
				name: "change",
				toEl: t,
				newIndex: J,
				newDraggableIndex: ol,
				originalEvent: e
			});
		}
		if (e.preventDefault !== void 0 && e.cancelable && e.preventDefault(), n = P(n, o.draggable, t, !0), h("dragOver"), Q.eventCanceled) return m;
		if (U.contains(e.target) || n.animated && n.animatingX && n.animatingY || p._ignoreWhileAnimating === n) return _(!1);
		if (ll = !1, c && !o.disabled && (l ? u || (a = W !== K) : Y === this || (this.lastPutMode = sl.checkPull(this, c, U, e)) && s.checkPut(this, c, U, e))) {
			if (f = this._getDirection(e, n) === "vertical", r = R(U), h("dragOverValid"), Q.eventCanceled) return m;
			if (a) return W = K, g(), this._hideClone(), h("revert"), Q.eventCanceled || (tl ? K.insertBefore(U, tl) : K.appendChild(U)), _(!0);
			var v = us(t, o.draggable);
			if (!v || cf(e, f, this) && !v.animated) {
				if (v === U) return _(!1);
				if (v && t === e.target && (n = v), n && (i = R(n)), rf(K, t, U, r, n, i, e, !!n) !== !1) return g(), v && v.nextSibling ? t.insertBefore(U, v.nextSibling) : t.appendChild(U), W = t, ee(), _(!0);
			} else if (v && sf(e, f, this)) {
				var te = ls(t, 0, o, !0);
				if (te === U) return _(!1);
				if (n = te, i = R(n), rf(K, t, U, r, n, i, e, !1) !== !1) return g(), t.insertBefore(U, te), W = t, ee(), _(!0);
			} else if (n.parentNode === t) {
				i = R(n);
				var y = 0, ne, re = U.parentNode !== t, ie = !sd(U.animated && U.toRect || r, n.animated && n.toRect || i, f), ae = f ? "top" : "left", b = cs(n, "top", "top") || cs(U, "top", "top"), oe = b ? b.scrollTop : void 0;
				au !== n && (ne = i[ae], su = !1, cu = !ie && o.invertSwap || re), y = lf(e, n, i, f, ie ? 1 : o.swapThreshold, o.invertedSwapThreshold == null ? o.swapThreshold : o.invertedSwapThreshold, cu, au === n);
				var x;
				if (y !== 0) {
					var S = z(U);
					do
						S -= y, x = W.children[S];
					while (x && (I(x, "display") === "none" || x === G));
				}
				if (y === 0 || x === n) return _(!1);
				au = n, ou = y;
				var se = n.nextElementSibling, ce = !1;
				ce = y === 1;
				var C = rf(K, t, U, r, n, i, e, ce);
				if (C !== !1) return (C === 1 || C === -1) && (ce = C === 1), du = !0, setTimeout(of, 30), g(), ce && !se ? t.appendChild(U) : n.parentNode.insertBefore(U, ce ? se : n), b && function(e, t, n) {
					e.scrollLeft += t, e.scrollTop += n;
				}(b, 0, oe - b.scrollTop), W = U.parentNode, ne !== void 0 && !cu && (lu = Math.abs(ne - R(n)[ae])), ee(), _(!0);
			}
			if (t.contains(U)) return _(!1);
		}
		return !1;
	},
	_ignoreWhileAnimating: null,
	_offMoveEvents: function() {
		N(document, "mousemove", this._onTouchMove), N(document, "touchmove", this._onTouchMove), N(document, "pointermove", this._onTouchMove), N(document, "dragover", ef), N(document, "mousemove", ef), N(document, "touchmove", ef);
	},
	_offUpEvents: function() {
		var e = this.el.ownerDocument;
		N(e, "mouseup", this._onDrop), N(e, "touchend", this._onDrop), N(e, "pointerup", this._onDrop), N(e, "pointercancel", this._onDrop), N(e, "touchcancel", this._onDrop), N(document, "selectstart", this);
	},
	_onDrop: function(e) {
		var t = this.el, n = this.options;
		J = z(U), ol = z(U, n.draggable), V("drop", this, { evt: e }), W = U && U.parentNode, J = z(U), ol = z(U, n.draggable), Q.eventCanceled || (su = cu = cl = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), tp(this.cloneId), tp(this._dragStartId), this.nativeDraggable && (N(document, "drop", this), N(t, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), uo && I(document.body, "user-select", ""), I(U, "transform", ""), e && (iu && (e.cancelable && e.preventDefault(), !n.dropBubble && e.stopPropagation()), G && G.parentNode && G.parentNode.removeChild(G), (K === W || Y && Y.lastPutMode !== "clone") && q && q.parentNode && q.parentNode.removeChild(q), U && (this.nativeDraggable && N(U, "dragend", this), af(U), U.style["will-change"] = "", iu && !cl && F(U, Y ? Y.options.ghostClass : this.options.ghostClass, !1), F(U, this.options.chosenClass, !1), H({
			sortable: this,
			name: "unchoose",
			toEl: W,
			newIndex: null,
			newDraggableIndex: null,
			originalEvent: e
		}), K === W ? J !== il && J >= 0 && (H({
			sortable: this,
			name: "update",
			toEl: W,
			originalEvent: e
		}), H({
			sortable: this,
			name: "sort",
			toEl: W,
			originalEvent: e
		})) : (J >= 0 && (H({
			rootEl: W,
			name: "add",
			toEl: W,
			fromEl: K,
			originalEvent: e
		}), H({
			sortable: this,
			name: "remove",
			toEl: W,
			originalEvent: e
		}), H({
			rootEl: W,
			name: "sort",
			toEl: W,
			fromEl: K,
			originalEvent: e
		}), H({
			sortable: this,
			name: "sort",
			toEl: W,
			originalEvent: e
		})), Y && Y.save()), Q.active && ((J == null || J === -1) && (J = il, ol = al), H({
			sortable: this,
			name: "end",
			toEl: W,
			originalEvent: e
		}), this.save())))), this._nulling();
	},
	_nulling: function() {
		V("nulling", this), K = U = W = G = tl = q = nl = rl = dl = X = iu = J = ol = il = al = au = ou = Y = sl = Q.dragged = Q.ghost = Q.clone = Q.active = null;
		var e = this.el;
		ed.forEach(function(t) {
			e.contains(t) && (t.checked = !0);
		}), ed.length = eu = tu = 0;
	},
	handleEvent: function(e) {
		switch (e.type) {
			case "drop":
			case "dragend":
				this._onDrop(e);
				break;
			case "dragenter":
			case "dragover":
				U && (this._onDragOver(e), nf(e));
				break;
			case "selectstart": e.preventDefault();
		}
	},
	toArray: function() {
		for (var e = [], t, n = this.el.children, r = 0, i = n.length, a = this.options; r < i; r++) t = n[r], P(t, a.draggable, this.el, !1) && e.push(t.getAttribute(a.dataIdAttr) || uf(t));
		return e;
	},
	sort: function(e, t) {
		var n = {}, r = this.el;
		this.toArray().forEach(function(e, t) {
			var i = r.children[t];
			P(i, this.options.draggable, r, !1) && (n[e] = i);
		}, this), t && this.captureAnimationState(), e.forEach(function(e) {
			n[e] && (r.removeChild(n[e]), r.appendChild(n[e]));
		}), t && this.animateAll();
	},
	save: function() {
		var e = this.options.store;
		e && e.set && e.set(this);
	},
	closest: function(e, t) {
		return P(e, t || this.options.draggable, this.el, !1);
	},
	option: function(e, t) {
		var n = this.options;
		if (t === void 0) return n[e];
		var r = uc.modifyOption(this, e, t);
		n[e] = r === void 0 ? t : r, e === "group" && ld(n);
	},
	destroy: function() {
		V("destroy", this);
		var e = this.el;
		e[B] = null, N(e, "mousedown", this._onTapStart), N(e, "touchstart", this._onTapStart), N(e, "pointerdown", this._onTapStart), this.nativeDraggable && (N(e, "dragover", this), N(e, "dragenter", this)), Array.prototype.forEach.call(e.querySelectorAll("[draggable]"), function(e) {
			e.removeAttribute("draggable");
		}), this._onDrop(), this._disableDelayedDragEvents(), ul.splice(ul.indexOf(this.el), 1), this.el = e = null;
	},
	_hideClone: function() {
		if (!rl) {
			if (V("hideClone", this), Q.eventCanceled) return;
			I(q, "display", "none"), this.options.removeCloneOnHide && q.parentNode && q.parentNode.removeChild(q), rl = !0;
		}
	},
	_showClone: function(e) {
		if (e.lastPutMode !== "clone") this._hideClone();
		else if (rl) {
			if (V("showClone", this), Q.eventCanceled) return;
			U.parentNode == K && !this.options.group.revertClone ? K.insertBefore(q, U) : tl ? K.insertBefore(q, tl) : K.appendChild(q), this.options.group.revertClone && this.animate(U, q), I(q, "display", ""), rl = !1;
		}
	}
};
function nf(e) {
	e.dataTransfer && (e.dataTransfer.dropEffect = "move"), e.cancelable && e.preventDefault();
}
function rf(e, t, n, r, i, a, o, s) {
	var c, l = e[B], u = l.options.onMove, d;
	return window.CustomEvent && !so && !co ? c = new CustomEvent("move", {
		bubbles: !0,
		cancelable: !0
	}) : (c = document.createEvent("Event")).initEvent("move", !0, !0), c.to = t, c.from = e, c.dragged = n, c.draggedRect = r, c.related = i || t, c.relatedRect = a || R(t), c.willInsertAfter = s, c.originalEvent = o, e.dispatchEvent(c), u && (d = u.call(l, c, o)), d;
}
function af(e) {
	e.draggable = !1;
}
function of() {
	du = !1;
}
function sf(e, t, n) {
	var r = R(ls(n.el, 0, n.options, !0)), i = ac(n.el, n.options, G);
	return t ? e.clientX < i.left - 10 || e.clientY < r.top && e.clientX < r.right : e.clientY < i.top - 10 || e.clientY < r.bottom && e.clientX < r.left;
}
function cf(e, t, n) {
	var r = R(us(n.el, n.options.draggable)), i = ac(n.el, n.options, G);
	return t ? e.clientX > i.right + 10 || e.clientY > r.bottom && e.clientX > r.left : e.clientY > i.bottom + 10 || e.clientX > r.right && e.clientY > r.top;
}
function lf(e, t, n, r, i, a, o, s) {
	var c = r ? e.clientY : e.clientX, l = r ? n.height : n.width, u = r ? n.top : n.left, d = r ? n.bottom : n.right, f = !1;
	if (!o) {
		if (s && lu < l * i) {
			if (!su && (ou === 1 ? c > u + l * a / 2 : c < d - l * a / 2) && (su = !0), su) f = !0;
			else if (ou === 1 ? c < u + lu : c > d - lu) return -ou;
		} else if (c > u + l * (1 - i) / 2 && c < d - l * (1 - i) / 2) return function(e) {
			return z(U) < z(e) ? 1 : -1;
		}(t);
	}
	return (f ||= o) && (c < u + l * a / 2 || c > d - l * a / 2) ? c > u + l / 2 ? 1 : -1 : 0;
}
function uf(e) {
	for (var t = e.tagName + e.className + e.src + e.href + e.textContent, n = t.length, r = 0; n--;) r += t.charCodeAt(n);
	return r.toString(36);
}
function df(e) {
	ed.length = 0;
	for (var t = e.getElementsByTagName("input"), n = t.length; n--;) {
		var r = t[n];
		r.checked && ed.push(r);
	}
}
function ep(e) {
	return setTimeout(e, 0);
}
function tp(e) {
	return clearTimeout(e);
}
td && M(document, "touchmove", function(e) {
	(Q.active || cl) && e.cancelable && e.preventDefault();
}), Q.utils = {
	on: M,
	off: N,
	css: I,
	find: ss,
	is: function(e, t) {
		return !!P(e, t, e, !1);
	},
	extend: function(e, t) {
		if (e && t) for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
		return e;
	},
	throttle: function(e, t) {
		return function() {
			if (!rc) {
				var n = arguments, r = this;
				n.length === 1 ? e.call(r, n[0]) : e.apply(r, n), rc = setTimeout(function() {
					rc = void 0;
				}, t);
			}
		};
	},
	closest: P,
	toggleClass: F,
	clone: ic,
	index: z,
	nextTick: ep,
	cancelNextTick: tp,
	detectDirection: od,
	getChild: ls,
	expando: B
}, Q.get = function(e) {
	return e[B];
}, Q.mount = function() {
	var e = [...arguments];
	e[0].constructor === Array && (e = e[0]), e.forEach(function(e) {
		if (!e.prototype || !e.prototype.constructor) throw `Sortable: Mounted plugin must be a constructor function, not ${{}.toString.call(e)}`;
		e.utils && (Q.utils = A(A({}, Q.utils), e.utils)), uc.mount(e);
	});
}, Q.create = function(e, t) {
	return new Q(e, t);
}, Q.version = "1.15.7";
var np = function(e) {
	var t = e.originalEvent, n = e.putSortable, r = e.dragEl, i = e.activeSortable, a = e.dispatchSortableEvent, o = e.hideGhostForTarget, s = e.unhideGhostForTarget;
	if (t) {
		var c = n || i;
		o();
		var l = t.changedTouches && t.changedTouches.length ? t.changedTouches[0] : t, u = document.elementFromPoint(l.clientX, l.clientY);
		s(), c && !c.el.contains(u) && (a("spill"), this.onSpill({
			dragEl: r,
			putSortable: n
		}));
	}
};
function rp() {}
rp.prototype = {
	startIndex: null,
	dragStart: function(e) {
		var t = e.oldDraggableIndex;
		this.startIndex = t;
	},
	onSpill: function(e) {
		var t = e.dragEl, n = e.putSortable;
		this.sortable.captureAnimationState(), n && n.captureAnimationState();
		var r = ls(this.sortable.el, this.startIndex, this.options);
		r ? this.sortable.el.insertBefore(t, r) : this.sortable.el.appendChild(t), this.sortable.animateAll(), n && n.animateAll();
	},
	drop: np
}, to(rp, { pluginName: "revertOnSpill" });
function ip() {}
ip.prototype = {
	onSpill: function(e) {
		var t = e.dragEl, n = e.putSortable || this.sortable;
		n.captureAnimationState(), t.parentNode && t.parentNode.removeChild(t), n.animateAll();
	},
	drop: np
}, to(ip, { pluginName: "removeOnSpill" });
// src/editor-rows.ts
var ap = 1, op = (e, t = "") => ({
	id: ap++,
	kind: e,
	text: t
});
function sp(e) {
	let t = [], n = null;
	for (let r of e) r.section !== n && (t.push(op("section", r.section ?? "")), n = r.section), t.push(op("item", r.text));
	return t;
}
function cp(e) {
	let t = [], n = null;
	for (let r of e) {
		let e = r.text.trim();
		r.kind === "section" ? n = e || null : e && t.push({
			text: e,
			section: n
		});
	}
	return t;
}
function lp(e, t, n) {
	if (n < 0 || n >= e.length || t === n) return e;
	let r = [...e], [i] = r.splice(t, 1);
	return r.splice(n, 0, i), r;
}
var up = /^\s*(?:[-*•·–]|\d+[.)])\s+/;
function dp(e) {
	return e.split(/\r?\n/).map((e) => e.replace(up, "").trim()).filter(Boolean);
}
// src/components/item-list-editor.ts
var em = class e extends E {
	constructor(...e) {
		super(...e), this.items = [], this.multiline = !1, this.numbered = !1, this.rows = [op("item")], this.dragAnchor = null, this.lastWidth = 0, this.onFontsLoaded = () => this.fitTextareas();
	}
	static {
		this.properties = {
			items: { attribute: !1 },
			multiline: { type: Boolean },
			numbered: { type: Boolean },
			labels: { attribute: !1 },
			rows: { state: !0 }
		};
	}
	static {
		this.nativeFieldSizing = typeof CSS < "u" && CSS.supports("field-sizing", "content");
	}
	willUpdate(e) {
		if (e.has("items") && this.items !== this.lastEmitted) {
			let e = sp(this.items);
			this.rows = e.length ? e : [op("item")];
		}
	}
	firstUpdated() {
		let t = this.renderRoot.querySelector("ol");
		this.sortable = Q.create(t, {
			handle: ".handle",
			animation: 150,
			onStart: ({ item: e }) => {
				this.dragAnchor = e.nextSibling;
			},
			onEnd: ({ oldIndex: e, newIndex: t, item: n, from: r }) => {
				let i = this.dragAnchor;
				this.dragAnchor = null, e != null && t != null && e !== t && (r.insertBefore(n, i), this.setRows(lp(this.rows, e, t)));
			}
		}), e.nativeFieldSizing || (document.fonts?.addEventListener("loadingdone", this.onFontsLoaded), this.resizeObserver = new ResizeObserver(([e]) => {
			let t = e.contentRect.width;
			t !== this.lastWidth && (this.lastWidth = t, this.fitTextareas());
		}), this.resizeObserver.observe(this));
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.sortable?.destroy(), this.sortable = void 0, this.resizeObserver?.disconnect(), this.resizeObserver = void 0, document.fonts?.removeEventListener("loadingdone", this.onFontsLoaded);
	}
	updated(e) {
		if (e.has("rows") && this.fitTextareas(), !this.focusAfterRender) return;
		let { id: t, atEnd: n } = this.focusAfterRender;
		this.focusAfterRender = void 0;
		let r = this.renderRoot.querySelector(`[data-row="${t}"]`);
		if (!r) return;
		r.focus();
		let i = n ? r.value.length : 0;
		r.setSelectionRange(i, i);
	}
	setRows(e) {
		this.rows = e;
		let t = cp(e);
		this.lastEmitted = t, this.items = t, this.dispatchEvent(new CustomEvent("items-changed", { detail: { items: t } }));
	}
	insertAfter(e, t, n = t.at(-1)) {
		let r = [...this.rows];
		r.splice(e + 1, 0, ...t), this.focusAfterRender = {
			id: n.id,
			atEnd: !0
		}, this.setRows(r);
	}
	addRow(e) {
		this.insertAfter(this.rows.length - 1, [op(e)]);
	}
	onInput(e, t) {
		let n = t.target, r = [...this.rows];
		r[e] = {
			...r[e],
			text: n.value
		}, this.setRows(r);
	}
	onKeydown(e, t) {
		let n = this.rows[e];
		t.key === "Enter" && !t.shiftKey && !t.isComposing ? (t.preventDefault(), this.insertAfter(e, [op("item")])) : t.key === "Backspace" && n.text === "" && this.rows.length > 1 && (t.preventDefault(), this.removeRow(e));
	}
	onPaste(e, t) {
		let n = dp(t.clipboardData?.getData("text/plain") ?? "");
		if (n.length < 2) return;
		t.preventDefault();
		let r = this.rows[e], i = [...this.rows];
		i[e] = {
			...r,
			text: r.text ? `${r.text} ${n[0]}` : n[0]
		};
		let a = n.slice(1).map((e) => op("item", e));
		i.splice(e + 1, 0, ...a), this.focusAfterRender = {
			id: a.at(-1).id,
			atEnd: !0
		}, this.setRows(i);
	}
	removeRow(e) {
		let t = this.rows.filter((t, n) => n !== e), n = t[Math.max(0, e - 1)];
		n && (this.focusAfterRender = {
			id: n.id,
			atEnd: !0
		}), this.setRows(t.length ? t : [op("item")]);
	}
	move(e, t) {
		let n = e + t;
		n < 0 || n >= this.rows.length || this.setRows(lp(this.rows, e, n));
	}
	fitTextareas() {
		if (e.nativeFieldSizing) return;
		let t = [...this.renderRoot.querySelectorAll("textarea")];
		if (!t.length) return;
		let n = this.renderRoot.querySelector("ol");
		n.style.minHeight = `${n.offsetHeight}px`;
		for (let e of t) e.style.height = "auto";
		let r = t.map((e) => e.scrollHeight + e.offsetHeight - e.clientHeight);
		t.forEach((e, t) => {
			e.style.height = `${r[t]}px`;
		}), n.style.minHeight = "";
	}
	render() {
		let e = 0;
		return w`
      <ol>
        ${da(this.rows, (e) => e.id, (t, n) => {
			let r = t.kind === "section";
			r || e++;
			let i = { placeholder: r ? this.labels.sectionPlaceholder : this.labels.itemPlaceholder };
			return w`<li class=${t.kind}>
              <span class="handle" title=${this.labels.drag} aria-hidden="true">
                <ha-icon icon="mdi:drag"></ha-icon>
              </span>
              ${this.numbered && !r ? w`<span class="number">${e}</span>` : T}
              ${this.multiline && !r ? w`<textarea
                    rows="2"
                    data-row=${t.id}
                    .value=${t.text}
                    placeholder=${i.placeholder}
                    aria-label=${i.placeholder}
                    @input=${(e) => this.onInput(n, e)}
                    @keydown=${(e) => this.onKeydown(n, e)}
                    @paste=${(e) => this.onPaste(n, e)}
                  ></textarea>` : w`<input
                    data-row=${t.id}
                    .value=${t.text}
                    placeholder=${i.placeholder}
                    aria-label=${i.placeholder}
                    @input=${(e) => this.onInput(n, e)}
                    @keydown=${(e) => this.onKeydown(n, e)}
                    @paste=${(e) => this.onPaste(n, e)}
                  />`}
              <span class="row-actions">
                <button
                  class="icon up"
                  aria-label=${this.labels.moveUp}
                  ?disabled=${n === 0}
                  @click=${() => this.move(n, -1)}
                >
                  <ha-icon icon="mdi:chevron-up"></ha-icon>
                </button>
                <button
                  class="icon down"
                  aria-label=${this.labels.moveDown}
                  ?disabled=${n === this.rows.length - 1}
                  @click=${() => this.move(n, 1)}
                >
                  <ha-icon icon="mdi:chevron-down"></ha-icon>
                </button>
                <button class="icon remove" aria-label=${this.labels.remove} @click=${() => this.removeRow(n)}>
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              </span>
            </li>`;
		})}
      </ol>
      <div class="add">
        <button class="btn add-item" @click=${() => this.addRow("item")}>
          <ha-icon icon="mdi:plus"></ha-icon>${this.labels.addItem}
        </button>
        <button class="btn add-section" @click=${() => this.addRow("section")}>
          <ha-icon icon="mdi:format-header-pound"></ha-icon>${this.labels.addSection}
        </button>
      </div>
    `;
	}
	static {
		this.styles = [O, o`
      :host {
        display: block;
      }
      ol {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      li {
        display: flex;
        align-items: flex-start;
        gap: 4px;
        padding: 2px 0;
      }
      li.section {
        margin-top: 12px;
      }
      li.sortable-ghost {
        opacity: 0.4;
      }
      .handle {
        flex: none;
        display: flex;
        padding: 8px 2px;
        color: var(--secondary-text-color);
        cursor: grab;
        touch-action: none;
      }
      .number {
        flex: none;
        min-width: 1.6em;
        padding-top: 9px;
        font-weight: 500;
        color: var(--primary-color);
      }
      input,
      textarea {
        flex: 1;
        min-width: 0;
        box-sizing: border-box;
        padding: 8px 10px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        background: var(--card-background-color);
        color: var(--primary-text-color);
        font: inherit;
        font-size: 15px;
        line-height: 1.4;
      }
      textarea {
        resize: none;
        overflow: hidden;
      }
      @supports (field-sizing: content) {
        textarea {
          field-sizing: content;
          /* Two lines, like rows="2" in the fallback (padding and borders included). */
          min-height: calc(2lh + 18px);
        }
      }
      input:focus,
      textarea:focus {
        outline: 2px solid var(--primary-color);
        outline-offset: -1px;
      }
      li.section input {
        font-weight: 500;
        border-style: dashed;
      }
      .row-actions {
        flex: none;
        display: flex;
      }
      .icon {
        display: inline-flex;
        padding: 6px;
        border: 0;
        border-radius: 50%;
        background: none;
        color: var(--secondary-text-color);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }
      .icon:hover:not([disabled]) {
        background: var(--secondary-background-color);
      }
      .icon[disabled] {
        opacity: 0.3;
        cursor: default;
      }
      .add {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 8px;
      }
      @media (max-width: 600px) {
        .icon {
          padding: 4px;
        }
      }
    `];
	}
};
customElements.get("cookbook-item-list-editor") || customElements.define("cookbook-item-list-editor", em);
// src/components/photo-input.ts
var tm = [
	"image/jpeg",
	"image/png",
	"image/webp"
], nm = class extends E {
	constructor(...e) {
		super(...e), this.src = null, this.error = null, this.dragging = !1;
	}
	static {
		this.properties = {
			src: {},
			labels: { attribute: !1 },
			error: { state: !0 },
			dragging: { state: !0 }
		};
	}
	pick() {
		this.renderRoot.querySelector("input[type=file]").click();
	}
	choose(e) {
		e && (tm.includes(e.type) ? e.size > 0xf00000 ? this.error = this.labels.tooLarge : (this.error = null, this.emit(e)) : this.error = this.labels.invalid);
	}
	emit(e) {
		this.dispatchEvent(new CustomEvent("photo-changed", { detail: { file: e } }));
	}
	onDrop(e) {
		e.preventDefault(), this.dragging = !1, this.choose(e.dataTransfer?.files?.[0]);
	}
	render() {
		return w`
      <div
        class="zone ${this.dragging ? "dragging" : ""} ${this.src ? "filled" : ""}"
        @dragover=${(e) => {
			e.preventDefault(), this.dragging = !0;
		}}
        @dragleave=${() => this.dragging = !1}
        @drop=${this.onDrop}
      >
        ${this.src ? w`<img class="preview" src=${this.src} alt="" />` : w`<button class="empty" type="button" @click=${this.pick}>
              <ha-icon icon="mdi:camera-plus-outline"></ha-icon>
              <span>${this.labels.add}</span>
              <span class="muted hint">${this.labels.dropHint}</span>
            </button>`}
      </div>
      ${this.src ? w`<div class="actions">
            <button class="btn replace" type="button" @click=${this.pick}>
              <ha-icon icon="mdi:camera-flip-outline"></ha-icon>${this.labels.replace}
            </button>
            <button class="btn remove" type="button" @click=${() => this.emit(null)}>
              <ha-icon icon="mdi:image-remove-outline"></ha-icon>${this.labels.remove}
            </button>
          </div>` : T}
      ${this.error ? w`<p class="error" role="alert">${this.error}</p>` : T}
      <input
        type="file"
        accept=${tm.join(",")}
        hidden
        @change=${(e) => {
			let t = e.target;
			this.choose(t.files?.[0]), t.value = "";
		}}
      />
    `;
	}
	static {
		this.styles = [O, o`
      :host {
        display: block;
      }
      .zone {
        overflow: hidden;
        border: 2px dashed var(--divider-color);
        border-radius: var(--cb-radius);
        aspect-ratio: 16 / 9;
        max-height: 320px;
        width: 100%;
        background: var(--secondary-background-color);
      }
      .zone.filled {
        border-style: solid;
      }
      .zone.dragging {
        border-color: var(--primary-color);
      }
      .preview {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        width: 100%;
        height: 100%;
        border: 0;
        background: none;
        color: var(--primary-color);
        font: inherit;
        cursor: pointer;
        --mdc-icon-size: 40px;
      }
      .hint {
        font-size: 13px;
      }
      .actions {
        display: flex;
        gap: 8px;
        margin-top: 8px;
      }
      .error {
        margin: 8px 0 0;
      }
    `];
	}
};
customElements.get("cookbook-photo-input") || customElements.define("cookbook-photo-input", nm);
// src/connection.ts
var rm = 432e5, im = 9e5, am = class {
	constructor(e, t) {
		this.host = e, this.options = t, this.lost = !1, this.loadedAt = null, this.onDisconnected = () => {
			this.lost = !0;
		}, this.recover = () => {
			this.lost && this.connection?.connected !== !1 && (this.lost = !1, this.options.reload());
		}, this.checkAge = () => {
			document.visibilityState === "hidden" || this.lost || this.loadedAt === null || Date.now() - this.loadedAt < this.options.maxAge || this.options.reload();
		}, e.addController(this);
	}
	hostConnected() {
		this.attach(), this.options.maxAge && (document.addEventListener("visibilitychange", this.checkAge), this.timer = setInterval(this.checkAge, im));
	}
	hostDisconnected() {
		this.detach(), document.removeEventListener("visibilitychange", this.checkAge), clearInterval(this.timer);
	}
	hostUpdate() {
		this.attach();
		let e = this.host.hass?.connected;
		e === !1 ? this.lost = !0 : e === !0 && this.recover();
	}
	loaded() {
		this.loadedAt = Date.now();
	}
	connectionLost() {
		this.lost = !0, this.connection?.connected && this.recover();
	}
	attach() {
		let e = this.host.hass?.connection;
		e !== this.connection && (this.detach(), this.connection = e, e?.addEventListener("ready", this.recover), e?.addEventListener("disconnected", this.onDisconnected));
	}
	detach() {
		this.connection?.removeEventListener("ready", this.recover), this.connection?.removeEventListener("disconnected", this.onDisconnected), this.connection = void 0;
	}
}, om = /* @__PURE__ */ new Set([1, 3]), sm = (e) => typeof e == "object" && !!e;
function cm(e) {
	return sm(e) ? e.type === "result" && sm(e.error) ? e.error : "code" in e || "message" in e ? e : null : null;
}
function lm(e) {
	if (typeof e == "number") return om.has(e);
	let t = cm(e)?.code;
	return typeof t == "number" && om.has(t);
}
function um(e, t) {
	if (lm(e)) return t("error_connection_lost");
	if (typeof e == "string") return e || t("error_unknown");
	if (e instanceof TypeError && /fetch|load failed|network/i.test(e.message)) return t("error_network");
	if (e instanceof Error) return e.message || e.name;
	if (typeof Response < "u" && e instanceof Response) return t("error_http", { status: e.status });
	let n = cm(e);
	if (n) {
		if (typeof n.message == "string" && n.message) return n.message;
		let e = typeof n.code == "string" ? /^http_(\d+)$/.exec(n.code) : null;
		if (e) return t("error_http", { status: e[1] });
		if (n.code !== void 0 && n.code !== null) return String(n.code);
	}
	try {
		return JSON.stringify(e) ?? String(e);
	} catch {
		return String(e);
	}
}
function dm(e, t, n = "error") {
	return console.error("[cookbook]", e), t(n, { message: um(e, t) });
}
// src/format.ts
function eh(e, t) {
	if (e == null) return "";
	let n = Math.floor(e / 60), r = e % 60;
	return n && r ? t("duration_h_min", {
		h: n,
		m: r
	}) : n ? t("duration_h", { h: n }) : t("duration_min", { m: r });
}
function th(e) {
	return e.total_time == null ? e.prep_time == null && e.cook_time == null ? null : (e.prep_time ?? 0) + (e.cook_time ?? 0) : e.total_time;
}
function nh(e, t) {
	return new Intl.DateTimeFormat(t, { dateStyle: "long" }).format(new Date(e));
}
function rh(e) {
	let t = [];
	for (let n of e) {
		let e = t.at(-1);
		e && e.section === n.section ? e.items.push(n) : t.push({
			section: n.section,
			items: [n]
		});
	}
	return t;
}
function ih(e, t) {
	return [e, t].filter((e) => e !== null && e !== "").join(" ");
}
// src/views/recipe-editor.ts
var ah = [
	"prep_time",
	"cook_time",
	"total_time"
];
function oh(e) {
	let t = (e) => e == null ? "" : String(e);
	return {
		name: e?.name ?? "",
		description: e?.description ?? "",
		categories: [...e?.categories ?? []],
		prep_time: t(e?.prep_time),
		cook_time: t(e?.cook_time),
		total_time: t(e?.total_time),
		servings: e?.servings == null ? "" : String(e.servings),
		servings_unit: e?.servings_unit ?? "",
		notes: e?.notes ?? "",
		source_url: e?.source_url ?? ""
	};
}
function sh(e) {
	let t = e.trim();
	return t ? /^\d{1,5}$/.test(t) ? Number(t) : void 0 : null;
}
function ch(e) {
	let t = e.trim();
	if (!t) return null;
	let n = /^\d{1,4}$/.test(t) ? Number(t) : NaN;
	return n >= 1 && n <= 1e3 ? n : void 0;
}
function lh(e) {
	let t = {};
	e.name.trim() || (t.name = "name_required"), ch(e.servings) === void 0 && (t.servings = "servings_invalid");
	for (let n of ah) sh(e[n]) === void 0 && (t[n] = "minutes_invalid");
	let n = e.source_url.trim();
	return n && !/^https?:\/\//i.test(n) && (t.source_url = "source_url_invalid"), t;
}
function uh(e, t, n, r = null) {
	let i = (e) => e.trim() || null, a = ch(e.servings) ?? null;
	return {
		name: e.name.trim(),
		description: i(e.description),
		categories: e.categories,
		prep_time: sh(e.prep_time) ?? null,
		cook_time: sh(e.cook_time) ?? null,
		total_time: sh(e.total_time) ?? null,
		servings: a,
		servings_unit: i(e.servings_unit) ?? (a ? r : null),
		ingredients: t,
		steps: n,
		notes: i(e.notes),
		source_url: i(e.source_url)
	};
}
var dh = class extends E {
	constructor(...e) {
		super(...e), this.form = oh(), this.ingredients = [], this.steps = [], this.errors = {}, this.loading = !1, this.notFound = !1, this.error = null, this.saving = !1, this.conflict = null, this.leaveTarget = null, this.duplicateOf = null, this.suggestions = [], this.photo = { kind: "keep" }, this.original = null, this.connection = new am(this, { reload: () => {
			this.loading && this.recipeId && this.load(this.recipeId);
		} }), this.snapshot = "", this.onBeforeUnload = (e) => {
			this.dirty && e.preventDefault();
		}, this.onShortcut = (e) => {
			(e.ctrlKey || e.metaKey) && e.key === "s" && (e.preventDefault(), this.save());
		};
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			recipeId: { attribute: "recipe-id" },
			form: { state: !0 },
			ingredients: { state: !0 },
			steps: { state: !0 },
			errors: { state: !0 },
			loading: { state: !0 },
			notFound: { state: !0 },
			error: { state: !0 },
			saving: { state: !0 },
			conflict: { state: !0 },
			leaveTarget: { state: !0 },
			duplicateOf: { state: !0 },
			suggestions: { state: !0 },
			draft: { attribute: !1 },
			draftImageUrl: { attribute: !1 },
			importedFrom: { attribute: !1 },
			photo: { state: !0 }
		};
	}
	connectedCallback() {
		super.connectedCallback(), window.addEventListener("beforeunload", this.onBeforeUnload), window.addEventListener("keydown", this.onShortcut), this.api.categories().then((e) => this.suggestions = e.map((e) => e.name)).catch(() => void 0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.removeEventListener("beforeunload", this.onBeforeUnload), window.removeEventListener("keydown", this.onShortcut), this.setPhoto({ kind: "keep" });
	}
	setPhoto(e) {
		this.photo.kind === "file" && URL.revokeObjectURL(this.photo.preview), this.photo = e;
	}
	get photoSrc() {
		switch (this.photo.kind) {
			case "file": return this.photo.preview;
			case "url": return this.photo.url;
			case "remove": return null;
			default: return this.original?.image_url ?? null;
		}
	}
	onPhotoChanged(e) {
		e ? this.setPhoto({
			kind: "file",
			file: e,
			preview: URL.createObjectURL(e)
		}) : this.original?.image ? this.setPhoto({ kind: "remove" }) : this.setPhoto({ kind: "keep" });
	}
	willUpdate(e) {
		(e.has("recipeId") || e.has("draft")) && (this.recipeId ? this.load(this.recipeId) : this.reset(null, this.draft));
	}
	get api() {
		return new ii(this.hass);
	}
	get t() {
		return or(this.hass);
	}
	currentFields() {
		return uh(this.form, this.ingredients, this.steps, this.t("servings_unit_default"));
	}
	get dirty() {
		return this.photo.kind !== "keep" || JSON.stringify(this.currentFields()) !== this.snapshot;
	}
	requestLeave(e) {
		this.dirty ? this.leaveTarget = e : D(e);
	}
	get backUrl() {
		return this.recipeId ? lr(this.recipeId) : ni();
	}
	reset(e, t) {
		this.original = e, this.form = oh(e), this.ingredients = e ? e.ingredients.map((e) => ({ ...e })) : [], this.steps = e ? e.steps.map((e) => ({ ...e })) : [], this.errors = {}, this.conflict = null, this.setPhoto({ kind: "keep" }), this.snapshot = JSON.stringify(this.currentFields()), t && this.draftImageUrl && this.setPhoto({
			kind: "url",
			url: this.draftImageUrl
		}), t && (this.form = oh(t), this.ingredients = t.ingredients.map((e) => ({ ...e })), this.steps = t.steps.map((e) => ({ ...e })));
	}
	async load(e) {
		this.loading = !0, this.notFound = !1, this.error = null;
		try {
			let t = await this.api.get(e);
			e === this.recipeId && this.reset(t);
		} catch (t) {
			if (e !== this.recipeId) return;
			if (lm(t)) {
				this.connection.connectionLost();
				return;
			}
			ri(t) && t.code === "not_found" ? this.notFound = !0 : this.showError(t);
		}
		e === this.recipeId && (this.loading = !1);
	}
	showError(e) {
		this.error = dm(e, this.t);
	}
	setField(e, t) {
		if (this.form = {
			...this.form,
			[e]: t
		}, this.errors[e]) {
			let t = { ...this.errors };
			delete t[e], this.errors = t;
		}
	}
	async save(e = {}) {
		if (this.saving) return;
		let t = lh(this.form);
		if (this.errors = t, Object.keys(t).length) {
			await this.updateComplete, this.renderRoot.querySelector("[aria-invalid='true']")?.focus();
			return;
		}
		this.saving = !0, this.error = null, this.duplicateOf = null;
		let n = this.currentFields();
		try {
			let t = this.original ? await this.api.update(this.original.id, n, e.overwrite ? void 0 : this.original.updated_at) : await this.api.create(n);
			if (this.original = t, this.snapshot = JSON.stringify(n), this.conflict = null, !await this.applyPhoto(t.id)) return;
			D(lr(t.id), { replace: !0 });
		} catch (e) {
			let t = ri(e) ? e.translation_placeholders : void 0;
			if (ri(e) && e.code === "duplicate_source" && t) this.duplicateOf = {
				id: t.recipe_id,
				name: t.name
			}, this.errors = {
				...this.errors,
				source_url: "duplicate_source_field"
			};
			else if (ri(e) && e.code === "conflict" && this.original) try {
				this.conflict = { latest: await this.api.get(this.original.id) };
			} catch (e) {
				this.showError(e);
			}
			else this.showError(e);
		} finally {
			this.saving = !1;
		}
	}
	async applyPhoto(e) {
		let t = this.photo;
		try {
			let n = null;
			return t.kind === "file" ? n = await this.api.uploadImage(e, t.file) : t.kind === "url" ? n = await this.api.importImage(e, t.url) : t.kind === "remove" && (n = await this.api.removeImage(e)), n && (this.original = n), this.setPhoto({ kind: "keep" }), !0;
		} catch (e) {
			return this.error = dm(e, this.t, "photo_failed"), !1;
		}
	}
	get listLabels() {
		let e = this.t, t = {
			sectionPlaceholder: e("section_placeholder"),
			addSection: e("add_section"),
			moveUp: e("move_up"),
			moveDown: e("move_down"),
			remove: e("remove_line"),
			drag: e("drag")
		};
		return {
			ingredients: {
				...t,
				itemPlaceholder: e("ingredient_placeholder"),
				addItem: e("add_ingredient")
			},
			steps: {
				...t,
				itemPlaceholder: e("step_placeholder"),
				addItem: e("add_step")
			}
		};
	}
	render() {
		let e = this.t;
		if (this.notFound) return w`<div class="message">
        <p>${e("recipe_not_found")}</p>
        <button class="btn" @click=${() => D(ni())}>${e("back_to_list")}</button>
      </div>`;
		if (this.loading) return w`<p class="message">${e("loading")}</p>`;
		let t = this.listLabels;
		return w`
      <h1>${this.recipeId ? e("edit_recipe") : e("new_recipe")}</h1>
      ${this.importedFrom ? w`<p class="banner imported" role="status">
            <ha-icon icon="mdi:web-check"></ha-icon>${e("imported_from", { site: this.importedFrom })}
          </p>` : T}
      ${this.conflict ? this.renderConflict(e) : T}
      ${this.duplicateOf ? w`<div class="banner duplicate" role="alert">
            <p>${e("duplicate_source_text", { name: this.duplicateOf.name })}</p>
            <div class="banner-actions">
              <button class="btn open-duplicate" @click=${() => this.requestLeave(lr(this.duplicateOf.id))}>
                ${e("duplicate_open")}
              </button>
            </div>
          </div>` : T}
      ${this.error ? w`<p class="banner error" role="alert">${this.error}</p>` : T}
      <slot name="intro"></slot>

      <section class="card photo">
        <cookbook-photo-input
          .src=${this.photoSrc}
          .labels=${{
			add: e("add_photo"),
			replace: e("replace_photo"),
			remove: e("remove_photo"),
			dropHint: e("photo_drop_hint"),
			invalid: e("photo_invalid"),
			tooLarge: e("photo_too_large")
		}}
          @photo-changed=${(e) => this.onPhotoChanged(e.detail.file)}
        ></cookbook-photo-input>
      </section>

      <section class="card">
        ${this.renderText("name", e("name"), {
			required: !0,
			autofocus: !this.recipeId
		})}
        ${this.renderText("description", e("description"), { multiline: !0 })}
        <label class="field">
          <span class="label">${e("categories")}</span>
          <cookbook-category-input
            .value=${this.form.categories}
            .suggestions=${this.suggestions}
            .placeholder=${e("category_placeholder")}
            .removeLabel=${(t) => e("remove_category", { name: t })}
            @value-changed=${(e) => this.setField("categories", e.detail.value)}
          ></cookbook-category-input>
        </label>
        <div class="times">
          ${ah.map((t) => this.renderTime(t, e))}
          ${this.renderServings(e)}
        </div>
      </section>

      <section class="card">
        <h2>${e("ingredients")}</h2>
        <cookbook-item-list-editor
          class="ingredients"
          .items=${this.ingredients}
          .labels=${t.ingredients}
          @items-changed=${(e) => this.ingredients = e.detail.items}
        ></cookbook-item-list-editor>
        <p class="muted hint">${e("editor_hint")}</p>
      </section>

      <section class="card">
        <h2>${e("steps")}</h2>
        <cookbook-item-list-editor
          class="steps"
          multiline
          numbered
          .items=${this.steps}
          .labels=${t.steps}
          @items-changed=${(e) => this.steps = e.detail.items}
        ></cookbook-item-list-editor>
      </section>

      <section class="card">
        ${this.renderText("notes", e("notes"), { multiline: !0 })}
        ${this.renderText("source_url", e("source_url"), {
			type: "url",
			placeholder: "https://"
		})}
      </section>

      <div class="bar">
        <button class="btn cancel" @click=${() => this.requestLeave(this.backUrl)}>${e("cancel")}</button>
        <button class="btn primary save" ?disabled=${this.saving} @click=${() => this.save()}>
          <ha-icon icon="mdi:content-save-outline"></ha-icon>${this.saving ? e("saving") : e("save")}
        </button>
      </div>

      <cookbook-confirm-dialog
        .open=${this.leaveTarget !== null}
        .heading=${e("leave_title")}
        .text=${e("leave_text")}
        .confirmLabel=${e("leave_confirm")}
        .cancelLabel=${e("cancel")}
        @confirm=${this.confirmLeave}
        @cancel=${() => this.leaveTarget = null}
      ></cookbook-confirm-dialog>
    `;
	}
	confirmLeave() {
		let e = this.leaveTarget ?? ni();
		this.leaveTarget = null, this.snapshot = JSON.stringify(this.currentFields()), D(e);
	}
	renderConflict(e) {
		let t = this.conflict.latest.updated_by_name;
		return w`<div class="banner conflict" role="alert">
      <p>${t ? e("conflict_text", { name: t }) : e("conflict_text_anonymous")}</p>
      <div class="banner-actions">
        <button class="btn reload" @click=${() => this.reset(this.conflict.latest)}>${e("conflict_reload")}</button>
        <button class="btn danger overwrite" @click=${() => this.save({ overwrite: !0 })}>
          ${e("conflict_overwrite")}
        </button>
      </div>
    </div>`;
	}
	renderText(e, t, n = {}) {
		let r = this.errors[e], i = (t) => this.setField(e, t.target.value);
		return w`<label class="field">
      <span class="label">${t}${n.required ? " *" : ""}</span>
      ${n.multiline ? w`<textarea
            name=${e}
            rows="3"
            .value=${this.form[e]}
            aria-invalid=${r ? "true" : "false"}
            @input=${i}
          ></textarea>` : w`<input
            name=${e}
            type=${n.type ?? "text"}
            .value=${this.form[e]}
            placeholder=${n.placeholder ?? ""}
            ?autofocus=${n.autofocus}
            aria-invalid=${r ? "true" : "false"}
            @input=${i}
          />`}
      ${r ? w`<span class="field-error">${this.t(r)}</span>` : T}
    </label>`;
	}
	renderServings(e) {
		let t = this.errors.servings, n = e("servings_unit_suggestions").split(",");
		return w`<div class="field servings">
      <span class="label">${e("servings")}</span>
      <div class="servings-inputs">
        <input
          name="servings"
          inputmode="numeric"
          aria-label=${e("servings")}
          .value=${this.form.servings}
          aria-invalid=${t ? "true" : "false"}
          @input=${(e) => this.setField("servings", e.target.value)}
        />
        <input
          name="servings_unit"
          list="servings-units"
          aria-label=${e("servings_unit")}
          placeholder=${e("servings_unit_default")}
          .value=${this.form.servings_unit}
          @input=${(e) => this.setField("servings_unit", e.target.value)}
        />
        <datalist id="servings-units">${n.map((e) => w`<option value=${e}></option>`)}</datalist>
      </div>
      ${t ? w`<span class="field-error">${e(t)}</span>` : T}
    </div>`;
	}
	renderTime(e, t) {
		let n = "";
		if (e === "total_time" && !this.form.total_time.trim()) {
			let e = sh(this.form.prep_time), r = sh(this.form.cook_time);
			(e != null || r != null) && (n = t("total_auto", { value: eh((e ?? 0) + (r ?? 0), t) }));
		}
		let r = this.errors[e];
		return w`<label class="field">
      <span class="label">${t(e)} (min)</span>
      <input
        name=${e}
        inputmode="numeric"
        .value=${this.form[e]}
        placeholder=${n}
        aria-invalid=${r ? "true" : "false"}
        @input=${(t) => this.setField(e, t.target.value)}
      />
      ${r ? w`<span class="field-error">${t(r)}</span>` : T}
    </label>`;
	}
	static {
		this.styles = [O, o`
      :host {
        display: block;
        padding: var(--cb-gap);
        max-width: 900px;
        margin: 0 auto;
        box-sizing: border-box;
      }
      h1 {
        margin: 0 0 var(--cb-gap);
        font-size: 24px;
        font-weight: 500;
      }
      h2 {
        margin: 0 0 8px;
        font-size: 18px;
        font-weight: 500;
      }
      section {
        padding: 16px;
        margin-bottom: var(--cb-gap);
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        margin-bottom: 12px;
      }
      .label {
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .servings-inputs {
        display: flex;
        gap: 6px;
      }
      .servings-inputs input:first-child {
        width: 4.5em;
        flex: none;
      }
      .servings-inputs input:not(:first-child) {
        flex: 1;
        min-width: 0;
      }
      .field > input,
      .field > textarea,
      .servings-inputs input {
        box-sizing: border-box;
        width: 100%;
        padding: 9px 10px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        background: var(--card-background-color);
        color: var(--primary-text-color);
        font: inherit;
        font-size: 15px;
      }
      .field > textarea {
        resize: vertical;
      }
      .field > input:focus,
      .field > textarea:focus,
      .servings-inputs input:focus {
        outline: 2px solid var(--primary-color);
        outline-offset: -1px;
      }
      [aria-invalid="true"] {
        border-color: var(--error-color) !important;
      }
      .field-error {
        font-size: 13px;
        color: var(--error-color);
      }
      .times {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 0 12px;
      }
      .hint {
        margin: 8px 0 0;
        font-size: 13px;
      }
      .banner {
        padding: 12px 16px;
        margin: 0 0 var(--cb-gap);
        border-radius: var(--cb-radius);
        border: 1px solid var(--error-color);
      }
      .banner p {
        margin: 0;
      }
      .conflict {
        border-color: var(--warning-color, #ffa600);
      }
      .imported {
        display: flex;
        align-items: center;
        gap: 8px;
        border-color: var(--primary-color);
        --mdc-icon-size: 20px;
      }
      .imported ha-icon {
        color: var(--primary-color);
      }
      .banner-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 8px;
      }
      .bar {
        position: sticky;
        z-index: 3;
        bottom: 0;
        margin: 0 calc(-1 * var(--cb-gap));
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
        background: var(--card-background-color);
        border-top: 1px solid var(--divider-color);
      }
      .btn[disabled] {
        opacity: 0.6;
        cursor: default;
      }
    `];
	}
};
customElements.get("cookbook-recipe-editor") || customElements.define("cookbook-recipe-editor", dh);
// src/views/recipe-import.ts
var eg = [
	"invalid_url",
	"blocked_url",
	"fetch_failed",
	"not_a_recipe",
	"too_large"
];
function tg(e) {
	try {
		return new URL(e).hostname.replace(/^www\./, "");
	} catch {
		return e;
	}
}
var ng = class extends E {
	constructor(...e) {
		super(...e), this.url = "", this.loading = !1, this.error = null, this.draft = null, this.duplicate = null, this.imageUrl = null, this.confirmReplace = !1;
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			url: { state: !0 },
			loading: { state: !0 },
			error: { state: !0 },
			draft: { state: !0 },
			duplicate: { state: !0 },
			imageUrl: { state: !0 },
			confirmReplace: { state: !0 }
		};
	}
	connectedCallback() {
		super.connectedCallback();
		let e = new URLSearchParams(location.search).get("url");
		e && (this.url = e, this.analyze());
	}
	get editor() {
		return this.renderRoot.querySelector("cookbook-recipe-editor");
	}
	requestLeave(e) {
		let t = this.editor;
		t ? t.requestLeave(e) : D(e);
	}
	get t() {
		return or(this.hass);
	}
	submit() {
		this.url.trim() && !this.loading && (this.editor?.dirty ? this.confirmReplace = !0 : this.analyze());
	}
	async analyze() {
		let e = this.url.trim();
		if (e && !this.loading) {
			this.confirmReplace = !1, this.loading = !0, this.error = null, this.duplicate = null;
			try {
				let { recipe: t, image_url: n, duplicate: r } = await new ii(this.hass).scrape(e);
				r ? this.duplicate = r : (this.imageUrl = n, this.draft = t);
			} catch (e) {
				this.error = this.describe(e);
			} finally {
				this.loading = !1;
			}
		}
	}
	describe(e) {
		return ri(e) && eg.includes(e.code) ? this.t(`import_error_${e.code}`, { message: e.message }) : dm(e, this.t);
	}
	restart() {
		this.duplicate = null, this.error = null;
	}
	render() {
		let e = this.t;
		return w`
      <cookbook-recipe-editor
        .hass=${this.hass}
        .draftImageUrl=${this.imageUrl}
        .draft=${this.draft}
        .importedFrom=${this.draft ? tg(this.draft.source_url ?? this.url) : void 0}
      >
        ${this.draft ? T : this.renderImport(e)}
      </cookbook-recipe-editor>
      <cookbook-confirm-dialog
        .open=${this.confirmReplace}
        .heading=${e("import_replace_title")}
        .text=${e("import_replace_text")}
        .confirmLabel=${e("import_replace_confirm")}
        .cancelLabel=${e("cancel")}
        @confirm=${() => void this.analyze()}
        @cancel=${() => this.confirmReplace = !1}
      ></cookbook-confirm-dialog>
    `;
	}
	renderImport(e) {
		return w`<section slot="intro" class="card import">
      <h2><ha-icon icon="mdi:web"></ha-icon>${e("import_recipe")}</h2>
      <p class="muted">${e("import_hint")}</p>
      <form
        @submit=${(e) => {
			e.preventDefault(), this.submit();
		}}
      >
        <input
          name="url"
          type="url"
          inputmode="url"
          autocomplete="off"
          placeholder="https://www.marmiton.org/recettes/…"
          aria-label=${e("import_url")}
          .value=${this.url}
          ?disabled=${this.loading}
          @input=${(e) => this.url = e.target.value}
        />
        <button class="btn primary analyze" type="submit" ?disabled=${this.loading || !this.url.trim()}>
          <ha-icon icon=${this.loading ? "mdi:timer-sand" : "mdi:web-plus"}></ha-icon>
          ${this.loading ? e("analyzing") : e("import")}
        </button>
      </form>
      ${this.error ? w`<p class="error" role="alert">${this.error}</p>` : T}
      ${this.duplicate ? this.renderDuplicate(this.duplicate, e) : T}
    </section>`;
	}
	renderDuplicate(e, t) {
		return w`<div class="duplicate" role="alert">
      <span>${t("duplicate_text", { name: e.name })}</span>
      <span class="duplicate-actions">
        <button class="btn open-duplicate" @click=${() => this.requestLeave(lr(e.id))}>
          ${t("duplicate_open")}
        </button>
        <button class="btn restart" @click=${this.restart}>${t("import_another")}</button>
      </span>
    </div>`;
	}
	static {
		this.styles = [O, o`
      :host {
        display: block;
      }
      /* Slotted into the editor: styled here, where it is rendered. */
      .import {
        margin: 0 0 var(--cb-gap);
        padding: 16px;
        border-left: 4px solid var(--primary-color);
      }
      h2 {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0 0 4px;
        font-size: 18px;
        font-weight: 500;
      }
      h2 ha-icon {
        color: var(--primary-color);
      }
      .import p.muted {
        margin: 0;
      }
      form {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 12px;
      }
      input {
        flex: 1 1 280px;
        min-width: 0;
        box-sizing: border-box;
        padding: 10px 12px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        background: var(--card-background-color);
        color: var(--primary-text-color);
        font: inherit;
        font-size: 16px;
      }
      input:focus {
        outline: 2px solid var(--primary-color);
        outline-offset: -1px;
      }
      .btn[disabled] {
        opacity: 0.6;
        cursor: default;
      }
      .error {
        margin: 12px 0 0;
      }
      .duplicate {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 16px 0 0;
        padding: 12px 16px;
        box-sizing: border-box;
        border: 1px solid var(--warning-color, #ffa600);
        border-radius: var(--cb-radius);
      }
      .duplicate-actions {
        display: flex;
        gap: 8px;
      }
    `];
	}
};
customElements.get("cookbook-recipe-import") || customElements.define("cookbook-recipe-import", ng);
var rg = class extends E {
	constructor(...e) {
		super(...e), this.recipes = [], this.categories = [], this.query = "", this.category = null, this.loading = !0, this.error = null, this.resultsQuery = "", this.requestId = 0, this.connection = new am(this, {
			reload: () => {
				this.loadCategories(), this.loadRecipes();
			},
			maxAge: rm
		});
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			recipes: { state: !0 },
			categories: { state: !0 },
			query: { state: !0 },
			category: { state: !0 },
			loading: { state: !0 },
			error: { state: !0 }
		};
	}
	connectedCallback() {
		super.connectedCallback();
		let e = new URLSearchParams(location.search);
		this.query = e.get("q") ?? "", this.category = e.get("category"), this.loadCategories(), this.loadRecipes();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), clearTimeout(this.debounce);
	}
	get api() {
		return new ii(this.hass);
	}
	async loadCategories() {
		try {
			this.categories = await this.api.categories();
		} catch (e) {
			this.showError(e);
		}
	}
	async loadRecipes() {
		let e = ++this.requestId, t = this.query.trim(), n = this.category ?? void 0;
		this.loading = !0;
		try {
			let r = t ? await this.api.search(t, n) : await this.api.list(n);
			if (e !== this.requestId) return;
			this.resultsQuery = t, this.recipes = r, this.error = null, this.connection.loaded();
		} catch (t) {
			e === this.requestId && this.showError(t);
		} finally {
			e === this.requestId && (this.loading = !1);
		}
	}
	showError(e) {
		lm(e) ? this.connection.connectionLost() : this.error = dm(e, or(this.hass));
	}
	syncUrl() {
		let e = new URLSearchParams();
		this.query.trim() && e.set("q", this.query.trim()), this.category && e.set("category", this.category);
		let t = e.size ? `?${e}` : "";
		ti(t), history.replaceState(history.state, "", `${location.pathname}${t}`);
	}
	onInput(e) {
		this.query = e.target.value, clearTimeout(this.debounce), this.debounce = setTimeout(() => {
			this.syncUrl(), this.loadRecipes();
		}, 250);
	}
	clearSearch() {
		this.query = "", clearTimeout(this.debounce), this.syncUrl(), this.loadRecipes();
	}
	selectCategory(e) {
		this.category = e === this.category ? null : e, this.syncUrl(), this.loadRecipes();
	}
	open(e, t) {
		e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0 || (e.preventDefault(), D(lr(t)));
	}
	render() {
		let e = or(this.hass);
		return w`
      <div class="top">
      <div class="search">
        <ha-icon icon="mdi:magnify"></ha-icon>
        <input
          type="search"
          .value=${this.query}
          placeholder=${e("search_placeholder")}
          aria-label=${e("search_placeholder")}
          @input=${this.onInput}
        />
        ${this.query ? w`<button class="clear" aria-label=${e("clear_search")} @click=${this.clearSearch}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>` : T}
      </div>
      <button class="btn primary new" @click=${() => D(dr)}>
        <ha-icon icon="mdi:plus"></ha-icon><span class="new-label">${e("new_recipe")}</span>
      </button>
      </div>
      ${this.categories.length ? w`<div class="filters" role="group">
            <button
              class="btn"
              aria-pressed=${String(this.category === null)}
              @click=${() => this.selectCategory(null)}
            >
              ${e("all_categories")}
            </button>
            ${this.categories.map((e) => w`<button
                class="btn"
                data-category=${e.name}
                aria-pressed=${String(this.category?.toLowerCase() === e.name.toLowerCase())}
                @click=${() => this.selectCategory(e.name)}
              >
                ${e.name} <span class="muted">${e.count}</span>
              </button>`)}
          </div>` : T}
      ${this.error ? w`<p class="message error">${this.error}</p>` : this.renderRecipes(e)}
    `;
	}
	renderRecipes(e) {
		return this.loading && !this.recipes.length ? w`<p class="message">${e("loading")}</p>` : this.recipes.length ? w`<div class="grid">
      ${this.recipes.map((t) => {
			let n = th(t);
			return w`<a
          class="card recipe"
          href=${lr(t.id)}
          @click=${(e) => this.open(e, t.id)}
        >
          <div class="picture">
            ${t.thumbnail_url ? w`<img src=${t.thumbnail_url} alt="" loading="lazy" />` : w`<ha-icon icon="mdi:silverware-fork-knife"></ha-icon>`}
          </div>
          <div class="body">
            <h3>${t.name}</h3>
            ${n == null ? T : w`<div class="muted time">
                  <ha-icon icon="mdi:clock-outline"></ha-icon>${eh(n, e)}
                </div>`}
            ${t.matched_ingredients?.length ? w`<ul class="matches">
                  ${t.matched_ingredients.map((e) => w`<li>
                      ${si(e, this.resultsQuery).map((e) => e.match ? w`<mark>${e.text}</mark>` : e.text)}
                    </li>`)}
                </ul>` : T}
            <div class="chips">${t.categories.map((e) => w`<span class="chip">${e}</span>`)}</div>
          </div>
        </a>`;
		})}
    </div>` : this.query.trim() || this.category ? w`<p class="message">${e("no_results")}</p>` : w`<div class="message">
            <ha-icon class="big" icon="mdi:chef-hat"></ha-icon>
            <h2>${e("no_recipes")}</h2>
            <p>${e("no_recipes_hint")}</p>
            <button class="btn primary" @click=${() => D(dr)}>
              <ha-icon icon="mdi:plus"></ha-icon>${e("new_recipe")}
            </button>
          </div>`;
	}
	static {
		this.styles = [O, o`
      :host {
        display: block;
        padding: var(--cb-gap);
        max-width: 1200px;
        margin: 0 auto;
        box-sizing: border-box;
      }
      .top {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .top .new {
        flex: none;
        min-height: 44px;
        border-radius: 22px;
      }
      /* Visually hidden on small screens, but kept as the button's accessible name. */
      @media (max-width: 500px) {
        .new-label {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
        }
      }
      .search {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 12px;
        border-radius: 24px;
        background: var(--card-background-color);
        border: 1px solid var(--divider-color);
        color: var(--secondary-text-color);
      }
      .search input {
        flex: 1;
        min-width: 0;
        height: 44px;
        border: 0;
        outline: 0;
        background: transparent;
        color: var(--primary-text-color);
        font: inherit;
        font-size: 16px;
      }
      .search input::-webkit-search-cancel-button {
        display: none;
      }
      .clear {
        border: 0;
        background: none;
        color: inherit;
        cursor: pointer;
        padding: 4px;
      }
      .filters {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        padding: 12px 0 4px;
        scrollbar-width: none;
      }
      .filters .btn {
        flex: none;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: var(--cb-gap);
        margin-top: var(--cb-gap);
      }
      .recipe {
        display: flex;
        flex-direction: column;
        overflow: hidden;
        color: inherit;
        text-decoration: none;
      }
      .recipe:hover {
        border-color: var(--primary-color);
      }
      .picture img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .picture {
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        aspect-ratio: 16 / 9;
        background: var(--secondary-background-color);
        color: var(--disabled-text-color, var(--secondary-text-color));
        --mdc-icon-size: 40px;
      }
      .body {
        padding: 12px;
      }
      h3 {
        margin: 0 0 6px;
        font-size: 16px;
        font-weight: 500;
      }
      .time {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 13px;
        --mdc-icon-size: 16px;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        margin-top: 8px;
      }
      .matches {
        margin: 8px 0 0;
        padding: 0 0 0 18px;
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .matches li {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      mark {
        padding: 0 1px;
        border-radius: 3px;
        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.2);
        color: var(--primary-text-color);
        font-weight: 500;
      }
      .big {
        --mdc-icon-size: 64px;
        color: var(--primary-color);
      }
    `];
	}
};
customElements.get("cookbook-recipe-list") || customElements.define("cookbook-recipe-list", rg);
// src/assets/keep-awake.mp4?inline
var ig = "data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAWCbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAfQAAAXcAAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAnx0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAXcAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAF3AAAAAAAABAAAAAAH0bWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAAAwABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABn21pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAV9zdGJsAAAAu3N0c2QAAAAAAAAAAQAAAKthdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABDExhdmMgbGlieDI2NAAAAAAAAAAAAAAAAAAAAAAAAAAAGP//AAAAMWF2Y0MBQsAe/+EAF2dCwB6mEXsBEAAAAwAQAAADAEDxYuEYAQAHaMhCAZRMgAAAABBwYXNwAAAAAQAAAAEAAAAUYnRydAAAAAAAAAdSAAAAAAAAABhzdHRzAAAAAAAAAAEAAAAGAAAgAAAAABRzdHNzAAAAAAAAAAEAAAABAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAABAAAAAQAAACxzdHN6AAAAAAAAAAAAAAAGAAACiAAAAAsAAAALAAAACwAAAAsAAAALAAAAKHN0Y28AAAAAAAAABgAABbYAAAhOAAAIaQAACIQAAAifAAAIugAAAlV0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAACAAAAAAAAXcAAAAAAAAAAAAAAAAEBAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAF3AAAAEAAABAAAAAAHNbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAAfQAAAZABVxAAAAAAALWhkbHIAAAAAAAAAAHNvdW4AAAAAAAAAAAAAAABTb3VuZEhhbmRsZXIAAAABeG1pbmYAAAAQc21oZAAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAABPHN0YmwAAAB+c3RzZAAAAAAAAAABAAAAbm1wNGEAAAAAAAAAAQAAAAAAAAAAAAEAEAAAAAAfQAAAAAAANmVzZHMAAAAAA4CAgCUAAgAEgICAF0AVAAAAAAAfQAAAAPoFgICABRWIVuUABoCAgAECAAAAFGJ0cnQAAAAAAAAfQAAAAPoAAAAYc3R0cwAAAAAAAAABAAAAGQAABAAAAAAoc3RzYwAAAAAAAAACAAAAAQAAAAEAAAABAAAAAgAAAAQAAAABAAAAFHN0c3oAAAAAAAAABAAAABkAAAAsc3RjbwAAAAAAAAAHAAAFsgAACD4AAAhZAAAIdAAACI8AAAiqAAAIxQAAABpzZ3BkAQAAAHJvbGwAAAACAAAAAf//AAAAHHNiZ3AAAAAAcm9sbAAAAAEAAAAZAAAAAQAAAD11ZHRhAAAANW1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAACGlsc3QAAAAIZnJlZQAAAyttZGF0AAAgBwAAAnQGBf//cNxF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNjUgcjMyMjIgYjM1NjA1YSAtIEguMjY0L01QRUctNCBBVkMgY29kZWMgLSBDb3B5bGVmdCAyMDAzLTIwMjUgLSBodHRwOi8vd3d3LnZpZGVvbGFuLm9yZy94MjY0Lmh0bWwgLSBvcHRpb25zOiBjYWJhYz0wIHJlZj0xNiBkZWJsb2NrPTE6LTM6LTMgYW5hbHlzZT0weDE6MHgxMzEgbWU9dW1oIHN1Ym1lPTEwIHBzeT0xIHBzeV9yZD0yLjAwOjAuNzAgbWl4ZWRfcmVmPTEgbWVfcmFuZ2U9MjQgY2hyb21hX21lPTEgdHJlbGxpcz0yIDh4OGRjdD0wIGNxbT0wIGRlYWR6b25lPTIxLDExIGZhc3RfcHNraXA9MSBjaHJvbWFfcXBfb2Zmc2V0PS00IHRocmVhZHM9MSBsb29rYWhlYWRfdGhyZWFkcz0xIHNsaWNlZF90aHJlYWRzPTAgbnI9MCBkZWNpbWF0ZT0xIGludGVybGFjZWQ9MCBibHVyYXlfY29tcGF0PTAgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTAgd2VpZ2h0cD0wIGtleWludD0yNTAga2V5aW50X21pbj0yIHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9NjAgcmM9Y3JmIG1idHJlZT0xIGNyZj01MS4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4yMACAAAAADGWIggMZzkxQABDfwAAAIAcAACAHAAAgBwAAIAcAAAAHQZocBjOdQAAAIAcAACAHAAAgBwAAIAcAAAAHQZoqAXznUAAAIAcAACAHAAAgBwAAIAcAAAAHQZo7AXznUAAAIAcAACAHAAAgBwAAIAcAAAAHQZpJAF851AAAIAcAACAHAAAgBwAAIAcAAAAHQZpZQFc51AAAIAcAACAHAAAgBwAAIAc=", ag = "data:video/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQRChYECGFOAZwEAAAAAAAoTEU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHGTbuMU6uEElTDZ1OsggGUTbuMU6uEHFO7a1Osggn97AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmoCrXsYMPQkBNgIRMYXZmV0GETGF2ZkSJiECngAAAAAAAFlSua0DIrgEAAAAAAABO14EBc8WIAAAAAAAAAAGcgQAitZyDdW5kiIEAhoVWX1ZQOIOBASPjg4QdzWUA4JCwgRC6gRCagQJVsIRVuYEBVe6BAOwBAAAAAAAAAgAArgEAAAAAAABo14ECc8WIAAAAAAAAAAKcgQAitZyDdW5kiIEAhoZBX09QVVNWqoNjLqBWu4QExLQAg4ECI+ODhAExLQDhkZ+BAbWIQOdwAAAAAABiZIEQVe6BAGOik09wdXNIZWFkAQE4AYC7AAAAAAASVMNnQKFzc81jwItjxYgAAAAAAAAAAWfImEWjh0VOQ09ERVJEh4tMYXZjIGxpYnZweGfIoUWjiERVUkFUSU9ORIeTMDA6MDA6MDMuMDAwMDAwMDAwAHNzzmPAi2PFiAAAAAAAAAACZ8iZRaOHRU5DT0RFUkSHjExhdmMgbGlib3B1c2fIoUWjiERVUkFUSU9ORIeTMDA6MDA6MDMuMDA4MDAwMDAwAB9DtnVHvOeBAKOLggAAgAgL5jsjq2Cjo4EAAIAQAgCdASoQABAAAEcIhYWIhYSIAgIADA1gAP7/q1CAo4qCABWACAissw7Go4qCACmACAissw7Go4qCAD2ACAissw7Go4qCAFGACAissw7Go4qCAGWACAissw7Go4qCAHmACAissw7Go4qCAI2ACAissw7Go4qCAKGACAissw7Go4qCALWACAissw7Go4qCAMmACAissw7Go4qCAN2ACAissw7Go4qCAPGACAissw7Go4qCAQWACAissw7Go4qCARmACAissw7Go4qCAS2ACAissw7Go4qCAUGACAissw7Go4qCAVWACAissw7Go4qCAWmACAissw7Go4qCAX2ACAissw7Go4qCAZGACAissw7Go4qCAaWACAissw7Go4qCAbmACAissw7Go4qCAc2ACAissw7Go4qCAeGACAissw7Go4qCAfWACAissw7Go5WBAfQAsQEADxH8ABgAGFgv9AAIAACjioICCYAICKyzDsajioICHYAICKyzDsajioICMYAICKyzDsajioICRYAICKyzDsajioICWYAICKyzDsajioICbYAICKyzDsajioICgYAICKyzDsajioIClYAICKyzDsajioICqYAICKyzDsajioICvYAICKyzDsajioIC0YAICKyzDsajioIC5YAICKyzDsajioIC+YAICKyzDsajioIDDYAICKyzDsajioIDIYAICKyzDsajioIDNYAICKyzDsajioIDSYAICKyzDsajioIDXYAICKyzDsajioIDcYAICKyzDsajioIDhYAICKyzDsajioIDmYAICKyzDsajioIDrYAICKyzDsajioIDwYAICKyzDsajioID1YAICKyzDsajioID6YAICKyzDsajlYED6ACxAQAPEfwAGAAYWC/0AAgAAKOKggP9gAgIrLMOxqOKggQRgAgIrLMOxqOKggQlgAgIrLMOxqOKggQ5gAgIrLMOxqOKggRNgAgIrLMOxqOKggRhgAgIrLMOxqOKggR1gAgIrLMOxqOKggSJgAgIrLMOxqOKggSdgAgIrLMOxqOKggSxgAgIrLMOxqOKggTFgAgIrLMOxqOKggTZgAgIrLMOxqOKggTtgAgIrLMOxqOKggUBgAgIrLMOxqOKggUVgAgIrLMOxqOKggUpgAgIrLMOxqOKggU9gAgIrLMOxqOKggVRgAgIrLMOxqOKggVlgAgIrLMOxqOKggV5gAgIrLMOxqOKggWNgAgIrLMOxqOKggWhgAgIrLMOxqOKggW1gAgIrLMOxqOKggXJgAgIrLMOxqOKggXdgAgIrLMOxqOVgQXcALEBAA8R/AAYABhYL/QACAAAo4qCBfGACAissw7Go4qCBgWACAissw7Go4qCBhmACAissw7Go4qCBi2ACAissw7Go4qCBkGACAissw7Go4qCBlWACAissw7Go4qCBmmACAissw7Go4qCBn2ACAissw7Go4qCBpGACAissw7Go4qCBqWACAissw7Go4qCBrmACAissw7Go4qCBs2ACAissw7Go4qCBuGACAissw7Go4qCBvWACAissw7Go4qCBwmACAissw7Go4qCBx2ACAissw7Go4qCBzGACAissw7Go4qCB0WACAissw7Go4qCB1mACAissw7Go4qCB22ACAissw7Go4qCB4GACAissw7Go4qCB5WACAissw7Go4qCB6mACAissw7Go4qCB72ACAissw7Go4qCB9GACAissw7Go5WBB9AAsQEADxH8ABgAGFgv9AAIAACjioIH5YAICKyzDsajioIH+YAICKyzDsajioIIDYAICKyzDsajioIIIYAICKyzDsajioIINYAICKyzDsajioIISYAICKyzDsajioIIXYAICKyzDsajioIIcYAICKyzDsajioIIhYAICKyzDsajioIImYAICKyzDsajioIIrYAICKyzDsajioIIwYAICKyzDsajioII1YAICKyzDsajioII6YAICKyzDsajioII/YAICKyzDsajioIJEYAICKyzDsajioIJJYAICKyzDsajioIJOYAICKyzDsajioIJTYAICKyzDsajioIJYYAICKyzDsajioIJdYAICKyzDsajioIJiYAICKyzDsajioIJnYAICKyzDsajioIJsYAICKyzDsajioIJxYAICKyzDsajlYEJxACxAQAPEfwAGAAYWC/0AAgAAKOKggnZgAgIrLMOxqOKggntgAgIrLMOxqOKggoBgAgIrLMOxqOKggoVgAgIrLMOxqOKggopgAgIrLMOxqOKggo9gAgIrLMOxqOKggpRgAgIrLMOxqOKggplgAgIrLMOxqOKggp5gAgIrLMOxqOKggqNgAgIrLMOxqOKggqhgAgIrLMOxqOKggq1gAgIrLMOxqOKggrJgAgIrLMOxqOKggrdgAgIrLMOxqOKggrxgAgIrLMOxqOKggsFgAgIrLMOxqOKggsZgAgIrLMOxqOKggstgAgIrLMOxqOKggtBgAgIrLMOxqOKggtVgAgIrLMOxqOKggtpgAgIrLMOxqOKggt9gAgIrLMOxqOKgguRgAgIrLMOxqOKggulgAgIrLMOxqCWoYqCC7kACAissw7Gm4EHdaKEAM3+YBxTu2uRu4+zgQC3iveBAfGCAjvwgRA=";
// src/keep-awake.ts
function og() {
	return window.isSecureContext && "wakeLock" in navigator;
}
function sg(e) {
	let t = navigator.audioSession;
	t && (t.type = e);
}
var cg = class {
	constructor() {
		this.wanted = !1, this.lock = null, this.video = null;
	}
	async enable() {
		return this.wanted = !0, this.acquire();
	}
	async disable() {
		this.wanted = !1, await this.release();
	}
	async resume() {
		return !this.wanted || document.visibilityState !== "visible" ? this.wanted : this.acquire();
	}
	async acquire() {
		if (this.lock && !this.lock.released) return !0;
		if (og()) try {
			let e = await navigator.wakeLock.request("screen");
			return !this.wanted || this.lock && !this.lock.released ? (await e.release().catch(() => void 0), this.wanted) : (this.lock = e, !0);
		} catch {}
		return this.playVideo();
	}
	async playVideo() {
		sg("ambient");
		let e = this.video ??= lg();
		try {
			await e.play();
		} catch (e) {
			return console.error("[cookbook] cannot keep the screen on", e), await this.disable(), !1;
		}
		return this.wanted;
	}
	async release() {
		let e = this.lock;
		this.lock = null, this.video && (this.video.pause(), this.video.remove(), this.video = null, sg("auto")), await e?.release().catch(() => void 0);
	}
};
function lg() {
	let e = document.createElement("video");
	e.setAttribute("playsinline", ""), e.setAttribute("disableremoteplayback", ""), e.setAttribute("aria-hidden", "true"), e.tabIndex = -1, e.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:0.01;pointer-events:none;z-index:-1";
	for (let [t, n] of [[ig, "video/mp4; codecs=\"avc1.42E01E, mp4a.40.2\""], [ag, "video/webm; codecs=\"vp8, opus\""]]) {
		let r = document.createElement("source");
		r.src = t, r.type = n, e.append(r);
	}
	return e.addEventListener("timeupdate", () => {
		e.currentTime > 1.5 && (e.currentTime = Math.random());
	}), document.body.append(e), e;
}
// src/quantity.ts
var ug = {
	"½": .5,
	"¼": .25,
	"¾": .75,
	"⅓": 1 / 3,
	"⅔": 2 / 3,
	"⅛": 1 / 8
}, dg = Object.keys(ug).join(""), e_ = `(?:\\d+\\s+\\d+/\\d+|\\d+/\\d+|\\d+(?:[.,]\\d+)?(?:\\s?[${dg}])?|[${dg}])`, t_ = RegExp(`^(\\s*)(${e_})(?:(\\s*(?:à|-|–|ou)\\s*)(${e_}))?`, "i"), n_ = /^\s?(?:kg|g|gr|mg|ml|cl|dl|l|litres?|grammes?|kilos?|kilogrammes?|millilitres?|centilitres?)(?![\p{L}])/iu;
function r_(e) {
	let t = e.trim(), n = /^(\d+)\s+(\d+)\/(\d+)$/.exec(t);
	if (n) return Number(n[1]) + Number(n[2]) / Number(n[3]);
	let r = /^(\d+)\/(\d+)$/.exec(t);
	if (r) return Number(r[1]) / Number(r[2]);
	let i = t.at(-1);
	if (i in ug) {
		let e = t.slice(0, -1).trim();
		return (e ? Number(e) : 0) + ug[i];
	}
	return Number(t.replace(",", "."));
}
function i_(e) {
	let t = t_.exec(e);
	if (!t) return null;
	let [n, r, i, a, o] = t, s = [r_(i)];
	if (o !== void 0 && s.push(r_(o)), s.some((e) => !Number.isFinite(e) || e <= 0)) return null;
	let c = e.slice(n.length);
	return {
		indent: r,
		values: s,
		separator: a ?? "",
		rest: c,
		metric: n_.test(c)
	};
}
var a_ = [
	[0, ""],
	[.25, "¼"],
	[1 / 3, "⅓"],
	[.5, "½"],
	[2 / 3, "⅔"],
	[.75, "¾"],
	[1, ""]
];
function o_(e) {
	if (e >= 10) return String(Math.round(e));
	let t = Math.floor(e), [n, r] = a_.reduce((n, r) => Math.abs(e - t - r[0]) < Math.abs(e - t - n[0]) ? r : n);
	return n === 1 && (t += 1), t === 0 && !r ? "¼" : `${t || ""}${r}`;
}
function s_(e, t) {
	let n, r = 0;
	if (e >= 100) n = Math.round(e / 5) * 5;
	else if (e >= 10) n = Math.round(e * 2) / 2, r = 1;
	else {
		let t = Math.round(e * 4) / 4;
		r = Math.abs(t - e) < .01 ? 2 : 1, n = r === 2 ? t : Math.round(e * 10) / 10;
	}
	return new Intl.NumberFormat(t, { maximumFractionDigits: r }).format(n);
}
function c_(e, t, n) {
	let r = i_(e);
	return r ? {
		indent: r.indent,
		quantity: r.values.map((e) => r.metric ? s_(e * t, n) : o_(e * t)).join(r.separator),
		rest: r.rest
	} : null;
}
function l_(e, t, n) {
	if (t === 1) return e;
	let r = c_(e, t, n);
	return r ? `${r.indent}${r.quantity}${r.rest}` : e;
}
// src/print.ts
var $ = (e) => e.replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
function u_(e, t, n) {
	return rh(e).map((e) => `${e.section ? `<h3>${$(e.section)}</h3>` : ""}<${t}>${e.items.map((e) => `<li>${$(n(e))}</li>`).join("")}</${t}>`).join("");
}
function d_(e, t, n, r = e.servings) {
	let i = e.servings && r ? r / e.servings : 1, a = (e) => l_(e.text, i, n), o = [
		["prep_time", eh(e.prep_time, t)],
		["cook_time", eh(e.cook_time, t)],
		["total_time", eh(th(e), t)],
		["servings", ih(r, e.servings_unit)]
	].filter(([, e]) => e).map(([e, n]) => `<span><strong>${$(t(e))}</strong> ${$(n)}</span>`).join(""), s = (e, t) => t ? `<section><h2>${$(e)}</h2>${t}</section>` : "", c = (e) => e ? `<p class="text">${$(e)}</p>` : "";
	return `<!doctype html>
<html lang="${$(n)}">
<head>
<meta charset="utf-8">
<title>${$(e.name)}</title>
<style>
  @page { margin: 15mm; }
  body { font-family: Georgia, "Times New Roman", serif; font-size: 11pt; line-height: 1.45; color: #000; }
  h1 { font-size: 22pt; margin: 0 0 4pt; }
  h2 { font-size: 14pt; margin: 14pt 0 6pt; border-bottom: 1px solid #999; }
  h3 { font-size: 11pt; margin: 8pt 0 4pt; font-style: italic; }
  .meta { display: flex; flex-wrap: wrap; gap: 4pt 16pt; margin: 6pt 0; }
  .categories { color: #555; }
  .text { white-space: pre-line; }
  ol li { margin-bottom: 5pt; }
  section, li { break-inside: avoid; }
  h2, h3 { break-after: avoid; }
  .source { font-size: 9pt; color: #555; word-break: break-all; }
  .photo { display: block; max-height: 6cm; max-width: 100%; margin: 0 0 10pt; border-radius: 4pt; object-fit: cover; }
</style>
</head>
<body>
${e.image_url ? `<img class="photo" src="${$(e.image_url)}" alt="">` : ""}
<h1>${$(e.name)}</h1>
${e.categories.length ? `<div class="categories">${$(e.categories.join(" · "))}</div>` : ""}
${o ? `<div class="meta">${o}</div>` : ""}
${c(e.description)}
${s(t("ingredients"), e.ingredients.length ? u_(e.ingredients, "ul", a) : "")}
${s(t("steps"), e.steps.length ? u_(e.steps, "ol", (e) => e.text) : "")}
${s(t("notes"), c(e.notes))}
${e.source_url ? `<p class="source">${$(e.source_url)}</p>` : ""}
</body>
</html>`;
}
function e1(e, t, n, r = e.servings) {
	let i = document.createElement("iframe");
	i.style.cssText = "position:fixed;width:0;height:0;border:0;visibility:hidden", i.srcdoc = d_(e, t, n, r), i.addEventListener("load", () => {
		let e = i.contentWindow;
		e && (e.addEventListener("afterprint", () => i.remove()), setTimeout(() => i.remove(), 6e4), e.focus(), e.print());
	}), document.body.append(i);
}
// src/views/recipe-view.ts
var t1 = "cookbook:large-text", n1 = 1e3, r1 = (e) => `cookbook:checks:${e}`;
function i1(e) {
	try {
		return localStorage.getItem(e);
	} catch {
		return null;
	}
}
function a1(e, t) {
	try {
		t === null ? localStorage.removeItem(e) : localStorage.setItem(e, t);
	} catch {}
}
var o1 = class extends E {
	constructor(...e) {
		super(...e), this.recipeId = "", this.recipe = null, this.servings = null, this.error = null, this.notFound = !1, this.checked = /* @__PURE__ */ new Set(), this.largeText = i1(t1) === "1", this.awake = !1, this.confirmDelete = !1, this.keepAwake = new cg(), this.connection = new am(this, {
			reload: () => void this.load({ silent: !0 }),
			maxAge: rm
		}), this.onVisibilityChange = () => {
			this.awake && this.keepAwake.resume().then((e) => this.awake = e);
		};
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			recipeId: { attribute: "recipe-id" },
			recipe: { state: !0 },
			error: { state: !0 },
			notFound: { state: !0 },
			checked: { state: !0 },
			largeText: {
				type: Boolean,
				reflect: !0,
				attribute: "large-text"
			},
			awake: { state: !0 },
			confirmDelete: { state: !0 },
			servings: { state: !0 }
		};
	}
	connectedCallback() {
		super.connectedCallback(), document.addEventListener("visibilitychange", this.onVisibilityChange);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.keepAwake.disable();
	}
	willUpdate(e) {
		e.has("recipeId") && this.recipeId && this.load();
	}
	async load({ silent: e = !1 } = {}) {
		let t = this.recipeId;
		e || (this.recipe = null, this.error = null, this.notFound = !1, this.checked = new Set(JSON.parse(i1(r1(t)) ?? "[]")));
		try {
			let e = await new ii(this.hass).get(t);
			if (t !== this.recipeId) return;
			this.recipe = e, this.error = null, this.connection.loaded();
			let n = Number(new URLSearchParams(location.search).get("parts"));
			this.servings = e.servings && Number.isInteger(n) && n >= 1 && n <= n1 ? n : e.servings;
		} catch (n) {
			if (t !== this.recipeId) return;
			lm(n) ? this.connection.connectionLost() : ri(n) && n.code === "not_found" ? this.notFound = !0 : e && this.recipe ? console.error("[cookbook] reload failed", n) : this.error = dm(n, or(this.hass));
		}
	}
	get factor() {
		let e = this.recipe?.servings;
		return e && this.servings ? this.servings / e : 1;
	}
	setServings(e) {
		let t = this.recipe?.servings;
		if (!t) return;
		this.servings = Math.min(n1, Math.max(1, e));
		let n = new URLSearchParams(location.search);
		this.servings === t ? n.delete("parts") : n.set("parts", String(this.servings));
		let r = n.size ? `?${n}` : "";
		history.replaceState(history.state, "", `${location.pathname}${r}`);
	}
	toggleCheck(e) {
		let t = new Set(this.checked);
		t.has(e) ? t.delete(e) : t.add(e), this.checked = t, a1(r1(this.recipeId), t.size ? JSON.stringify([...t]) : null);
	}
	resetChecks() {
		this.checked = /* @__PURE__ */ new Set(), a1(r1(this.recipeId), null);
	}
	toggleLargeText() {
		this.largeText = !this.largeText, a1(t1, this.largeText ? "1" : null);
	}
	async toggleAwake() {
		this.awake = !this.awake, this.awake ? this.awake = await this.keepAwake.enable() : await this.keepAwake.disable();
	}
	async deleteRecipe() {
		this.confirmDelete = !1;
		try {
			await new ii(this.hass).delete(this.recipeId), a1(r1(this.recipeId), null), D(ni(), { replace: !0 });
		} catch (e) {
			this.error = dm(e, or(this.hass));
		}
	}
	render() {
		let e = or(this.hass);
		return this.notFound ? w`<div class="message">
        <p>${e("recipe_not_found")}</p>
        <button class="btn" @click=${() => D(ni())}>${e("back_to_list")}</button>
      </div>` : this.error ? w`<p class="message error">${this.error}</p>` : this.recipe ? this.renderRecipe(this.recipe, e) : w`<p class="message">${e("loading")}</p>`;
	}
	renderRecipe(e, t) {
		let n = ar(this.hass), r = [
			{
				key: "prep_time",
				icon: "mdi:knife",
				value: eh(e.prep_time, t)
			},
			{
				key: "cook_time",
				icon: "mdi:pot-steam-outline",
				value: eh(e.cook_time, t)
			},
			{
				key: "total_time",
				icon: "mdi:clock-outline",
				value: eh(th(e), t)
			}
		], i = nh(e.updated_at, n);
		return w`
      <div class="actions">
        <button class="btn compact" title=${t("larger_text")} aria-pressed=${String(this.largeText)} @click=${this.toggleLargeText}>
          <ha-icon icon="mdi:format-size"></ha-icon><span class="label">${t("larger_text")}</span>
        </button>
        <button class="btn compact awake" title=${t("keep_awake")} aria-pressed=${String(this.awake)} @click=${this.toggleAwake}>
          <ha-icon icon="mdi:cellphone-screenshot"></ha-icon><span class="label">${t("keep_awake")}</span>
        </button>
        ${this.checked.size ? w`<button class="btn compact reset" title=${t("reset_checks")} @click=${this.resetChecks}>
              <ha-icon icon="mdi:checkbox-blank-off-outline"></ha-icon><span class="label">${t("reset_checks")}</span>
            </button>` : T}
        <span class="spacer"></span>
        <button class="btn primary edit" @click=${() => D(ur(e.id))}>
          <ha-icon icon="mdi:pencil"></ha-icon>${t("edit")}
        </button>
        <button class="btn compact print" title=${t("print")} @click=${() => e1(e, t, n, this.servings)}>
          <ha-icon icon="mdi:printer"></ha-icon><span class="label">${t("print")}</span>
        </button>
        ${this.hass.user?.is_admin ? w`<button class="btn compact danger delete" title=${t("delete")} @click=${() => this.confirmDelete = !0}>
              <ha-icon icon="mdi:delete-outline"></ha-icon><span class="label">${t("delete")}</span>
            </button>` : T}
      </div>

      <article class="card">
        ${e.image_url ? w`<img class="hero" src=${e.image_url} alt=${e.name} />` : T}
        <h1>${e.name}</h1>
        ${e.categories.length ? w`<div class="chips">${e.categories.map((e) => w`<span class="chip">${e}</span>`)}</div>` : T}
        <div class="meta">
          ${r.filter((e) => e.value).map((e) => w`<div class="meta-item">
                <ha-icon icon=${e.icon}></ha-icon>
                <div><div class="muted label">${t(e.key)}</div><div>${e.value}</div></div>
              </div>`)}
          ${this.renderServings(e, t)}
        </div>
        ${e.description ? w`<p class="text description">${e.description}</p>` : T}

        <div class="columns">
          ${e.ingredients.length ? w`<section class="ingredients">
                <h2>${t("ingredients")}</h2>
                ${this.renderItems(e.ingredients, "i", n)}
              </section>` : T}
          ${e.steps.length ? w`<section class="steps">
                <h2>${t("steps")}</h2>
                ${this.renderItems(e.steps, "s", n)}
              </section>` : T}
        </div>

        ${e.notes ? w`<section class="notes"><h2>${t("notes")}</h2><p class="text">${e.notes}</p></section>` : T}

        <footer class="muted">
          ${e.source_url ? w`<a href=${e.source_url} target="_blank" rel="noopener noreferrer">
                <ha-icon icon="mdi:open-in-new"></ha-icon>${t("view_source")}
              </a>` : T}
          <span class="updated">
            ${e.updated_by_name ? t("updated_by", {
			name: e.updated_by_name,
			date: i
		}) : t("updated_on", { date: i })}
          </span>
        </footer>
      </article>

      <cookbook-confirm-dialog
        .open=${this.confirmDelete}
        .heading=${t("delete_confirm_title")}
        .text=${t("delete_confirm_text", { name: e.name })}
        .confirmLabel=${t("delete")}
        .cancelLabel=${t("cancel")}
        @confirm=${this.deleteRecipe}
        @cancel=${() => this.confirmDelete = !1}
      ></cookbook-confirm-dialog>
    `;
	}
	renderServings(e, t) {
		if (!e.servings) return e.servings_unit ? w`<div class="meta-item">
            <ha-icon icon="mdi:account-group-outline"></ha-icon>
            <div><div class="muted label">${t("servings")}</div><div>${e.servings_unit}</div></div>
          </div>` : T;
		let n = this.servings ?? e.servings;
		return w`<div class="meta-item servings">
      <ha-icon icon="mdi:account-group-outline"></ha-icon>
      <div>
        <div class="muted label">${t("servings")}</div>
        <div class="stepper">
          <button
            class="step fewer"
            aria-label=${t("fewer_servings")}
            ?disabled=${n <= 1}
            @click=${() => this.setServings((this.servings ?? e.servings) - 1)}
          >
            <ha-icon icon="mdi:minus"></ha-icon>
          </button>
          <span class="count" aria-live="polite">${ih(n, e.servings_unit)}</span>
          <button class="step more" aria-label=${t("more_servings")} @click=${() => this.setServings((this.servings ?? e.servings) + 1)}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
          ${n === e.servings ? T : w`<button
                  class="step reset-servings"
                  aria-label=${t("scaled_reset", { original: e.servings })}
                  title=${t("scaled_reset", { original: e.servings })}
                  @click=${() => this.setServings(e.servings)}
                >
                  <ha-icon icon="mdi:restore"></ha-icon>
                </button>
                <span class="visually-hidden" role="status">
                  ${t("scaled_notice", {
			count: n,
			unit: e.servings_unit ?? "",
			original: e.servings
		})}
                </span>`}
        </div>
      </div>
    </div>`;
	}
	renderIngredientText(e, t) {
		let n = this.factor === 1 ? null : c_(e, this.factor, t);
		return n ? w`${n.indent}<strong class="scaled">${n.quantity}</strong>${n.rest}` : e;
	}
	renderItems(e, t, n) {
		let r = 0;
		return rh(e).map((e) => w`
        ${e.section ? w`<h3>${e.section}</h3>` : T}
        <ul class=${t === "s" ? "numbered" : ""}>
          ${e.items.map((e) => {
			let i = `${t}${r++}`, a = this.checked.has(i);
			return w`<li>
              <label class=${a ? "done" : ""}>
                <input type="checkbox" .checked=${a} @change=${() => this.toggleCheck(i)} />
                ${t === "s" ? w`<span class="number">${r}</span>` : T}
                <span class="item-text"
                  >${t === "i" ? this.renderIngredientText(e.text, n) : e.text}</span
                >
              </label>
            </li>`;
		})}
        </ul>
      `);
	}
	static {
		this.styles = [O, o`
      :host {
        display: block;
        padding: var(--cb-gap);
        max-width: 1000px;
        margin: 0 auto;
        box-sizing: border-box;
        --cb-text-size: 16px;
      }
      :host([large-text]) {
        --cb-text-size: 21px;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: var(--cb-gap);
      }
      .spacer {
        flex: 1;
      }
      /* Touch screens (phones and tablets, whatever their width): icons only, the label
         stays as the accessible name and in the tooltip. */
      @media (pointer: coarse) {
        .btn.compact {
          justify-content: center;
          min-width: 44px;
          min-height: 44px;
          padding: 0;
        }
        .btn.compact .label {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
        }
      }
      .hero {
        display: block;
        width: calc(100% + 48px);
        max-height: 420px;
        margin: -24px -24px 20px;
        object-fit: cover;
        border-radius: var(--cb-radius) var(--cb-radius) 0 0;
      }
      article {
        overflow: hidden;
        padding: 24px;
        font-size: var(--cb-text-size);
        line-height: 1.5;
      }
      h1 {
        margin: 0 0 8px;
        font-size: 1.75em;
        font-weight: 500;
        line-height: 1.2;
      }
      h2 {
        margin: 24px 0 8px;
        font-size: 1.2em;
        font-weight: 500;
      }
      h3 {
        margin: 12px 0 4px;
        font-size: 1em;
        font-weight: 500;
        color: var(--secondary-text-color);
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .meta {
        display: flex;
        flex-wrap: wrap;
        gap: 12px 32px;
        margin: 16px 0;
      }
      .meta-item {
        display: flex;
        align-items: center;
        gap: 8px;
        --mdc-icon-size: 22px;
      }
      .meta-item ha-icon {
        color: var(--primary-color);
      }
      .label {
        font-size: 0.75em;
      }
      .text {
        white-space: pre-line;
      }
      .columns {
        display: grid;
        grid-template-columns: minmax(220px, 1fr) 2fr;
        gap: 0 32px;
      }
      @media (max-width: 700px) {
        .columns {
          grid-template-columns: 1fr;
        }
        article {
          padding: 16px;
        }
        .hero {
          width: calc(100% + 32px);
          max-height: 260px;
          margin: -16px -16px 16px;
        }
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      li {
        margin: 2px 0;
      }
      label {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 6px 4px;
        border-radius: 8px;
        cursor: pointer;
      }
      label:hover {
        background: var(--secondary-background-color);
      }
      input[type="checkbox"] {
        flex: none;
        width: 1.1em;
        height: 1.1em;
        margin-top: 0.2em;
        accent-color: var(--primary-color);
      }
      .number {
        flex: none;
        min-width: 1.6em;
        font-weight: 500;
        color: var(--primary-color);
      }
      .stepper {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .step {
        display: inline-flex;
        padding: 2px;
        border: 1px solid var(--divider-color);
        border-radius: 50%;
        background: var(--card-background-color);
        color: var(--primary-color);
        cursor: pointer;
        --mdc-icon-size: 18px;
      }
      .step[disabled] {
        opacity: 0.4;
        cursor: default;
      }
      .count {
        min-width: 6em;
        text-align: center;
      }
      .scaled {
        color: var(--primary-color);
        font-weight: 600;
      }
      .reset-servings {
        margin-left: 4px;
        border-color: transparent;
      }
      .done .item-text,
      .done .number {
        color: var(--secondary-text-color);
        text-decoration: line-through;
      }
      footer {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 8px;
        margin-top: 24px;
        padding-top: 12px;
        border-top: 1px solid var(--divider-color);
        font-size: 14px;
      }
      footer a {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        color: var(--primary-color);
        --mdc-icon-size: 16px;
      }
    `];
	}
};
customElements.get("cookbook-recipe-view") || customElements.define("cookbook-recipe-view", o1);
// src/cookbook-panel.ts
var s1 = class extends E {
	constructor(...e) {
		super(...e), this.narrow = !1;
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			narrow: { type: Boolean },
			route: { attribute: !1 }
		};
	}
	back(e) {
		let t = e.name === "edit" ? lr(e.id) : ni(), n = this.renderRoot.querySelector("cookbook-recipe-editor, cookbook-recipe-import");
		n ? n.requestLeave(t) : D(t);
	}
	render() {
		if (!this.hass) return T;
		let e = or(this.hass), t = cr(this.route?.path ?? "");
		return w`
      <header class="toolbar">
        ${this.narrow ? w`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : T}
        ${t.name === "list" ? T : w`<button class="icon-btn back" aria-label=${e("back")} @click=${() => this.back(t)}>
              <ha-icon icon="mdi:arrow-left"></ha-icon>
            </button>`}
        <div class="title">Cookbook</div>
      </header>
      <main>
        ${t.name === "list" ? w`<cookbook-recipe-list .hass=${this.hass}></cookbook-recipe-list>` : t.name === "recipe" ? w`<cookbook-recipe-view .hass=${this.hass} .recipeId=${t.id}></cookbook-recipe-view>` : t.name === "new" || t.name === "import" ? w`<cookbook-recipe-import .hass=${this.hass}></cookbook-recipe-import>` : t.name === "edit" ? w`<cookbook-recipe-editor .hass=${this.hass} .recipeId=${t.id}></cookbook-recipe-editor>` : w`<div class="message">
                <p>${e("page_not_found")}</p>
                <button class="btn" @click=${() => D(sr)}>${e("back_to_list")}</button>
              </div>`}
      </main>
    `;
	}
	static {
		this.styles = [O, o`
      :host {
        display: block;
        min-height: 100vh;
        background: var(--primary-background-color);
        font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, sans-serif));
      }
      .toolbar {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 4px;
        height: var(--header-height, 56px);
        padding: 0 12px;
        box-sizing: border-box;
        background: var(--app-header-background-color, var(--primary-color));
        color: var(--app-header-text-color, var(--text-primary-color));
        border-bottom: var(--app-header-border-bottom, none);
      }
      .title {
        margin-left: 8px;
        font-size: 20px;
      }
      .icon-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border: 0;
        border-radius: 50%;
        background: none;
        color: inherit;
        cursor: pointer;
      }
      .icon-btn:hover {
        background: rgba(127, 127, 127, 0.15);
      }
    `];
	}
};
customElements.get("cookbook-panel") || customElements.define("cookbook-panel", s1);

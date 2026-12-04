import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t();
function i({
  options: e,
  value: t,
  defaultValue: i,
  onChange: s,
  size: c = `md`,
  variant: l = `buttons`,
  fullWidth: u = !1,
  kind: d = `radio`,
  disabled: f = !1,
  "aria-label": p,
  "aria-labelledby": m,
  className: h,
}) {
  let g = (0, n.useMemo)(() => {
      let t = new Set();
      return (Array.isArray(e) ? e : []).filter((e) =>
        !e || e.value == null || t.has(String(e.value))
          ? !1
          : (t.add(String(e.value)), !0),
      );
    }, [e]),
    _ = c === `sm` || c === `lg` ? c : `md`,
    v = l === `tray` || l === `underline` ? l : `buttons`,
    [y, b] = (0, n.useState)(() => i ?? g.find((e) => !e.disabled)?.value),
    x = t === void 0 ? y : t,
    S = (0, n.useRef)(null),
    C = (0, n.useRef)(null),
    w = (0, n.useRef)(null),
    T = (0, n.useRef)(null),
    E = (0, n.useRef)(x);
  E.current = x;
  let D = (0, n.useRef)(!1),
    O = (0, n.useRef)(0),
    k = (0, n.useRef)(void 0),
    A = (0, n.useRef)(null),
    j = () =>
      Array.from(w.current?.querySelectorAll(`:scope > .ui-segc__opt`) ?? []),
    M = g.findIndex((e) => e.value === x),
    N = M >= 0 ? M : g.findIndex((e) => !e.disabled),
    P = (e) => {
      let n = g.find((t) => t.value === e);
      !n ||
        n.disabled ||
        f ||
        e === E.current ||
        ((E.current = e), t === void 0 && b(e), s?.(e));
    },
    F = () => {
      let e = j();
      if (!e.length || !w.current) return;
      let t = getComputedStyle(e[0]),
        n = parseFloat(t.paddingLeft) + parseFloat(t.paddingRight),
        r = e.map((e) => e.firstElementChild.offsetWidth + n);
      u
        ? (w.current.style.setProperty(`--ui-segc-min`, `${Math.max(...r)}px`),
          e.forEach((e) => (e.style.width = ``)))
        : e.forEach((e, t) => (e.style.width = `${r[t]}px`));
    },
    I = (e) => {
      let t = w.current,
        n = T.current;
      if (!t || !n) return;
      let r = t.querySelector(`:scope > .ui-segc__opt[data-active]`);
      if (!r || !r.offsetWidth) {
        n.style.opacity = `0`;
        return;
      }
      let i = r.offsetLeft,
        a = r.offsetWidth;
      if (v === `underline`) {
        let e = r.firstElementChild;
        ((i += e.offsetLeft), (a = e.offsetWidth));
      }
      let o = !n.dataset.ready || (!e && !D.current),
        s = parseFloat(n.style.left) || 0;
      (!o && i !== s && (n.dataset.dir = i > s ? `right` : `left`),
        o && (n.style.transition = `none`),
        (n.style.opacity = `1`),
        (n.style.left = `${i}px`),
        (n.style.right = `${t.clientWidth - i - a}px`),
        o &&
          ((n.dataset.ready = `1`), n.offsetWidth, (n.style.transition = ``)));
    },
    L = () => {
      let e = C.current;
      if (!e) return;
      let t = e.scrollWidth - e.clientWidth;
      (S.current?.toggleAttribute(`data-overflow`, t > 1),
        e.style.setProperty(
          `--ui-segc-fade-l`,
          e.scrollLeft > 1 ? `24px` : `0px`,
        ),
        e.style.setProperty(
          `--ui-segc-fade-r`,
          e.scrollLeft < t - 1 ? `24px` : `0px`,
        ));
    },
    R = (e) => {
      let t = C.current,
        n = w.current,
        r = n?.querySelector(`:scope > .ui-segc__opt[data-active]`);
      if (!t || !n || !r || t.scrollWidth <= t.clientWidth + 1) return;
      let i = n.offsetLeft + r.offsetLeft - (t.clientWidth - r.offsetWidth) / 2;
      t.scrollTo({ left: Math.max(0, i), behavior: e ? `smooth` : `auto` });
    };
  ((0, n.useLayoutEffect)(() => {
    let e = w.current,
      t = C.current;
    if (!e || !t) return;
    let n = () => {
      (F(), I(!1), L());
    };
    n();
    let r = requestAnimationFrame(() =>
        S.current?.setAttribute(`data-ready`, ``),
      ),
      i = 0,
      a = new ResizeObserver(() => {
        (cancelAnimationFrame(i), (i = requestAnimationFrame(n)));
      });
    return (
      a.observe(t),
      a.observe(e),
      e
        .querySelectorAll(`.ui-segc__opt, .ui-segc__content`)
        .forEach((e) => a.observe(e)),
      () => {
        (a.disconnect(), cancelAnimationFrame(i), cancelAnimationFrame(r));
      }
    );
  }, [g.length, u, v, _]),
    (0, n.useLayoutEffect)(() => {
      if (k.current === x) return;
      let e = k.current === void 0;
      ((k.current = x),
        e ||
          ((D.current = !0),
          clearTimeout(O.current),
          (O.current = window.setTimeout(() => (D.current = !1), 240))),
        I(!e),
        R(!e));
      let t = w.current;
      !e &&
        t &&
        t.contains(document.activeElement) &&
        j()[M]?.focus({ preventScroll: !0 });
    }, [x]),
    (0, n.useEffect)(() => () => clearTimeout(O.current), []));
  let z = (e) => {
      let t = g.filter((e) => !e.disabled);
      if (!t.length || f) return;
      let n = d === `radio` ? [`ArrowLeft`, `ArrowUp`] : [`ArrowLeft`],
        r = d === `radio` ? [`ArrowRight`, `ArrowDown`] : [`ArrowRight`],
        i = t.findIndex((e) => e.value === E.current),
        a;
      (n.includes(e.key)
        ? (a = t[(i - 1 + t.length) % t.length])
        : r.includes(e.key)
          ? (a = t[(i + 1) % t.length])
          : e.key === `Home`
            ? (a = t[0])
            : e.key === `End` && (a = t[t.length - 1]),
        a && (e.preventDefault(), P(a.value), j()[g.indexOf(a)]?.focus()));
    },
    B = (e) => {
      let t = -1,
        n = 1 / 0;
      return (
        j().forEach((r, i) => {
          let a = r.getBoundingClientRect(),
            o = e < a.left ? a.left - e : e > a.right ? e - a.right : 0;
          o < n && ((n = o), (t = i));
        }),
        g[t]
      );
    },
    V = () => {
      ((A.current = null), S.current?.removeAttribute(`data-pressed`));
    },
    H = (e) => {
      if (f || e.button !== 0) return;
      let t = B(e.clientX);
      if (!t || t.disabled) return;
      let n = e.pointerType === `touch`,
        r = !n || t.value === E.current;
      if (
        ((A.current = {
          id: e.pointerId,
          touch: n,
          drag: r,
          x: e.clientX,
          moved: !1,
        }),
        r && S.current?.setAttribute(`data-pressed`, ``),
        !n)
      ) {
        P(t.value);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {}
      }
    },
    U = (e) => {
      let t = A.current;
      if (
        !t ||
        t.id !== e.pointerId ||
        (!t.moved && Math.abs(e.clientX - t.x) < (t.touch ? 8 : 3)) ||
        ((t.moved = !0), !t.drag)
      )
        return;
      let n = B(e.clientX);
      n && !n.disabled && P(n.value);
    },
    W = (e) => {
      let t = A.current;
      if (t && t.id === e.pointerId) {
        if (t.touch && !t.moved) {
          let t = B(e.clientX);
          t && P(t.value);
        }
        V();
      }
    },
    G = d === `tabs`;
  return (0, r.jsxs)(`div`, {
    ref: S,
    className: [`ui-segc`, h].filter(Boolean).join(` `),
    "data-size": _,
    "data-variant": v,
    "data-full": u || void 0,
    "data-disabled": f || void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-segmented-control-clean`,
        precedence: `default`,
        children: o,
      }),
      (0, r.jsx)(`div`, {
        ref: C,
        className: `ui-segc__scroller`,
        onScroll: L,
        children: (0, r.jsxs)(`div`, {
          ref: w,
          className: `ui-segc__track`,
          role: G ? `tablist` : `radiogroup`,
          "aria-label": p,
          "aria-labelledby": m,
          "aria-disabled": f || void 0,
          "aria-orientation": G ? `horizontal` : void 0,
          onKeyDown: z,
          onPointerDown: H,
          onPointerMove: U,
          onPointerUp: W,
          onPointerCancel: V,
          onLostPointerCapture: V,
          children: [
            (0, r.jsx)(`span`, {
              ref: T,
              className: `ui-segc__pill`,
              "aria-hidden": `true`,
            }),
            g.map((e, t) => {
              let n = t === M,
                i = e.label ?? (e.icon ? null : String(e.value)),
                o = a(e.count);
              return (0, r.jsx)(
                `button`,
                {
                  type: `button`,
                  className: `ui-segc__opt`,
                  role: G ? `tab` : `radio`,
                  "aria-checked": G ? void 0 : n,
                  "aria-selected": G ? n : void 0,
                  "aria-controls": G ? e.controls : void 0,
                  "aria-label": e.ariaLabel,
                  "data-active": n || void 0,
                  disabled: e.disabled || f,
                  tabIndex: t === N ? 0 : -1,
                  onClick: () => P(e.value),
                  children: (0, r.jsxs)(`span`, {
                    className: `ui-segc__content`,
                    children: [
                      e.icon &&
                        (0, r.jsx)(`span`, {
                          className: `ui-segc__icon`,
                          onErrorCapture: (e) =>
                            (e.target.style.visibility = `hidden`),
                          children: e.icon,
                        }),
                      i != null &&
                        (0, r.jsx)(`span`, {
                          className: `ui-segc__label`,
                          dir: `auto`,
                          children: i,
                        }),
                      o != null &&
                        o !== `` &&
                        (0, r.jsx)(
                          `span`,
                          { className: `ui-segc__count`, children: o },
                          String(o),
                        ),
                      e.badge != null &&
                        (0, r.jsx)(`span`, {
                          className: `ui-segc__badge`,
                          children: e.badge,
                        }),
                    ],
                  }),
                },
                String(e.value),
              );
            }),
          ],
        }),
      }),
    ],
  });
}
var a = (e) =>
    typeof e == `number`
      ? Number.isFinite(e)
        ? e.toLocaleString(`en-US`)
        : null
      : e,
  o = `/* CSS extracted to .css */`;
export { i as t };

import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t();
function i({
  options: e,
  value: t,
  defaultValue: i = null,
  onChange: l,
  placeholder: u = `Choose…`,
  label: d,
  hint: f,
  error: p,
  optional: m = !1,
  size: h = `md`,
  disabled: g = !1,
  name: _,
  required: v,
  id: y,
  className: b,
  "aria-label": x,
  ref: S,
}) {
  let C = (0, n.useId)(),
    w = y ?? `${C}-trigger`,
    T = `${C}-list`,
    E = `${C}-label`,
    D = `${C}-message`,
    O = (e) => `${C}-option-${e}`,
    [te, k] = (0, n.useState)(i),
    A = t === void 0 ? te : t,
    j = e.find((e) => e.value === A) ?? null,
    [M, N] = (0, n.useState)(!1),
    [P, F] = (0, n.useState)(-1),
    [I, L] = (0, n.useState)(null),
    [R, z] = (0, n.useState)(null),
    B = (0, n.useRef)(null),
    V = (0, n.useRef)(null),
    H = (0, n.useRef)({ text: ``, at: 0 }),
    U = !!p,
    W = o(p) ? p : o(f) ? f : null,
    G = a.includes(h) ? h : `md`,
    K = (t) => t >= 0 && t < e.length && !e[t].disabled,
    q = () => e.findIndex((e) => !e.disabled),
    ne = () => {
      for (let t = e.length - 1; t >= 0; t--) if (!e[t].disabled) return t;
      return -1;
    },
    J = (t, n) => {
      for (let r = t + n; r >= 0 && r < e.length; r += n)
        if (!e[r].disabled) return r;
      return t;
    },
    Y = (t) => {
      if (g || !e.length) return;
      let n = e.findIndex((e) => e.value === A);
      (F(t ?? (K(n) ? n : q())), N(!0));
    },
    X = (e = !0) => {
      (N(!1), z(null), L(null), e && B.current?.focus({ preventScroll: !0 }));
    },
    Z = (n) => {
      if (!K(n)) return;
      let r = e[n];
      (t === void 0 && k(r.value), r.value !== A && l?.(r.value, r), X());
    },
    Q = () => {
      let e = B.current;
      if (!e) return;
      let t = e.getBoundingClientRect(),
        n = window.innerHeight - t.bottom - 4 - 8,
        r = t.top - 4 - 8,
        i = Math.min(V.current?.scrollHeight ?? 280, 288),
        a = n < Math.min(i, 160) && r > n,
        o = Math.max(t.width, 180),
        s = Math.min(Math.max(8, t.left), window.innerWidth - o - 8);
      L({
        top: a ? t.top - 4 : t.bottom + 4,
        left: s,
        width: o,
        maxHeight: Math.max(120, Math.min(288, a ? r : n)),
        up: a,
      });
    };
  ((0, n.useLayoutEffect)(() => {
    if (!M) return;
    let e = V.current;
    (e && `showPopover` in e && !e.matches(`:popover-open`) && e.showPopover(),
      Q());
    let t = () => Q();
    return (
      window.addEventListener(`resize`, t),
      window.addEventListener(`scroll`, t, !0),
      () => {
        (window.removeEventListener(`resize`, t),
          window.removeEventListener(`scroll`, t, !0),
          e &&
            `hidePopover` in e &&
            e.matches(`:popover-open`) &&
            e.hidePopover());
      }
    );
  }, [M]),
    (0, n.useEffect)(() => {
      if (!M) return;
      let e = (e) => {
        let t = e.target;
        B.current?.contains(t) || V.current?.contains(t) || X(!1);
      };
      return (
        document.addEventListener(`pointerdown`, e, !0),
        () => document.removeEventListener(`pointerdown`, e, !0)
      );
    }, [M]),
    (0, n.useLayoutEffect)(() => {
      if (!M || P < 0) return;
      let e = V.current?.querySelector(`[data-index="${P}"]`);
      e &&
        (z({ top: e.offsetTop, height: e.offsetHeight }),
        e.scrollIntoView({ block: `nearest` }));
    }, [P, M, I]));
  let $ = (t) => {
    let n = Date.now();
    ((H.current.text = n - H.current.at > 700 ? t : H.current.text + t),
      (H.current.at = n));
    let r = H.current.text.toLowerCase(),
      i = M ? P : e.findIndex((e) => e.value === A),
      a = [...e.keys()]
        .map((t) => (t + i + +(r.length === 1) + e.length) % e.length)
        .find((t) => K(t) && e[t].label.toLowerCase().startsWith(r));
    a !== void 0 && (M ? F(a) : Z(a));
  };
  return (0, r.jsxs)(`div`, {
    className: [`ui-selc`, b].filter(Boolean).join(` `),
    "data-size": G,
    "data-open": M || void 0,
    "data-invalid": U || void 0,
    "data-disabled": g || void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-select-clean`,
        precedence: `default`,
        children: c,
      }),
      d != null &&
        (0, r.jsxs)(`div`, {
          className: `ui-selc__head`,
          children: [
            (0, r.jsx)(`label`, {
              className: `ui-selc__label`,
              id: E,
              htmlFor: w,
              children: d,
            }),
            m &&
              (0, r.jsx)(`span`, {
                className: `ui-selc__optional`,
                children: `Optional`,
              }),
          ],
        }),
      (0, r.jsxs)(`button`, {
        ref: (e) => {
          ((B.current = e),
            typeof S == `function` ? S(e) : S && (S.current = e));
        },
        id: w,
        type: `button`,
        className: `ui-selc__trigger`,
        role: `combobox`,
        "aria-haspopup": `listbox`,
        "aria-expanded": M,
        "aria-controls": T,
        "aria-activedescendant": M && P >= 0 ? O(P) : void 0,
        "aria-label": x,
        "aria-labelledby": x || d == null ? void 0 : `${E} ${w}`,
        "aria-describedby": W ? D : void 0,
        "aria-invalid": U || void 0,
        "aria-required": v || void 0,
        disabled: g,
        onClick: () => (M ? X() : Y()),
        onKeyDown: (e) => {
          if (!g) {
            if (!M) {
              e.key === `ArrowDown` ||
              e.key === `ArrowUp` ||
              e.key === `Enter` ||
              e.key === ` `
                ? (e.preventDefault(), Y())
                : e.key.length === 1 &&
                  !e.metaKey &&
                  !e.ctrlKey &&
                  !e.altKey &&
                  $(e.key);
              return;
            }
            switch (e.key) {
              case `ArrowDown`:
                (e.preventDefault(), F((e) => J(e, 1)));
                break;
              case `ArrowUp`:
                (e.preventDefault(), F((e) => J(e, -1)));
                break;
              case `Home`:
              case `PageUp`:
                (e.preventDefault(), F(q()));
                break;
              case `End`:
              case `PageDown`:
                (e.preventDefault(), F(ne()));
                break;
              case `Enter`:
              case ` `:
                (e.preventDefault(),
                  e.key === ` ` && Date.now() - H.current.at < 700
                    ? $(` `)
                    : Z(P));
                break;
              case `Escape`:
                (e.preventDefault(), X());
                break;
              case `Tab`:
                X(!1);
                break;
              default:
                e.key.length === 1 &&
                  !e.metaKey &&
                  !e.ctrlKey &&
                  !e.altKey &&
                  $(e.key);
            }
          }
        },
        children: [
          j?.icon &&
            (0, r.jsx)(`span`, {
              className: `ui-selc__icon`,
              "aria-hidden": `true`,
              children: j.icon,
            }),
          (0, r.jsx)(`span`, {
            className: `ui-selc__value`,
            "data-empty": j ? void 0 : ``,
            title: j?.label,
            children: j ? j.label : u,
          }),
          (0, r.jsx)(`span`, {
            className: `ui-selc__chevron`,
            "aria-hidden": `true`,
            children: (0, r.jsx)(s, {}),
          }),
        ],
      }),
      _ && (0, r.jsx)(`input`, { type: `hidden`, name: _, value: A ?? `` }),
      M &&
        (0, r.jsxs)(`div`, {
          ref: V,
          id: T,
          className: `ui-selc__list`,
          role: `listbox`,
          "aria-labelledby": d == null ? void 0 : E,
          "aria-label": d == null ? (x ?? u) : void 0,
          popover: `manual`,
          "data-up": I?.up || void 0,
          style: I
            ? {
                top: I.up ? void 0 : I.top,
                bottom: I.up ? window.innerHeight - I.top : void 0,
                left: I.left,
                width: I.width,
                maxHeight: I.maxHeight,
              }
            : void 0,
          onPointerLeave: () => F(-1),
          children: [
            R &&
              (0, r.jsx)(`span`, {
                className: `ui-selc__glow`,
                "aria-hidden": `true`,
                style: {
                  transform: `translateY(${R.top}px)`,
                  height: R.height,
                },
              }),
            e.map((e, t) =>
              (0, r.jsxs)(
                `div`,
                {
                  id: O(t),
                  className: `ui-selc__option`,
                  role: `option`,
                  "data-index": t,
                  "aria-selected": e.value === A,
                  "aria-disabled": e.disabled || void 0,
                  "data-active": t === P || void 0,
                  onPointerMove: () => e.disabled || t === P || F(t),
                  onPointerDown: (e) => e.preventDefault(),
                  onClick: () => Z(t),
                  children: [
                    e.icon &&
                      (0, r.jsx)(`span`, {
                        className: `ui-selc__icon`,
                        "aria-hidden": `true`,
                        children: e.icon,
                      }),
                    (0, r.jsxs)(`span`, {
                      className: `ui-selc__text`,
                      children: [
                        (0, r.jsx)(`span`, {
                          className: `ui-selc__option-label`,
                          children: e.label,
                        }),
                        e.description &&
                          (0, r.jsx)(`span`, {
                            className: `ui-selc__option-hint`,
                            children: e.description,
                          }),
                      ],
                    }),
                    (0, r.jsx)(`span`, {
                      className: `ui-selc__check`,
                      "aria-hidden": `true`,
                      children: e.value === A && (0, r.jsx)(ee, {}),
                    }),
                  ],
                },
                e.value,
              ),
            ),
          ],
        }),
      W &&
        (0, r.jsx)(
          `p`,
          {
            className: `ui-selc__message`,
            id: D,
            "aria-live": o(p) ? `polite` : void 0,
            children: W,
          },
          o(p) ? `error` : `hint`,
        ),
    ],
  });
}
var a = [`sm`, `md`, `lg`],
  o = (e) => e != null && typeof e != `boolean` && e !== ``;
function s() {
  return (0, r.jsx)(`svg`, {
    viewBox: `0 0 24 24`,
    width: `14`,
    height: `14`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: `1.8`,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": `true`,
    children: (0, r.jsx)(`path`, { d: `m7 10 5 5 5-5` }),
  });
}
function ee() {
  return (0, r.jsx)(`svg`, {
    viewBox: `0 0 24 24`,
    width: `14`,
    height: `14`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: `2`,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": `true`,
    children: (0, r.jsx)(`path`, {
      className: `ui-selc__tick`,
      d: `M5 12.5 9.5 17 19 7`,
      pathLength: 1,
    }),
  });
}
var c = `/* CSS extracted to .css */`;
export { i as t };

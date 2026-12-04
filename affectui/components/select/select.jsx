import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t();
function i({
  options: e,
  value: t,
  defaultValue: i = null,
  onChange: u,
  placeholder: d = `Choose…`,
  label: f,
  hint: p,
  error: m,
  optional: h = !1,
  size: g = `md`,
  disabled: _ = !1,
  name: v,
  required: ee,
  id: te,
  className: ne,
  "aria-label": y,
  ref: b,
}) {
  let x = (0, n.useId)(),
    S = te ?? `${x}-trigger`,
    C = `${x}-list`,
    w = `${x}-label`,
    T = `${x}-message`,
    E = (e) => `${x}-option-${e}`,
    [D, O] = (0, n.useState)(i),
    k = t === void 0 ? D : t,
    A = e.find((e) => e.value === k) ?? null,
    [j, M] = (0, n.useState)(!1),
    [N, P] = (0, n.useState)(-1),
    [F, I] = (0, n.useState)(null),
    [L, R] = (0, n.useState)(null),
    z = (0, n.useRef)(null),
    B = (0, n.useRef)(null),
    V = (0, n.useRef)({ text: ``, at: 0 }),
    H = !!m,
    U = o(m) ? m : o(p) ? p : null,
    W = a.includes(g) ? g : `md`,
    G = (t) => t >= 0 && t < e.length && !e[t].disabled,
    K = () => e.findIndex((e) => !e.disabled),
    q = () => {
      for (let t = e.length - 1; t >= 0; t--) if (!e[t].disabled) return t;
      return -1;
    },
    J = (t, n) => {
      for (let r = t + n; r >= 0 && r < e.length; r += n)
        if (!e[r].disabled) return r;
      return t;
    },
    Y = (t) => {
      if (_ || !e.length) return;
      let n = e.findIndex((e) => e.value === k);
      (P(t ?? (G(n) ? n : K())), M(!0));
    },
    X = (e = !0) => {
      (M(!1), R(null), I(null), e && z.current?.focus({ preventScroll: !0 }));
    },
    Z = (n) => {
      if (!G(n)) return;
      let r = e[n];
      (t === void 0 && O(r.value), r.value !== k && u?.(r.value, r), X());
    },
    Q = () => {
      let e = z.current;
      if (!e) return;
      let t = e.getBoundingClientRect(),
        n = window.innerHeight - t.bottom - 4 - 8,
        r = t.top - 4 - 8,
        i = Math.min(B.current?.scrollHeight ?? 280, 288),
        a = n < Math.min(i, 160) && r > n,
        o = Math.max(t.width, 180),
        s = Math.min(Math.max(8, t.left), window.innerWidth - o - 8);
      I({
        top: a ? t.top - 4 : t.bottom + 4,
        left: s,
        width: o,
        maxHeight: Math.max(120, Math.min(288, a ? r : n)),
        up: a,
      });
    };
  ((0, n.useLayoutEffect)(() => {
    if (!j) return;
    let e = B.current;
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
  }, [j]),
    (0, n.useEffect)(() => {
      if (!j) return;
      let e = (e) => {
        let t = e.target;
        z.current?.contains(t) || B.current?.contains(t) || X(!1);
      };
      return (
        document.addEventListener(`pointerdown`, e, !0),
        () => document.removeEventListener(`pointerdown`, e, !0)
      );
    }, [j]),
    (0, n.useLayoutEffect)(() => {
      if (!j || N < 0) return;
      let e = B.current?.querySelector(`[data-index="${N}"]`);
      e &&
        (R({ top: e.offsetTop, height: e.offsetHeight }),
        e.scrollIntoView({ block: `nearest` }));
    }, [N, j, F]));
  let $ = (t) => {
    let n = Date.now();
    ((V.current.text = n - V.current.at > 700 ? t : V.current.text + t),
      (V.current.at = n));
    let r = V.current.text.toLowerCase(),
      i = j ? N : e.findIndex((e) => e.value === k),
      a = [...e.keys()]
        .map((t) => (t + i + +(r.length === 1) + e.length) % e.length)
        .find((t) => G(t) && e[t].label.toLowerCase().startsWith(r));
    a !== void 0 && (j ? P(a) : Z(a));
  };
  return (0, r.jsxs)(`div`, {
    className: [`ui-sel`, ne].filter(Boolean).join(` `),
    "data-size": W,
    "data-open": j || void 0,
    "data-invalid": H || void 0,
    "data-disabled": _ || void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-select`,
        precedence: `default`,
        children: l,
      }),
      f != null &&
        (0, r.jsxs)(`div`, {
          className: `ui-sel__head`,
          children: [
            (0, r.jsx)(`label`, {
              className: `ui-sel__label`,
              id: w,
              htmlFor: S,
              children: f,
            }),
            h &&
              (0, r.jsx)(`span`, {
                className: `ui-sel__optional`,
                children: `Optional`,
              }),
          ],
        }),
      (0, r.jsxs)(`button`, {
        ref: (e) => {
          ((z.current = e),
            typeof b == `function` ? b(e) : b && (b.current = e));
        },
        id: S,
        type: `button`,
        className: `ui-sel__trigger`,
        role: `combobox`,
        "aria-haspopup": `listbox`,
        "aria-expanded": j,
        "aria-controls": C,
        "aria-activedescendant": j && N >= 0 ? E(N) : void 0,
        "aria-label": y,
        "aria-labelledby": y || f == null ? void 0 : `${w} ${S}`,
        "aria-describedby": U ? T : void 0,
        "aria-invalid": H || void 0,
        "aria-required": ee || void 0,
        disabled: _,
        onClick: () => (j ? X() : Y()),
        onKeyDown: (e) => {
          if (!_) {
            if (!j) {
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
                (e.preventDefault(), P((e) => J(e, 1)));
                break;
              case `ArrowUp`:
                (e.preventDefault(), P((e) => J(e, -1)));
                break;
              case `Home`:
              case `PageUp`:
                (e.preventDefault(), P(K()));
                break;
              case `End`:
              case `PageDown`:
                (e.preventDefault(), P(q()));
                break;
              case `Enter`:
              case ` `:
                (e.preventDefault(),
                  e.key === ` ` && Date.now() - V.current.at < 700
                    ? $(` `)
                    : Z(N));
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
          A?.icon &&
            (0, r.jsx)(`span`, {
              className: `ui-sel__icon`,
              "aria-hidden": `true`,
              children: A.icon,
            }),
          (0, r.jsx)(`span`, {
            className: `ui-sel__value`,
            "data-empty": A ? void 0 : ``,
            title: A?.label,
            children: A ? A.label : d,
          }),
          (0, r.jsx)(`span`, {
            className: `ui-sel__chevron`,
            "aria-hidden": `true`,
            children: (0, r.jsx)(s, {}),
          }),
        ],
      }),
      v && (0, r.jsx)(`input`, { type: `hidden`, name: v, value: k ?? `` }),
      j &&
        (0, r.jsxs)(`div`, {
          ref: B,
          id: C,
          className: `ui-sel__list`,
          role: `listbox`,
          "aria-labelledby": f == null ? void 0 : w,
          "aria-label": f == null ? (y ?? d) : void 0,
          popover: `manual`,
          "data-up": F?.up || void 0,
          style: F
            ? {
                top: F.up ? void 0 : F.top,
                bottom: F.up ? window.innerHeight - F.top : void 0,
                left: F.left,
                width: F.width,
                maxHeight: F.maxHeight,
              }
            : void 0,
          onPointerLeave: () => P(-1),
          children: [
            L &&
              (0, r.jsx)(`span`, {
                className: `ui-sel__glow`,
                "aria-hidden": `true`,
                style: {
                  transform: `translateY(${L.top}px)`,
                  height: L.height,
                },
              }),
            e.map((e, t) =>
              (0, r.jsxs)(
                `div`,
                {
                  id: E(t),
                  className: `ui-sel__option`,
                  role: `option`,
                  "data-index": t,
                  "aria-selected": e.value === k,
                  "aria-disabled": e.disabled || void 0,
                  "data-active": t === N || void 0,
                  onPointerMove: () => e.disabled || t === N || P(t),
                  onPointerDown: (e) => e.preventDefault(),
                  onClick: () => Z(t),
                  children: [
                    e.icon &&
                      (0, r.jsx)(`span`, {
                        className: `ui-sel__icon`,
                        "aria-hidden": `true`,
                        children: e.icon,
                      }),
                    (0, r.jsxs)(`span`, {
                      className: `ui-sel__text`,
                      children: [
                        (0, r.jsx)(`span`, {
                          className: `ui-sel__option-label`,
                          children: e.label,
                        }),
                        e.description &&
                          (0, r.jsx)(`span`, {
                            className: `ui-sel__option-hint`,
                            children: e.description,
                          }),
                      ],
                    }),
                    (0, r.jsx)(`span`, {
                      className: `ui-sel__check`,
                      "aria-hidden": `true`,
                      children: e.value === k && (0, r.jsx)(c, {}),
                    }),
                  ],
                },
                e.value,
              ),
            ),
          ],
        }),
      U &&
        (0, r.jsx)(
          `p`,
          {
            className: `ui-sel__message`,
            id: T,
            "aria-live": o(m) ? `polite` : void 0,
            children: U,
          },
          o(m) ? `error` : `hint`,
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
function c() {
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
      className: `ui-sel__tick`,
      d: `M5 12.5 9.5 17 19 7`,
      pathLength: 1,
    }),
  });
}
var l = `/* CSS extracted to .css */`,
  u = (e) =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.6`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      children: (0, r.jsx)(`path`, { d: e }),
    }),
  d = [
    {
      value: `design`,
      label: `Design`,
      icon: u(`M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4`),
    },
    {
      value: `engineering`,
      label: `Engineering`,
      icon: u(`m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14`),
    },
    {
      value: `product`,
      label: `Product`,
      icon: u(`M4 19V9M10 19V5M16 19v-7M21 19H3`),
    },
    {
      value: `founder`,
      label: `Founder`,
      icon: u(
        `M12 3c3 2 5 5.5 5 9.5L15 15H9l-2-2.5C7 8.5 9 5 12 3ZM9 15l-2 4 3-1M15 15l2 4-3-1M12 9.5v.01`,
      ),
    },
    {
      value: `other`,
      label: `Something else`,
      icon: u(`M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 3.6-6 8-6s8 2 8 6`),
    },
  ],
  f = [
    {
      value: `auto`,
      label: `Auto`,
      description: `Picks the model for each message`,
    },
    {
      value: `opus`,
      label: `Claude Opus 5.5`,
      description: `Best for hard, long questions`,
    },
    {
      value: `sonnet`,
      label: `Claude Sonnet 5.5`,
      description: `Fast and strong for most work`,
    },
    {
      value: `haiku`,
      label: `Claude Haiku 5.5`,
      description: `Quickest, for short answers`,
    },
    {
      value: `custom`,
      label: `Your own model`,
      description: `Add an endpoint in Models first`,
      disabled: !0,
    },
  ],
  p = [
    `Pacific Time – Los Angeles`,
    `Mountain Time – Denver`,
    `Central Time – Chicago`,
    `Eastern Time – New York`,
    `Brasília Time – São Paulo`,
    `Greenwich Time – London`,
    `Central European Time – Berlin`,
    `Central European Time – Warsaw`,
    `Eastern European Time – Athens`,
    `Gulf Time – Dubai`,
    `India Time – Mumbai`,
    `China Time – Shanghai`,
    `Japan Time – Tokyo`,
    `Australian Eastern Time – Sydney`,
  ].map((e) => ({ value: e, label: e }));
function m() {
  let [e, t] = (0, n.useState)(`design`),
    [a, o] = (0, n.useState)(`auto`),
    [s, c] = (0, n.useState)(null);
  return (0, r.jsx)(`div`, {
    className: `sel-demo`,
    children: (0, r.jsx)(`div`, {
      className: `sel-demo__tray`,
      children: (0, r.jsxs)(`form`, {
        className: `sel-demo__card`,
        onSubmit: (e) => e.preventDefault(),
        children: [
          (0, r.jsx)(i, {
            label: `Role`,
            options: d,
            value: e,
            onChange: t,
            hint: `Helps tailor suggestions to your work.`,
          }),
          (0, r.jsx)(i, {
            label: `Default model`,
            options: f,
            value: a,
            onChange: o,
          }),
          (0, r.jsx)(i, {
            label: `Time zone`,
            options: p,
            value: s,
            onChange: c,
            placeholder: `Choose a time zone`,
            error: s ? void 0 : `Pick one, so reminders arrive on time.`,
          }),
        ],
      }),
    }),
  });
}
export { m as default };

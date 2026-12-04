import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t();
function i({
  label: e,
  hint: t,
  error: i,
  prefix: f,
  suffix: p,
  size: m = `md`,
  optional: h = !1,
  clearable: g = !1,
  copyable: _ = !1,
  counter: v = !1,
  onClear: y,
  onKeyDown: b,
  className: x,
  inputClassName: S,
  id: C,
  type: w = `text`,
  value: T,
  defaultValue: E,
  onChange: D,
  disabled: O,
  readOnly: k,
  maxLength: A,
  ref: j,
  "aria-describedby": M,
  ...N
}) {
  let P = (0, n.useId)(),
    F = C ?? `${P}-input`,
    I = `${P}-message`,
    L = `${P}-count`,
    R = (0, n.useRef)(null),
    [z, B] = (0, n.useState)(String(E ?? ``)),
    V = T == null ? z : String(T),
    H = w === `password`,
    [U, W] = (0, n.useState)(!1),
    [G, K] = (0, n.useState)(!1),
    q = (0, n.useRef)(0);
  (0, n.useEffect)(() => () => window.clearTimeout(q.current), []);
  let J = !!i || N[`aria-invalid`] === !0 || N[`aria-invalid`] === `true`,
    Y = o(i) ? i : o(t) ? t : null,
    X = v && typeof A == `number`,
    Z =
      e == null &&
      !N[`aria-label`] &&
      !N[`aria-labelledby`] &&
      typeof N.placeholder == `string`
        ? N.placeholder
        : void 0;
  (0, n.useEffect)(() => {
    let e = R.current?.form;
    if (!e || T !== void 0) return;
    let t = () => window.setTimeout(() => B(R.current?.value ?? ``));
    return (
      e.addEventListener(`reset`, t),
      () => e.removeEventListener(`reset`, t)
    );
  }, [T]);
  let Q = g && !O && !k && V.length > 0,
    te = a.includes(m) ? m : `md`,
    $ = () => {
      let e = R.current;
      e &&
        (Object.getOwnPropertyDescriptor(
          HTMLInputElement.prototype,
          `value`,
        )?.set?.call(e, ``),
        e.dispatchEvent(new Event(`input`, { bubbles: !0 })),
        e.focus(),
        y?.());
    },
    ne = async () => {
      try {
        await navigator.clipboard.writeText(V);
      } catch {
        R.current?.select();
        return;
      }
      (K(!0),
        window.clearTimeout(q.current),
        (q.current = window.setTimeout(() => K(!1), 1600)));
    };
  return (0, r.jsxs)(`div`, {
    className: [`ui-tfc`, x].filter(Boolean).join(` `),
    "data-size": te,
    "data-invalid": J || void 0,
    "data-disabled": O || void 0,
    "data-readonly": k || void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-text-field-clean`,
        precedence: `default`,
        children: d,
      }),
      e != null &&
        (0, r.jsxs)(`div`, {
          className: `ui-tfc__head`,
          children: [
            (0, r.jsx)(`label`, {
              className: `ui-tfc__label`,
              htmlFor: F,
              children: e,
            }),
            h &&
              (0, r.jsx)(`span`, {
                className: `ui-tfc__optional`,
                children: `Optional`,
              }),
          ],
        }),
      (0, r.jsxs)(`div`, {
        className: `ui-tfc__box`,
        onPointerDown: (e) => {
          e.target === R.current ||
            e.target.closest(`button`) ||
            (e.preventDefault(), R.current?.focus());
        },
        children: [
          f != null &&
            (0, r.jsx)(`span`, {
              className: `ui-tfc__affix`,
              "data-side": `start`,
              children:
                typeof f == `string`
                  ? (0, r.jsx)(`span`, {
                      className: `ui-tfc__affix-text`,
                      children: f,
                    })
                  : f,
            }),
          (0, r.jsx)(`input`, {
            ...N,
            ref: (e) => {
              ((R.current = e),
                typeof j == `function` ? j(e) : j && (j.current = e));
            },
            id: F,
            className: [`ui-tfc__input`, S].filter(Boolean).join(` `),
            type: H && U ? `text` : w,
            value: T,
            defaultValue: E,
            disabled: O,
            readOnly: k,
            maxLength: A,
            "aria-label": N[`aria-label`] ?? Z,
            "aria-invalid": J || void 0,
            "aria-describedby":
              [M, Y ? I : null, X ? L : null].filter(Boolean).join(` `) ||
              void 0,
            dir: N.dir ?? `auto`,
            "data-revealed": H ? (U ? `true` : `false`) : void 0,
            onKeyDown: (e) => {
              (e.key === `Escape` && Q && (e.preventDefault(), $()), b?.(e));
            },
            onChange: (e) => {
              (T === void 0 && B(e.target.value), D?.(e));
            },
          }),
          p != null &&
            (0, r.jsx)(`span`, {
              className: `ui-tfc__affix`,
              "data-side": `end`,
              children: p,
            }),
          Q &&
            (0, r.jsx)(`button`, {
              type: `button`,
              className: `ui-tfc__action`,
              "aria-label": `Clear`,
              tabIndex: -1,
              onClick: $,
              children: (0, r.jsx)(ee, {}),
            }),
          H &&
            !O &&
            (0, r.jsx)(`button`, {
              type: `button`,
              className: `ui-tfc__action`,
              "aria-label": U ? `Hide password` : `Show password`,
              "aria-pressed": U,
              onClick: () => W((e) => !e),
              children: (0, r.jsx)(
                `span`,
                {
                  className: `ui-tfc__swap`,
                  children: U ? (0, r.jsx)(c, {}) : (0, r.jsx)(s, {}),
                },
                U ? `hide` : `show`,
              ),
            }),
          _ &&
            (0, r.jsx)(`button`, {
              type: `button`,
              className: `ui-tfc__action`,
              "data-copied": G || void 0,
              "aria-label": G ? `Copied` : `Copy`,
              onClick: ne,
              disabled: O || !V,
              children: (0, r.jsx)(
                `span`,
                {
                  className: `ui-tfc__swap`,
                  children: G ? (0, r.jsx)(u, {}) : (0, r.jsx)(l, {}),
                },
                G ? `done` : `copy`,
              ),
            }),
          _ &&
            (0, r.jsx)(`span`, {
              className: `ui-tfc__sr`,
              role: `status`,
              children: G ? `Copied` : ``,
            }),
        ],
      }),
      (Y || X) &&
        (0, r.jsxs)(`div`, {
          className: `ui-tfc__foot`,
          children: [
            (0, r.jsx)(
              `p`,
              {
                className: `ui-tfc__message`,
                id: I,
                dir: `auto`,
                "aria-live": o(i) ? `polite` : void 0,
                children: Y,
              },
              o(i) ? `error` : `hint`,
            ),
            X &&
              (0, r.jsxs)(`span`, {
                className: `ui-tfc__count`,
                id: L,
                "data-full": V.length === A || void 0,
                "data-over": V.length > A || void 0,
                children: [V.length, `/`, A],
              }),
          ],
        }),
    ],
  });
}
var a = [`sm`, `md`, `lg`],
  o = (e) => e != null && typeof e != `boolean` && e !== ``;
function ee() {
  return (0, r.jsx)(`svg`, {
    viewBox: `0 0 24 24`,
    width: `16`,
    height: `16`,
    fill: `currentColor`,
    "aria-hidden": `true`,
    children: (0, r.jsx)(`path`, {
      d: `M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z`,
    }),
  });
}
function s() {
  return (0, r.jsxs)(`svg`, {
    viewBox: `0 0 24 24`,
    width: `16`,
    height: `16`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: `1.6`,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": `true`,
    children: [
      (0, r.jsx)(`path`, {
        d: `M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z`,
      }),
      (0, r.jsx)(`path`, { d: `M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z` }),
    ],
  });
}
function c() {
  return (0, r.jsxs)(`svg`, {
    viewBox: `0 0 24 24`,
    width: `16`,
    height: `16`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: `1.6`,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": `true`,
    children: [
      (0, r.jsx)(`path`, {
        d: `M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746`,
      }),
      (0, r.jsx)(`path`, {
        d: `M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18`,
      }),
    ],
  });
}
function l() {
  return (0, r.jsxs)(`svg`, {
    viewBox: `0 0 24 24`,
    width: `16`,
    height: `16`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: `1.6`,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": `true`,
    children: [
      (0, r.jsx)(`path`, {
        d: `M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z`,
      }),
      (0, r.jsx)(`path`, {
        d: `M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908`,
      }),
    ],
  });
}
function u() {
  return (0, r.jsx)(`svg`, {
    viewBox: `0 0 24 24`,
    width: `16`,
    height: `16`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: `1.8`,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": `true`,
    children: (0, r.jsx)(`path`, {
      className: `ui-tfc__check`,
      d: `M5 12.5 9.5 17 19 7`,
      pathLength: 1,
    }),
  });
}
var d = `/* CSS extracted to .css */`;
export { i as t };

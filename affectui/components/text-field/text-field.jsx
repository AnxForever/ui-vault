import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t();
function i({
  label: e,
  hint: t,
  error: i,
  prefix: p,
  suffix: m,
  size: h = `md`,
  optional: g = !1,
  clearable: _ = !1,
  copyable: v = !1,
  counter: y = !1,
  onClear: b,
  onKeyDown: x,
  className: S,
  inputClassName: C,
  id: w,
  type: T = `text`,
  value: E,
  defaultValue: D,
  onChange: O,
  disabled: k,
  readOnly: A,
  maxLength: j,
  ref: M,
  "aria-describedby": N,
  ...P
}) {
  let F = (0, n.useId)(),
    I = w ?? `${F}-input`,
    L = `${F}-message`,
    R = `${F}-count`,
    z = (0, n.useRef)(null),
    [B, V] = (0, n.useState)(String(D ?? ``)),
    H = E == null ? B : String(E),
    U = T === `password`,
    [W, G] = (0, n.useState)(!1),
    [K, q] = (0, n.useState)(!1),
    J = (0, n.useRef)(0);
  (0, n.useEffect)(() => () => window.clearTimeout(J.current), []);
  let Y = !!i || P[`aria-invalid`] === !0 || P[`aria-invalid`] === `true`,
    X = o(i) ? i : o(t) ? t : null,
    Z = y && typeof j == `number`,
    ee =
      e == null &&
      !P[`aria-label`] &&
      !P[`aria-labelledby`] &&
      typeof P.placeholder == `string`
        ? P.placeholder
        : void 0;
  (0, n.useEffect)(() => {
    let e = z.current?.form;
    if (!e || E !== void 0) return;
    let t = () => window.setTimeout(() => V(z.current?.value ?? ``));
    return (
      e.addEventListener(`reset`, t),
      () => e.removeEventListener(`reset`, t)
    );
  }, [E]);
  let Q = _ && !k && !A && H.length > 0,
    te = a.includes(h) ? h : `md`,
    $ = () => {
      let e = z.current;
      e &&
        (Object.getOwnPropertyDescriptor(
          HTMLInputElement.prototype,
          `value`,
        )?.set?.call(e, ``),
        e.dispatchEvent(new Event(`input`, { bubbles: !0 })),
        e.focus(),
        b?.());
    },
    ne = async () => {
      try {
        await navigator.clipboard.writeText(H);
      } catch {
        z.current?.select();
        return;
      }
      (q(!0),
        window.clearTimeout(J.current),
        (J.current = window.setTimeout(() => q(!1), 1600)));
    };
  return (0, r.jsxs)(`div`, {
    className: [`ui-tf`, S].filter(Boolean).join(` `),
    "data-size": te,
    "data-invalid": Y || void 0,
    "data-disabled": k || void 0,
    "data-readonly": A || void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-text-field`,
        precedence: `default`,
        children: f,
      }),
      e != null &&
        (0, r.jsxs)(`div`, {
          className: `ui-tf__head`,
          children: [
            (0, r.jsx)(`label`, {
              className: `ui-tf__label`,
              htmlFor: I,
              children: e,
            }),
            g &&
              (0, r.jsx)(`span`, {
                className: `ui-tf__optional`,
                children: `Optional`,
              }),
          ],
        }),
      (0, r.jsxs)(`div`, {
        className: `ui-tf__box`,
        onPointerDown: (e) => {
          e.target === z.current ||
            e.target.closest(`button`) ||
            (e.preventDefault(), z.current?.focus());
        },
        children: [
          p != null &&
            (0, r.jsx)(`span`, {
              className: `ui-tf__affix`,
              "data-side": `start`,
              children:
                typeof p == `string`
                  ? (0, r.jsx)(`span`, {
                      className: `ui-tf__affix-text`,
                      children: p,
                    })
                  : p,
            }),
          (0, r.jsx)(`input`, {
            ...P,
            ref: (e) => {
              ((z.current = e),
                typeof M == `function` ? M(e) : M && (M.current = e));
            },
            id: I,
            className: [`ui-tf__input`, C].filter(Boolean).join(` `),
            type: U && W ? `text` : T,
            value: E,
            defaultValue: D,
            disabled: k,
            readOnly: A,
            maxLength: j,
            "aria-label": P[`aria-label`] ?? ee,
            "aria-invalid": Y || void 0,
            "aria-describedby":
              [N, X ? L : null, Z ? R : null].filter(Boolean).join(` `) ||
              void 0,
            dir: P.dir ?? `auto`,
            "data-revealed": U ? (W ? `true` : `false`) : void 0,
            onKeyDown: (e) => {
              (e.key === `Escape` && Q && (e.preventDefault(), $()), x?.(e));
            },
            onChange: (e) => {
              (E === void 0 && V(e.target.value), O?.(e));
            },
          }),
          m != null &&
            (0, r.jsx)(`span`, {
              className: `ui-tf__affix`,
              "data-side": `end`,
              children: m,
            }),
          Q &&
            (0, r.jsx)(`button`, {
              type: `button`,
              className: `ui-tf__action`,
              "aria-label": `Clear`,
              tabIndex: -1,
              onClick: $,
              children: (0, r.jsx)(s, {}),
            }),
          U &&
            !k &&
            (0, r.jsx)(`button`, {
              type: `button`,
              className: `ui-tf__action`,
              "aria-label": W ? `Hide password` : `Show password`,
              "aria-pressed": W,
              onClick: () => G((e) => !e),
              children: (0, r.jsx)(
                `span`,
                {
                  className: `ui-tf__swap`,
                  children: W ? (0, r.jsx)(l, {}) : (0, r.jsx)(c, {}),
                },
                W ? `hide` : `show`,
              ),
            }),
          v &&
            (0, r.jsx)(`button`, {
              type: `button`,
              className: `ui-tf__action`,
              "data-copied": K || void 0,
              "aria-label": K ? `Copied` : `Copy`,
              onClick: ne,
              disabled: k || !H,
              children: (0, r.jsx)(
                `span`,
                {
                  className: `ui-tf__swap`,
                  children: K ? (0, r.jsx)(d, {}) : (0, r.jsx)(u, {}),
                },
                K ? `done` : `copy`,
              ),
            }),
          v &&
            (0, r.jsx)(`span`, {
              className: `ui-tf__sr`,
              role: `status`,
              children: K ? `Copied` : ``,
            }),
        ],
      }),
      (X || Z) &&
        (0, r.jsxs)(`div`, {
          className: `ui-tf__foot`,
          children: [
            (0, r.jsx)(
              `p`,
              {
                className: `ui-tf__message`,
                id: L,
                dir: `auto`,
                "aria-live": o(i) ? `polite` : void 0,
                children: X,
              },
              o(i) ? `error` : `hint`,
            ),
            Z &&
              (0, r.jsxs)(`span`, {
                className: `ui-tf__count`,
                id: R,
                "data-full": H.length === j || void 0,
                "data-over": H.length > j || void 0,
                children: [H.length, `/`, j],
              }),
          ],
        }),
    ],
  });
}
var a = [`sm`, `md`, `lg`],
  o = (e) => e != null && typeof e != `boolean` && e !== ``;
function s() {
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
        d: `M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z`,
      }),
      (0, r.jsx)(`path`, { d: `M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z` }),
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
        d: `M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746`,
      }),
      (0, r.jsx)(`path`, {
        d: `M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18`,
      }),
    ],
  });
}
function u() {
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
function d() {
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
      className: `ui-tf__check`,
      d: `M5 12.5 9.5 17 19 7`,
      pathLength: 1,
    }),
  });
}
var f = `/* CSS extracted to .css */`,
  p = /^[a-z0-9-]*$/,
  m = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function h() {
  let [e, t] = (0, n.useState)(`Maya Labs`),
    [a, o] = (0, n.useState)(`maya-labs`),
    [s, c] = (0, n.useState)(`maya@acme`),
    [l, u] = (0, n.useState)(`orbit-lantern-42`);
  return (0, r.jsx)(`div`, {
    className: `tf-demo`,
    children: (0, r.jsx)(`div`, {
      className: `tf-demo__tray`,
      children: (0, r.jsxs)(`form`, {
        className: `tf-demo__card`,
        onSubmit: (e) => e.preventDefault(),
        noValidate: !0,
        children: [
          (0, r.jsx)(i, {
            label: `Workspace name`,
            value: e,
            onChange: (e) => t(e.target.value),
            maxLength: 32,
            counter: !0,
            clearable: !0,
          }),
          (0, r.jsx)(i, {
            label: `Workspace URL`,
            prefix: `acme.app/`,
            value: a,
            onChange: (e) => o(e.target.value),
            spellCheck: !1,
            autoCapitalize: `none`,
            hint: `Lowercase letters, numbers and dashes.`,
            error: p.test(a)
              ? void 0
              : `Only lowercase letters, numbers and dashes.`,
          }),
          (0, r.jsx)(i, {
            label: `Billing email`,
            type: `email`,
            value: s,
            onChange: (e) => c(e.target.value),
            optional: !0,
            error:
              s && !m.test(s)
                ? `Enter a full email, like maya@acme.com`
                : void 0,
            hint: `Invoices go here.`,
          }),
          (0, r.jsx)(i, {
            label: `Password`,
            type: `password`,
            value: l,
            onChange: (e) => u(e.target.value),
            autoComplete: `new-password`,
          }),
          (0, r.jsx)(i, {
            label: `API key`,
            value: `aui_demo_4f9a2c71e8b3`,
            readOnly: !0,
            copyable: !0,
            inputClassName: `tf-demo__mono`,
          }),
        ],
      }),
    }),
  });
}
export { h as default };

import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t();
function i({
  label: e,
  description: t,
  placement: i = `start`,
  size: o = `md`,
  className: s,
  id: c,
  disabled: l,
  ref: u,
  "aria-describedby": d,
  ...f
}) {
  let p = (0, n.useId)(),
    m = c ?? `${p}-input`,
    h = `${p}-desc`;
  return (0, r.jsxs)(`div`, {
    className: [`ui-swc`, s].filter(Boolean).join(` `),
    "data-placement": i === `end` ? `end` : `start`,
    "data-size": o === `sm` ? `sm` : `md`,
    "data-disabled": l || void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-switch-clean`,
        precedence: `default`,
        children: a,
      }),
      (0, r.jsxs)(`label`, {
        className: `ui-swc__row`,
        htmlFor: m,
        children: [
          (0, r.jsxs)(`span`, {
            className: `ui-swc__control`,
            children: [
              (0, r.jsx)(`input`, {
                ...f,
                ref: u,
                id: m,
                type: `checkbox`,
                role: `switch`,
                className: `ui-swc__input`,
                disabled: l,
                "aria-describedby":
                  [d, t ? h : null].filter(Boolean).join(` `) || void 0,
              }),
              (0, r.jsx)(`span`, {
                className: `ui-swc__track`,
                "aria-hidden": `true`,
                children: (0, r.jsx)(`span`, { className: `ui-swc__thumb` }),
              }),
            ],
          }),
          (e != null || t != null) &&
            (0, r.jsxs)(`span`, {
              className: `ui-swc__text`,
              children: [
                e != null &&
                  (0, r.jsx)(`span`, {
                    className: `ui-swc__label`,
                    children: e,
                  }),
                t != null &&
                  (0, r.jsx)(`span`, {
                    className: `ui-swc__desc`,
                    id: h,
                    children: t,
                  }),
              ],
            }),
        ],
      }),
    ],
  });
}
var a = `/* CSS extracted to .css */`;
export { i as t };

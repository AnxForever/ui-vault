import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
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
    className: [`ui-sw`, s].filter(Boolean).join(` `),
    "data-placement": i === `end` ? `end` : `start`,
    "data-size": o === `sm` ? `sm` : `md`,
    "data-disabled": l || void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-switch`,
        precedence: `default`,
        children: a,
      }),
      (0, r.jsxs)(`label`, {
        className: `ui-sw__row`,
        htmlFor: m,
        children: [
          (0, r.jsxs)(`span`, {
            className: `ui-sw__control`,
            children: [
              (0, r.jsx)(`input`, {
                ...f,
                ref: u,
                id: m,
                type: `checkbox`,
                role: `switch`,
                className: `ui-sw__input`,
                disabled: l,
                "aria-describedby":
                  [d, t ? h : null].filter(Boolean).join(` `) || void 0,
              }),
              (0, r.jsx)(`span`, {
                className: `ui-sw__track`,
                "aria-hidden": `true`,
                children: (0, r.jsx)(`span`, { className: `ui-sw__thumb` }),
              }),
            ],
          }),
          (e != null || t != null) &&
            (0, r.jsxs)(`span`, {
              className: `ui-sw__text`,
              children: [
                e != null &&
                  (0, r.jsx)(`span`, {
                    className: `ui-sw__label`,
                    children: e,
                  }),
                t != null &&
                  (0, r.jsx)(`span`, {
                    className: `ui-sw__desc`,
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
function o() {
  let [e, t] = (0, n.useState)(!0),
    [a, o] = (0, n.useState)(!1),
    [s, c] = (0, n.useState)(!0),
    [l, u] = (0, n.useState)(!1);
  return (0, r.jsx)(`div`, {
    className: `sw-demo`,
    children: (0, r.jsxs)(`div`, {
      className: `sw-democ sw-demo--classic`,
      children: [
        (0, r.jsxs)(`div`, {
          className: `sw-democ__rows`,
          children: [
            (0, r.jsx)(i, {
              placement: `end`,
              label: `Daily digest`,
              description: `Approvals waiting, runs that finished or failed`,
              checked: e,
              onChange: (e) => t(e.target.checked),
            }),
            (0, r.jsx)(i, {
              placement: `end`,
              label: `Weekly usage report`,
              description: `Credits spent and the busiest agents, every Monday`,
              checked: a,
              onChange: (e) => o(e.target.checked),
            }),
            (0, r.jsx)(i, {
              placement: `end`,
              label: `Hold pushes at night`,
              description: `Mobile pushes wait until morning`,
              checked: s,
              onChange: (e) => c(e.target.checked),
            }),
            (0, r.jsx)(i, {
              placement: `end`,
              label: `Sound on new messages`,
              description: `Needs the desktop app`,
              disabled: !0,
            }),
          ],
        }),
        (0, r.jsx)(i, {
          size: `sm`,
          label: `Compact rows`,
          checked: l,
          onChange: (e) => u(e.target.checked),
        }),
      ],
    }),
  });
}
export { o as default };

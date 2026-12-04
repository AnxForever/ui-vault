import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t();
function i({
  label: e,
  description: t,
  indeterminate: i = !1,
  error: o,
  variant: s = `plain`,
  className: c,
  id: l,
  disabled: u,
  ref: d,
  "aria-describedby": f,
  ...p
}) {
  let m = (0, n.useId)(),
    h = l ?? `${m}-input`,
    g = `${m}-desc`,
    _ = `${m}-error`,
    v = (0, n.useRef)(null),
    y = o != null && typeof o != `boolean` && o !== ``;
  return (
    (0, n.useEffect)(() => {
      v.current && (v.current.indeterminate = i);
    }, [i]),
    (0, r.jsxs)(`div`, {
      className: [`ui-chk`, c].filter(Boolean).join(` `),
      "data-variant": s === `card` ? `card` : `plain`,
      "data-invalid": o ? !0 : void 0,
      "data-disabled": u || void 0,
      children: [
        (0, r.jsx)(`style`, {
          href: `ui-checkbox`,
          precedence: `default`,
          children: a,
        }),
        (0, r.jsxs)(`label`, {
          className: `ui-chk__row`,
          htmlFor: h,
          children: [
            (0, r.jsxs)(`span`, {
              className: `ui-chk__control`,
              children: [
                (0, r.jsx)(`input`, {
                  ...p,
                  ref: (e) => {
                    ((v.current = e),
                      e && (e.indeterminate = i),
                      typeof d == `function` ? d(e) : d && (d.current = e));
                  },
                  id: h,
                  type: `checkbox`,
                  className: `ui-chk__input`,
                  disabled: u,
                  "aria-invalid": o ? !0 : void 0,
                  "aria-describedby":
                    [f, t ? g : null, y ? _ : null].filter(Boolean).join(` `) ||
                    void 0,
                  "data-indeterminate": i || void 0,
                }),
                (0, r.jsx)(`span`, {
                  className: `ui-chk__box`,
                  "aria-hidden": `true`,
                  children: (0, r.jsxs)(`svg`, {
                    className: `ui-chk__mark`,
                    viewBox: `0 0 16 16`,
                    width: `16`,
                    height: `16`,
                    children: [
                      (0, r.jsx)(`path`, {
                        className: `ui-chk__tick`,
                        d: `M4 8.5 6.75 11.25 12 5`,
                        pathLength: 1,
                      }),
                      (0, r.jsx)(`path`, {
                        className: `ui-chk__dash`,
                        d: `M4.5 8h7`,
                        pathLength: 1,
                      }),
                    ],
                  }),
                }),
              ],
            }),
            (e != null || t != null) &&
              (0, r.jsxs)(`span`, {
                className: `ui-chk__text`,
                children: [
                  e != null &&
                    (0, r.jsx)(`span`, {
                      className: `ui-chk__label`,
                      children: e,
                    }),
                  t != null &&
                    (0, r.jsx)(`span`, {
                      className: `ui-chk__desc`,
                      id: g,
                      children: t,
                    }),
                ],
              }),
          ],
        }),
        y &&
          (0, r.jsx)(`p`, {
            className: `ui-chk__error`,
            id: _,
            "aria-live": `polite`,
            children: o,
          }),
      ],
    })
  );
}
var a = `/* CSS extracted to .css */`,
  o = [
    {
      id: `mentions`,
      label: `Mentions`,
      description: `Someone mentions you in a chat or a file`,
    },
    {
      id: `approvals`,
      label: `Approvals`,
      description: `An agent waits for your OK before it acts`,
    },
    { id: `summary`, label: `Weekly summary` },
  ];
function s() {
  let [e, t] = (0, n.useState)([`mentions`]),
    [a, s] = (0, n.useState)(!0),
    [c, l] = (0, n.useState)(!1),
    u = e.length === o.length;
  return (0, r.jsx)(`div`, {
    className: `chk-demo`,
    children: (0, r.jsx)(`div`, {
      className: `chk-demo__tray`,
      children: (0, r.jsxs)(`form`, {
        className: `chk-democ chk-demo__card`,
        onSubmit: (e) => e.preventDefault(),
        children: [
          (0, r.jsxs)(`fieldset`, {
            className: `chk-democ__group`,
            children: [
              (0, r.jsx)(`legend`, { children: `Email me about` }),
              (0, r.jsx)(i, {
                label: `Everything`,
                checked: u,
                indeterminate: e.length > 0 && !u,
                onChange: () => t(u ? [] : o.map((e) => e.id)),
              }),
              (0, r.jsx)(`div`, {
                className: `chk-democ__children`,
                children: o.map((n) =>
                  (0, r.jsx)(
                    i,
                    {
                      label: n.label,
                      description: n.description,
                      checked: e.includes(n.id),
                      onChange: (e) =>
                        t((t) =>
                          e.target.checked
                            ? [...t, n.id]
                            : t.filter((e) => e !== n.id),
                        ),
                    },
                    n.id,
                  ),
                ),
              }),
            ],
          }),
          (0, r.jsx)(i, {
            variant: `card`,
            label: `Keep a copy of every run`,
            description: `Inputs and outputs stay for 30 days, so you can replay a run.`,
            checked: a,
            onChange: (e) => s(e.target.checked),
          }),
          (0, r.jsx)(i, {
            label: `I agree to the terms of service`,
            checked: c,
            onChange: (e) => l(e.target.checked),
            error: c ? void 0 : `Agree to the terms to continue.`,
          }),
        ],
      }),
    }),
  });
}
export { s as default };

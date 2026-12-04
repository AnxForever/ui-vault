import { t as e } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var t = e();
function n({
  title: e = `What's changed`,
  period: n,
  icon: s,
  changes: c,
  className: l,
}) {
  return (0, t.jsxs)(t.Fragment, {
    children: [
      (0, t.jsx)(`style`, {
        href: `ui-change-summary`,
        precedence: `default`,
        children: o,
      }),
      (0, t.jsxs)(`section`, {
        className: [`ui-cs`, l].filter(Boolean).join(` `),
        "aria-label": e,
        children: [
          (0, t.jsxs)(`header`, {
            className: `ui-cs__head`,
            children: [
              (0, t.jsxs)(`span`, {
                className: `ui-cs__title`,
                children: [
                  (0, t.jsx)(`span`, {
                    className: `ui-cs__icon`,
                    children: s ?? (0, t.jsx)(r, {}),
                  }),
                  (0, t.jsx)(`span`, {
                    className: `ui-cs__title-text`,
                    dir: `auto`,
                    title: e,
                    children: e,
                  }),
                ],
              }),
              n &&
                (0, t.jsx)(`span`, {
                  className: `ui-cs__period`,
                  dir: `auto`,
                  title: n,
                  children: n,
                }),
            ],
          }),
          c.length > 0 &&
            (0, t.jsx)(`dl`, {
              className: `ui-cs__card`,
              children: c.map((e, n) => {
                let r =
                    e.tone === `good` || e.tone === `bad` ? e.tone : `neutral`,
                  o = e.direction ?? (r === `bad` ? `down` : `up`);
                return (0, t.jsxs)(
                  `div`,
                  {
                    className: `ui-cs__row`,
                    style: {
                      animationDelay: `${120 + Math.min(n, 12) * 70}ms`,
                    },
                    children: [
                      (0, t.jsx)(`dt`, {
                        className: `ui-cs__label`,
                        dir: `auto`,
                        title: e.label,
                        children: e.label,
                      }),
                      (0, t.jsxs)(`dd`, {
                        className: `ui-cs__change`,
                        children: [
                          (0, t.jsx)(`span`, {
                            className: `ui-cs__trend`,
                            "data-tone": r,
                            "aria-hidden": `true`,
                            children:
                              r === `neutral`
                                ? (0, t.jsx)(a, {})
                                : (0, t.jsx)(i, { down: o === `down` }),
                          }),
                          (0, t.jsx)(`span`, {
                            className: `ui-cs__text`,
                            dir: `auto`,
                            title: e.change,
                            children: e.change,
                          }),
                        ],
                      }),
                    ],
                  },
                  `${n}-${e.label}`,
                );
              }),
            }),
        ],
      }),
    ],
  });
}
var r = () =>
    (0, t.jsx)(`svg`, {
      viewBox: `0 0 16 16`,
      width: `16`,
      height: `16`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
      "aria-hidden": `true`,
      children: (0, t.jsx)(`path`, { d: `M2.5 4h4M2.5 8h8M6.5 12h7M9.5 4h1` }),
    }),
  i = ({ down: e }) =>
    (0, t.jsx)(`svg`, {
      viewBox: `0 0 12 12`,
      width: `12`,
      height: `12`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.6`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: e
        ? (0, t.jsx)(`path`, { d: `M6 2.5v7M3 6.5l3 3 3-3` })
        : (0, t.jsx)(`path`, { d: `M6 9.5v-7M3 5.5l3-3 3 3` }),
    }),
  a = () =>
    (0, t.jsx)(`svg`, {
      viewBox: `0 0 12 12`,
      width: `12`,
      height: `12`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.6`,
      strokeLinecap: `round`,
      "aria-hidden": `true`,
      children: (0, t.jsx)(`path`, { d: `M3 6h6` }),
    }),
  o = `/* CSS extracted to .css */`,
  s = [
    { label: `Active users`, change: `Up 6.1% to 18.2K`, tone: `good` },
    { label: `Activation`, change: `Climbed to 41%, up 3 pts`, tone: `good` },
    {
      label: `Churn`,
      change: `Down to 2.1% from 2.6%`,
      tone: `good`,
      direction: `down`,
    },
    {
      label: `Support tickets`,
      change: `Up 14% to 312`,
      tone: `bad`,
      direction: `up`,
    },
  ];
function c() {
  return (0, t.jsx)(`div`, {
    className: `change-demo`,
    children: (0, t.jsx)(n, { period: `This week`, changes: s }),
  });
}
export { c as default };

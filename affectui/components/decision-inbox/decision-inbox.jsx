import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t();
function i({ decisions: e, onDecide: t, className: i }) {
  let [c, l] = (0, n.useState)(() =>
      Object.fromEntries(e.map((e) => [e.id, { open: !e.collapsed }])),
    ),
    u = (e, t) => l((n) => ({ ...n, [e]: { ...n[e], ...t } })),
    d = e.filter((e) => !c[e.id]?.answered).length,
    f = new Intl.NumberFormat(`en`).format(d),
    p = (n, r) => {
      (u(n.id, { answered: r === `primary` ? n.primary : n.secondary }),
        t?.(n, r),
        window.setTimeout(() => {
          l((t) => {
            let r = { ...t, [n.id]: { ...t[n.id], gone: !0 } },
              i = e.find(
                (e) => e.id !== n.id && !r[e.id]?.open && !r[e.id]?.answered,
              );
            return (i && (r[i.id] = { ...r[i.id], open: !0 }), r);
          });
        }, 1100));
    };
  return (0, r.jsxs)(r.Fragment, {
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-decision-inbox`,
        precedence: `default`,
        children: s,
      }),
      (0, r.jsxs)(`section`, {
        className: [`ui-di`, i].filter(Boolean).join(` `),
        "data-clear": d === 0 || void 0,
        children: [
          (0, r.jsx)(`header`, {
            className: `ui-di__head`,
            "aria-live": `polite`,
            children:
              d > 0
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)(a, {}),
                      (0, r.jsxs)(`span`, {
                        children: [
                          f,
                          ` `,
                          d === 1 ? `needs` : `need`,
                          ` your input`,
                        ],
                      }),
                    ],
                  })
                : (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)(o, {}),
                      (0, r.jsx)(`span`, { children: `All caught up` }),
                    ],
                  }),
          }),
          (0, r.jsxs)(`div`, {
            className: `ui-di__card`,
            children: [
              e.map((e) => {
                let t = c[e.id] ?? { open: !0 };
                return (0, r.jsx)(
                  `div`,
                  {
                    className: `ui-di__row`,
                    "data-gone": t.gone || void 0,
                    inert: t.gone,
                    children: (0, r.jsx)(`div`, {
                      className: `ui-di__row-inner`,
                      children: (0, r.jsxs)(`div`, {
                        className: `ui-di__item`,
                        "data-open": t.open || void 0,
                        "data-answered": t.answered ? !0 : void 0,
                        children: [
                          t.open
                            ? (0, r.jsx)(`p`, {
                                className: `ui-di__title`,
                                dir: `auto`,
                                children: e.title,
                              })
                            : (0, r.jsx)(`button`, {
                                type: `button`,
                                className: `ui-di__title ui-di__title--folded`,
                                dir: `auto`,
                                title: e.title,
                                onClick: () => u(e.id, { open: !0 }),
                                children: e.title,
                              }),
                          (0, r.jsx)(`div`, {
                            className: `ui-di__body`,
                            "data-open": t.open || void 0,
                            children: (0, r.jsxs)(`div`, {
                              className: `ui-di__body-inner`,
                              children: [
                                e.detail &&
                                  (0, r.jsx)(`p`, {
                                    className: `ui-di__detail`,
                                    dir: `auto`,
                                    children: e.detail,
                                  }),
                                (0, r.jsx)(`div`, {
                                  className: `ui-di__actions`,
                                  children: t.answered
                                    ? (0, r.jsxs)(`span`, {
                                        className: `ui-di__done`,
                                        role: `status`,
                                        children: [
                                          (0, r.jsx)(o, {}),
                                          (0, r.jsx)(`span`, {
                                            dir: `auto`,
                                            children: t.answered,
                                          }),
                                        ],
                                      })
                                    : (0, r.jsxs)(r.Fragment, {
                                        children: [
                                          (0, r.jsx)(`button`, {
                                            type: `button`,
                                            className: `ui-di__btn ui-di__btn--primary`,
                                            dir: `auto`,
                                            onClick: () => p(e, `primary`),
                                            children: e.primary,
                                          }),
                                          (0, r.jsx)(`button`, {
                                            type: `button`,
                                            className: `ui-di__btn`,
                                            dir: `auto`,
                                            onClick: () => p(e, `secondary`),
                                            children: e.secondary,
                                          }),
                                        ],
                                      }),
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    }),
                  },
                  e.id,
                );
              }),
              (0, r.jsx)(`p`, {
                className: `ui-di__empty`,
                children: `Nothing waiting on you – new decisions show up here.`,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var a = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 16 16`,
      width: `16`,
      height: `16`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M6.7 2.3a1.5 1.5 0 0 1 2.6 0l5.4 9.4A1.5 1.5 0 0 1 13.4 14H2.6a1.5 1.5 0 0 1-1.3-2.3Z`,
          fill: `currentColor`,
        }),
        (0, r.jsx)(`path`, {
          d: `M8 5.6v3.6`,
          stroke: `#fff`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
        }),
        (0, r.jsx)(`circle`, { cx: `8`, cy: `11.4`, r: `0.85`, fill: `#fff` }),
      ],
    }),
  o = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 16 16`,
      width: `16`,
      height: `16`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`circle`, {
          cx: `8`,
          cy: `8`,
          r: `7`,
          fill: `currentColor`,
        }),
        (0, r.jsx)(`path`, {
          d: `m5 8.2 2 2 4-4.2`,
          fill: `none`,
          stroke: `#fff`,
          strokeWidth: `1.6`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
      ],
    }),
  s = `/* CSS extracted to .css */`,
  c = [
    {
      id: `rollout`,
      title: `Roll out the new onboarding to everyone?`,
      detail: `Test won with +8% activation · 2 weeks of data`,
      primary: `Roll out`,
      secondary: `Keep testing`,
    },
    {
      id: `renewal`,
      title: `Renew Figma for the design team?`,
      detail: `12 seats · $1,800 per year · renews in 5 days`,
      primary: `Renew`,
      secondary: `Change seats`,
    },
  ];
function l() {
  let [e, t] = (0, n.useState)(0),
    [a, o] = (0, n.useState)(c.length);
  return (0, r.jsx)(`div`, {
    className: `decision-demo`,
    children: (0, r.jsx)(
      i,
      {
        decisions: c,
        onDecide: () => {
          if (a > 1) return o(a - 1);
          window.setTimeout(() => {
            (o(c.length), t((e) => e + 1));
          }, 3200);
        },
      },
      e,
    ),
  });
}
export { l as default };

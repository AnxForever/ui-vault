import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t(),
  i = (e) => Number.isFinite(e) && e >= 0,
  a = (e) =>
    i(e)
      ? e < 1e3
        ? `${Math.round(e)}ms`
        : e < 6e4
          ? `${(e / 1e3).toFixed(+(e < 1e4))}s`
          : `${Math.round(e / 6e4)}m`
      : `–`,
  o = (e) => e.toLocaleString(`en-US`),
  s = () =>
    (0, r.jsx)(`svg`, {
      width: `16`,
      height: `16`,
      viewBox: `0 0 16 16`,
      fill: `none`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M1.5 8.5h2.6l1.6-4 2.6 8 1.8-5.5 1 1.5h3.4`,
        stroke: `currentColor`,
        strokeWidth: `1.6`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
      }),
    }),
  c = () =>
    (0, r.jsx)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M20 12L4 12M20 12L15 17M20 12L15 7`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
      }),
    });
function l({
  points: e,
  target: t,
  title: l = `Latency Range`,
  icon: d,
  actionLabel: f = `Open`,
  onAction: p,
  formatMs: m = a,
  className: h,
}) {
  let g = `${(0, n.useId)()}-tip`,
    [_, v] = (0, n.useState)(null),
    [y, b] = (0, n.useState)(null),
    x = e
      .filter((e) => i(e.p50) || i(e.p95))
      .map((e) => {
        let t = i(e.p50) ? e.p50 : e.p95,
          n = i(e.p95) ? e.p95 : e.p50;
        return { ...e, p50: Math.min(t, n), p95: Math.max(t, n) };
      }),
    S = x.length,
    C = x[S - 1],
    w = t !== void 0 && i(t) && t > 0 ? t : void 0,
    T = x.map((e) => e.p95).sort((e, t) => e - t),
    E = T.length ? T[Math.min(T.length - 1, Math.floor(T.length * 0.9))] : 0,
    D = Math.max((w ?? 0) * 1.12, E * 1.25, 1),
    O = x.reduce((e, t) => Math.max(e, t.label.length), 0),
    k = Math.max(2, Math.ceil((S * (O * 6 + 12)) / 100)),
    A = (e) => (Math.min(e, D) / D) * 100,
    j = C && w !== void 0 && C.p95 > w,
    M = _ ?? y,
    N = M !== null && M < S ? x[M] : void 0;
  return (0, r.jsxs)(`div`, {
    className: [`ui-ltr`, h].filter(Boolean).join(` `),
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-latency-range`,
        precedence: `default`,
        children: u,
      }),
      (0, r.jsxs)(`header`, {
        className: `ui-ltr__head`,
        children: [
          (0, r.jsx)(`span`, {
            className: `ui-ltr__icon`,
            children: d ?? (0, r.jsx)(s, {}),
          }),
          (0, r.jsx)(`span`, {
            className: `ui-ltr__title`,
            title: l,
            children: l,
          }),
          p &&
            (0, r.jsxs)(`button`, {
              type: `button`,
              className: `ui-ltr__btn`,
              onClick: p,
              children: [f, (0, r.jsx)(c, {})],
            }),
        ],
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-ltr__panel`,
        children: [
          (0, r.jsxs)(`div`, {
            className: `ui-ltr__now`,
            children: [
              (0, r.jsxs)(`span`, {
                className: `ui-ltr__pill`,
                children: [
                  `Now`,
                  (0, r.jsx)(`span`, {
                    className: `ui-ltr__sep`,
                    children: `·`,
                  }),
                  (0, r.jsx)(`b`, { children: C ? m(C.p95) : `–` }),
                ],
              }),
              (0, r.jsx)(`span`, {
                className: `ui-ltr__value`,
                children: C
                  ? ((e, t) =>
                      m === a && t >= 1e3 && t < 6e4
                        ? `${(e / 1e3).toFixed(1)} – ${(t / 1e3).toFixed(1)}s`
                        : `${m(e)} – ${m(t)}`)(C.p50, C.p95)
                  : `No runs yet`,
              }),
              (0, r.jsx)(`span`, {
                className: `ui-ltr__state`,
                "data-above": j ? `` : void 0,
                children: C
                  ? w === void 0
                    ? `p50 – p95`
                    : j
                      ? `Above the ${m(w)} target`
                      : `Stable range`
                  : `Waiting for the first hour`,
              }),
            ],
          }),
          (0, r.jsxs)(`div`, {
            className: `ui-ltr__chart`,
            style: { "--n": Math.max(1, S) },
            role: `group`,
            tabIndex: S ? 0 : -1,
            "aria-label": `Latency by hour, ${S} ${S === 1 ? `hour` : `hours`} – arrow keys show each one`,
            "aria-describedby": N ? g : void 0,
            onKeyDown: (e) => {
              if (!S) return;
              let t = y ?? S - 1,
                n = {
                  ArrowLeft: t - 1,
                  ArrowRight: t + 1,
                  Home: 0,
                  End: S - 1,
                }[e.key];
              n === void 0
                ? e.key === `Escape` && b(null)
                : (e.preventDefault(),
                  b(Math.max(0, Math.min(S - 1, y === null ? S - 1 : n))));
            },
            onBlur: () => b(null),
            onMouseLeave: () => v(null),
            "data-picking": N ? `` : void 0,
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-ltr__plot`,
                children: [
                  (0, r.jsxs)(`div`, {
                    className: `ui-ltr__bars`,
                    children: [
                      w !== void 0 &&
                        (0, r.jsx)(`span`, {
                          className: `ui-ltr__goal`,
                          style: { bottom: `${A(w)}%` },
                          "aria-hidden": `true`,
                        }),
                      x.map((e, t) => {
                        let n = A(e.p50),
                          i = Math.max(A(e.p95), n + 3),
                          a =
                            w === void 0
                              ? 100
                              : Math.max(
                                  0,
                                  Math.min(100, ((A(w) - n) / (i - n)) * 100),
                                );
                        return (0, r.jsx)(
                          `span`,
                          {
                            className: `ui-ltr__bar`,
                            "data-now": t === S - 1 ? `` : void 0,
                            "data-clip": e.p95 > D ? `` : void 0,
                            "data-on": M === t ? `` : void 0,
                            style: {
                              "--x": `${((t + 0.5) / S) * 100}%`,
                              "--lo": `${n}%`,
                              "--h": `${i - n}%`,
                              "--cut": `${a}%`,
                              "--d": `${Math.max(0, t - S + 16) * 30}ms`,
                            },
                            onMouseEnter: () => v(t),
                          },
                          e.label,
                        );
                      }),
                    ],
                  }),
                  N &&
                    (0, r.jsxs)(
                      `span`,
                      {
                        id: g,
                        role: `tooltip`,
                        className: `ui-ltr__tip`,
                        "data-side": M > S / 2 ? `left` : `right`,
                        style: {
                          "--x": `${((M + 0.5) / S) * 100}%`,
                          "--y": `${Math.min(100, A(N.p95))}%`,
                        },
                        children: [
                          (0, r.jsxs)(`span`, {
                            className: `ui-ltr__tip-head`,
                            children: [
                              /^\d{1,2}$/.test(N.label)
                                ? `${N.label}:00`
                                : N.label,
                              N.runs !== void 0 && i(N.runs)
                                ? (0, r.jsxs)(`span`, {
                                    className: `ui-ltr__tip-muted`,
                                    children: [` · `, o(N.runs), ` runs`],
                                  })
                                : null,
                            ],
                          }),
                          (0, r.jsxs)(`span`, {
                            className: `ui-ltr__tip-row`,
                            "data-above":
                              w !== void 0 && N.p95 > w ? `` : void 0,
                            children: [
                              (0, r.jsx)(`span`, { children: `p95` }),
                              (0, r.jsx)(`b`, { children: m(N.p95) }),
                            ],
                          }),
                          (0, r.jsxs)(`span`, {
                            className: `ui-ltr__tip-row`,
                            children: [
                              (0, r.jsx)(`span`, { children: `p50` }),
                              (0, r.jsx)(`b`, { children: m(N.p50) }),
                            ],
                          }),
                        ],
                      },
                      M,
                    ),
                ],
              }),
              (0, r.jsx)(`div`, {
                className: `ui-ltr__labels`,
                "aria-hidden": `true`,
                children: x.map((e, t) =>
                  (0, r.jsx)(
                    `span`,
                    {
                      "data-on": M === t ? `` : void 0,
                      "data-show": (S - 1 - t) % k == 0 ? `` : void 0,
                      style: { "--x": `${((t + 0.5) / S) * 100}%` },
                      children: e.label,
                    },
                    e.label,
                  ),
                ),
              }),
              !S &&
                (0, r.jsx)(`span`, {
                  className: `ui-ltr__empty`,
                  children: `No hours yet`,
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
var u = `/* CSS extracted to .css */`;
export { l as t };

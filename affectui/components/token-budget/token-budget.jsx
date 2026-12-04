import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t(),
  i = [0, 1, 2, 3, 4].map((e) => `var(--ui-tbg-c${e})`),
  a = (e) => Number.isFinite(e) && e >= 0,
  o = (e) =>
    a(e)
      ? e < 1e3
        ? String(Math.round(e))
        : e < 1e6
          ? `${e < 1e4 ? (e / 1e3).toFixed(1) : Math.round(e / 1e3)}k`
          : `${(e / 1e6).toFixed(+(e < 1e7))}M`
      : `–`,
  s = () =>
    (0, r.jsxs)(`svg`, {
      width: `16`,
      height: `16`,
      viewBox: `0 0 16 16`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`ellipse`, {
          cx: `8`,
          cy: `5`,
          rx: `5.25`,
          ry: `2.5`,
          stroke: `currentColor`,
          strokeWidth: `1.5`,
        }),
        (0, r.jsx)(`path`, {
          d: `M2.75 5v6c0 1.38 2.35 2.5 5.25 2.5s5.25-1.12 5.25-2.5V5M2.75 8c0 1.38 2.35 2.5 5.25 2.5s5.25-1.12 5.25-2.5`,
          stroke: `currentColor`,
          strokeWidth: `1.5`,
        }),
      ],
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
  runs: e,
  limit: t,
  models: l = [],
  title: d = `Token Budget`,
  icon: f,
  actionLabel: p = `Open`,
  onAction: m,
  formatTokens: h = o,
  className: g,
}) {
  let _ = `${(0, n.useId)()}-tip`,
    [v, y] = (0, n.useState)(null),
    [b, x] = (0, n.useState)(null),
    S = e.filter((e) => a(e.tokens)),
    C = S.length,
    w = a(t) && t > 0 ? t : void 0,
    T = new Map(l.map((e, t) => [e.id, t])),
    E = (e) => {
      let t = e.model === void 0 ? void 0 : T.get(e.model);
      return t === void 0
        ? `var(--ui-tbg-plain)`
        : (l[t].color ?? i[t % i.length]);
    },
    D = S.map((e) => e.tokens).sort((e, t) => e - t),
    O = D.length ? D[Math.min(D.length - 1, Math.floor(D.length * 0.9))] : 0,
    k = Math.max(w ? w * 1.25 : 0, O * 1.2, 1),
    A = (e) => (Math.min(e, k) / k) * 100,
    j = C ? S.reduce((e, t) => e + t.tokens, 0) / C : 0,
    M = w ? S.filter((e) => e.tokens > w).length : 0,
    N = v ?? b,
    P = N !== null && N < C ? S[N] : void 0,
    F = P?.model === void 0 ? void 0 : l[T.get(P.model) ?? -1];
  return (0, r.jsxs)(`div`, {
    className: [`ui-tbg`, g].filter(Boolean).join(` `),
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-token-budget`,
        precedence: `default`,
        children: u,
      }),
      (0, r.jsxs)(`header`, {
        className: `ui-tbg__head`,
        children: [
          (0, r.jsx)(`span`, {
            className: `ui-tbg__icon`,
            children: f ?? (0, r.jsx)(s, {}),
          }),
          (0, r.jsx)(`span`, {
            className: `ui-tbg__title`,
            title: d,
            children: d,
          }),
          m &&
            (0, r.jsxs)(`button`, {
              type: `button`,
              className: `ui-tbg__btn`,
              onClick: m,
              children: [p, (0, r.jsx)(c, {})],
            }),
        ],
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-tbg__panel`,
        children: [
          (0, r.jsxs)(`div`, {
            className: `ui-tbg__top`,
            children: [
              (0, r.jsxs)(`span`, {
                className: `ui-tbg__value`,
                children: [
                  C ? h(j) : `–`,
                  ` `,
                  (0, r.jsx)(`span`, {
                    className: `ui-tbg__unit`,
                    children: `avg / run`,
                  }),
                ],
              }),
              (0, r.jsx)(`span`, {
                className: `ui-tbg__way`,
                "aria-hidden": `true`,
                children:
                  w &&
                  (0, r.jsxs)(`span`, {
                    className: `ui-tbg__pill`,
                    children: [
                      `Limit`,
                      (0, r.jsx)(`span`, {
                        className: `ui-tbg__sep`,
                        children: `·`,
                      }),
                      (0, r.jsx)(`b`, { children: h(w) }),
                    ],
                  }),
              }),
              (0, r.jsx)(`span`, {
                className: `ui-tbg__state`,
                "data-over": M ? `` : void 0,
                children: C
                  ? w
                    ? M
                      ? `${M} over budget`
                      : `All within budget`
                    : `${C} ${C === 1 ? `run` : `runs`}`
                  : `No runs yet`,
              }),
            ],
          }),
          (0, r.jsxs)(`div`, {
            className: `ui-tbg__chart`,
            style: { "--n": Math.max(1, C) },
            role: `group`,
            tabIndex: C ? 0 : -1,
            "aria-label": `Tokens per run, ${C} ${C === 1 ? `run` : `runs`}${w ? `, ${M} over the limit` : ``} – arrow keys show each one`,
            "aria-describedby": P ? _ : void 0,
            onKeyDown: (e) => {
              if (!C) return;
              let t = b ?? C - 1,
                n = {
                  ArrowLeft: t - 1,
                  ArrowRight: t + 1,
                  Home: 0,
                  End: C - 1,
                }[e.key];
              n === void 0
                ? e.key === `Escape` && x(null)
                : (e.preventDefault(),
                  x(Math.max(0, Math.min(C - 1, b === null ? C - 1 : n))));
            },
            onBlur: () => x(null),
            onMouseLeave: () => y(null),
            "data-picking": P ? `` : void 0,
            children: [
              w &&
                (0, r.jsx)(`span`, {
                  className: `ui-tbg__axis`,
                  style: { bottom: `${A(w)}%` },
                  "aria-hidden": `true`,
                  children: h(w),
                }),
              (0, r.jsx)(`span`, {
                className: `ui-tbg__axis`,
                "data-zero": ``,
                "aria-hidden": `true`,
                children: `0`,
              }),
              (0, r.jsxs)(`div`, {
                className: `ui-tbg__plot`,
                children: [
                  (0, r.jsxs)(`div`, {
                    className: `ui-tbg__bars`,
                    children: [
                      w &&
                        (0, r.jsx)(`span`, {
                          className: `ui-tbg__limit`,
                          style: { bottom: `${A(w)}%` },
                          "aria-hidden": `true`,
                        }),
                      S.map((e, t) => {
                        let n = Math.max(A(e.tokens), 3),
                          i = w && e.tokens > w ? (A(w) / n) * 100 : 100;
                        return (0, r.jsx)(
                          `span`,
                          {
                            className: `ui-tbg__bar`,
                            "data-over": i < 100 ? `` : void 0,
                            "data-clip": e.tokens > k ? `` : void 0,
                            "data-on": N === t ? `` : void 0,
                            style: {
                              "--x": `${((t + 0.5) / C) * 100}%`,
                              "--h": `${n}%`,
                              "--cut": `${i}%`,
                              "--c": E(e),
                              "--d": `${Math.max(0, t - C + 24) * 22}ms`,
                            },
                            onMouseEnter: () => y(t),
                          },
                          e.id,
                        );
                      }),
                    ],
                  }),
                  P &&
                    (0, r.jsxs)(
                      `span`,
                      {
                        id: _,
                        role: `tooltip`,
                        className: `ui-tbg__tip`,
                        "data-side": N > C / 2 ? `left` : `right`,
                        style: {
                          "--x": `${((N + 0.5) / C) * 100}%`,
                          "--y": `${Math.min(100, A(P.tokens))}%`,
                          "--c": E(P),
                        },
                        children: [
                          (0, r.jsxs)(`span`, {
                            className: `ui-tbg__tip-head`,
                            children: [
                              (0, r.jsx)(`i`, { "aria-hidden": `true` }),
                              (0, r.jsx)(`span`, {
                                dir: `auto`,
                                children: P.label ?? `Run ${N + 1}`,
                              }),
                              F &&
                                (0, r.jsxs)(`span`, {
                                  className: `ui-tbg__tip-muted`,
                                  children: [` · `, F.name],
                                }),
                            ],
                          }),
                          (0, r.jsxs)(`span`, {
                            className: `ui-tbg__tip-row`,
                            children: [
                              (0, r.jsx)(`span`, { children: `Tokens` }),
                              (0, r.jsx)(`b`, { children: h(P.tokens) }),
                            ],
                          }),
                          w &&
                            P.tokens > w &&
                            (0, r.jsxs)(`span`, {
                              className: `ui-tbg__tip-row`,
                              "data-over": ``,
                              children: [
                                (0, r.jsx)(`span`, { children: `Over by` }),
                                (0, r.jsx)(`b`, { children: h(P.tokens - w) }),
                              ],
                            }),
                        ],
                      },
                      P.id,
                    ),
                ],
              }),
              !C &&
                (0, r.jsx)(`span`, {
                  className: `ui-tbg__empty`,
                  children: `No runs yet`,
                }),
            ],
          }),
          l.length > 0 &&
            (0, r.jsxs)(`div`, {
              className: `ui-tbg__legend`,
              "aria-hidden": `true`,
              children: [
                (0, r.jsx)(`span`, {
                  className: `ui-tbg__keys`,
                  children: l
                    .slice(0, l.length > 4 ? 3 : 4)
                    .map((e, t) =>
                      (0, r.jsxs)(
                        `span`,
                        {
                          style: { "--c": e.color ?? i[t % i.length] },
                          title: e.name,
                          children: [(0, r.jsx)(`i`, {}), e.name],
                        },
                        e.id,
                      ),
                    ),
                }),
                l.length > 4 &&
                  (0, r.jsxs)(`span`, {
                    className: `ui-tbg__more`,
                    children: [`+`, l.length - 3, ` more`],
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

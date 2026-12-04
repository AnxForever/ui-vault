import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t(),
  i = [0, 1, 2, 3, 4, 5, 6, 7].map((e) => `var(--ui-aac-c${e})`),
  a = (e) => (e !== void 0 && Number.isFinite(e) && e > 0 ? Math.round(e) : 0),
  o = (e) => e.toLocaleString(`en-US`),
  s = (e) =>
    e < 1e5
      ? o(e)
      : e < 1e6
        ? `${Math.round(e / 1e3)}k`
        : `${(e / 1e6).toFixed(e < 1e7 ? 2 : 1)}M`,
  c = () =>
    (0, r.jsx)(`svg`, {
      width: `16`,
      height: `16`,
      viewBox: `0 0 16 16`,
      fill: `none`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M9.2 1.6 3.4 9h4.1l-.9 5.4L12.6 7H8.4l.8-5.4Z`,
        fill: `currentColor`,
      }),
    }),
  l = () =>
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
function u({
  tools: e,
  days: t,
  unit: u = `calls`,
  title: f = `Tool Activity`,
  icon: p,
  actionLabel: m = `Open`,
  onAction: h,
  className: g,
}) {
  let _ = `${(0, n.useId)()}-tip`,
    [v, y] = (0, n.useState)(null),
    [b, x] = (0, n.useState)(null),
    S = t.length,
    C = e.length,
    w = (t) => e[t]?.color ?? i[t % i.length],
    T = t.reduce((e, t) => Math.max(e, t.label.length), 0),
    E = Math.max(2, Math.ceil((S * (T * 6 + 12)) / 100)),
    D = e.map((e) => Math.max(1, ...t.map((t) => a(t.counts[e.id])))),
    O = S ? e.reduce((e, n) => e + a(t[S - 1].counts[n.id]), 0) : 0,
    k = t.reduce((t, n) => t + e.reduce((e, t) => e + a(n.counts[t.id]), 0), 0),
    A = v ?? b,
    j =
      A && A.d < S && A.t < C
        ? { day: t[A.d], tool: e[A.t], n: a(t[A.d].counts[e[A.t].id]) }
        : void 0;
  return (0, r.jsxs)(`div`, {
    className: [`ui-aac`, g].filter(Boolean).join(` `),
    style: { "--D": Math.max(1, S), "--T": Math.max(1, C) },
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-tool-activity`,
        precedence: `default`,
        children: d,
      }),
      (0, r.jsxs)(`header`, {
        className: `ui-aac__head`,
        children: [
          (0, r.jsx)(`span`, {
            className: `ui-aac__icon`,
            children: p ?? (0, r.jsx)(c, {}),
          }),
          (0, r.jsx)(`span`, {
            className: `ui-aac__title`,
            title: f,
            children: f,
          }),
          h &&
            (0, r.jsxs)(`button`, {
              type: `button`,
              className: `ui-aac__btn`,
              onClick: h,
              children: [m, (0, r.jsx)(l, {})],
            }),
        ],
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-aac__panel`,
        children: [
          (0, r.jsxs)(`div`, {
            className: `ui-aac__now`,
            children: [
              (0, r.jsxs)(`span`, {
                className: `ui-aac__pill`,
                children: [
                  `Today`,
                  (0, r.jsx)(`span`, {
                    className: `ui-aac__sep`,
                    children: `·`,
                  }),
                  (0, r.jsx)(`b`, { children: o(O) }),
                ],
              }),
              (0, r.jsxs)(`span`, {
                className: `ui-aac__value`,
                children: [
                  s(k),
                  ` `,
                  (0, r.jsx)(`span`, {
                    className: `ui-aac__unit`,
                    children: u,
                  }),
                ],
              }),
              (0, r.jsxs)(`span`, {
                className: `ui-aac__state`,
                children: [
                  S,
                  ` `,
                  S === 1 ? `day` : `days`,
                  ` · `,
                  C,
                  ` `,
                  C === 1 ? `tool` : `tools`,
                ],
              }),
            ],
          }),
          (0, r.jsxs)(`div`, {
            className: `ui-aac__chart`,
            role: `group`,
            tabIndex: S && C ? 0 : -1,
            "aria-label": `${f}: ${o(k)} ${u} over ${S} days – arrow keys show each day and tool`,
            "aria-describedby": j ? _ : void 0,
            onKeyDown: (e) => {
              if (!S || !C) return;
              let t = b ?? { d: S - 1, t: 0 },
                n = {
                  ArrowLeft: [-1, 0],
                  ArrowRight: [1, 0],
                  ArrowUp: [0, -1],
                  ArrowDown: [0, 1],
                };
              if (e.key in n) {
                e.preventDefault();
                let [r, i] = b ? n[e.key] : [0, 0];
                x({
                  d: Math.max(0, Math.min(S - 1, t.d + r)),
                  t: Math.max(0, Math.min(C - 1, t.t + i)),
                });
              } else
                e.key === `Home` || e.key === `End`
                  ? (e.preventDefault(),
                    x({ d: e.key === `Home` ? 0 : S - 1, t: t.t }))
                  : e.key === `Escape` && x(null);
            },
            onBlur: () => x(null),
            onMouseLeave: () => y(null),
            "data-picking": j ? `` : void 0,
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-aac__plot`,
                children: [
                  (0, r.jsx)(`div`, {
                    className: `ui-aac__grid`,
                    children: t.map((t, n) =>
                      e.map((e, i) => {
                        let o = a(t.counts[e.id]),
                          s = A?.d === n && A?.t === i;
                        return (0, r.jsx)(
                          `span`,
                          {
                            className: `ui-aac__dot`,
                            "data-used": o > 0 ? `` : void 0,
                            "data-on": s ? `` : void 0,
                            "data-lit":
                              A && (A.d === n || A.t === i) ? `` : void 0,
                            style: {
                              gridColumn: n + 1,
                              gridRow: i + 1,
                              "--c": w(i),
                              "--a": o > 0 ? 0.35 + 0.65 * (o / D[i]) : 1,
                              "--w": `${(n + i) * 14}ms`,
                            },
                            onMouseEnter: () => y({ d: n, t: i }),
                          },
                          `${t.label}:${e.id}:${+(o > 0)}`,
                        );
                      }),
                    ),
                  }),
                  j &&
                    A &&
                    (0, r.jsxs)(
                      `span`,
                      {
                        id: _,
                        role: `tooltip`,
                        className: `ui-aac__tip`,
                        "data-side": A.d > S / 2 ? `left` : `right`,
                        style: {
                          "--x": `${((A.d + 0.5) / S) * 100}%`,
                          "--y": `${((A.t + 0.5) / C) * 100}%`,
                          "--c": w(A.t),
                        },
                        children: [
                          (0, r.jsxs)(`span`, {
                            className: `ui-aac__tip-head`,
                            children: [
                              (0, r.jsx)(`i`, { "aria-hidden": `true` }),
                              (0, r.jsx)(`span`, {
                                dir: `auto`,
                                children: j.tool.name,
                              }),
                            ],
                          }),
                          (0, r.jsxs)(`span`, {
                            className: `ui-aac__tip-row`,
                            children: [
                              (0, r.jsxs)(`span`, {
                                children: [`Day `, j.day.label],
                              }),
                              (0, r.jsxs)(`b`, { children: [o(j.n), ` `, u] }),
                            ],
                          }),
                        ],
                      },
                      `${A.d}:${A.t}`,
                    ),
                ],
              }),
              C > 0 &&
                (0, r.jsx)(`div`, {
                  className: `ui-aac__labels`,
                  "aria-hidden": `true`,
                  children: t.map((e, t) =>
                    (0, r.jsx)(
                      `span`,
                      {
                        "data-on": A?.d === t ? `` : void 0,
                        "data-show": (S - 1 - t) % E == 0 ? `` : void 0,
                        style: { gridColumn: t + 1 },
                        children: e.label,
                      },
                      e.label,
                    ),
                  ),
                }),
              !(S && C) &&
                (0, r.jsx)(`span`, {
                  className: `ui-aac__empty`,
                  children: `No activity yet`,
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
var d = `/* CSS extracted to .css */`;
export { u as t };

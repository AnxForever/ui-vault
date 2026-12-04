import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t(),
  i = (e) => typeof e == `number` && Number.isFinite(e),
  a = (e) => {
    try {
      let t = String(e(1));
      return !/%\s*$/.test(t) || !/%\s*$/.test(String(e(50)))
        ? 0
        : Math.abs(parseFloat(t.replace(/[^\d.]/g, ``)) - 100) < 1e-6
          ? 1
          : 100;
    } catch {
      return 0;
    }
  },
  o = (e) => {
    let t = Math.abs(e);
    return t >= 1e9
      ? `${+(e / 1e9).toFixed(t >= 1e10 ? 0 : 1)}B`
      : t >= 1e6
        ? `${+(e / 1e6).toFixed(t >= 1e7 ? 0 : 1)}M`
        : t >= 1e3
          ? `${+(e / 1e3).toFixed(t >= 1e4 ? 0 : 1)}k`
          : t > 0 && t < 1
            ? `${+e.toPrecision(2)}`
            : `${Math.round(e)}`;
  };
function s(e) {
  (!i(e) || e < 0) && (e = 0);
  let t = e / 2 || 1,
    n = 10 ** Math.floor(Math.log10(t));
  return (
    ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((e) => e * n >= t) ?? 10) * n * 2
  );
}
function c({
  title: e,
  value: t,
  delta: c,
  labels: u = [],
  tooltipLabels: d,
  series: f = [],
  format: p = o,
  footer: m,
  defaultIndex: h,
  emptyText: g = `No data yet`,
  className: _,
}) {
  let v = u.length,
    y = (e) =>
      e == null || !i(e) || v === 0
        ? null
        : Math.min(v - 1, Math.max(0, Math.round(e))),
    [b, x] = (0, n.useState)(null),
    S = (0, n.useMemo)(
      () =>
        f.map((e) =>
          (e.values ?? []).slice(0, v).map((e) => (i(e) ? e : null)),
        ),
      [f, v],
    ),
    C = S.flat().filter(i),
    w = a(p),
    T = C.length === 0 || (!w && C.every((e) => e === 0)),
    E = T ? null : (b ?? y(h)),
    [D, O] = (0, n.useState)(E ?? 0);
  E !== null && E !== D && O(E);
  let k = Math.min(D, Math.max(0, v - 1)),
    A = Math.max(0, ...C),
    j = w ? (A === 0 ? w : s(Math.max(A, w / 10))) : s(A),
    M = Math.min(0, ...C),
    N = M < 0 ? -s(-M) : 0,
    P = (e) => (v > 1 ? (e / (v - 1)) * 100 : 50),
    F = (e) => ((j - e) / (j - N)) * 100,
    I = (0, n.useMemo)(
      () =>
        S.map((e) => {
          let t = ``;
          return (
            e.forEach((n, r) => {
              n !== null &&
                (t += `${t && e[r - 1] !== null ? `L` : `M`}${P(r)},${F(n)}`);
            }),
            t
          );
        }),
      [S, j, N, v],
    ),
    L = S.flatMap((e, t) =>
      e.flatMap((n, r) =>
        n !== null && (e[r - 1] ?? null) === null && (e[r + 1] ?? null) === null
          ? [{ k: t, i: r, v: n }]
          : [],
      ),
    ),
    R = (e) => {
      let t = e.currentTarget.getBoundingClientRect(),
        n = Math.min(1, Math.max(0, (e.clientX - t.left) / t.width));
      return y(n * (v - 1));
    },
    z = (e) => {
      if (v === 0 || T) return;
      let t = E ?? (e.key === `ArrowLeft` ? v : -1);
      if (e.key === `ArrowRight`) x(Math.min(v - 1, t + 1));
      else if (e.key === `ArrowLeft`) x(Math.max(0, t - 1));
      else if (e.key === `Escape`) x(null);
      else return;
      e.preventDefault();
    },
    B = f
      .map((e, t) => ({ ...e, key: t, value: S[t][k] ?? null }))
      .sort((e, t) => (t.value ?? -1 / 0) - (e.value ?? -1 / 0)),
    V = P(k) > 50,
    H = (0, n.useRef)(null),
    U = (0, n.useRef)(null),
    W = (0, n.useRef)(null),
    [G, K] = (0, n.useState)(0);
  (0, n.useLayoutEffect)(() => {
    let e = H.current,
      t = U.current,
      n = W.current;
    if (!e || !t || !n) return;
    let r = e.getBoundingClientRect(),
      i = t.getBoundingClientRect(),
      a = n.offsetWidth,
      o = i.left + (P(k) / 100) * i.width,
      s = V ? o - 14 - a : o + 14,
      c = r.left + 8,
      l = r.right - 8 - a;
    K(Math.round(s < c ? c - s : s > l ? Math.max(c, l) - s : 0));
  });
  let q = [0, Math.round(v / 2 - 0.5), v - 1].filter(
    (e, t, n) => n.indexOf(e) === t,
  );
  return (0, r.jsxs)(r.Fragment, {
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-kpi-chart`,
        precedence: `default`,
        children: l,
      }),
      (0, r.jsxs)(`section`, {
        className: [`ui-kpi`, _].filter(Boolean).join(` `),
        ref: H,
        children: [
          (0, r.jsx)(`h3`, {
            className: `ui-kpi__title`,
            title: e,
            dir: `auto`,
            children: e,
          }),
          (0, r.jsxs)(`p`, {
            className: `ui-kpi__value`,
            children: [
              (0, r.jsx)(`span`, { className: `ui-kpi__amount`, children: t }),
              i(c) &&
                c !== 0 &&
                (0, r.jsxs)(`span`, {
                  className: `ui-kpi__delta`,
                  "data-trend": c > 0 ? `up` : `down`,
                  children: [c > 0 ? `+` : `−`, p(Math.abs(c))],
                }),
            ],
          }),
          (0, r.jsxs)(`div`, {
            className: `ui-kpi__chart`,
            children: [
              (0, r.jsx)(`div`, {
                className: `ui-kpi__yaxis`,
                "aria-hidden": `true`,
                children:
                  !T &&
                  (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)(`span`, { children: p(j) }),
                      (0, r.jsx)(`span`, { children: p((j + N) / 2) }),
                      (0, r.jsx)(`span`, { children: p(N) }),
                    ],
                  }),
              }),
              (0, r.jsxs)(`div`, {
                className: `ui-kpi__plot`,
                tabIndex: T ? void 0 : 0,
                role: `group`,
                "aria-label": T
                  ? `${e} chart – ${g}`
                  : `${e} chart – use the arrow keys to read the values per day`,
                "data-empty": T || void 0,
                ref: U,
                onPointerMove: (e) => x(R(e)),
                onPointerDown: (e) => x(R(e)),
                onPointerLeave: () => x(null),
                onBlur: () => x(null),
                onKeyDown: z,
                children: [
                  (0, r.jsx)(`span`, {
                    className: `ui-kpi__grid`,
                    style: { top: `0%` },
                  }),
                  (0, r.jsx)(`span`, {
                    className: `ui-kpi__grid`,
                    style: { top: `50%` },
                  }),
                  (0, r.jsx)(`span`, {
                    className: `ui-kpi__grid`,
                    style: { top: `100%` },
                  }),
                  T &&
                    (0, r.jsx)(`p`, {
                      className: `ui-kpi__empty`,
                      title: g,
                      children: g,
                    }),
                  (0, r.jsx)(`svg`, {
                    className: `ui-kpi__lines`,
                    viewBox: `0 0 100 100`,
                    preserveAspectRatio: `none`,
                    "aria-hidden": `true`,
                    children: f.map((e, t) =>
                      (0, r.jsx)(
                        `path`,
                        {
                          d: I[t],
                          stroke: e.color,
                          vectorEffect: `non-scaling-stroke`,
                        },
                        t,
                      ),
                    ),
                  }),
                  L.map((e) =>
                    (0, r.jsx)(
                      `span`,
                      {
                        className: `ui-kpi__point`,
                        style: {
                          left: `${P(e.i)}%`,
                          top: `${F(e.v)}%`,
                          background: f[e.k].color,
                        },
                        "aria-hidden": `true`,
                      },
                      `${e.k}-${e.i}`,
                    ),
                  ),
                  (0, r.jsxs)(`div`, {
                    className: `ui-kpi__marker`,
                    "data-open": E !== null || void 0,
                    "aria-hidden": `true`,
                    children: [
                      (0, r.jsx)(`span`, {
                        className: `ui-kpi__guide`,
                        style: { left: `${P(k)}%` },
                      }),
                      f.map((e, t) =>
                        S[t][k] === null
                          ? null
                          : (0, r.jsx)(
                              `span`,
                              {
                                className: `ui-kpi__dot`,
                                style: {
                                  left: `${P(k)}%`,
                                  top: `${F(S[t][k] ?? 0)}%`,
                                  background: e.color,
                                },
                              },
                              t,
                            ),
                      ),
                    ],
                  }),
                  (0, r.jsxs)(`div`, {
                    className: `ui-kpi__tooltip`,
                    "data-open": E !== null || void 0,
                    "data-side": V ? `left` : `right`,
                    ref: W,
                    style: { left: `${P(k)}%`, "--ui-kpi-nudge": `${G}px` },
                    role: `status`,
                    "aria-live": `polite`,
                    children: [
                      (0, r.jsx)(`p`, {
                        className: `ui-kpi__date`,
                        children: (d ?? u)[k],
                      }),
                      (0, r.jsx)(`ul`, {
                        children: B.map((e) =>
                          (0, r.jsxs)(
                            `li`,
                            {
                              children: [
                                (0, r.jsx)(`span`, {
                                  className: `ui-kpi__swatch`,
                                  style: { background: e.color },
                                }),
                                (0, r.jsx)(`span`, {
                                  className: `ui-kpi__label`,
                                  dir: `auto`,
                                  children: e.label,
                                }),
                                (0, r.jsx)(`span`, {
                                  className: `ui-kpi__num`,
                                  children: e.value === null ? `—` : p(e.value),
                                }),
                              ],
                            },
                            e.key,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              (0, r.jsx)(`div`, {
                className: `ui-kpi__xaxis`,
                "aria-hidden": `true`,
                children: q.map((e) =>
                  (0, r.jsx)(
                    `span`,
                    {
                      style: { left: `${P(e)}%` },
                      "data-edge":
                        e === 0 ? `start` : e === v - 1 ? `end` : void 0,
                      children: u[e],
                    },
                    e,
                  ),
                ),
              }),
            ],
          }),
          m &&
            (0, r.jsx)(`p`, {
              className: `ui-kpi__footer`,
              dir: `auto`,
              children: m,
            }),
        ],
      }),
    ],
  });
}
var l = `/* CSS extracted to .css */`,
  u = [`Mar 3`, `Mar 4`, `Mar 5`, `Mar 6`, `Mar 7`, `Mar 8`, `Mar 9`],
  d = [
    `Mon, Mar 3`,
    `Tue, Mar 4`,
    `Wed, Mar 5`,
    `Thu, Mar 6`,
    `Fri, Mar 7`,
    `Sat, Mar 8`,
    `Sun, Mar 9`,
  ],
  f = [`#4fb0fe`, `#ee3e9e`, `#a651f0`, `#13b3a0`, `#a3a3a3`],
  p = [`Organic`, `Paid ads`, `Referral`, `Email`, `Direct`],
  m = ((e) => e.map((e, t) => ({ label: p[t], color: f[t], values: e })))([
    [4200, 4700, 3900, 4600, 5400, 5100, 5900],
    [3600, 3300, 4400, 4800, 4e3, 4500, 4200],
    [1800, 2300, 2e3, 1500, 2400, 2200, 2700],
    [1200, 1100, 1700, 2100, 1600, 1300, 1500],
    [600, 900, 700, 800, 1e3, 1400, 1100],
  ]),
  h = (e) => (e >= 1e3 ? `$${+(e / 1e3).toFixed(1)}k` : `$${Math.round(e)}`);
function g() {
  return (0, r.jsx)(`div`, {
    className: `kpi-demo`,
    children: (0, r.jsx)(c, {
      title: `Revenue`,
      value: `$96.4k`,
      delta: 7900,
      format: h,
      labels: u,
      tooltipLabels: d,
      series: m,
      footer: `Top 5 channels`,
    }),
  });
}
export { g as default };

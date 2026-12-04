import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t(),
  i = [
    `var(--aui-red, #f04438)`,
    `var(--aui-amber, #e8b000)`,
    `var(--aui-green, #5fc88a)`,
    `var(--aui-blue, #0190fe)`,
    `var(--aui-purple, #a651f0)`,
    `var(--aui-teal, #13b3a0)`,
    `var(--aui-pink, #ee3e9e)`,
    `var(--aui-cyan, #14b3f0)`,
  ],
  a = [1, 0.5, 0.26, 0.14, 0.08],
  o = { tokens: `Tokens`, cost: `Cost`, requests: `Requests` },
  s = ({ d: e }) =>
    (0, r.jsx)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.8`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, { d: e }),
    }),
  c = {
    search: {
      label: `Search`,
      color: `var(--aui-red, #f04438)`,
      icon: (0, r.jsx)(s, {
        d: `M17 17l4 4M19 11a8 8 0 1 0-16 0 8 8 0 0 0 16 0Z`,
      }),
    },
    analyze: {
      label: `Analyze`,
      color: `var(--aui-amber, #e8b000)`,
      icon: (0, r.jsx)(s, {
        d: `M3 3v15a3 3 0 0 0 3 3h15M8 16v-4M12.5 16V8M17 16v-6`,
      }),
    },
    code: {
      label: `Code`,
      color: `var(--aui-green, #5fc88a)`,
      icon: (0, r.jsx)(s, {
        d: `M7.5 7.5 3 12l4.5 4.5M16.5 7.5 21 12l-4.5 4.5M14 4l-4 16`,
      }),
    },
    test: {
      label: `Test`,
      color: `var(--aui-blue, #0190fe)`,
      icon: (0, r.jsx)(s, {
        d: `M9 3h6M10 3v6.5L4.6 18.4A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.4-2.6L14 9.5V3M7 15h10`,
      }),
    },
    plan: {
      label: `Plan`,
      color: `var(--aui-purple, #a651f0)`,
      icon: (0, r.jsx)(s, {
        d: `M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01`,
      }),
    },
    read: {
      label: `Read`,
      color: `var(--aui-teal, #13b3a0)`,
      icon: (0, r.jsx)(s, {
        d: `M12 6.5C10.5 5 8 4.5 3 4.5v14c5 0 7.5.5 9 2 1.5-1.5 4-2 9-2v-14c-5 0-7.5.5-9 2Zm0 0v14`,
      }),
    },
    write: {
      label: `Write`,
      color: `var(--aui-cyan, #14b3f0)`,
      icon: (0, r.jsx)(s, {
        d: `M15.2 5.3 18.7 8.8M4 20l1-4.5L16.1 4.4a2.5 2.5 0 0 1 3.5 3.5L8.5 19 4 20ZM13 20h7`,
      }),
    },
    check: {
      label: `Check`,
      color: `var(--aui-pink, #ee3e9e)`,
      icon: (0, r.jsx)(s, {
        d: `M8 12.5 10.5 15 16 9M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z`,
      }),
    },
  },
  l = (e) => (typeof e == `number` && Number.isFinite(e) && e > 0 ? e : 0),
  u = (e) =>
    e >= 0xe8d4a51000
      ? `${+(e / 0xe8d4a51000).toFixed(e >= 0x9184e72a000 ? 0 : 1)}T`
      : e >= 1e9
        ? `${+(e / 1e9).toFixed(e >= 1e10 ? 0 : 1)}B`
        : e >= 1e6
          ? `${+(e / 1e6).toFixed(e >= 1e7 ? 1 : 2)}M`
          : e >= 1e3
            ? `${+(e / 1e3).toFixed(e >= 1e4 ? 0 : 1)}k`
            : String(e < 10 ? +e.toFixed(1) : Math.round(e)),
  d = (e, t, n = !1) =>
    t === `cost`
      ? n || e >= 1e5
        ? `$${u(e)}`
        : e >= 1e3
          ? `$${Math.round(e).toLocaleString(`en-US`)}`
          : `$${e.toFixed(2)}`
      : t === `tokens` || n || e >= 1e6
        ? u(e)
        : Math.round(e).toLocaleString(`en-US`),
  f = (e, t) => {
    if (!t || e <= 0) return `0%`;
    let n = Math.round((e / t) * 100);
    return n < 1 ? `<1%` : `${n}%`;
  },
  p = (e) => {
    if (e <= 0) return 1;
    let t = 10 ** Math.floor(Math.log10(e));
    for (let n of [1, 1.2, 1.6, 2, 2.4, 3, 4, 5, 6, 8, 10])
      if (n * t >= e) return n * t;
    return 10 * t;
  };
function m({
  companies: e,
  metrics: t = [`tokens`, `cost`, `requests`],
  defaultMetric: s,
  title: u = `This week`,
  previous: m,
  since: h = `last week`,
  kinds: v,
  className: y,
}) {
  let [b, x] = (0, n.useState)(s && t.includes(s) ? s : (t[0] ?? `tokens`)),
    [S, C] = (0, n.useState)(null),
    [w, T] = (0, n.useState)(0),
    E = (0, n.useId)(),
    D = (e) =>
      v?.[e] ??
      c[e] ?? {
        label: e.charAt(0).toUpperCase() + e.slice(1),
        color: `#8a8a8a`,
      },
    O = (t) => e[t]?.color ?? i[t % i.length],
    k = (e) => l(e.usage?.[b]),
    A = t[0] ?? `tokens`,
    j = (0, n.useMemo)(
      () =>
        e.map((e) =>
          [...(e.models ?? [])].sort(
            (e, t) => l(t.usage?.[A]) - l(e.usage?.[A]),
          ),
        ),
      [e, A],
    ),
    M = j.map((e) => e.reduce((e, t) => e + k(t), 0)),
    N = M.reduce((e, t) => e + t, 0),
    P = p(Math.max(b === `cost` ? 0 : N ? 2 : 0, ...M)),
    F = N <= 0,
    I = l(m?.[b]),
    L = I ? Math.round(((N - I) / I) * 100) : null,
    R = (0, n.useMemo)(() => {
      let t = new Map();
      for (let n of e)
        for (let e of n.models ?? [])
          for (let [n, r] of Object.entries(e.tasks ?? {}))
            t.set(n, (t.get(n) ?? 0) + l(r?.[A]));
      return [...t].sort((e, t) => t[1] - e[1]).map(([e]) => e);
    }, [e, A]),
    z = (t, n) =>
      e.reduce(
        (e, r, i) =>
          n !== null && i !== n
            ? e
            : e +
              (r.models ?? []).reduce((e, n) => e + l(n.tasks?.[t]?.[b]), 0),
        0,
      ),
    B = R.reduce((e, t) => e + z(t, S), 0),
    V = (0, n.useRef)(null),
    [H, U] = (0, n.useState)(!1);
  (0, n.useLayoutEffect)(() => {
    let e = V.current;
    if (!e || typeof ResizeObserver > `u`) return;
    let t = () => {
      let t = parseFloat(getComputedStyle(e).columnGap) || 0,
        n = [...e.querySelectorAll(`:scope > button`)];
      U(
        n.some(
          (e) =>
            (e.querySelector(`.ui-muc__value`)?.scrollWidth ?? 0) >
            e.clientWidth + t - 2,
        ),
      );
    };
    t();
    let n = new ResizeObserver(t);
    return (
      n.observe(e),
      e.querySelectorAll(`.ui-muc__value`).forEach((e) => n.observe(e)),
      () => n.disconnect()
    );
  }, [e, b]);
  let W = (e) => {
      let t = [...(V.current?.querySelectorAll(`:scope > button`) ?? [])],
        n = t.indexOf(e.target);
      if (n < 0) return;
      let r = getComputedStyle(e.currentTarget).direction === `rtl`,
        i;
      if (e.key === `ArrowRight`) i = n + (r ? -1 : 1);
      else if (e.key === `ArrowLeft`) i = n + (r ? 1 : -1);
      else if (e.key === `Home`) i = 0;
      else if (e.key === `End`) i = t.length - 1;
      else if (e.key === `Escape`) return C(null);
      else return;
      (e.preventDefault(),
        (i = Math.max(0, Math.min(t.length - 1, i))),
        t[i].focus());
    },
    G = {
      gridTemplateColumns: `repeat(${Math.max(1, e.length)}, minmax(0, 1fr))`,
    },
    K = S === null ? null : e[S],
    q = S !== null && S >= e.length / 2 ? `left` : `right`;
  return (0, r.jsxs)(`section`, {
    className: [`ui-muc`, y].filter(Boolean).join(` `),
    "aria-label": `Model usage, ${u}`,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-model-usage-clean`,
        precedence: `default`,
        children: _,
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-muc__head`,
        children: [
          (0, r.jsxs)(`div`, {
            className: `ui-muc__sum`,
            children: [
              (0, r.jsx)(`p`, { className: `ui-muc__title`, children: u }),
              (0, r.jsxs)(`p`, {
                className: `ui-muc__total`,
                children: [
                  (0, r.jsx)(`b`, {
                    children: (0, r.jsx)(g, { text: d(N, b) }),
                  }),
                  L === null
                    ? null
                    : (0, r.jsxs)(`span`, {
                        className: `ui-muc__change`,
                        "data-down": L < 0 ? `` : void 0,
                        children: [
                          L > 0 ? `+` : ``,
                          (0, r.jsx)(g, { text: `${L}%` }),
                          ` since `,
                          h,
                        ],
                      }),
                ],
              }),
            ],
          }),
          t.length > 1
            ? (0, r.jsx)(`div`, {
                className: `ui-muc__tabs`,
                role: `group`,
                "aria-label": `Measure`,
                children: t.map((e) =>
                  (0, r.jsx)(
                    `button`,
                    {
                      type: `button`,
                      className: `ui-muc__tab`,
                      "aria-pressed": b === e,
                      onClick: () => x(e),
                      children: o[e],
                    },
                    e,
                  ),
                ),
              })
            : null,
        ],
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-muc__chart`,
        children: [
          (0, r.jsx)(`div`, {
            className: `ui-muc__grid`,
            "aria-hidden": `true`,
            children: [1, 0.5, 0].map((e) =>
              (0, r.jsx)(
                `span`,
                {
                  style: { bottom: `${e * 100}%` },
                  children: (0, r.jsx)(`i`, {
                    children: F ? `` : (0, r.jsx)(g, { text: d(P * e, b, !0) }),
                  }),
                },
                e,
              ),
            ),
          }),
          F
            ? (0, r.jsxs)(`p`, {
                className: `ui-muc__empty`,
                children: [
                  `No usage `,
                  u.toLowerCase().startsWith(`this`) ? u.toLowerCase() : `yet`,
                ],
              })
            : null,
          (0, r.jsx)(`div`, {
            ref: V,
            className: `ui-muc__cols`,
            "data-tight": H ? `` : void 0,
            role: `group`,
            "aria-label": `${o[b]} per company`,
            style: G,
            onKeyDown: W,
            onPointerLeave: () => C(null),
            children: e.map((t, n) => {
              let i = M[n];
              return (0, r.jsxs)(
                `button`,
                {
                  type: `button`,
                  className: `ui-muc__col`,
                  tabIndex: n === Math.min(w, e.length - 1) ? 0 : -1,
                  "aria-describedby": S === n ? E : void 0,
                  "aria-label": `${t.name}: ${d(i, b)}`,
                  "data-on": S === n ? `` : void 0,
                  "data-dim": S !== null && S !== n ? `` : void 0,
                  style: {
                    "--ui-muc-c": O(n),
                    "--ui-muc-h": `${(i / P) * 100}%`,
                    animationDelay: `${n * 60}ms`,
                  },
                  onPointerEnter: () => C(n),
                  onFocus: () => {
                    (C(n), T(n));
                  },
                  onBlur: () => C((e) => (e === n ? null : e)),
                  children: [
                    (0, r.jsx)(`span`, {
                      className: `ui-muc__value`,
                      children: (0, r.jsx)(g, { text: d(i, b, !0) }),
                    }),
                    (0, r.jsx)(`span`, {
                      className: `ui-muc__stack`,
                      children: j[n].map((e, t) =>
                        k(e) > 0
                          ? (0, r.jsx)(
                              `i`,
                              {
                                style: {
                                  "--ui-muc-s": a[Math.min(t, a.length - 1)],
                                  flexBasis: `${M[n] ? (k(e) / M[n]) * 100 : 0}%`,
                                },
                              },
                              e.id,
                            )
                          : null,
                      ),
                    }),
                  ],
                },
                t.id,
              );
            }),
          }),
          (0, r.jsx)(`div`, {
            id: E,
            role: `tooltip`,
            className: `ui-muc__tip`,
            "data-open": K ? `` : void 0,
            "data-side": q,
            style:
              S === null
                ? void 0
                : {
                    "--ui-muc-x": `${((S + 0.5) / Math.max(1, e.length)) * 100}%`,
                    "--ui-muc-c": O(S),
                  },
            children:
              K && S !== null
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsxs)(`p`, {
                        className: `ui-muc__tip-head`,
                        children: [
                          K.logo
                            ? (0, r.jsx)(`span`, {
                                className: `ui-muc__tip-logo`,
                                children: K.logo,
                              })
                            : null,
                          (0, r.jsx)(`span`, { dir: `auto`, children: K.name }),
                        ],
                      }),
                      (0, r.jsx)(`ul`, {
                        children: j[S].map((e, t) => {
                          let n = k(e);
                          return (0, r.jsxs)(
                            `li`,
                            {
                              style: {
                                "--ui-muc-s": a[Math.min(t, a.length - 1)],
                              },
                              children: [
                                (0, r.jsx)(`i`, { "aria-hidden": `true` }),
                                (0, r.jsx)(`span`, {
                                  dir: `auto`,
                                  children: e.name,
                                }),
                                (0, r.jsx)(`em`, { children: f(n, M[S]) }),
                                (0, r.jsx)(`b`, { children: d(n, b) }),
                              ],
                            },
                            e.id,
                          );
                        }),
                      }),
                      (0, r.jsxs)(`p`, {
                        className: `ui-muc__tip-total`,
                        children: [
                          (0, r.jsx)(`span`, { children: `Total` }),
                          (0, r.jsx)(`b`, { children: d(M[S], b) }),
                        ],
                      }),
                    ],
                  })
                : null,
          }),
        ],
      }),
      (0, r.jsx)(`div`, {
        className: `ui-muc__axis`,
        "aria-hidden": `true`,
        style: G,
        children: e.map((e, t) =>
          (0, r.jsxs)(
            `span`,
            {
              "data-on": S === t ? `` : void 0,
              "data-dim": S !== null && S !== t ? `` : void 0,
              children: [
                e.logo
                  ? (0, r.jsx)(`span`, {
                      className: `ui-muc__axis-logo`,
                      children: e.logo,
                    })
                  : null,
                (0, r.jsx)(`span`, {
                  className: `ui-muc__axis-name`,
                  title: e.name,
                  children: e.name,
                }),
              ],
            },
            e.id,
          ),
        ),
      }),
      R.length
        ? (0, r.jsxs)(`div`, {
            className: `ui-muc__tasks-wrap`,
            children: [
              (0, r.jsx)(`p`, {
                className: `ui-muc__tasks-title`,
                children: K
                  ? (0, r.jsxs)(r.Fragment, {
                      children: [
                        `Tasks`,
                        K.logo
                          ? (0, r.jsx)(`span`, {
                              className: `ui-muc__tasks-logo`,
                              children: K.logo,
                            })
                          : null,
                        (0, r.jsx)(`b`, { children: K.name }),
                      ],
                    })
                  : `Tasks across all models`,
              }),
              (0, r.jsx)(`ul`, {
                className: `ui-muc__tasks`,
                "aria-label": K
                  ? `Tasks, ${K.name}`
                  : `Tasks across all models`,
                children: R.map((e) => {
                  let t = z(e, S),
                    n = f(t, B),
                    i = D(e);
                  return (0, r.jsxs)(
                    `li`,
                    {
                      className: `ui-muc__task`,
                      "data-none": t <= 0 ? `` : void 0,
                      title: `${i.label}: ${d(t, b)}`,
                      style: { "--ui-muc-k": i.color },
                      children: [
                        (0, r.jsx)(`span`, {
                          className: `ui-muc__icon`,
                          "aria-hidden": `true`,
                          children: i.icon ?? (0, r.jsx)(`i`, {}),
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-muc__task-name`,
                          children: i.label,
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-muc__task-bar`,
                          "aria-hidden": `true`,
                          children: (0, r.jsx)(`i`, {
                            style: { width: `${B ? (t / B) * 100 : 0}%` },
                          }),
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-muc__task-pct`,
                          children: (0, r.jsx)(g, { text: n }),
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-muc__sr`,
                          children: d(t, b),
                        }),
                      ],
                    },
                    e,
                  );
                }),
              }),
            ],
          })
        : null,
    ],
  });
}
var h = () =>
  typeof window < `u` &&
  window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
function g({ text: e }) {
  let [t, i] = (0, n.useState)([{ t: e, k: 0, out: !1 }]),
    a = (0, n.useRef)(0),
    o = (0, n.useRef)(e);
  return (
    (0, n.useLayoutEffect)(() => {
      if (e !== o.current) {
        if (((o.current = e), h()))
          return i([{ t: e, k: ++a.current, out: !1 }]);
        i((t) => [
          ...t.filter((e) => !e.out).map((e) => ({ ...e, out: !0 })),
          { t: e, k: ++a.current, out: !1 },
        ]);
      }
    }, [e]),
    (0, n.useEffect)(() => {
      if (!t.some((e) => e.out)) return;
      let e = window.setTimeout(() => i((e) => e.filter((e) => !e.out)), 520);
      return () => window.clearTimeout(e);
    }, [t]),
    (0, r.jsx)(`span`, {
      className: `ui-muc__roll`,
      children: t.map((e) =>
        (0, r.jsx)(
          `span`,
          {
            "data-out": e.out ? `` : void 0,
            "data-in": e.k > 0 && !e.out ? `` : void 0,
            "aria-hidden": e.out || void 0,
            children: e.t,
          },
          e.k,
        ),
      ),
    })
  );
}
var _ = `/* CSS extracted to .css */`;
export { m as t };

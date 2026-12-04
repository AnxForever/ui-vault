import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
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
            (e.querySelector(`.ui-mu__value`)?.scrollWidth ?? 0) >
            e.clientWidth + t - 2,
        ),
      );
    };
    t();
    let n = new ResizeObserver(t);
    return (
      n.observe(e),
      e.querySelectorAll(`.ui-mu__value`).forEach((e) => n.observe(e)),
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
    className: [`ui-mu`, y].filter(Boolean).join(` `),
    "aria-label": `Model usage, ${u}`,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-model-usage`,
        precedence: `default`,
        children: _,
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-mu__head`,
        children: [
          (0, r.jsxs)(`div`, {
            className: `ui-mu__sum`,
            children: [
              (0, r.jsx)(`p`, { className: `ui-mu__title`, children: u }),
              (0, r.jsxs)(`p`, {
                className: `ui-mu__total`,
                children: [
                  (0, r.jsx)(`b`, {
                    children: (0, r.jsx)(g, { text: d(N, b) }),
                  }),
                  L === null
                    ? null
                    : (0, r.jsxs)(`span`, {
                        className: `ui-mu__change`,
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
                className: `ui-mu__tabs`,
                role: `group`,
                "aria-label": `Measure`,
                children: t.map((e) =>
                  (0, r.jsx)(
                    `button`,
                    {
                      type: `button`,
                      className: `ui-mu__tab`,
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
        className: `ui-mu__chart`,
        children: [
          (0, r.jsx)(`div`, {
            className: `ui-mu__grid`,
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
                className: `ui-mu__empty`,
                children: [
                  `No usage `,
                  u.toLowerCase().startsWith(`this`) ? u.toLowerCase() : `yet`,
                ],
              })
            : null,
          (0, r.jsx)(`div`, {
            ref: V,
            className: `ui-mu__cols`,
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
                  className: `ui-mu__col`,
                  tabIndex: n === Math.min(w, e.length - 1) ? 0 : -1,
                  "aria-describedby": S === n ? E : void 0,
                  "aria-label": `${t.name}: ${d(i, b)}`,
                  "data-on": S === n ? `` : void 0,
                  "data-dim": S !== null && S !== n ? `` : void 0,
                  style: {
                    "--ui-mu-c": O(n),
                    "--ui-mu-h": `${(i / P) * 100}%`,
                    animationDelay: `${n * 60}ms`,
                  },
                  onPointerEnter: () => C(n),
                  onFocus: () => {
                    (C(n), T(n));
                  },
                  onBlur: () => C((e) => (e === n ? null : e)),
                  children: [
                    (0, r.jsx)(`span`, {
                      className: `ui-mu__value`,
                      children: (0, r.jsx)(g, { text: d(i, b, !0) }),
                    }),
                    (0, r.jsx)(`span`, {
                      className: `ui-mu__stack`,
                      children: j[n].map((e, t) =>
                        k(e) > 0
                          ? (0, r.jsx)(
                              `i`,
                              {
                                style: {
                                  "--ui-mu-s": a[Math.min(t, a.length - 1)],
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
            className: `ui-mu__tip`,
            "data-open": K ? `` : void 0,
            "data-side": q,
            style:
              S === null
                ? void 0
                : {
                    "--ui-mu-x": `${((S + 0.5) / Math.max(1, e.length)) * 100}%`,
                    "--ui-mu-c": O(S),
                  },
            children:
              K && S !== null
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsxs)(`p`, {
                        className: `ui-mu__tip-head`,
                        children: [
                          K.logo
                            ? (0, r.jsx)(`span`, {
                                className: `ui-mu__tip-logo`,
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
                                "--ui-mu-s": a[Math.min(t, a.length - 1)],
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
                        className: `ui-mu__tip-total`,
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
        className: `ui-mu__axis`,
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
                      className: `ui-mu__axis-logo`,
                      children: e.logo,
                    })
                  : null,
                (0, r.jsx)(`span`, {
                  className: `ui-mu__axis-name`,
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
            className: `ui-mu__tasks-wrap`,
            children: [
              (0, r.jsx)(`p`, {
                className: `ui-mu__tasks-title`,
                children: K
                  ? (0, r.jsxs)(r.Fragment, {
                      children: [
                        `Tasks`,
                        K.logo
                          ? (0, r.jsx)(`span`, {
                              className: `ui-mu__tasks-logo`,
                              children: K.logo,
                            })
                          : null,
                        (0, r.jsx)(`b`, { children: K.name }),
                      ],
                    })
                  : `Tasks across all models`,
              }),
              (0, r.jsx)(`ul`, {
                className: `ui-mu__tasks`,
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
                      className: `ui-mu__task`,
                      "data-none": t <= 0 ? `` : void 0,
                      title: `${i.label}: ${d(t, b)}`,
                      style: { "--ui-mu-k": i.color },
                      children: [
                        (0, r.jsx)(`span`, {
                          className: `ui-mu__icon`,
                          "aria-hidden": `true`,
                          children: i.icon ?? (0, r.jsx)(`i`, {}),
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-mu__task-name`,
                          children: i.label,
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-mu__task-bar`,
                          "aria-hidden": `true`,
                          children: (0, r.jsx)(`i`, {
                            style: { width: `${B ? (t / B) * 100 : 0}%` },
                          }),
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-mu__task-pct`,
                          children: (0, r.jsx)(g, { text: n }),
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-mu__sr`,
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
      className: `ui-mu__roll`,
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
var _ = `/* CSS extracted to .css */`,
  v = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 1200 1200`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        fill: `#D97757`,
        d: `M 233.959793 800.214905 L 468.644287 668.536987 L 472.590637 657.100647 L 468.644287 650.738403 L 457.208069 650.738403 L 417.986633 648.322144 L 283.892639 644.69812 L 167.597321 639.865845 L 54.926208 633.825623 L 26.577238 627.785339 L 3.3e-05 592.751709 L 2.73832 575.27533 L 26.577238 559.248352 L 60.724873 562.228149 L 136.187973 567.382629 L 249.422867 575.194763 L 331.570496 580.026978 L 453.261841 592.671082 L 472.590637 592.671082 L 475.328857 584.859009 L 468.724915 580.026978 L 463.570557 575.194763 L 346.389313 495.785217 L 219.543671 411.865906 L 153.100723 363.543762 L 117.181267 339.060425 L 99.060455 316.107361 L 91.248367 266.01355 L 123.865784 230.093994 L 167.677887 233.073853 L 178.872513 236.053772 L 223.248367 270.201477 L 318.040283 343.570496 L 441.825592 434.738342 L 459.946411 449.798706 L 467.194672 444.64447 L 468.080597 441.020203 L 459.946411 427.409485 L 392.617493 305.718323 L 320.778564 181.932983 L 288.80542 130.630859 L 280.348999 99.865845 C 277.369171 87.221436 275.194641 76.590698 275.194641 63.624268 L 312.322174 13.20813 L 332.8591 6.604126 L 382.389313 13.20813 L 403.248352 31.328979 L 434.013519 101.71814 L 483.865753 212.537048 L 561.181274 363.221497 L 583.812134 407.919434 L 595.892639 449.315491 L 600.40271 461.959839 L 608.214783 461.959839 L 608.214783 454.711609 L 614.577271 369.825623 L 626.335632 265.61084 L 637.771851 131.516846 L 641.718201 93.745117 L 660.402832 48.483276 L 697.530334 24.000122 L 726.52356 37.852417 L 750.362549 72 L 747.060486 94.067139 L 732.886047 186.201416 L 705.100708 330.52356 L 686.979919 427.167847 L 697.530334 427.167847 L 709.61084 415.087341 L 758.496704 350.174561 L 840.644348 247.490051 L 876.885925 206.738342 L 919.167847 161.71814 L 946.308838 140.29541 L 997.61084 140.29541 L 1035.38269 196.429626 L 1018.469849 254.416199 L 965.637634 321.422852 L 921.825562 378.201538 L 859.006714 462.765259 L 819.785278 530.41626 L 823.409424 535.812073 L 832.75177 534.92627 L 974.657776 504.724915 L 1051.328979 490.872559 L 1142.818848 475.167786 L 1184.214844 494.496582 L 1188.724854 514.147644 L 1172.456421 554.335693 L 1074.604126 578.496765 L 959.838989 601.449829 L 788.939636 641.879272 L 786.845764 643.409485 L 789.261841 646.389343 L 866.255127 653.637634 L 899.194702 655.409424 L 979.812134 655.409424 L 1129.932861 666.604187 L 1169.154419 692.537109 L 1192.671265 724.268677 L 1188.724854 748.429688 L 1128.322144 779.194641 L 1046.818848 759.865845 L 856.590759 714.604126 L 791.355774 698.335754 L 782.335693 698.335754 L 782.335693 703.731567 L 836.69812 756.885986 L 936.322205 846.845581 L 1061.073975 962.81897 L 1067.436279 991.490112 L 1051.409424 1014.120911 L 1034.496704 1011.704712 L 924.885986 929.234924 L 882.604126 892.107544 L 786.845764 811.48999 L 780.483276 811.48999 L 780.483276 819.946289 L 802.550415 852.241699 L 919.087341 1027.409424 L 925.127625 1081.127686 L 916.671204 1098.604126 L 886.469849 1109.154419 L 853.288696 1103.114136 L 785.073914 1007.355835 L 714.684631 899.516785 L 657.906067 802.872498 L 650.979858 806.81897 L 617.476624 1167.704834 L 601.771851 1186.147705 L 565.530212 1200 L 535.328857 1177.046997 L 519.302124 1139.919556 L 535.328857 1066.550537 L 554.657776 970.792053 L 570.362488 894.68457 L 584.536926 800.134277 L 592.993347 768.724976 L 592.429626 766.630859 L 585.503479 767.516968 L 514.22821 865.369263 L 405.825531 1011.865906 L 320.053711 1103.677979 L 299.516815 1111.812256 L 263.919525 1093.369263 L 267.221497 1060.429688 L 287.114136 1031.114136 L 405.825531 880.107361 L 477.422913 786.52356 L 523.651062 732.483276 L 523.328918 724.671265 L 520.590698 724.671265 L 205.288605 929.395935 L 149.154434 936.644409 L 124.993355 914.01355 L 127.973183 876.885986 L 139.409409 864.80542 L 234.201385 799.570435 L 233.879227 799.8927 Z`,
      }),
    }),
  y = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      style: { color: `var(--ui-mu-strong, #000)` },
      children: (0, r.jsx)(`path`, {
        d: `M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z`,
      }),
    }),
  b = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 33.4 32`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      style: { color: `var(--ui-mu-strong, #000)` },
      children: [
        (0, r.jsx)(`path`, {
          d: `M12.8734 20.5407L23.9549 12.3506C24.4982 11.9491 25.2747 12.1057 25.5336 12.7294C26.896 16.0185 26.2873 19.9712 23.5766 22.6851C20.866 25.3989 17.0944 25.9941 13.6471 24.6386L9.88123 26.3843C15.2826 30.0806 21.8416 29.1665 25.9403 25.0601C29.1914 21.8051 30.1983 17.3683 29.2568 13.3673L29.2653 13.3758C27.9 7.49809 29.601 5.14871 33.0853 0.344576C33.1677 0.230667 33.2502 0.116757 33.3327 0L28.7476 4.59055V4.57631L12.8706 20.5436`,
        }),
        (0, r.jsx)(`path`, {
          d: `M10.5867 22.5312C6.70979 18.8234 7.37821 13.0852 10.6862 9.77618C13.1323 7.3271 17.14 6.32755 20.6385 7.79698L24.3959 6.05986C23.719 5.57005 22.8514 5.04322 21.8559 4.67301C17.3562 2.81914 11.969 3.7418 8.31115 7.40114C4.79271 10.9238 3.68626 16.3402 5.58628 20.9621C7.0056 24.4164 4.67893 26.8597 2.3352 29.3259C1.50465 30.2001 0.67126 31.0744 0 31.9999L10.5838 22.534`,
        }),
      ],
    }),
  x = () => {
    let e = `gm` + (0, n.useId)().replace(/[^a-zA-Z0-9_-]/g, ``);
    return (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`defs`, {
          children: (0, r.jsxs)(`linearGradient`, {
            id: e,
            x1: `0`,
            y1: `24`,
            x2: `24`,
            y2: `0`,
            gradientUnits: `userSpaceOnUse`,
            children: [
              (0, r.jsx)(`stop`, { stopColor: `#1C7DFF` }),
              (0, r.jsx)(`stop`, { offset: `0.52`, stopColor: `#1C69FF` }),
              (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#B04DFF` }),
            ],
          }),
        }),
        (0, r.jsx)(`path`, {
          fill: `url(#${e})`,
          d: `M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81`,
        }),
      ],
    });
  },
  S = {
    opus: 15,
    sonnet: 3,
    haiku: 0.8,
    gpt: 10,
    mini: 0.6,
    pro: 30,
    gpro: 7,
    flash: 0.4,
    grok: 6,
    fast: 0.5,
  },
  C = (e, t) => ({
    tokens: t,
    cost: (t / 1e6) * S[e],
    requests: Math.round(t / 2600),
  }),
  w = (e, t, n, r) => ({
    id: e,
    name: t,
    usage: C(e, n),
    tasks: Object.fromEntries(
      Object.entries(r).map(([t, r]) => [t, C(e, Math.round(n * r))]),
    ),
  }),
  T = [
    {
      id: `anthropic`,
      name: `Anthropic`,
      logo: (0, r.jsx)(v, {}),
      models: [
        w(`opus`, `Claude Opus 5.5`, 124e4, {
          analyze: 0.3,
          code: 0.4,
          test: 0.15,
          search: 0.15,
        }),
        w(`sonnet`, `Claude Sonnet 5.5`, 218e4, {
          code: 0.5,
          test: 0.2,
          search: 0.2,
          analyze: 0.1,
        }),
        w(`haiku`, `Claude Haiku 5.5`, 64e4, { search: 0.6, analyze: 0.4 }),
      ],
    },
    {
      id: `openai`,
      name: `OpenAI`,
      logo: (0, r.jsx)(y, {}),
      models: [
        w(`gpt`, `GPT-5.5`, 152e4, { code: 0.35, analyze: 0.35, search: 0.3 }),
        w(`mini`, `GPT-5.5 mini`, 93e4, { search: 0.7, test: 0.3 }),
        w(`pro`, `GPT-5.5 Pro`, 31e4, { analyze: 0.7, code: 0.3 }),
      ],
    },
    {
      id: `google`,
      name: `Google`,
      logo: (0, r.jsx)(x, {}),
      models: [
        w(`gpro`, `Gemini 3 Pro`, 82e4, { analyze: 0.6, search: 0.4 }),
        w(`flash`, `Gemini 3 Flash`, 116e4, { search: 0.8, test: 0.2 }),
      ],
    },
    {
      id: `xai`,
      name: `xAI`,
      logo: (0, r.jsx)(b, {}),
      models: [
        w(`grok`, `Grok 5`, 54e4, { analyze: 0.5, search: 0.5 }),
        w(`fast`, `Grok 5 Fast`, 42e4, { search: 0.6, test: 0.4 }),
      ],
    },
  ],
  E = { tokens: 705e4, cost: 61.2, requests: 2810 },
  D = 14e3;
function O() {
  let [e, t] = (0, n.useState)(0),
    [i, a] = (0, n.useState)(!1),
    o = (0, n.useRef)(!1),
    s = (0, n.useRef)(null);
  return (
    (0, n.useEffect)(() => {
      let e = [],
        n = () => {
          if (o.current || s.current?.contains(document.activeElement)) {
            e.push(window.setTimeout(n, 500));
            return;
          }
          (a(!0),
            e.push(
              window.setTimeout(() => {
                (a(!1), t((e) => e + 1));
              }, 400),
            ));
        };
      return (
        e.push(window.setTimeout(n, D)),
        () => e.forEach((e) => window.clearTimeout(e))
      );
    }, [e]),
    (0, r.jsx)(`div`, {
      ref: s,
      className: `mu-demo`,
      "data-fading": i ? `` : void 0,
      onPointerEnter: () => (o.current = !0),
      onPointerLeave: () => (o.current = !1),
      children: (0, r.jsx)(m, { companies: T, previous: E }, e),
    })
  );
}
export { O as default };

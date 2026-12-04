import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t(),
  i = [
    `var(--aui-blue, #0190fe)`,
    `var(--aui-purple, #a651f0)`,
    `var(--aui-teal, #13b3a0)`,
    `var(--aui-amber, #e8b000)`,
    `var(--aui-pink, #ee3e9e)`,
    `var(--aui-green, #5fc88a)`,
  ],
  a = (e) => typeof e == `number` && Number.isFinite(e),
  o = () =>
    typeof window < `u` &&
    !!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,
  s = (e) => 1 - (1 - e) ** 4,
  c = (e) => {
    let t = Math.abs(e);
    return t >= 0xe8d4a51000
      ? `${+(e / 0xe8d4a51000).toFixed(t >= 0x9184e72a000 ? 0 : 1)}T`
      : t >= 1e9
        ? `${+(e / 1e9).toFixed(t >= 1e10 ? 0 : 1)}B`
        : t >= 1e6
          ? `${+(e / 1e6).toFixed(t >= 1e7 ? 0 : 1)}M`
          : t >= 1e3
            ? `${+(e / 1e3).toFixed(t >= 1e4 ? 0 : 1)}k`
            : t > 0 && t < 1
              ? `${+e.toPrecision(2)}`
              : `${Math.round(e)}`;
  },
  l = (e, t) => {
    try {
      let n = e(t);
      return n == null || n === `` ? c(t) : String(n);
    } catch {
      return c(t);
    }
  };
function u(e) {
  if (!a(e) || e <= 0) return 1;
  let t = e / 2,
    n = 10 ** Math.floor(Math.log10(t));
  return (
    ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((e) => e * n >= t) ?? 10) * n * 2
  );
}
function d(e, t) {
  let n = t - e || Math.abs(t) || 1,
    r = e - n * 0.2,
    i = t + n * 0.2;
  e >= 0 && r < 0 && (r = 0);
  let a = (i - r) / 2,
    o = 10 ** Math.floor(Math.log10(a));
  for (let e of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 15, 20]) {
    let t = e * o,
      n = Math.floor(r / t) * t;
    if (n + 2 * t >= i) return [n, n + 2 * t];
  }
  return [r, i];
}
function f(e, t, r = 640) {
  let i = (0, n.useRef)(null),
    a = (0, n.useRef)(null),
    c = (0, n.useRef)(null),
    [l, u] = (0, n.useState)({ key: t, t: 1 });
  (c.current !== t &&
    ((a.current = c.current === null ? null : i.current), (c.current = t)),
    (0, n.useEffect)(() => {
      if (!a.current || o()) return u({ key: t, t: 1 });
      let e = performance.now(),
        n = 0,
        i = (a) => {
          let o = Math.min(1, (a - e) / r);
          (u({ key: t, t: s(o) }), o < 1 && (n = requestAnimationFrame(i)));
        };
      return ((n = requestAnimationFrame(i)), () => cancelAnimationFrame(n));
    }, [t, r]));
  let d = l.key === t ? l.t : +!a.current,
    f = a.current,
    p =
      d >= 1 || !f
        ? e
        : {
            zero: f.zero + (e.zero - f.zero) * d,
            ys: e.ys.map((e, t) =>
              e.map((n, r) => {
                if (n === null) return null;
                let i = f.ys[t],
                  a =
                    i && i.length > 1 && e.length > 1
                      ? Math.round((r / (e.length - 1)) * (i.length - 1))
                      : 0,
                  o = i?.[a] ?? f.zero;
                return o + (n - o) * d;
              }),
            ),
          };
  return ((i.current = p), p);
}
function p({
  labels: e = [],
  tooltipLabels: t,
  series: o = [],
  variant: s = `line`,
  format: p = c,
  axisFormat: te,
  height: m,
  axis: h,
  tooltip: ne = !0,
  zero: re = !0,
  index: g,
  onIndexChange: ie,
  defaultIndex: ae,
  label: oe = `Chart`,
  emptyText: _ = `No data yet`,
  fill: se,
  className: ce,
}) {
  let v = (0, n.useId)().replace(/:/g, ``),
    y = s === `sparkline`,
    b = s === `bar`,
    x = h === void 0 ? !y : h === !0,
    S = h === void 0 ? !y : h === !0 || h === `x`,
    C = y || (!S && !x),
    w = e.length,
    le = (e) => l(p, e),
    T = (e) => l(te ?? p, e),
    E = (0, n.useMemo)(
      () =>
        o.map((e) =>
          Array.from({ length: w }, (t, n) =>
            a(e.values?.[n]) ? e.values[n] : null,
          ),
        ),
      [o, w],
    ),
    D = (0, n.useMemo)(() => {
      let e = 0;
      return o.map(
        (t) =>
          t.color || (t.previous ? `var(--ui-tr-soft)` : i[e++ % i.length]),
      );
    }, [o]),
    O = E.flat().filter(a),
    k = O.length === 0 || (!y && O.every((e) => e === 0)),
    A = Math.max(0, ...O),
    j = Math.min(0, ...O),
    M = A > 0 && j < 0 ? Math.max(u(A), u(-j)) : 0,
    N = O.length ? Math.min(...O) : 0,
    P = O.length ? Math.max(...O) : 1,
    F = !re && !b && !y && O.length > 0 ? d(N, P) : null,
    I = F ? F[1] : M || (A > 0 || j === 0 ? u(A) : 0),
    L = F ? F[0] : M ? -M : j < 0 ? -u(-j) : 0,
    ue = (e) =>
      y
        ? P === N
          ? 50
          : 10 + ((P - e) / (P - N)) * 80
        : ((I - e) / (I - L)) * 100,
    R = (e) =>
      b ? ((e + 0.5) / Math.max(1, w)) * 100 : w > 1 ? (e / (w - 1)) * 100 : 50,
    z = f(
      {
        ys: E.map((e) => e.map((e) => (e === null ? null : ue(e)))),
        zero: y ? 100 : Math.min(100, Math.max(0, ue(0))),
      },
      JSON.stringify([s, w, E, I, L]),
    ),
    B = (e) =>
      e == null || !a(e) || w === 0
        ? null
        : Math.min(w - 1, Math.max(0, Math.round(e))),
    [V, de] = (0, n.useState)(null),
    H = g !== void 0,
    U = (e) => {
      (H || de(e), e !== (H ? B(g) : V) && ie?.(e));
    },
    W = k ? null : H ? B(g) : (V ?? B(ae)),
    [G, fe] = (0, n.useState)(W ?? 0);
  W !== null && W !== G && fe(W);
  let K = Math.min(G, Math.max(0, w - 1)),
    pe = (e) => {
      let t = e.currentTarget.getBoundingClientRect(),
        n = Math.min(1, Math.max(0, (e.clientX - t.left) / (t.width || 1)));
      return B(b ? Math.min(w - 1, Math.floor(n * w)) : n * (w - 1));
    },
    me = (e) => {
      if (w === 0 || k) return;
      let t = W ?? (e.key === `ArrowLeft` ? w : -1);
      if (e.key === `ArrowRight`) U(Math.min(w - 1, t + 1));
      else if (e.key === `ArrowLeft`) U(Math.max(0, t - 1));
      else if (e.key === `Home`) U(0);
      else if (e.key === `End`) U(w - 1);
      else if (e.key === `Escape`) U(null);
      else return;
      e.preventDefault();
    },
    q = z.ys.map((e) => {
      let t = [];
      return (
        e.forEach((n, r) => {
          n !== null &&
            ((r === 0 || e[r - 1] === null || !t.length) && t.push([]),
            t[t.length - 1].push([R(r), n]));
        }),
        {
          line: t
            .map((e) =>
              e
                .map(
                  ([e, t], n) =>
                    `${n ? `L` : `M`}${e.toFixed(2)},${t.toFixed(2)}`,
                )
                .join(``),
            )
            .join(``),
          area: t
            .filter((e) => e.length > 1)
            .map(
              (e) =>
                `${e.map(([e, t], n) => `${n ? `L` : `M`}${e.toFixed(2)},${t.toFixed(2)}`).join(``)}L${e[e.length - 1][0].toFixed(2)},${z.zero.toFixed(2)}L${e[0][0].toFixed(2)},${z.zero.toFixed(2)}Z`,
            )
            .join(``),
          lone: t.filter((e) => e.length === 1).map((e) => e[0]),
        }
      );
    }),
    he = 100 / Math.max(1, w),
    ge = `min(${(he * (w > 24 ? 0.72 : w > 12 ? 0.62 : 0.5)) / Math.max(1, o.length)}%, 28px)`,
    J = o
      .map((e, t) => ({
        label: e.label,
        previous: !!e.previous,
        color: D[t],
        key: t,
        value: E[t][K] ?? null,
      }))
      .sort(
        (e, t) =>
          Number(e.previous) - Number(t.previous) ||
          (t.value ?? -1 / 0) - (e.value ?? -1 / 0),
      ),
    Y =
      J.find((e) => !e.previous && e.value !== null) ??
      J.find((e) => e.value !== null),
    X = R(K) > 50,
    _e = (0, n.useRef)(null),
    ve = (0, n.useRef)(null),
    Z = (0, n.useRef)(null),
    [Q, ye] = (0, n.useState)(0);
  (0, n.useLayoutEffect)(() => {
    let e = _e.current,
      t = ve.current,
      n = Z.current;
    if (!e || !t || !n) return;
    let r = e.getBoundingClientRect(),
      i = t.getBoundingClientRect(),
      a = n.offsetWidth,
      o = i.left + (R(K) / 100) * i.width,
      s = C ? 8 : 14,
      c = X ? o - s - a : o + s,
      l = r.left + (C ? 0 : 4),
      u = r.right - (C ? 0 : 4) - a,
      d = Math.round(c < l ? l - c : c > u ? Math.max(l, u) - c : 0);
    d !== Q && ye(d);
  });
  let be = [0, Math.round(w / 2 - 0.5), w - 1].filter(
      (e, t, n) => e >= 0 && n.indexOf(e) === t,
    ),
    xe = (t ?? e)[K] ?? e[K] ?? ``,
    $ = W !== null || void 0;
  return (0, r.jsxs)(r.Fragment, {
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-trend-chart`,
        precedence: `default`,
        children: ee,
      }),
      (0, r.jsxs)(`div`, {
        className: [`ui-tr`, ce].filter(Boolean).join(` `),
        "data-variant": s,
        "data-axis": x ? `both` : S ? `x` : void 0,
        style: m ? { "--ui-tr-h": `${Math.max(16, m)}px` } : void 0,
        ref: _e,
        children: [
          x &&
            (0, r.jsx)(`div`, {
              className: `ui-tr__yaxis`,
              "aria-hidden": `true`,
              children:
                !k &&
                (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsx)(`span`, { children: T(I) }),
                    (0, r.jsx)(`span`, { children: T((I + L) / 2) }),
                    (0, r.jsx)(`span`, { children: T(L) }),
                  ],
                }),
            }),
          (0, r.jsxs)(`div`, {
            className: `ui-tr__plot`,
            tabIndex: k ? void 0 : 0,
            role: `group`,
            "aria-label": k
              ? `${oe} – ${_}`
              : `${oe} – use the arrow keys to read the values`,
            "data-empty": k || void 0,
            ref: ve,
            onPointerMove: (e) => U(pe(e)),
            onPointerDown: (e) => U(pe(e)),
            onPointerLeave: (e) => e.pointerType === `mouse` && U(null),
            onBlur: () => U(null),
            onKeyDown: me,
            children: [
              !y &&
                (S || x) &&
                (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsx)(`span`, {
                      className: `ui-tr__grid`,
                      style: { top: `0%` },
                    }),
                    (0, r.jsx)(`span`, {
                      className: `ui-tr__grid`,
                      style: { top: `50%` },
                    }),
                    (0, r.jsx)(`span`, {
                      className: `ui-tr__grid`,
                      style: { top: `100%` },
                    }),
                  ],
                }),
              !y &&
                L < 0 &&
                I > 0 &&
                (0, r.jsx)(`span`, {
                  className: `ui-tr__grid`,
                  "data-zero": ``,
                  style: { top: `${z.zero}%` },
                }),
              k &&
                (0, r.jsx)(`p`, {
                  className: `ui-tr__empty`,
                  title: _,
                  children: _,
                }),
              b
                ? (0, r.jsx)(`div`, {
                    className: `ui-tr__bars`,
                    "aria-hidden": `true`,
                    children: z.ys.map((e, t) =>
                      e.map((e, n) =>
                        e === null
                          ? null
                          : (0, r.jsx)(
                              `span`,
                              {
                                className: `ui-tr__bar`,
                                "data-previous": o[t].previous || void 0,
                                "data-neg": e > z.zero || void 0,
                                "data-dim": (W !== null && W !== n) || void 0,
                                style: {
                                  left: `calc(${(n + 0.5) * he}% + ${t - o.length / 2} * ${ge} + 1px)`,
                                  width: `calc(${ge} - 2px)`,
                                  top: `${Math.min(e, z.zero)}%`,
                                  height: `${Math.abs(z.zero - e)}%`,
                                  background: D[t],
                                  animationDelay: `${Math.min(n, 30) * 18}ms`,
                                },
                              },
                              `${t}-${n}`,
                            ),
                      ),
                    ),
                  })
                : (0, r.jsxs)(`svg`, {
                    className: `ui-tr__lines`,
                    viewBox: `0 0 100 100`,
                    preserveAspectRatio: `none`,
                    "aria-hidden": `true`,
                    children: [
                      (s === `area` || y) &&
                        (0, r.jsx)(`defs`, {
                          children: o.map((e, t) =>
                            (0, r.jsxs)(
                              `linearGradient`,
                              {
                                id: `${v}-f${t}`,
                                x1: `0`,
                                y1: `0`,
                                x2: `0`,
                                y2: `1`,
                                children: [
                                  (0, r.jsx)(`stop`, {
                                    offset: `0`,
                                    stopColor: D[t],
                                    stopOpacity:
                                      se?.opacity ?? (y ? 0.16 : 0.2),
                                  }),
                                  (0, r.jsx)(`stop`, {
                                    offset: Math.min(
                                      1,
                                      Math.max(0.05, se?.fade ?? 1),
                                    ),
                                    stopColor: D[t],
                                    stopOpacity: `0`,
                                  }),
                                ],
                              },
                              t,
                            ),
                          ),
                        }),
                      (s === `area` || y) &&
                        o.map((e, t) =>
                          e.previous
                            ? null
                            : (0, r.jsx)(
                                `path`,
                                {
                                  className: `ui-tr__fill`,
                                  d: q[t].area,
                                  fill: `url(#${v}-f${t})`,
                                },
                                `a${t}`,
                              ),
                        ),
                      o.map((e, t) =>
                        (0, r.jsx)(
                          `path`,
                          {
                            className: `ui-tr__line`,
                            "data-previous": e.previous || void 0,
                            d: q[t].line,
                            stroke: D[t],
                            vectorEffect: `non-scaling-stroke`,
                          },
                          t,
                        ),
                      ),
                    ],
                  }),
              !b &&
                q.flatMap((e, t) =>
                  e.lone.map(([e, n]) =>
                    (0, r.jsx)(
                      `span`,
                      {
                        className: `ui-tr__point`,
                        style: {
                          left: `${e}%`,
                          top: `${n}%`,
                          background: D[t],
                        },
                        "aria-hidden": `true`,
                      },
                      `p${t}-${e}`,
                    ),
                  ),
                ),
              !b &&
                (0, r.jsxs)(`div`, {
                  className: `ui-tr__marker`,
                  "data-open": $,
                  "aria-hidden": `true`,
                  children: [
                    !y &&
                      (0, r.jsx)(`span`, {
                        className: `ui-tr__guide`,
                        style: { left: `${R(K)}%` },
                      }),
                    o.map((e, t) =>
                      z.ys[t][K] == null
                        ? null
                        : (0, r.jsx)(
                            `span`,
                            {
                              className: `ui-tr__dot`,
                              "data-previous": e.previous || void 0,
                              style: {
                                left: `${R(K)}%`,
                                top: `${z.ys[t][K]}%`,
                                background: D[t],
                              },
                            },
                            t,
                          ),
                    ),
                  ],
                }),
              ne
                ? C
                  ? (0, r.jsxs)(`div`, {
                      className: `ui-tr__tag`,
                      "data-open": $,
                      "data-side": X ? `left` : `right`,
                      ref: Z,
                      style: {
                        left: `${R(K)}%`,
                        top: `${Y && z.ys[Y.key][K] != null ? z.ys[Y.key][K] : 50}%`,
                        "--ui-tr-nudge": `${Q}px`,
                      },
                      role: `status`,
                      "aria-live": `polite`,
                      children: [
                        Y &&
                          Y.value !== null &&
                          (0, r.jsx)(`b`, { children: le(Y.value) }),
                        (0, r.jsx)(`span`, { dir: `auto`, children: xe }),
                      ],
                    })
                  : (0, r.jsxs)(`div`, {
                      className: `ui-tr__tooltip`,
                      "data-open": $,
                      "data-side": X ? `left` : `right`,
                      ref: Z,
                      style: { left: `${R(K)}%`, "--ui-tr-nudge": `${Q}px` },
                      role: `status`,
                      "aria-live": `polite`,
                      children: [
                        (0, r.jsx)(`p`, {
                          className: `ui-tr__date`,
                          dir: `auto`,
                          children: xe,
                        }),
                        (0, r.jsx)(`ul`, {
                          children: J.map((e) =>
                            (0, r.jsxs)(
                              `li`,
                              {
                                children: [
                                  (0, r.jsx)(`span`, {
                                    className: `ui-tr__swatch`,
                                    "data-previous": e.previous || void 0,
                                    style: { "--ui-tr-c": e.color },
                                  }),
                                  (0, r.jsx)(`span`, {
                                    className: `ui-tr__label`,
                                    dir: `auto`,
                                    children: e.label,
                                  }),
                                  (0, r.jsx)(`span`, {
                                    className: `ui-tr__num`,
                                    children:
                                      e.value === null ? `—` : le(e.value),
                                  }),
                                ],
                              },
                              e.key,
                            ),
                          ),
                        }),
                      ],
                    })
                : null,
            ],
          }),
          S &&
            (0, r.jsx)(`div`, {
              className: `ui-tr__xaxis`,
              "aria-hidden": `true`,
              children: be.map((t) =>
                (0, r.jsx)(
                  `span`,
                  {
                    style: { left: `${R(t)}%` },
                    "data-edge":
                      !b && w > 1
                        ? t === 0
                          ? `start`
                          : t === w - 1
                            ? `end`
                            : void 0
                        : void 0,
                    "data-mid": (t !== 0 && t !== w - 1) || void 0,
                    children: e[t],
                  },
                  t,
                ),
              ),
            }),
        ],
      }),
    ],
  });
}
var ee = `/* CSS extracted to .css */`;
export { p as t };

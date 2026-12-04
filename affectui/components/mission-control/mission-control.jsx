import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t(),
  i = [
    { id: `needs`, label: `Needs you` },
    { id: `running`, label: `Running` },
    { id: `done`, label: `Done` },
  ],
  a = (e) =>
    e === `waiting` || e === `failed`
      ? `needs`
      : e === `running`
        ? `running`
        : `done`,
  o = {
    waiting: `Waiting for you`,
    running: `Running`,
    done: `Done`,
    failed: `Failed`,
  },
  s = (e) => e === `running` || e === `waiting`,
  c = (e) =>
    e === `waiting` || e === `done` || e === `failed` ? e : `running`,
  l = (e) =>
    e instanceof Date
      ? e.getTime()
      : typeof e == `number`
        ? e
        : typeof e == `string`
          ? Date.parse(e)
          : NaN,
  u = (e) =>
    typeof e == `number` && Number.isFinite(e) && e >= 0 ? e : void 0,
  d = (e) => String(e).padStart(2, `0`),
  f = (e) => {
    if (!Number.isFinite(e)) return `—`;
    let t = Math.max(0, Math.floor(e / 1e3));
    if (t < 60) return `${t}s`;
    let n = Math.floor(t / 60);
    if (n < 60) return `${n}m ${d(t % 60)}s`;
    let r = Math.floor(n / 60);
    return r < 24 ? `${r}h ${d(n % 60)}m` : `${Math.floor(r / 24)}d ${r % 24}h`;
  },
  p = new Intl.NumberFormat(`en`, {
    notation: `compact`,
    maximumFractionDigits: 1,
  }),
  m = new Intl.NumberFormat(`en`),
  h = { subs: new Set(), id: 0 },
  g = (e) => {
    let [t, r] = (0, n.useState)(() => Date.now());
    return (
      (0, n.useEffect)(() => {
        if (!e) return;
        let t = () => r(Date.now());
        return (
          t(),
          h.subs.add(t),
          (h.id ||= window.setInterval(() => h.subs.forEach((e) => e()), 1e3)),
          () => {
            (h.subs.delete(t),
              h.subs.size || (window.clearInterval(h.id), (h.id = 0)));
          }
        );
      }, [e]),
      t
    );
  },
  _ = ({ since: e, fixed: t }) => {
    let n = g(e !== void 0);
    return (0, r.jsx)(r.Fragment, { children: f(e === void 0 ? t : n - e) });
  },
  v = () =>
    typeof window < `u` &&
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  y = `cubic-bezier(0.32, 0.72, 0.24, 1)`,
  b = {
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 1.4,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
  },
  x = () =>
    (0, r.jsxs)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 14 14`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M7 1.2c.4 2.9 1.9 4.4 4.8 4.8-2.9.4-4.4 1.9-4.8 4.8C6.6 7.9 5.1 6.4 2.2 6 5.1 5.6 6.6 4.1 7 1.2Z`,
          fill: `currentColor`,
        }),
        (0, r.jsx)(`circle`, {
          cx: `11.6`,
          cy: `11.4`,
          r: `1.1`,
          fill: `currentColor`,
          opacity: `0.55`,
        }),
      ],
    }),
  S = ({ status: e }) =>
    (0, r.jsxs)(`span`, {
      className: `ui-ai__state-icon`,
      "data-status": e,
      "aria-hidden": `true`,
      children: [
        e === `running` &&
          (0, r.jsxs)(`svg`, {
            width: `12`,
            height: `12`,
            viewBox: `0 0 12 12`,
            children: [
              (0, r.jsx)(`circle`, {
                cx: `6`,
                cy: `6`,
                r: `4.6`,
                fill: `none`,
                stroke: `currentColor`,
                strokeOpacity: `0.25`,
                strokeWidth: `1.6`,
              }),
              (0, r.jsx)(`path`, {
                d: `M6 1.4a4.6 4.6 0 0 1 4.6 4.6`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1.6`,
                strokeLinecap: `round`,
              }),
            ],
          }),
        e === `waiting` &&
          (0, r.jsx)(`svg`, {
            width: `12`,
            height: `12`,
            viewBox: `0 0 12 12`,
            children: (0, r.jsx)(`path`, {
              d: `M6 1.6 11 10.2H1L6 1.6Z`,
              fill: `currentColor`,
            }),
          }),
        e === `done` &&
          (0, r.jsx)(`svg`, {
            width: `12`,
            height: `12`,
            viewBox: `0 0 12 12`,
            children: (0, r.jsx)(`circle`, {
              cx: `6`,
              cy: `6`,
              r: `3.4`,
              fill: `currentColor`,
            }),
          }),
        e === `failed` &&
          (0, r.jsxs)(`svg`, {
            width: `12`,
            height: `12`,
            viewBox: `0 0 12 12`,
            children: [
              (0, r.jsx)(`circle`, {
                cx: `6`,
                cy: `6`,
                r: `4.8`,
                fill: `currentColor`,
              }),
              (0, r.jsx)(`path`, {
                d: `M6 3.6v2.8M6 8.3v.1`,
                stroke: `#fff`,
                strokeWidth: `1.5`,
                strokeLinecap: `round`,
              }),
            ],
          }),
      ],
    }),
  C = () =>
    (0, r.jsx)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 12 12`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M7.6 1.6a2.6 2.6 0 0 0-2.4 3.5L1.7 8.6a1.1 1.1 0 0 0 1.6 1.6l3.5-3.5a2.6 2.6 0 0 0 3.5-2.4l-1.5 1.1-1.5-.4-.4-1.5 1.1-1.5c-.1 0-.3-.4-.4-.4Z`,
        ...b,
        strokeWidth: 1.2,
      }),
    }),
  ee = () =>
    (0, r.jsxs)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 12 12`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`circle`, {
          cx: `5.2`,
          cy: `5.2`,
          r: `3.3`,
          ...b,
          strokeWidth: 1.2,
        }),
        (0, r.jsx)(`path`, { d: `m7.7 7.7 2.6 2.6`, ...b, strokeWidth: 1.2 }),
      ],
    }),
  te = () =>
    (0, r.jsxs)(`svg`, {
      width: `13`,
      height: `13`,
      viewBox: `0 0 14 14`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`rect`, {
          x: `1.8`,
          y: `2.2`,
          width: `3.2`,
          height: `9.6`,
          rx: `1`,
          ...b,
          strokeWidth: 1.2,
        }),
        (0, r.jsx)(`rect`, {
          x: `8.9`,
          y: `2.2`,
          width: `3.2`,
          height: `6.4`,
          rx: `1`,
          ...b,
          strokeWidth: 1.2,
        }),
      ],
    }),
  ne = () =>
    (0, r.jsx)(`svg`, {
      width: `13`,
      height: `13`,
      viewBox: `0 0 14 14`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M2.2 3.6h9.6M2.2 7h9.6M2.2 10.4h9.6`,
        ...b,
        strokeWidth: 1.2,
      }),
    }),
  re = () =>
    (0, r.jsx)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 12 12`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M6 2.2v7.6M2.2 6h7.6`,
        ...b,
        strokeWidth: 1.5,
      }),
    });
function w({
  tasks: e,
  onApprove: t,
  onReject: d,
  onRetry: f,
  onOpen: h,
  title: g = `Agent inbox`,
  action: b,
  view: w,
  defaultView: T = `board`,
  onViewChange: E,
  lanes: D,
  highlight: O,
  className: k,
}) {
  let A = (0, n.useId)(),
    j = (0, n.useRef)(null),
    [M, N] = (0, n.useState)(T),
    P = w ?? M,
    [F, I] = (0, n.useState)(null),
    [L, ae] = (0, n.useState)({}),
    R = new Map(),
    z = (Array.isArray(e) ? e : [])
      .filter((e) => !!e && typeof e == `object`)
      .map((e) => {
        let t = String(e.id ?? ``),
          n = R.get(t) ?? 0;
        R.set(t, n + 1);
        let r = n ? `${t}#${n}` : t,
          i = L[r] ? { ...e, ...L[r] } : e,
          a = (Array.isArray(i.steps) ? i.steps : [])
            .filter(
              (e) =>
                !!e &&
                typeof e == `object` &&
                String(e.label ?? ``).trim() !== ``,
            )
            .map((e) => ({
              label: String(e.label),
              time: e.time ? String(e.time) : void 0,
            }));
        return {
          ...i,
          key: r,
          src: e,
          status: c(i.status),
          title: String(i.title ?? ``).trim() || `Untitled task`,
          steps: a,
        };
      }),
    B = (0, n.useRef)({});
  for (let e of z) B.current[e.key] ??= Date.now();
  let V = (e) => {
      if (!s(e.status)) return;
      let t = l(e.startedAt);
      return Number.isFinite(t) ? t : B.current[e.key] - (u(e.elapsed) ?? 0);
    },
    [H, U] = (0, n.useState)(() =>
      Object.fromEntries(z.map((e) => [e.key, a(e.status)])),
    ),
    W = z.map((e) => `${e.key}:${a(e.status)}`).join(`|`);
  (0, n.useEffect)(() => {
    if (!z.some((e) => H[e.key] !== a(e.status))) return;
    let e = window.setTimeout(
      () => U(Object.fromEntries(z.map((e) => [e.key, a(e.status)]))),
      v() ? 0 : 900,
    );
    return () => window.clearTimeout(e);
  }, [W]);
  let G = (e) => H[e.key] ?? a(e.status),
    K = (0, n.useRef)(new Map()),
    q = (0, n.useRef)(new Map()),
    J = JSON.stringify(H) + P,
    Y = (0, n.useRef)(J);
  (j.current &&
    Y.current !== J &&
    (q.current = new Map(
      [...K.current].map(([e, t]) => [e, t.getBoundingClientRect()]),
    )),
    (0, n.useLayoutEffect)(() => {
      if (Y.current !== J && ((Y.current = J), !v()))
        for (let [e, t] of K.current) {
          let n = q.current.get(e);
          if (!n) {
            t.animate(
              [
                { opacity: 0, transform: `translateY(6px)` },
                { opacity: 1, transform: `none` },
              ],
              { duration: 380, easing: y },
            );
            continue;
          }
          let r = t.getBoundingClientRect(),
            i = n.left - r.left,
            a = n.top - r.top;
          (Math.abs(i) < 1 && Math.abs(a) < 1) ||
            t.animate(
              [
                { transform: `translate(${i}px, ${a}px)`, zIndex: 2 },
                { transform: `none`, zIndex: 2 },
              ],
              { duration: 560, easing: y },
            );
        }
    }, [J]));
  let X = (e, t, n, r) => {
      if (r) return r(e.src);
      ae((r) => ({
        ...r,
        [e.key]: {
          status: t,
          startedAt: Date.now(),
          steps: [...(e.steps ?? []), { label: n, time: `now` }],
        },
      }));
    },
    Z = (e) => I((t) => (t === e ? null : e)),
    oe = (e) => {
      e.key === `Escape` &&
        F &&
        (e.stopPropagation(),
        K.current
          .get(F)
          ?.querySelector(`.ui-ai__card-main`)
          ?.focus({ preventScroll: !0 }),
        I(null));
    },
    se = (e) => {
      (N(e), E?.(e));
    },
    ce = (e) => {
      let n = F === e.key,
        i = (e.steps ?? []).slice(-4),
        a = u(e.elapsed),
        s = e.status !== `failed` && (e.status !== `done` || a !== void 0),
        c = u(e.sources),
        l = u(e.tools),
        g = typeof e.description == `string` ? e.description.trim() : ``,
        v = String(e.agent ?? ``).trim(),
        y = `${A}-${encodeURIComponent(e.key)}`,
        b =
          e.status === `done`
            ? s
              ? `Done in`
              : o.done
            : e.status === `failed`
              ? o.failed
              : `${o[e.status]} ·`;
      return (0, r.jsxs)(
        `li`,
        {
          "data-id": e.id,
          className: `ui-ai__card`,
          "data-faded": O && e.id !== O ? `` : void 0,
          "data-status": e.status,
          "data-open": n ? `` : void 0,
          ref: (t) => {
            t ? K.current.set(e.key, t) : K.current.delete(e.key);
          },
          children: [
            (0, r.jsxs)(`button`, {
              type: `button`,
              className: `ui-ai__card-main`,
              "aria-expanded": n,
              "aria-controls": y,
              onClick: () => Z(e.key),
              children: [
                (0, r.jsxs)(`span`, {
                  className: `ui-ai__title-row`,
                  children: [
                    (0, r.jsx)(`span`, {
                      className: `ui-ai__spark`,
                      children: (0, r.jsx)(x, {}),
                    }),
                    (0, r.jsx)(`span`, {
                      className: `ui-ai__title`,
                      dir: `auto`,
                      title: e.title,
                      children: e.title,
                    }),
                  ],
                }),
                g &&
                  (0, r.jsx)(`span`, {
                    className: `ui-ai__desc`,
                    dir: `auto`,
                    children: g,
                  }),
                (0, r.jsxs)(`span`, {
                  className: `ui-ai__foot`,
                  children: [
                    (0, r.jsxs)(`span`, {
                      className: `ui-ai__state`,
                      "data-status": e.status,
                      "data-bare": s ? void 0 : ``,
                      children: [
                        (0, r.jsx)(S, { status: e.status }),
                        (0, r.jsx)(`span`, {
                          className: `ui-ai__state-word`,
                          children: b,
                        }),
                        s &&
                          (0, r.jsx)(`span`, {
                            className: `ui-ai__time`,
                            children: (0, r.jsx)(_, {
                              since: V(e),
                              fixed: a ?? 0,
                            }),
                          }),
                      ],
                    }),
                    (0, r.jsxs)(`span`, {
                      className: `ui-ai__meta`,
                      children: [
                        c !== void 0 &&
                          (0, r.jsxs)(`span`, {
                            title: `Sources read: ${m.format(c)}`,
                            children: [(0, r.jsx)(ee, {}), p.format(c)],
                          }),
                        l !== void 0 &&
                          (0, r.jsxs)(`span`, {
                            title: `Tool calls: ${m.format(l)}`,
                            children: [(0, r.jsx)(C, {}), p.format(l)],
                          }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, r.jsx)(`div`, {
              id: y,
              className: `ui-ai__fold`,
              "data-open": n ? `` : void 0,
              inert: !n,
              children: (0, r.jsx)(`div`, {
                className: `ui-ai__clip`,
                children: (0, r.jsxs)(`div`, {
                  className: `ui-ai__more`,
                  children: [
                    v &&
                      (0, r.jsx)(`div`, {
                        className: `ui-ai__agent`,
                        dir: `auto`,
                        children: v,
                      }),
                    i.length > 0 &&
                      (0, r.jsx)(`ol`, {
                        className: `ui-ai__steps`,
                        children: i.map((e, t) =>
                          (0, r.jsxs)(
                            `li`,
                            {
                              "data-last": t === i.length - 1 ? `` : void 0,
                              children: [
                                (0, r.jsx)(`span`, {
                                  dir: `auto`,
                                  children: e.label,
                                }),
                                e.time &&
                                  (0, r.jsx)(`time`, {
                                    dir: `auto`,
                                    children: e.time,
                                  }),
                              ],
                            },
                            t,
                          ),
                        ),
                      }),
                    (0, r.jsxs)(`div`, {
                      className: `ui-ai__actions`,
                      children: [
                        e.status === `waiting` &&
                          (0, r.jsxs)(r.Fragment, {
                            children: [
                              (0, r.jsx)(`button`, {
                                type: `button`,
                                className: `ui-ai__btn`,
                                onClick: () =>
                                  X(e, `failed`, `You rejected the request`, d),
                                children: `Reject`,
                              }),
                              (0, r.jsx)(`button`, {
                                type: `button`,
                                className: `ui-ai__btn ui-ai__btn--primary`,
                                onClick: () =>
                                  X(
                                    e,
                                    `running`,
                                    `You approved – continuing`,
                                    t,
                                  ),
                                children: `Approve`,
                              }),
                            ],
                          }),
                        e.status === `failed` &&
                          (0, r.jsx)(`button`, {
                            type: `button`,
                            className: `ui-ai__btn ui-ai__btn--primary`,
                            onClick: () => X(e, `running`, `Retrying`, f),
                            children: `Retry`,
                          }),
                        (e.status === `running` || e.status === `done`) &&
                          h &&
                          (0, r.jsx)(`button`, {
                            type: `button`,
                            className: `ui-ai__btn`,
                            onClick: () => h(e),
                            children: `Open`,
                          }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          ],
        },
        e.key,
      );
    },
    le = (e) => (e > 999 ? `999+` : String(e)),
    Q = Object.fromEntries(
      i.map((e) => [e.id, z.filter((t) => G(t) === e.id).length]),
    ),
    $ = z.filter((e) => e.status === `waiting` || e.status === `failed`).length,
    ue = `${$} ${$ === 1 ? `needs` : `need`} you, ${z.filter((e) => e.status === `running`).length} running`;
  return (0, r.jsxs)(`div`, {
    ref: j,
    className: [`ui-ai`, k].filter(Boolean).join(` `),
    "data-view": P,
    onKeyDown: oe,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-agent-inbox`,
        precedence: `default`,
        children: ie,
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-ai__bar`,
        children: [
          (0, r.jsxs)(`span`, {
            className: `ui-ai__heading`,
            children: [
              (0, r.jsx)(`span`, {
                className: `ui-ai__crumb`,
                children: `Agents`,
              }),
              (0, r.jsx)(`span`, {
                className: `ui-ai__slash`,
                "aria-hidden": `true`,
                children: `/`,
              }),
              (0, r.jsx)(`span`, {
                className: `ui-ai__heading-title`,
                title: g,
                children: g,
              }),
            ],
          }),
          (0, r.jsxs)(`div`, {
            className: `ui-ai__tools`,
            children: [
              b &&
                (0, r.jsxs)(`button`, {
                  type: `button`,
                  className: `ui-ai__action`,
                  "aria-label": b.label,
                  title: b.label,
                  onClick: b.onClick,
                  children: [
                    (0, r.jsx)(re, {}),
                    (0, r.jsx)(`span`, {
                      className: `ui-ai__action-label`,
                      children: b.label,
                    }),
                  ],
                }),
              (w === void 0 || E) &&
                (0, r.jsx)(`div`, {
                  className: `ui-ai__views`,
                  role: `radiogroup`,
                  "aria-label": `Layout`,
                  children: [`board`, `list`].map((e) =>
                    (0, r.jsxs)(
                      `button`,
                      {
                        type: `button`,
                        role: `radio`,
                        "aria-checked": P === e,
                        className: `ui-ai__view`,
                        onClick: () => se(e),
                        children: [
                          e === `board`
                            ? (0, r.jsx)(te, {})
                            : (0, r.jsx)(ne, {}),
                          e === `board` ? `Board` : `List`,
                        ],
                      },
                      e,
                    ),
                  ),
                }),
            ],
          }),
        ],
      }),
      (0, r.jsx)(`div`, {
        className: `ui-ai__lanes`,
        children: i
          .filter((e) => !D || D.includes(e.id))
          .map((e) =>
            (0, r.jsxs)(
              `section`,
              {
                className: `ui-ai__lane`,
                "aria-label": e.label,
                children: [
                  (0, r.jsxs)(`header`, {
                    className: `ui-ai__lane-head`,
                    children: [
                      (0, r.jsx)(`span`, {
                        className: `ui-ai__lane-spark`,
                        "aria-hidden": `true`,
                        children: (0, r.jsx)(x, {}),
                      }),
                      (0, r.jsx)(`span`, {
                        className: `ui-ai__lane-name`,
                        children: e.label,
                      }),
                      (0, r.jsx)(`span`, {
                        className: `ui-ai__count`,
                        title: Q[e.id] > 999 ? m.format(Q[e.id]) : void 0,
                        children: le(Q[e.id]),
                      }),
                    ],
                  }),
                  (0, r.jsxs)(`ul`, {
                    className: `ui-ai__cards`,
                    children: [
                      z.filter((t) => G(t) === e.id).map(ce),
                      Q[e.id] === 0 &&
                        (0, r.jsx)(`li`, {
                          className: `ui-ai__empty`,
                          children: `Nothing here`,
                        }),
                    ],
                  }),
                ],
              },
              e.id,
            ),
          ),
      }),
      (0, r.jsx)(`span`, {
        className: `ui-ai__sr`,
        "aria-live": `polite`,
        children: ue,
      }),
    ],
  });
}
var ie = `/* CSS extracted to .css */`;
export { w as t };

import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t(),
  i = {
    title: `Background tasks`,
    running: `running`,
    needsYou: `need you`,
    needsYouOne: `needs you`,
    needsYouBadge: `Needs you`,
    paused: `Paused`,
    pausedCount: `paused`,
    done: `Done`,
    pause: `Pause`,
    resume: `Resume`,
    open: `Open`,
    openAll: `Open Tasks`,
    empty: `Nothing running right now`,
    idle: `No tasks running`,
  },
  a = new Intl.NumberFormat(`en-US`),
  o = (e) => (typeof e == `number` && Number.isFinite(e) ? e : 0),
  s = (e) => {
    if (e.state === `done`) return 1;
    let t = Math.max(0, o(e.total));
    return t > 0 ? Math.min(1, Math.max(0, o(e.done) / t)) : 0;
  },
  c = (e, t) =>
    e.state === `done`
      ? `var(--ui-rn-blue)`
      : e.state === `paused`
        ? `var(--ui-rn-muted)`
        : t <= 0.25
          ? `var(--ui-rn-orange)`
          : t <= 0.5
            ? `var(--ui-rn-amber)`
            : `var(--ui-rn-teal)`;
function l({
  tasks: e,
  onPause: t,
  onResume: o,
  onOpen: s,
  onOpenAll: c,
  defaultOpen: l = !1,
  open: d,
  onOpenChange: p,
  align: m = `end`,
  labels: h,
  className: g,
}) {
  let x = {
      ...i,
      ...(h?.needsYou && !h.needsYouOne ? { needsYouOne: h.needsYou } : null),
      ...h,
    },
    S = (Array.isArray(e) ? e : []).filter(
      (e) => !!e && typeof e == `object` && !!e.id,
    ),
    [C, w] = (0, n.useState)(l),
    T = d ?? C,
    E = (e) => {
      (d === void 0 && w(e), p?.(e));
    },
    D = (0, n.useRef)(null),
    O = (0, n.useRef)(null),
    k = (0, n.useRef)(null),
    A = (0, n.useId)(),
    j = S.filter((e) => e.state === `running`).length,
    M = S.filter((e) => e.state === `needs-you`).length,
    N = M === 1 ? x.needsYouOne : x.needsYou,
    P = S.filter((e) => e.state === `paused`).length;
  (0, n.useEffect)(() => {
    if (!T) return;
    let e = (e) => {
      D.current?.contains(e.target) || E(!1);
    };
    return (
      document.addEventListener(`pointerdown`, e),
      () => document.removeEventListener(`pointerdown`, e)
    );
  });
  let F = (0, n.useRef)(null),
    [I, L] = (0, n.useState)(0);
  (0, n.useLayoutEffect)(() => {
    if (!T) return;
    let e = () => {
      let e = F.current,
        t = D.current;
      if (!e || !t) return;
      let n = t.getBoundingClientRect(),
        r = e.offsetWidth,
        i = getComputedStyle(t).direction === `rtl`,
        a = (m === `start`) === i ? n.right - r : n.left,
        o = document.documentElement.clientWidth,
        s =
          a < 16
            ? 16 - a
            : a + r > o - 16
              ? Math.max(16 - a, o - 16 - a - r)
              : 0;
      L(Math.round(s));
    };
    (e(), window.addEventListener(`resize`, e));
    let t = typeof ResizeObserver > `u` ? null : new ResizeObserver(e);
    return (
      D.current && t?.observe(D.current),
      () => {
        (window.removeEventListener(`resize`, e), t?.disconnect());
      }
    );
  }, [T, m]);
  let [R, z] = (0, n.useState)(``),
    B = (0, n.useRef)(null);
  (0, n.useEffect)(() => {
    let e = B.current,
      t = new Map(S.map((e) => [e.id, e.state]));
    if (((B.current = t), !e)) return;
    let n = [];
    for (let t of S) {
      let r = e.get(t.id);
      r !== t.state &&
        r !== void 0 &&
        (t.state === `needs-you` &&
          n.push(`${t.title} ${x.needsYouBadge.toLowerCase()}`),
        t.state === `done` && n.push(`${t.title}: ${x.done.toLowerCase()}`));
    }
    n.length && z(n.join(`. `));
  });
  let V = () => [...(k.current?.querySelectorAll(`.ui-rn__main`) ?? [])],
    H = (e = !1) =>
      requestAnimationFrame(() => {
        let t = V();
        (
          t[e ? t.length - 1 : 0] ??
          F.current?.querySelector(`button`) ??
          F.current
        )?.focus();
      }),
    U = (e) => {
      (e.key === `ArrowDown` || e.key === `ArrowUp`) &&
        (e.preventDefault(), T || E(!0), H(e.key === `ArrowUp`));
    },
    W = (e) => {
      if (e.key === `Escape`) {
        (e.preventDefault(), E(!1), O.current?.focus());
        return;
      }
      let t = V(),
        n = e.target.closest?.(`.ui-rn__row`),
        r = t.findIndex((e) => e.parentElement === n);
      if (r < 0) return;
      let i =
        e.key === `ArrowDown`
          ? Math.min(t.length - 1, r + 1)
          : e.key === `ArrowUp`
            ? Math.max(0, r - 1)
            : e.key === `Home`
              ? 0
              : e.key === `End`
                ? t.length - 1
                : null;
      i !== null && (e.preventDefault(), t[i]?.focus());
    },
    G = (0, n.useRef)(null),
    K = (e) => {
      let t = e.target.closest(`.ui-rn__row`);
      G.current = {
        el: e.target,
        id: t?.dataset.id,
        index: t ? V().findIndex((e) => e.parentElement === t) : -1,
      };
    };
  (0, n.useLayoutEffect)(() => {
    let e = G.current;
    if (!T || !e || e.el.isConnected) return;
    G.current = null;
    let t = document.activeElement;
    if (t && t !== document.body && t !== e.el) return;
    let n = V();
    (
      n.find((t) => t.parentElement?.dataset.id === e.id) ??
      n[Math.min(e.index, n.length - 1)] ??
      F.current?.querySelector(`button`) ??
      F.current
    )?.focus();
  });
  let q =
    j || M
      ? [j ? `${a.format(j)} ${x.running}` : ``, M ? `${a.format(M)} ${N}` : ``]
          .filter(Boolean)
          .join(`, `)
      : P
        ? `${a.format(P)} ${x.pausedCount}`
        : x.idle;
  return (0, r.jsxs)(r.Fragment, {
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-running-now`,
        precedence: `default`,
        children: b,
      }),
      (0, r.jsxs)(`div`, {
        ref: D,
        className: [`ui-rn`, g].filter(Boolean).join(` `),
        "data-open": T || void 0,
        "data-align": m,
        "data-both": (j > 0 && M > 0) || void 0,
        "data-long": a.format(j).length + a.format(M).length > 4 || void 0,
        onKeyDown: (e) => {
          e.key === `Escape` && T && e.target === O.current && E(!1);
        },
        onBlur: (e) => {
          T &&
            e.relatedTarget &&
            !D.current?.contains(e.relatedTarget) &&
            E(!1);
        },
        children: [
          (0, r.jsxs)(`button`, {
            ref: O,
            type: `button`,
            className: `ui-rn__trigger`,
            "aria-haspopup": `dialog`,
            "aria-expanded": T,
            "aria-controls": A,
            "aria-label": `${x.title}: ${q}`,
            onClick: (e) => {
              (E(!T), !T && e.detail === 0 && H());
            },
            onKeyDown: U,
            children: [
              j || M
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      j > 0 &&
                        (0, r.jsxs)(`span`, {
                          className: `ui-rn__part`,
                          children: [
                            (0, r.jsx)(`span`, {
                              className: `ui-rn__ring`,
                              "aria-hidden": `true`,
                            }),
                            (0, r.jsx)(f, {
                              className: `ui-rn__n`,
                              value: a.format(j),
                            }),
                            (0, r.jsx)(`span`, {
                              className: `ui-rn__word`,
                              children: x.running,
                            }),
                          ],
                        }),
                      j > 0 &&
                        M > 0 &&
                        (0, r.jsx)(`span`, {
                          className: `ui-rn__sep`,
                          "aria-hidden": `true`,
                          children: `·`,
                        }),
                      M > 0 &&
                        (0, r.jsxs)(`span`, {
                          className: `ui-rn__part`,
                          children: [
                            (0, r.jsx)(`span`, {
                              className: `ui-rn__dot`,
                              "aria-hidden": `true`,
                            }),
                            (0, r.jsx)(f, {
                              className: `ui-rn__n`,
                              value: a.format(M),
                            }),
                            (0, r.jsx)(`span`, {
                              className: `ui-rn__word`,
                              children: N,
                            }),
                          ],
                        }),
                    ],
                  })
                : P > 0
                  ? (0, r.jsxs)(`span`, {
                      className: `ui-rn__part`,
                      children: [
                        (0, r.jsx)(`span`, {
                          className: `ui-rn__ring`,
                          "data-idle": ``,
                          "aria-hidden": `true`,
                        }),
                        (0, r.jsx)(f, {
                          className: `ui-rn__n`,
                          value: a.format(P),
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-rn__word`,
                          children: x.pausedCount,
                        }),
                      ],
                    })
                  : (0, r.jsxs)(`span`, {
                      className: `ui-rn__part`,
                      children: [
                        (0, r.jsx)(`span`, {
                          className: `ui-rn__ring`,
                          "data-idle": ``,
                          "aria-hidden": `true`,
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-rn__word`,
                          children: x.idle,
                        }),
                      ],
                    }),
              (0, r.jsx)(v, {}),
            ],
          }),
          (0, r.jsxs)(`div`, {
            ref: F,
            id: A,
            className: `ui-rn__panel`,
            style: I ? { translate: `${I}px 0` } : void 0,
            role: `dialog`,
            "aria-label": x.title,
            tabIndex: -1,
            hidden: !T,
            onKeyDown: W,
            onFocus: K,
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-rn__head`,
                children: [
                  (0, r.jsx)(`span`, {
                    className: `ui-rn__label`,
                    children: x.title,
                  }),
                  (0, r.jsx)(`span`, {
                    className: `ui-rn__count`,
                    children: a.format(S.length),
                  }),
                ],
              }),
              (0, r.jsx)(`div`, {
                className: `ui-rn__body`,
                children: S.length
                  ? (0, r.jsx)(`ul`, {
                      ref: k,
                      className: `ui-rn__list`,
                      children: S.map((e) =>
                        (0, r.jsx)(
                          u,
                          {
                            task: e,
                            labels: x,
                            onPause: t,
                            onResume: o,
                            onOpen: s,
                          },
                          e.id,
                        ),
                      ),
                    })
                  : (0, r.jsx)(`p`, {
                      className: `ui-rn__empty`,
                      children: x.empty,
                    }),
              }),
              c &&
                (0, r.jsx)(`div`, {
                  className: `ui-rn__foot`,
                  children: (0, r.jsxs)(`button`, {
                    type: `button`,
                    className: `ui-rn__all`,
                    onClick: c,
                    children: [
                      (0, r.jsx)(_, {}),
                      (0, r.jsx)(`span`, { children: x.openAll }),
                      (0, r.jsx)(y, {}),
                    ],
                  }),
                }),
            ],
          }),
          (0, r.jsx)(`span`, {
            className: `ui-rn__sr`,
            role: `status`,
            "aria-live": `polite`,
            children: R,
          }),
        ],
      }),
    ],
  });
}
function u({ task: e, labels: t, onPause: n, onResume: i, onOpen: l }) {
  let u = s(e),
    p = Math.max(0, o(e.total)),
    _ = e.state === `done` ? p : Math.min(p, Math.max(0, o(e.done))),
    v =
      e.state === `done`
        ? t.done
        : e.state === `paused`
          ? `${t.paused} · ${e.step}`
          : e.step,
    y =
      e.state === `needs-you`
        ? t.needsYouBadge
        : e.state === `paused`
          ? t.paused
          : e.state === `done`
            ? t.done
            : t.running;
  return (0, r.jsxs)(`li`, {
    className: `ui-rn__row`,
    "data-state": e.state,
    "data-id": e.id,
    children: [
      (0, r.jsxs)(`button`, {
        type: `button`,
        className: `ui-rn__main`,
        "aria-label": `${e.title} – ${y}. ${e.state === `done` || !e.step ? `` : `${e.step}. `}${a.format(_)} of ${a.format(p)} steps`,
        onClick: () => l?.(e.id),
        children: [
          (0, r.jsx)(d, { value: u, color: c(e, u) }),
          (0, r.jsxs)(`span`, {
            className: `ui-rn__text`,
            children: [
              (0, r.jsx)(`span`, {
                className: `ui-rn__title`,
                dir: `auto`,
                title: e.title,
                children: e.title,
              }),
              (0, r.jsx)(f, { className: `ui-rn__step`, value: v }),
            ],
          }),
          e.state === `needs-you`
            ? (0, r.jsx)(`span`, {
                className: `ui-rn__badge`,
                children: t.needsYouBadge,
              })
            : (0, r.jsxs)(`span`, {
                className: `ui-rn__steps`,
                children: [a.format(_), `/`, a.format(p)],
              }),
        ],
      }),
      (0, r.jsx)(`span`, {
        className: `ui-rn__act`,
        children:
          e.state === `needs-you`
            ? (0, r.jsx)(`button`, {
                type: `button`,
                className: `ui-rn__btn ui-rn__btn--text`,
                "aria-label": `${t.open} ${e.title} – ${t.needsYouBadge.toLowerCase()}`,
                onClick: () => l?.(e.id),
                children: t.open,
              })
            : e.state === `running`
              ? (0, r.jsx)(`button`, {
                  type: `button`,
                  className: `ui-rn__btn`,
                  "aria-label": `${t.pause} ${e.title}`,
                  title: t.pause,
                  onClick: () => n?.(e.id),
                  children: (0, r.jsx)(m, {}),
                })
              : e.state === `paused`
                ? (0, r.jsx)(`button`, {
                    type: `button`,
                    className: `ui-rn__btn`,
                    "aria-label": `${t.resume} ${e.title}`,
                    title: t.resume,
                    onClick: () => i?.(e.id),
                    children: (0, r.jsx)(h, {}),
                  })
                : (0, r.jsx)(`span`, {
                    className: `ui-rn__btn`,
                    "aria-hidden": `true`,
                    children: (0, r.jsx)(g, {}),
                  }),
      }),
    ],
  });
}
function d({ value: e, color: t }) {
  let n = 2 * Math.PI * 2;
  return (0, r.jsxs)(`svg`, {
    className: `ui-rn__mark`,
    viewBox: `0 0 14 14`,
    width: `14`,
    height: `14`,
    "aria-hidden": `true`,
    style: { color: t },
    children: [
      (0, r.jsx)(`circle`, {
        cx: `7`,
        cy: `7`,
        r: `6`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.5`,
      }),
      (0, r.jsx)(`circle`, {
        className: `ui-rn__pie`,
        cx: `7`,
        cy: `7`,
        r: 2,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: 4,
        style: { strokeDasharray: `${n * e} ${n}` },
        transform: `rotate(-90 7 7)`,
      }),
    ],
  });
}
function f({ value: e, className: t }) {
  let [i, a] = (0, n.useState)([{ k: 0, v: e }]),
    o = (0, n.useRef)(e),
    s = (0, n.useRef)(0);
  return (
    (0, n.useEffect)(() => {
      if (e === o.current) return;
      o.current = e;
      let t = ++s.current;
      a((n) => [
        { k: t, v: e, fresh: !0 },
        ...n
          .filter((e) => !e.out)
          .slice(0, 1)
          .map((e) => ({ ...e, out: !0, fresh: !1 })),
      ]);
      let n = setTimeout(() => a((e) => e.filter((e) => !e.out)), 360);
      return () => clearTimeout(n);
    }, [e]),
    (0, r.jsx)(`span`, {
      className: [`ui-rn__swap`, t].filter(Boolean).join(` `),
      children: i.map((e) =>
        (0, r.jsx)(
          `span`,
          {
            "data-out": e.out || void 0,
            "data-fresh": e.fresh || void 0,
            "aria-hidden": e.out || void 0,
            dir: `auto`,
            title: e.out ? void 0 : e.v,
            children: e.v,
          },
          e.k,
        ),
      ),
    })
  );
}
var p = ({ children: e }) =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: e,
    }),
  m = () =>
    (0, r.jsxs)(p, {
      children: [
        (0, r.jsx)(`path`, {
          d: `M4 7C4 5.59 4 4.88 4.44 4.44C4.88 4 5.59 4 7 4C8.41 4 9.12 4 9.56 4.44C10 4.88 10 5.59 10 7V17C10 18.41 10 19.12 9.56 19.56C9.12 20 8.41 20 7 20C5.59 20 4.88 20 4.44 19.56C4 19.12 4 18.41 4 17V7Z`,
        }),
        (0, r.jsx)(`path`, {
          d: `M14 7C14 5.59 14 4.88 14.44 4.44C14.88 4 15.59 4 17 4C18.41 4 19.12 4 19.56 4.44C20 4.88 20 5.59 20 7V17C20 18.41 20 19.12 19.56 19.56C19.12 20 18.41 20 17 20C15.59 20 14.88 20 14.44 19.56C14 19.12 14 18.41 14 17V7Z`,
        }),
      ],
    }),
  h = () =>
    (0, r.jsx)(p, {
      children: (0, r.jsx)(`path`, {
        d: `M18.89 12.85C18.54 14.19 16.87 15.14 13.53 17.04C10.3 18.87 8.68 19.79 7.38 19.42C6.84 19.27 6.35 18.98 5.96 18.58C5 17.61 5 15.74 5 12C5 8.26 5 6.39 5.96 5.42C6.35 5.02 6.84 4.73 7.38 4.58C8.68 4.21 10.3 5.13 13.53 6.96C16.87 8.86 18.54 9.81 18.89 11.15C19.04 11.71 19.04 12.29 18.89 12.85Z`,
      }),
    }),
  g = () =>
    (0, r.jsx)(p, {
      children: (0, r.jsx)(`path`, { d: `M5 14L8.5 17.5L19 6.5` }),
    }),
  _ = () =>
    (0, r.jsxs)(p, {
      children: [
        (0, r.jsx)(`path`, {
          d: `M13.5 2H8.5C7.67 2 7 2.67 7 3.5C7 4.33 7.67 5 8.5 5H13.5C14.33 5 15 4.33 15 3.5C15 2.67 14.33 2 13.5 2Z`,
        }),
        (0, r.jsx)(`path`, { d: `M7 15H10.43M7 11H15` }),
        (0, r.jsx)(`path`, {
          d: `M19 13.5V9.48C19 6.65 19 5.24 18.12 4.36C17.48 3.72 16.55 3.55 15 3.5M12 22L9 22C6.17 22 4.76 22 3.88 21.12C3 20.24 3 18.83 3 16L3 9.48C3 6.65 3 5.24 3.88 4.36C4.52 3.72 5.44 3.55 7 3.5`,
        }),
        (0, r.jsx)(`path`, {
          d: `M14 20C14 20 15 20 16 22C16 22 18.17 17 21 16`,
        }),
      ],
    }),
  v = () =>
    (0, r.jsx)(`svg`, {
      className: `ui-rn__chev`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9`,
      }),
    }),
  y = () =>
    (0, r.jsx)(`svg`, {
      className: `ui-rn__chev`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M9 6C9 6 15 10.42 15 12C15 13.58 9 18 9 18`,
      }),
    }),
  b = `/* CSS extracted to .css */`,
  x = [
    {
      id: `ingest`,
      title: `Ingest pipeline`,
      state: `running`,
      done: 2,
      total: 4,
      step: ``,
      steps: [
        `Fetching 38 sources`,
        `Parsing 1,284 files`,
        `Embedding chunks`,
        `Writing the index`,
      ],
    },
    {
      id: `refund`,
      title: `Refund review`,
      state: `needs-you`,
      done: 1,
      total: 3,
      step: `Approve a $240 refund to Acme`,
      steps: [`Reading the ticket`, `Checking the order`, `Sending the refund`],
    },
    {
      id: `report`,
      title: `Weekly report`,
      state: `running`,
      done: 1,
      total: 5,
      step: ``,
      steps: [
        `Pulling metrics`,
        `Drafting the summary`,
        `Building 4 charts`,
        `Checking numbers`,
        `Formatting the PDF`,
      ],
    },
    {
      id: `deps`,
      title: `Dependency upgrade`,
      state: `paused`,
      done: 1,
      total: 4,
      step: ``,
      steps: [
        `Reading changelogs`,
        `Running 212 tests`,
        `Fixing 3 type errors`,
        `Opening a pull request`,
      ],
    },
    {
      id: `leads`,
      title: `Lead enrichment`,
      state: `running`,
      done: 0,
      total: 6,
      step: ``,
      steps: [
        `Loading 420 leads`,
        `Matching companies`,
        `Finding titles`,
        `Scoring fit`,
        `Writing to the CRM`,
        `Posting a summary`,
      ],
      asks: { at: 3, step: `Which CRM field gets the score?` },
    },
  ].map((e) => ({
    ...e,
    step: e.step || e.steps[Math.min(e.done, e.steps.length - 1)],
  })),
  S = (e) => e.steps[Math.min(e.done, e.steps.length - 1)];
function C(e, t) {
  let n = e.filter((e) => e.state === `running`);
  if (!n.length) return e;
  let r = n[t % n.length];
  return e.map((e) => {
    if (e.id !== r.id) return e;
    let t = e.done + 1;
    return t >= e.total
      ? { ...e, done: e.total, state: `done`, step: e.steps[e.total - 1] }
      : e.asks && t === e.asks.at
        ? { ...e, done: t, state: `needs-you`, step: e.asks.step }
        : { ...e, done: t, step: e.steps[t] };
  });
}
var w = 1900,
  T = 14;
function E() {
  let [e, t] = (0, n.useState)(x),
    [r, i] = (0, n.useState)(0);
  ((0, n.useEffect)(() => {
    let e = setInterval(() => (0, n.startTransition)(() => i((e) => e + 1)), w);
    return () => clearInterval(e);
  }, []),
    (0, n.useEffect)(() => {
      r !== 0 &&
        (0, n.startTransition)(() => t((e) => (r % T === 0 ? x : C(e, r))));
    }, [r]));
  let a = (e, n) =>
    t((t) => t.map((t) => (t.id === e ? { ...t, ...n(t) } : t)));
  return {
    tasks: e,
    onPause: (e) => a(e, () => ({ state: `paused` })),
    onResume: (e) => a(e, (e) => ({ state: `running`, step: S(e) })),
    onOpen: (e) =>
      a(e, (e) =>
        e.state === `needs-you`
          ? { state: `running`, step: S(e), asks: void 0 }
          : {},
      ),
  };
}
var D = () =>
  (0, r.jsxs)(`svg`, {
    viewBox: `0 0 16 16`,
    width: `16`,
    height: `16`,
    "aria-hidden": `true`,
    children: [
      (0, r.jsx)(`rect`, {
        width: `16`,
        height: `16`,
        rx: `4`,
        fill: `currentColor`,
      }),
      (0, r.jsx)(`svg`, {
        x: `3.75`,
        y: `3.75`,
        width: `8.5`,
        height: `8.5`,
        viewBox: `0 0 107 107`,
        children: (0, r.jsx)(`path`, {
          fill: `var(--rn-demo-bg, #fff)`,
          d: `M106.447 67.3367C106.447 69.7104 104.523 71.6348 102.149 71.6348H75.928C73.5542 71.6348 71.6299 73.5591 71.6299 75.9329V102.16C71.6299 104.534 69.7056 106.458 67.3318 106.458H35.8198C35.8185 106.458 35.8174 106.459 35.8174 106.46C35.8174 106.462 35.8163 106.463 35.8149 106.463H4.29811C1.92433 106.463 0 104.539 0 102.165V39.1262C0 36.7525 1.92433 34.8281 4.29811 34.8281H30.5193C32.8931 34.8281 34.8174 32.9038 34.8174 30.53V4.29812C34.8174 1.92433 36.7417 0 39.1155 0H102.149C104.523 0 106.447 1.92433 106.447 4.29811V67.3367ZM35.8174 66.3425C35.8174 68.7163 37.7417 70.6406 40.1155 70.6406H66.3318C68.7056 70.6406 70.6299 68.7163 70.6299 66.3425V40.1155C70.6299 37.7417 68.7056 35.8174 66.3318 35.8174H40.1155C37.7417 35.8174 35.8174 37.7417 35.8174 40.1155V66.3425Z`,
        }),
      }),
    ],
  });
function O({ children: e }) {
  return (0, r.jsxs)(`header`, {
    className: `rn-demo__bar`,
    children: [
      (0, r.jsxs)(`span`, {
        className: `rn-demo__brand`,
        children: [
          (0, r.jsx)(D, {}),
          (0, r.jsxs)(`span`, {
            className: `rn-demo__crumb`,
            children: [
              `Acme `,
              (0, r.jsx)(`span`, {
                className: `rn-demo__slash`,
                children: `/`,
              }),
              ` `,
              (0, r.jsx)(`span`, {
                className: `rn-demo__page`,
                children: `Agents`,
              }),
            ],
          }),
        ],
      }),
      e,
    ],
  });
}
function k() {
  let { tasks: e, onPause: t, onResume: n, onOpen: i } = E();
  return (0, r.jsx)(`div`, {
    className: `rn-demo`,
    children: (0, r.jsx)(O, {
      children: (0, r.jsx)(l, {
        tasks: e,
        onPause: t,
        onResume: n,
        onOpen: i,
        onOpenAll: () => {},
        defaultOpen: !0,
      }),
    }),
  });
}
export { k as default };

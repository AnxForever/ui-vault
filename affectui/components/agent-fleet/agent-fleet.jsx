import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t(),
  i = {
    queued: `Queued`,
    running: `Running`,
    waiting: `Needs you`,
    done: `Done`,
    failed: `Failed`,
    stopped: `Stopped`,
  },
  a = (e) =>
    e < 0
      ? `-${a(-e)}`
      : e > 0 && e < 0.005
        ? `<$0.01`
        : `$${e < 10 ? e.toFixed(2) : Math.round(e).toLocaleString(`en-US`)}`,
  o = new Intl.NumberFormat(`en-US`),
  s = (e) => {
    let t = Math.max(0, Math.round(e / 1e3));
    if (t < 60) return `${t}s`;
    let n = Math.floor(t / 60);
    if (n < 60) return `${n}m ${String(t % 60).padStart(2, `0`)}s`;
    let r = Math.floor(n / 60);
    return r < 24
      ? `${r}h ${String(n % 60).padStart(2, `0`)}m`
      : `${Math.floor(r / 24)}d ${r % 24}h`;
  },
  c = (e) =>
    e
      .split(/\s+/)
      .map((e) => Array.from(e.replace(/^[^\p{L}\p{N}]+/u, ``))[0])
      .filter(Boolean)
      .slice(0, 2)
      .join(``)
      .toUpperCase(),
  l = (e) => [e, ...(e.children ?? []).flatMap(l)],
  u = (e) => (e.cost ?? 0) + (e.children ?? []).reduce((e, t) => e + u(t), 0),
  d = () =>
    typeof window < `u` &&
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  f = (e) => e === `queued` || e === `stopped`,
  p = (e, t) => {
    let n = 0,
      r = 0,
      i = e;
    for (; i && i !== t;)
      ((n += i.offsetLeft), (r += i.offsetTop), (i = i.offsetParent));
    return { x: n, y: r, w: e.offsetWidth, h: e.offsetHeight };
  },
  ee = (e) => {
    let t = l(e).slice(1);
    if (!t.length) return { text: `No sub-agents` };
    let n = (e) => t.filter((t) => t.status === e).length;
    return n(`waiting`)
      ? { text: `${o.format(n(`waiting`))} needs you`, kind: `waiting` }
      : n(`failed`)
        ? { text: `${o.format(n(`failed`))} failed`, kind: `failed` }
        : n(`running`)
          ? {
              text: `${o.format(n(`running`))}/${o.format(t.length)} running`,
              kind: `running`,
            }
          : n(`done`) === t.length
            ? {
                text:
                  t.length === 1 ? `Done` : `All ${o.format(t.length)} done`,
              }
            : {
                text:
                  t.length === 1
                    ? `1 sub-agent`
                    : `${o.format(t.length)} sub-agents`,
              };
  },
  te = () =>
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
  ne = ({ status: e }) =>
    e === `running`
      ? (0, r.jsxs)(`svg`, {
          className: `ui-agf__spin`,
          width: `12`,
          height: `12`,
          viewBox: `0 0 24 24`,
          fill: `none`,
          "aria-hidden": `true`,
          children: [
            (0, r.jsx)(`circle`, {
              cx: `12`,
              cy: `12`,
              r: `8.5`,
              stroke: `currentColor`,
              strokeOpacity: `0.25`,
              strokeWidth: `2.5`,
            }),
            (0, r.jsx)(`path`, {
              d: `M12 3.5A8.5 8.5 0 0 1 20.5 12`,
              stroke: `currentColor`,
              strokeLinecap: `round`,
              strokeWidth: `2.5`,
            }),
          ],
        })
      : e === `done`
        ? (0, r.jsx)(`svg`, {
            width: `12`,
            height: `12`,
            viewBox: `0 0 24 24`,
            fill: `none`,
            "aria-hidden": `true`,
            children: (0, r.jsx)(`path`, {
              d: `M5 14L8.5 17.5L19 6.5`,
              stroke: `currentColor`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `2.4`,
            }),
          })
        : e === `failed`
          ? (0, r.jsxs)(`svg`, {
              width: `12`,
              height: `12`,
              viewBox: `0 0 24 24`,
              fill: `none`,
              "aria-hidden": `true`,
              children: [
                (0, r.jsx)(`path`, {
                  d: `M13.9248 21H10.0752C5.44476 21 3.12955 21 2.27636 19.4939C1.42317 17.9879 2.60736 15.9914 4.97574 11.9985L6.90057 8.75333C9.17559 4.91778 10.3131 3 12 3C13.6869 3 14.8244 4.91777 17.0994 8.75332L19.0243 11.9985C21.3926 15.9914 22.5768 17.9879 21.7236 19.4939C20.8704 21 18.5552 21 13.9248 21Z`,
                  stroke: `currentColor`,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: `2`,
                }),
                (0, r.jsx)(`path`, {
                  d: `M12 9V13`,
                  stroke: `currentColor`,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: `2.2`,
                }),
                (0, r.jsx)(`path`, {
                  d: `M12 16.8V17`,
                  stroke: `currentColor`,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: `2.6`,
                }),
              ],
            })
          : e === `waiting`
            ? (0, r.jsxs)(`svg`, {
                width: `12`,
                height: `12`,
                viewBox: `0 0 24 24`,
                fill: `none`,
                "aria-hidden": `true`,
                children: [
                  (0, r.jsx)(`path`, {
                    d: `M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z`,
                    stroke: `currentColor`,
                    strokeWidth: `2`,
                  }),
                  (0, r.jsx)(`path`, {
                    d: `M12 7.5V12L14.5 14.5`,
                    stroke: `currentColor`,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                    strokeWidth: `2`,
                  }),
                ],
              })
            : e === `stopped`
              ? (0, r.jsx)(`svg`, {
                  width: `12`,
                  height: `12`,
                  viewBox: `0 0 24 24`,
                  fill: `none`,
                  "aria-hidden": `true`,
                  children: (0, r.jsx)(`rect`, {
                    x: `6`,
                    y: `6`,
                    width: `12`,
                    height: `12`,
                    rx: `2.5`,
                    stroke: `currentColor`,
                    strokeWidth: `2.2`,
                  }),
                })
              : (0, r.jsx)(`svg`, {
                  width: `12`,
                  height: `12`,
                  viewBox: `0 0 24 24`,
                  fill: `none`,
                  "aria-hidden": `true`,
                  children: (0, r.jsx)(`circle`, {
                    cx: `12`,
                    cy: `12`,
                    r: `3.5`,
                    fill: `currentColor`,
                  }),
                }),
  m = 220,
  re = 420,
  h = 50,
  ie = `cubic-bezier(0.32, 0.72, 0.24, 1)`,
  g = 8,
  _ = 26,
  ae = 90,
  v = { subs: new Set(), id: 0 },
  y = (e) => {
    let [t, r] = (0, n.useState)(() => Date.now());
    return (
      (0, n.useEffect)(() => {
        if (!e) return;
        let t = () => r(Date.now());
        return (
          t(),
          v.subs.add(t),
          (v.id ||= window.setInterval(() => v.subs.forEach((e) => e()), 1e3)),
          () => {
            (v.subs.delete(t),
              v.subs.size || (window.clearInterval(v.id), (v.id = 0)));
          }
        );
      }, [e]),
      t
    );
  },
  oe = ({ since: e, until: t, now: n }) => {
    let i = y(t === void 0 && n === void 0);
    return (0, r.jsx)(r.Fragment, { children: s((t ?? n ?? i) - e) });
  };
function b({
  agents: e,
  open: t,
  defaultOpen: v,
  onOpenChange: y,
  onSelect: b,
  onResolve: x,
  now: le,
  formatCost: ue = a,
  title: de = `Agents`,
  highlight: S,
  className: fe,
}) {
  let C = (0, n.useId)(),
    [pe, me] = (0, n.useState)(() => (v === void 0 ? (e[0]?.id ?? null) : v)),
    w = S ? e.find((e) => l(e).some((e) => e.id === S)) : void 0,
    T = (e) =>
      e.id === S
        ? [e.id]
        : (e.children ?? []).reduce(
            (t, n) => t ?? (T(n) ? [e.id, ...T(n)] : null),
            null,
          ),
    he = new Set(w ? (T(w) ?? []) : []),
    ge = (e) => (w && !he.has(e) ? `` : void 0),
    E = w ? w.id : t === void 0 ? pe : t,
    _e = (e) => {
      let t = E === e ? null : e;
      (me(t), y?.(t));
    },
    [D, ve] = (0, n.useState)(E),
    [O, k] = (0, n.useState)(!1),
    A = e.find((e) => e.id === D) ?? null,
    j = A ? l(A).slice(1) : [],
    M = m + Math.min(Math.max(0, j.length - 1), g) * h,
    N = (0, n.useRef)(0);
  ((0, n.useEffect)(() => {
    if ((window.clearTimeout(N.current), E === D)) {
      k(!1);
      return;
    }
    if (!j.length || d()) {
      (ve(E), k(!1));
      return;
    }
    (k(!0),
      (N.current = window.setTimeout(() => {
        (ve(E), k(!1));
      }, M + 40)));
  }, [E, D]),
    (0, n.useEffect)(() => () => window.clearTimeout(N.current), []));
  let P = (0, n.useRef)({ key: null, delays: new Map(), settled: !1 });
  P.current.key !== D &&
    (P.current = { key: D, delays: new Map(), settled: !1 });
  let ye = 0;
  for (let e of j)
    P.current.delays.has(e.id) ||
      P.current.delays.set(e.id, P.current.settled ? 0 : Math.min(ye++, g) * h);
  let F = (e) => P.current.delays.get(e) ?? 0,
    I = new Map(j.map((e, t) => [e.id, Math.min(j.length - 1 - t, g) * h])),
    [L, R] = (0, n.useState)(null),
    z = (0, n.useRef)(!1),
    [B, be] = (0, n.useState)(null);
  ((0, n.useEffect)(() => R(null), [E, D]),
    (0, n.useEffect)(() => {
      if (!L) return;
      let e = (e) => {
          H.current.get(L)?.contains(e.target) || R(null);
        },
        t = (e) => {
          e.key === `Escape` && (H.current.get(L)?.focus(), R(null));
        };
      return (
        document.addEventListener(`pointerdown`, e),
        document.addEventListener(`keydown`, t),
        () => {
          (document.removeEventListener(`pointerdown`, e),
            document.removeEventListener(`keydown`, t));
        }
      );
    }, [L]));
  let xe = (0, n.useRef)(null),
    V = (0, n.useRef)(null),
    Se = (0, n.useRef)(null),
    Ce = (0, n.useRef)(null),
    H = (0, n.useRef)(new Map()),
    we = (e) => (t) => {
      t ? H.current.set(e, t) : H.current.delete(e);
    },
    [U, Te] = (0, n.useState)(!0),
    W = Math.max(
      1,
      ...e.map((e) => Math.max(0, ...l(e).map((t) => se(e, t.id)))),
    ),
    [G, Ee] = (0, n.useState)({ key: null, links: [], dots: [], w: 0, h: 0 }),
    De = (0, n.useRef)(``),
    K = () => {
      let e = V.current,
        t = Se.current;
      if (!e || !t) return;
      let n = Ce.current,
        r = D ? H.current.get(D) : void 0;
      if (U && n && r) {
        let e = r.offsetTop + r.offsetHeight / 2 - n.offsetHeight / 2,
          i = `${Math.round(Math.max(0, Math.min(e, t.offsetHeight - n.offsetHeight)))}px`;
        if (n.style.marginTop !== i) {
          let e = n.style.marginTop !== `` && !d();
          ((n.style.transition = e ? `margin-top ${re}ms ${ie}` : `none`),
            (n.style.marginTop = i),
            e && Oe(460));
        }
      }
      let i = [],
        a = [],
        o = (t, n, r) => {
          let s = t.children ?? [];
          if (!s.length) return;
          let c = p(n, e),
            l = !1;
          for (let t of s) {
            let n = H.current.get(t.id);
            if (!n) continue;
            let a = p(n, e);
            f(t.status) || (l = !0);
            let s;
            if (r) {
              let e = c.x + c.w,
                t = c.y + c.h / 2,
                n = a.x,
                r = a.y + _,
                i = Math.round(e + (n - e) / 2),
                o = r - t,
                l = Math.max(0, Math.min(8, Math.abs(o) / 2, (n - e) / 4)),
                u = Math.sign(o);
              s =
                Math.abs(o) < 1
                  ? `M${e} ${t}H${n}`
                  : `M${e} ${t}H${i - l}Q${i} ${t} ${i} ${t + u * l}V${r - u * l}Q${i} ${r} ${i + l} ${r}H${n}`;
            } else {
              let e = c.x + _,
                t = c.y + c.h,
                n = a.x,
                r = a.y + _,
                i = Math.max(0, Math.min(8, (n - e) / 2, (r - t) / 2));
              s =
                n - e < 2
                  ? `M${e} ${t}V${a.y}`
                  : `M${e} ${t}V${r - i}Q${e} ${r} ${e + i} ${r}H${n}`;
            }
            (i.push({ id: t.id, d: s, muted: f(t.status) }), o(t, n, !1));
          }
          a.push({
            id: t.id,
            at: r ? [c.x + c.w, c.y + c.h / 2] : [c.x + _, c.y + c.h],
            muted: !l,
          });
        };
      A && r && o(A, r, U);
      let s = {
          key: D,
          links: i,
          dots: a,
          w: e.offsetWidth,
          h: e.offsetHeight,
        },
        c = JSON.stringify(s);
      c !== De.current && ((De.current = c), Ee(s));
    },
    q = (0, n.useRef)(K);
  q.current = K;
  let J = (0, n.useRef)(0),
    Y = (0, n.useRef)(0),
    Oe = (e) => {
      if (((J.current = Math.max(J.current, performance.now() + e)), Y.current))
        return;
      let t = () => {
        (q.current(),
          (Y.current =
            performance.now() < J.current ? requestAnimationFrame(t) : 0));
      };
      Y.current = requestAnimationFrame(t);
    };
  ((0, n.useEffect)(
    () => () => {
      (cancelAnimationFrame(Y.current), (Y.current = 0));
    },
    [],
  ),
    (0, n.useLayoutEffect)(() => {
      (K(), (P.current.settled = !0));
    }),
    (0, n.useLayoutEffect)(() => {
      U || Oe(480);
    }, [D, U]),
    (0, n.useLayoutEffect)(() => {
      let e = xe.current,
        t = V.current;
      if (!e || !t) return;
      let n = () => {
        let t = getComputedStyle(e),
          n = (e, n) => parseFloat(t.getPropertyValue(e)) || n;
        (Te(
          e.offsetWidth >=
            n(`--ui-agf-main-w`, 288) +
              n(`--ui-agf-gap`, 56) +
              n(`--ui-agf-card-w`, 240) +
              n(`--ui-agf-indent`, 32) * (W - 1),
        ),
          q.current());
      };
      n();
      let r = new ResizeObserver(n);
      return (r.observe(e), r.observe(t), () => r.disconnect());
    }, [W]));
  let ke = (e) =>
      (0, r.jsxs)(`span`, {
        className: `ui-agf__task`,
        title: e.task,
        children: [
          e.tools &&
            e.tools.length > 0 &&
            (0, r.jsxs)(`span`, {
              className: `ui-agf__tools`,
              "aria-hidden": `true`,
              children: [
                (e.tools.length > 4 ? e.tools.slice(0, 3) : e.tools).map(
                  (e, t) =>
                    (0, r.jsx)(
                      `span`,
                      { className: `ui-agf__tool`, children: e },
                      t,
                    ),
                ),
                e.tools.length > 4 &&
                  (0, r.jsxs)(`span`, {
                    className: `ui-agf__tool ui-agf__tool--more`,
                    children: [`+`, e.tools.length - 3],
                  }),
              ],
            }),
          (0, r.jsx)(`span`, {
            className: `ui-agf__task-text`,
            dir: `auto`,
            children: e.task,
          }),
        ],
      }),
    Ae = (e) =>
      (0, r.jsxs)(`span`, {
        className: `ui-agf__top`,
        children: [
          (0, r.jsx)(`span`, {
            className: `ui-agf__avatar`,
            "data-logo": e.avatar ? `` : void 0,
            children: e.avatar ?? c(e.name),
          }),
          (0, r.jsxs)(`span`, {
            className: `ui-agf__who`,
            children: [
              (0, r.jsx)(`span`, {
                className: `ui-agf__name`,
                dir: `auto`,
                title: e.name,
                children: e.name,
              }),
              e.model &&
                (0, r.jsx)(`span`, {
                  className: `ui-agf__model`,
                  title: e.model,
                  children: e.model,
                }),
            ],
          }),
          (0, r.jsxs)(`span`, {
            className: `ui-agf__status`,
            "data-status": e.status,
            children: [(0, r.jsx)(ne, { status: e.status }), i[e.status]],
          }),
        ],
      }),
    je = (e) => {
      let t =
        e.ended ??
        (e.status === `running` || e.status === `waiting` ? void 0 : e.started);
      return (0, r.jsxs)(`span`, {
        className: `ui-agf__cost`,
        title: e.children?.length ? `With its sub-agents` : void 0,
        children: [
          (0, r.jsx)(`span`, {
            className: `ui-agf__amount`,
            "data-live": l(e).some((e) => e.status === `running`) ? `` : void 0,
            children: ue(u(e)),
          }),
          e.started
            ? (0, r.jsxs)(`span`, {
                className: `ui-agf__time`,
                children: [
                  ` · `,
                  (0, r.jsx)(oe, { since: e.started, until: t, now: le }),
                ],
              })
            : null,
        ],
      });
    },
    Me = (t, n) => {
      let r =
        t.key === `ArrowDown`
          ? n + 1
          : t.key === `ArrowUp`
            ? n - 1
            : t.key === `Home`
              ? 0
              : t.key === `End`
                ? e.length - 1
                : -1;
      r < 0 ||
        r >= e.length ||
        r === n ||
        (t.preventDefault(), H.current.get(e[r].id)?.focus());
    },
    Ne = (t, n) => {
      let i = ee(t),
        a = l(t).slice(1);
      return (0, r.jsxs)(`button`, {
        type: `button`,
        className: `ui-agf__main`,
        "data-status": t.status,
        "data-faded": ge(t.id),
        "data-open": t.id === E ? `` : void 0,
        "aria-expanded": t.id === E,
        "aria-controls": t.id === D ? `${C}-tree` : void 0,
        ref: we(t.id),
        onClick: () => _e(t.id),
        onKeyDown: (e) => Me(e, n),
        onFocus: () => be(t.id),
        tabIndex:
          t.id ===
          (e.some((e) => e.id === B)
            ? B
            : E && e.some((e) => e.id === E)
              ? E
              : e[0]?.id)
            ? 0
            : -1,
        children: [
          (0, r.jsxs)(`span`, {
            className: `ui-agf__card`,
            children: [Ae(t), ke(t)],
          }),
          (0, r.jsxs)(`span`, {
            className: `ui-agf__foot`,
            children: [
              (0, r.jsxs)(`span`, {
                className: `ui-agf__say`,
                "data-kind": i.kind,
                children: [
                  a.length > 0 &&
                    (0, r.jsxs)(`svg`, {
                      className: `ui-agf__ring`,
                      width: `10`,
                      height: `10`,
                      viewBox: `0 0 12 12`,
                      "aria-hidden": `true`,
                      children: [
                        (0, r.jsx)(`circle`, {
                          cx: `6`,
                          cy: `6`,
                          r: `5.25`,
                          className: `ui-agf__ring-edge`,
                        }),
                        (0, r.jsx)(`circle`, {
                          cx: `6`,
                          cy: `6`,
                          r: `1.75`,
                          pathLength: 1,
                          className: `ui-agf__ring-pie`,
                          style: {
                            strokeDashoffset:
                              1 -
                              a.filter(
                                (e) =>
                                  e.status === `done` ||
                                  e.status === `failed` ||
                                  e.status === `stopped`,
                              ).length /
                                a.length,
                          },
                        }),
                      ],
                    }),
                  (0, r.jsx)(`span`, {
                    className: `ui-agf__say-text`,
                    children: i.text,
                  }),
                ],
              }),
              je(t),
            ],
          }),
        ],
      });
    },
    Pe = (e) => {
      let t = O,
        n = e.steps ?? [],
        a = !!x && (e.status === `waiting` || e.status === `failed`),
        c = e.status === `waiting`,
        l = n.length > 0 || a,
        u = L === e.id && !t,
        d = !t && (!!b || l),
        f = (t = !1) => {
          ((z.current = t), b?.(e), l && R((t) => (t === e.id ? null : e.id)));
        },
        p = n.filter((e) => (e.status ?? `done`) === `done`).length;
      return (0, r.jsxs)(`div`, {
        className: `ui-agf__sub`,
        "data-status": e.status,
        "data-faded": ge(e.id),
        "data-leaving": t ? `` : void 0,
        "data-popped": u ? `` : void 0,
        style: { animationDelay: `${t ? (I.get(e.id) ?? 0) : F(e.id) + ae}ms` },
        ref: we(e.id),
        onClick: d ? () => f() : void 0,
        tabIndex: d ? 0 : void 0,
        "aria-haspopup": l ? `dialog` : void 0,
        "aria-expanded": l ? u : void 0,
        onKeyDown: d
          ? (e) => {
              e.target === e.currentTarget &&
                (e.key === `Enter` || e.key === ` `) &&
                (e.preventDefault(), f(!0));
            }
          : void 0,
        "data-clickable": d ? `` : void 0,
        children: [
          (0, r.jsxs)(`div`, {
            className: `ui-agf__card`,
            children: [Ae(e), ke(e)],
          }),
          (0, r.jsxs)(`div`, {
            className: `ui-agf__meta`,
            children: [
              je(e),
              a
                ? (0, r.jsx)(`button`, {
                    type: `button`,
                    className: `ui-agf__review`,
                    tabIndex: -1,
                    "aria-hidden": `true`,
                    onClick: (t) => {
                      (t.stopPropagation(), (z.current = !1), R(e.id));
                    },
                    children: c ? `Answer` : `Resolve`,
                  })
                : n.length > 0 &&
                  (0, r.jsx)(`span`, {
                    className: `ui-agf__count`,
                    children:
                      n.length === 1 ? `1 task` : `${o.format(n.length)} tasks`,
                  }),
            ],
          }),
          u &&
            (0, r.jsxs)(`div`, {
              className: `ui-agf__pop`,
              role: `dialog`,
              "aria-label": a
                ? `${e.name}: ${i[e.status]}`
                : `Tasks of ${e.name}`,
              onClick: (e) => e.stopPropagation(),
              children: [
                a &&
                  (0, r.jsxs)(`div`, {
                    className: `ui-agf__ask`,
                    children: [
                      (0, r.jsx)(`span`, {
                        className: `ui-agf__ask-label`,
                        children: c ? `Needs your answer` : `Failed`,
                      }),
                      (0, r.jsx)(`p`, {
                        className: `ui-agf__ask-text`,
                        dir: `auto`,
                        children:
                          (c ? e.ask : e.error) ??
                          (c
                            ? `It waits for your go-ahead.`
                            : `It stopped with an error.`),
                      }),
                      (0, r.jsxs)(`span`, {
                        className: `ui-agf__ask-actions`,
                        children: [
                          (0, r.jsx)(`button`, {
                            type: `button`,
                            className: `ui-agf__btn`,
                            onClick: () => x(e, c ? `reject` : `dismiss`),
                            children: c ? `Reject` : `Dismiss`,
                          }),
                          (0, r.jsx)(`button`, {
                            type: `button`,
                            className: `ui-agf__btn ui-agf__btn--primary`,
                            autoFocus: z.current,
                            onClick: () => x(e, c ? `approve` : `retry`),
                            children: c ? `Approve` : `Retry`,
                          }),
                        ],
                      }),
                    ],
                  }),
                n.length > 0 &&
                  (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsxs)(`div`, {
                        className: `ui-agf__pop-head`,
                        children: [
                          (0, r.jsx)(`span`, { children: `Tasks` }),
                          (0, r.jsxs)(`span`, {
                            children: [
                              o.format(p),
                              `/`,
                              o.format(n.length),
                              ` done`,
                            ],
                          }),
                        ],
                      }),
                      (0, r.jsx)(`ol`, {
                        className: `ui-agf__steps`,
                        children: n.map((e, t) => {
                          let n = e.status ?? `done`;
                          return (0, r.jsxs)(
                            `li`,
                            {
                              className: `ui-agf__step`,
                              "data-status": n,
                              style: {
                                animationDelay: `${60 + Math.min(t, g) * 30}ms`,
                              },
                              children: [
                                e.tool &&
                                  (0, r.jsx)(`span`, {
                                    className: `ui-agf__tool`,
                                    "aria-hidden": `true`,
                                    children: e.tool,
                                  }),
                                (0, r.jsx)(`span`, {
                                  className: `ui-agf__step-title`,
                                  dir: `auto`,
                                  title: e.title,
                                  children: e.title,
                                }),
                                (0, r.jsx)(`span`, {
                                  className: `ui-agf__step-end`,
                                  children:
                                    n === `done`
                                      ? (0, r.jsxs)(r.Fragment, {
                                          children: [
                                            (0, r.jsx)(`span`, {
                                              className: `ui-agf__sr`,
                                              children: `Done, `,
                                            }),
                                            e.took === void 0
                                              ? `Done`
                                              : s(e.took),
                                          ],
                                        })
                                      : n === `running`
                                        ? (0, r.jsx)(`span`, {
                                            className: `ui-agf__amount`,
                                            "data-live": ``,
                                            children: `Running`,
                                          })
                                        : n === `stopped`
                                          ? `Skipped`
                                          : i[n],
                                }),
                              ],
                            },
                            t,
                          );
                        }),
                      }),
                    ],
                  }),
              ],
            }),
        ],
      });
    },
    Fe = (e) =>
      (0, r.jsxs)(
        `div`,
        {
          className: `ui-agf__hang`,
          role: `treeitem`,
          "aria-expanded": e.children?.length ? !0 : void 0,
          "aria-label": `${e.name}: ${i[e.status]}`,
          children: [
            Pe(e),
            e.children &&
              e.children.length > 0 &&
              (0, r.jsx)(`div`, {
                className: `ui-agf__below`,
                role: `group`,
                children: e.children.map(Fe),
              }),
          ],
        },
        e.id,
      ),
    Ie = (e) =>
      (0, r.jsx)(
        `div`,
        {
          ref: Ce,
          id: `${C}-tree`,
          className: `ui-agf__branch`,
          role: `tree`,
          "aria-label": `Sub-agents of ${e.name}`,
          "data-leaving": O ? `` : void 0,
          style: { "--ui-agf-exit": `${M}ms` },
          onAnimationEnd: (e) => {
            e.target === e.currentTarget &&
              !O &&
              (e.currentTarget.dataset.settled = ``);
          },
          children: (0, r.jsx)(`div`, {
            className: `ui-agf__branch-in`,
            children: e.children?.length
              ? e.children.map(Fe)
              : (0, r.jsx)(`p`, {
                  className: `ui-agf__empty`,
                  children: `No sub-agents yet`,
                }),
          }),
        },
        e.id,
      ),
    X = e.flatMap(l),
    Z = X.filter((e) => e.status === `running`).length,
    Q = X.filter((e) => e.status === `waiting`).length,
    Le = e.reduce((e, t) => e + u(t), 0),
    $ = X.length - e.length;
  return (0, r.jsxs)(`div`, {
    ref: xe,
    className: [`ui-agf`, fe].filter(Boolean).join(` `),
    "data-wide": U ? `` : void 0,
    style: { "--ui-agf-depth": W },
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-agent-fleet`,
        precedence: `default`,
        children: ce,
      }),
      (0, r.jsxs)(`header`, {
        className: `ui-agf__bar`,
        children: [
          (0, r.jsx)(`span`, {
            className: `ui-agf__spark`,
            children: (0, r.jsx)(te, {}),
          }),
          (0, r.jsx)(`span`, {
            className: `ui-agf__title`,
            dir: `auto`,
            title: de,
            children: de,
          }),
          (0, r.jsxs)(`span`, {
            className: `ui-agf__sum`,
            "aria-live": `polite`,
            children: [
              (0, r.jsxs)(`span`, {
                children: [
                  e.length === 1 ? `1 agent` : `${o.format(e.length)} agents`,
                  $ > 0 &&
                    ($ === 1
                      ? ` / 1 sub-agent`
                      : ` / ${o.format($)} sub-agents`),
                ],
              }),
              Z > 0 &&
                (0, r.jsxs)(`span`, { children: [o.format(Z), ` running`] }),
              Q > 0 &&
                (0, r.jsxs)(`span`, { children: [o.format(Q), ` needs you`] }),
              (0, r.jsx)(`span`, {
                className: `ui-agf__sum-cost`,
                children: (0, r.jsx)(`span`, {
                  className: `ui-agf__amount`,
                  "data-live": Z > 0 ? `` : void 0,
                  children: ue(Le),
                }),
              }),
            ],
          }),
        ],
      }),
      (0, r.jsxs)(`div`, {
        ref: V,
        className: `ui-agf__body`,
        "data-pop": L ? `` : void 0,
        children: [
          (0, r.jsx)(`svg`, {
            className: `ui-agf__links`,
            width: G.w,
            height: G.h,
            "aria-hidden": `true`,
            children:
              G.key === D &&
              G.links.map((e) =>
                (0, r.jsx)(
                  `path`,
                  {
                    d: e.d,
                    pathLength: 1,
                    className: `ui-agf__link`,
                    "data-muted": e.muted ? `` : void 0,
                    "data-leaving": O ? `` : void 0,
                    style: {
                      animationDelay: `${O ? (I.get(e.id) ?? 0) : F(e.id)}ms`,
                    },
                  },
                  `${G.key}:${e.id}`,
                ),
              ),
          }),
          (0, r.jsxs)(`div`, {
            ref: Se,
            className: `ui-agf__list`,
            "data-picked": E ? `` : void 0,
            children: [
              e.length === 0 &&
                (0, r.jsx)(`p`, {
                  className: `ui-agf__none`,
                  children: `No agents at work`,
                }),
              e.map((e, t) =>
                (0, r.jsxs)(
                  n.Fragment,
                  { children: [Ne(e, t), !U && e.id === D && Ie(e)] },
                  e.id,
                ),
              ),
            ],
          }),
          U &&
            (0, r.jsx)(`div`, {
              className: `ui-agf__side`,
              children: A && Ie(A),
            }),
          (0, r.jsx)(`svg`, {
            className: `ui-agf__links ui-agf__dots`,
            width: G.w,
            height: G.h,
            "aria-hidden": `true`,
            children:
              G.key === D &&
              G.dots.map((e) =>
                (0, r.jsx)(
                  `circle`,
                  {
                    cx: e.at[0],
                    cy: e.at[1],
                    r: 3.25,
                    className: `ui-agf__dot`,
                    "data-muted": e.muted ? `` : void 0,
                    "data-leaving": O ? `` : void 0,
                    style: O ? { animationDelay: `${M - m}ms` } : void 0,
                  },
                  `${G.key}:${e.id}`,
                ),
              ),
          }),
        ],
      }),
    ],
  });
}
var se = (e, t, n = 0) => {
    if (e.id === t) return n;
    for (let r of e.children ?? []) {
      let e = se(r, t, n + 1);
      if (e >= 0) return e;
    }
    return -1;
  },
  ce = `/* CSS extracted to .css */`;
export { b as t };

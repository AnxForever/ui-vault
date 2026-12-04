import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t(),
  i = 52,
  a = 34,
  o = 10,
  s = 6,
  c = 0.16,
  l = [`blue`, `purple`, `teal`, `orange`, `pink`, `green`],
  u = 2.5,
  d = (e, t, n) => Math.min(n, Math.max(t, e)),
  f = (e, t = 0) => (typeof e == `number` && Number.isFinite(e) ? e : t),
  p = (e) => {
    let t = Math.max(0, Math.round(e));
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`;
  },
  m = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  h = (e) => {
    let t = 0;
    for (let n of e) t = (t * 31 + n.charCodeAt(0)) >>> 0;
    for (let e = 0; e < 64; e++) {
      let n = (t >> (e % 26)) & 63,
        r = [0, 1, 2].flatMap((e) => {
          let t = (n >> (e * 2)) & 1;
          return [t, (n >> (e * 2 + 1)) & 1, t];
        });
      if (r.filter(Boolean).length >= 5) return r;
      t = (t * 1103515245 + 12345) >>> 0;
    }
    return [1, 0, 1, 0, 1, 0, 1, 0, 1];
  };
function g({ id: e, busy: t }) {
  return (0, r.jsx)(`span`, {
    className: `ui-abr__mark`,
    "data-busy": t ? `` : void 0,
    "aria-hidden": `true`,
    children: h(e).map((e, t) =>
      (0, r.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${m[t]}ms` } },
        t,
      ),
    ),
  });
}
var _ = () =>
    (0, r.jsxs)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`rect`, {
          x: `6`,
          y: `5`,
          width: `4`,
          height: `14`,
          rx: `1.2`,
        }),
        (0, r.jsx)(`rect`, {
          x: `14`,
          y: `5`,
          width: `4`,
          height: `14`,
          rx: `1.2`,
        }),
      ],
    }),
  v = () =>
    (0, r.jsx)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.3 0-1.7l-10-6.4C8.9 4.3 8 4.8 8 5.6Z`,
      }),
    }),
  ee = () =>
    (0, r.jsxs)(`svg`, {
      width: `16`,
      height: `16`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.8`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`circle`, { cx: `6`, cy: `5.5`, r: `2` }),
        (0, r.jsx)(`circle`, { cx: `6`, cy: `18.5`, r: `2` }),
        (0, r.jsx)(`circle`, { cx: `18`, cy: `8.5`, r: `2` }),
        (0, r.jsx)(`path`, { d: `M6 7.5v9M18 10.5c0 4-6 3.5-11 6.5` }),
      ],
    });
function y({ d: e, p: t, tone: n }) {
  return (0, r.jsx)(`g`, {
    className: `ui-abr__spark`,
    "data-tone": n,
    children: [1, 0.66, 0.33].map((n) => {
      let i = c * n;
      return (0, r.jsx)(
        `path`,
        {
          d: e,
          pathLength: 1,
          style: {
            strokeDasharray: `${i} 2`,
            strokeDashoffset: i - t * (1 + i),
          },
        },
        n,
      );
    }),
  });
}
function te({
  title: e,
  agents: t,
  tasks: c,
  duration: m,
  startAt: h,
  window: te,
  contextLimit: x = 2e5,
  autoPlay: S = !0,
  speed: C = 4,
  className: w,
}) {
  let T = (0, n.useMemo)(() => {
      let e = new Map(t.map((e) => [e.id, e])),
        n = t.find((t) => !t.parent || !e.has(t.parent)) ?? t[0],
        r = (e) =>
          Math.max(0, ...c.filter((t) => t.agent === e).map((e) => f(e.end))),
        i = (e) =>
          Math.min(
            ...c.filter((t) => t.agent === e).map((e) => f(e.start)),
            1 / 0,
          ),
        a = Math.max(1, f(m, 0) || Math.max(1, ...c.map((e) => f(e.end)))),
        o = t.filter((t) => t !== n && t.parent && e.has(t.parent)),
        s = new Map();
      (o.forEach((e) => {
        let t = f(e.start, Math.max(0, i(e.id) - 1)),
          n = `${e.parent}@${t}`,
          a = s.get(n) ?? {
            key: n,
            parent: e.parent,
            at: t,
            joinAt: t,
            kids: [],
          };
        (a.kids.push(e.id),
          (a.joinAt = Math.max(a.joinAt, f(e.end, r(e.id)))),
          s.set(n, a));
      }),
        s.forEach((e) => (e.joinAt = Math.min(a, e.joinAt + a * 0.012))));
      let u = [],
        d = [1 / 0];
      n &&
        u.push({
          agent: n,
          row: 0,
          tone: n.tone ?? `blue`,
          from: 0,
          to: a,
          joinAt: a,
          parentRow: null,
          nth: 0,
          of: 1,
        });
      let p = [...s.values()].sort((e, t) => e.at - t.at),
        h = 1;
      return (
        p.forEach((t) => {
          (t.kids.forEach((n) => {
            let i = e.get(n),
              a = 1;
            for (; a < d.length && d[a] > t.at;) a++;
            d[a] = t.joinAt;
            let o = u.find((e) => e.agent.id === t.parent);
            u.push({
              agent: i,
              row: a,
              tone: i.tone ?? l[h++ % l.length],
              from: t.at,
              to: f(i.end, r(n)),
              joinAt: t.joinAt,
              parentRow: o?.row ?? 0,
              nth: 0,
              of: t.kids.length,
            });
          }),
            u
              .filter((e) => t.kids.includes(e.agent.id))
              .sort((e, t) => e.row - t.row)
              .forEach((e, t) => (e.nth = t)));
        }),
        { lead: n, lanes: u, groups: p, total: a, rows: Math.max(1, d.length) }
      );
    }, [t, c, m]),
    [E, ne] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    let e = window.matchMedia(`(prefers-reduced-motion: reduce)`),
      t = () => ne(e.matches);
    return (
      t(),
      e.addEventListener(`change`, t),
      () => e.removeEventListener(`change`, t)
    );
  }, []);
  let [D, re] = (0, n.useState)(S),
    O = T.total + u,
    k = d(f(te, T.total * 0.75), 5, T.total * 2),
    A = T.groups[0],
    j = d(f(h, A ? (A.at + A.joinAt) / 2 : 0), 0, T.total),
    [M, ie] = (0, n.useState)(j),
    N = (0, n.useRef)(j);
  ((N.current = M),
    (0, n.useEffect)(() => {
      if (E || !D) return;
      let e = 0,
        t = performance.now(),
        n = (r) => {
          let i = Math.min(100, r - t);
          ((t = r),
            ie(N.current + (i / 1e3) * Math.max(0.1, C)),
            (e = requestAnimationFrame(n)));
        };
      return ((e = requestAnimationFrame(n)), () => cancelAnimationFrame(e));
    }, [E, D, C]));
  let P = (0, n.useRef)(null),
    [F, ae] = (0, n.useState)(0);
  (0, n.useLayoutEffect)(() => {
    let e = P.current;
    if (!e) return;
    let t = () => ae(e.clientWidth);
    t();
    let n = new ResizeObserver(t);
    return (n.observe(e), () => n.disconnect());
  }, []);
  let oe = (e) => F * (1 - (M - e) / k),
    I = (e) => e * i + a,
    [L, R] = (0, n.useState)(null),
    z = (e) => T.lanes.find((t) => t.agent.id === e),
    B = Math.floor(M / O),
    V = M - B * O,
    H = V >= T.total,
    U = Math.min(V, T.total),
    W = new Set(
      c
        .filter((e) => f(e.start) <= U && f(e.end) > U && !H)
        .map((e) => e.agent),
    ),
    G = H
      ? 0
      : T.lanes.filter((e) => e.row > 0 && e.from <= U && U < e.to).length,
    K = H ? void 0 : T.groups.find((e) => e.at <= U && U < e.joinAt),
    q = K ? K.kids.filter((e) => (z(e)?.to ?? 0) <= U).length : 0,
    J = Math.max(1e3, f(x, 2e5)),
    se = T.lanes.map((e) => {
      let t = e.agent,
        n = e.row === 0 || U >= e.from,
        r = n ? f(t.base, e.row === 0 ? 3e3 : 1500) : 0;
      return (
        c
          .filter((e) => e.agent === t.id)
          .forEach((e) => {
            let t = f(e.start),
              n = f(e.end, t),
              i = n > t ? d((U - t) / (n - t), 0, 1) : +(U >= t);
            r += i * Math.max(0, f(e.tokens));
          }),
        T.groups
          .filter((e) => e.parent === t.id && U >= e.joinAt)
          .forEach((e) =>
            e.kids.forEach(
              (e) =>
                (r += Math.max(
                  0,
                  f(T.lanes.find((t) => t.agent.id === e)?.agent.summary, 2e3),
                )),
            ),
          ),
        { lane: e, used: r, started: n, busy: W.has(t.id) }
      );
    }),
    Y = (e) =>
      e >= 1e6
        ? `${(e / 1e6).toFixed(1).replace(/\.0$/, ``)}M`
        : e >= 1e3
          ? `${Math.round(e / 1e3)}k`
          : `${Math.round(e)}`,
    X =
      [1, 2, 5, 10, 15, 20, 30, 60, 120, 300, 600, 900, 1800, 3600].find(
        (e) => k / e <= 4,
      ) ?? k,
    ce = Array.from(
      { length: Math.floor(k / X) },
      (e, t) => (t + 1) * X,
    ).filter((e) => F * (1 - e / k) > 24),
    le = (e) => {
      let t = e * O,
        n = d(M - t, 0, T.total),
        a = (e) => oe(e + t),
        l = (e, t) => (t <= e ? +(n >= e) : d((n - e) / (t - e), 0, 1)),
        u = e === B ? W : new Set();
      return {
        lines: T.lanes.map((i) => {
          let c = i.agent.id,
            u =
              L === c ||
              (L && i.agent.parent === L) ||
              (L && z(L)?.agent.parent === c),
            d = a(i.from) + (i.of - 1 - i.nth) * s,
            f = a(i.joinAt) - (i.of - 1 - i.nth) * s,
            p = i.row === 0 ? a(0) : a(i.from) + 28 + (i.of - 1) * s,
            m = [];
          if (i.parentRow !== null && n >= i.from) {
            let e = I(i.parentRow),
              t = I(i.row),
              n = `M${d} ${e}V${t - o}Q${d} ${t} ${d + o} ${t}H${p}`,
              a = l(i.from, i.from + T.total * 0.03);
            m.push(
              (0, r.jsx)(
                `path`,
                {
                  d: n,
                  pathLength: 1,
                  className: `ui-abr__curve`,
                  "data-tone": i.tone,
                  "data-hot": u ? `` : void 0,
                  style: { strokeDashoffset: 1 - a },
                },
                `out`,
              ),
            );
            let s = l(i.from, i.from + T.total * 0.045);
            !E &&
              s > 0 &&
              s < 1 &&
              m.push((0, r.jsx)(y, { d: n, p: s, tone: i.tone }, `out-spark`));
          }
          let h = T.groups.filter((e) => e.parent === c),
            g = Math.min(n, i.row === 0 ? T.total : i.to),
            _ = i.row === 0 ? 0 : i.from,
            v = [];
          if (
            (h.forEach((e) => {
              (e.at > _ && v.push([_, Math.min(e.at, g)]),
                (_ = Math.max(_, e.joinAt)));
            }),
            g > _ && v.push([_, g]),
            v.forEach(([e, t], n) => {
              let o = Math.max(p, a(e)),
                s = a(t);
              s > o &&
                m.push(
                  (0, r.jsx)(
                    `path`,
                    {
                      d: `M${o} ${I(i.row)}H${s}`,
                      className: `ui-abr__rail`,
                      "data-tone": i.tone,
                      "data-hot": u ? `` : void 0,
                    },
                    `along-${n}`,
                  ),
                );
            }),
            i.row === 0 && n >= T.total && M - t > T.total)
          ) {
            let e = a(T.total),
              t = Math.min(a(O), oe(M));
            t > e &&
              m.push(
                (0, r.jsx)(
                  `path`,
                  {
                    d: `M${e} ${I(0)}H${t}`,
                    className: `ui-abr__rail`,
                    "data-wait": ``,
                    "data-tone": i.tone,
                  },
                  `between`,
                ),
              );
          }
          if (i.parentRow !== null && n >= i.to) {
            let e = a(i.to),
              t = I(i.row),
              s = I(i.parentRow),
              c = Math.max(e, f - o),
              d = Math.min(a(n), c);
            d > e &&
              m.push(
                (0, r.jsx)(
                  `path`,
                  {
                    d: `M${e} ${t}H${d}`,
                    className: `ui-abr__rail`,
                    "data-wait": ``,
                    "data-tone": i.tone,
                    "data-hot": u ? `` : void 0,
                  },
                  `wait`,
                ),
              );
            let p = i.joinAt - T.total * 0.012;
            if (n >= p) {
              let e = `M${c} ${t}Q${f} ${t} ${f} ${t - o}V${s}`;
              m.push(
                (0, r.jsx)(
                  `path`,
                  {
                    d: e,
                    pathLength: 1,
                    className: `ui-abr__curve`,
                    "data-tone": i.tone,
                    "data-hot": u ? `` : void 0,
                    style: { strokeDashoffset: 1 - l(p, i.joinAt) },
                  },
                  `back`,
                ),
              );
              let n = l(p, i.joinAt + T.total * 0.012);
              !E &&
                n > 0 &&
                n < 1 &&
                m.push(
                  (0, r.jsx)(y, { d: e, p: n, tone: i.tone }, `back-spark`),
                );
            }
          }
          return (0, r.jsx)(
            `g`,
            {
              "data-faded": L && !u ? `` : void 0,
              className: `ui-abr__g`,
              children: m,
            },
            `${e}-${c}`,
          );
        }),
        waits: T.groups.map((t) => {
          let i = z(t.parent);
          return !i || n < t.at
            ? null
            : (0, r.jsx)(
                `path`,
                {
                  d: `M${a(t.at)} ${I(i.row)}H${a(Math.min(n, t.joinAt))}`,
                  className: `ui-abr__wait`,
                  "data-tone": i.tone,
                },
                `${e}-${t.key}`,
              );
        }),
        points: T.groups.map((t) => {
          let i = z(t.parent);
          if (!i || n < t.at) return null;
          let o = n >= t.joinAt,
            s = t.kids.filter((e) => (z(e)?.to ?? 0) <= n).length;
          return (0, r.jsxs)(
            `span`,
            {
              children: [
                (0, r.jsx)(`i`, {
                  className: `ui-abr__node`,
                  "data-tone": i.tone,
                  style: { left: a(t.at), top: I(i.row) },
                  "aria-hidden": `true`,
                }),
                (0, r.jsxs)(`span`, {
                  className: `ui-abr__join`,
                  "data-joined": o ? `` : void 0,
                  "data-tone": i.tone,
                  style: { left: a(t.joinAt), top: I(i.row) },
                  title: `${s} of ${t.kids.length} back`,
                  children: [s, `/`, t.kids.length],
                }),
              ],
            },
            `${e}-${t.key}`,
          );
        }),
        lanes: T.lanes.map((t) => {
          let o = t.agent.id;
          if (t.row > 0 && n < t.from) return null;
          let l =
              !L || L === o || t.agent.parent === L || z(L)?.agent.parent === o,
            d = u.has(o);
          return (0, r.jsxs)(
            `div`,
            {
              className: `ui-abr__lane`,
              "data-tone": t.tone,
              "data-faded": l ? void 0 : ``,
              style: { top: t.row * i },
              children: [
                t.row > 0 &&
                  (0, r.jsxs)(`button`, {
                    type: `button`,
                    className: `ui-abr__who`,
                    style: { left: a(t.from) + 30 + (t.of - 1) * s },
                    tabIndex: e === B ? 0 : -1,
                    "data-busy": d ? `` : void 0,
                    "aria-label": `${t.agent.name}${d ? `, working` : n >= t.to ? `, done` : ``}`,
                    onPointerEnter: () => R(o),
                    onPointerLeave: () => R(null),
                    onFocus: () => R(o),
                    onBlur: () => R(null),
                    children: [
                      (0, r.jsx)(g, { id: o, busy: d }),
                      (0, r.jsx)(`span`, {
                        dir: `auto`,
                        children: t.agent.name,
                      }),
                    ],
                  }),
                c
                  .filter((e) => e.agent === o && f(e.start) < n)
                  .map((e) => {
                    let t = f(e.start),
                      i = f(e.end, t),
                      o = i > n,
                      s = a(t),
                      c = Math.max(2, a(Math.min(i, n)) - s - 2);
                    return s + c < 0
                      ? null
                      : (0, r.jsxs)(
                          `span`,
                          {
                            className: `ui-abr__block`,
                            "data-live": o ? `` : void 0,
                            "data-failed": e.failed && !o ? `` : void 0,
                            style: { left: s, width: c, top: 23 },
                            title: `${e.label} · ${p(t)}–${o ? `now` : p(i)}`,
                            children: [
                              e.tool &&
                                (0, r.jsx)(`span`, {
                                  className: `ui-abr__tool`,
                                  children: e.tool,
                                }),
                              (0, r.jsx)(`span`, {
                                className: `ui-abr__label`,
                                dir: `auto`,
                                children: e.label,
                              }),
                            ],
                          },
                          e.id,
                        );
                  }),
              ],
            },
            `${e}-${o}`,
          );
        }),
      };
    },
    ue = [];
  for (let e = Math.floor((M - k) / O); e <= B; e++) ue.push(e);
  let Z = ue.map(le),
    Q = T.lanes[0],
    $ = !!Q && W.has(Q.agent.id);
  return T.lead
    ? (0, r.jsxs)(`section`, {
        className: [`ui-abr`, w].filter(Boolean).join(` `),
        "aria-label": `${e} – agent branches`,
        children: [
          (0, r.jsx)(`style`, {
            href: `ui-agent-branches`,
            precedence: `default`,
            children: b,
          }),
          (0, r.jsxs)(`div`, {
            className: `ui-abr__frame`,
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-abr__card`,
                children: [
                  (0, r.jsxs)(`div`, {
                    className: `ui-abr__bar`,
                    children: [
                      (0, r.jsx)(`span`, {
                        className: `ui-abr__icon`,
                        children: (0, r.jsx)(ee, {}),
                      }),
                      (0, r.jsx)(`b`, {
                        className: `ui-abr__title`,
                        title: e,
                        children: e,
                      }),
                      (0, r.jsx)(`span`, {
                        className: `ui-abr__summary`,
                        children: H
                          ? (0, r.jsxs)(`span`, {
                              "data-kind": `done`,
                              children: [
                                `Done · `,
                                T.lanes.length - 1,
                                ` sub-agents`,
                              ],
                            })
                          : G
                            ? (0, r.jsxs)(`span`, {
                                "data-kind": `running`,
                                children: [
                                  G,
                                  ` `,
                                  G === 1 ? `sub-agent` : `sub-agents`,
                                  ` at work`,
                                ],
                              })
                            : (0, r.jsxs)(`span`, {
                                "data-kind": `lead`,
                                children: [T.lead?.name ?? `Lead`, ` at work`],
                              }),
                      }),
                      (0, r.jsxs)(`span`, {
                        className: `ui-abr__clock`,
                        children: [p(U), ` / `, p(T.total)],
                      }),
                      !E &&
                        (0, r.jsx)(`button`, {
                          type: `button`,
                          className: `ui-abr__icon-btn`,
                          "aria-label": D ? `Pause` : `Play`,
                          onClick: () => re((e) => !e),
                          children: D ? (0, r.jsx)(_, {}) : (0, r.jsx)(v, {}),
                        }),
                    ],
                  }),
                  (0, r.jsxs)(`div`, {
                    className: `ui-abr__body`,
                    children: [
                      (0, r.jsx)(`div`, {
                        className: `ui-abr__ticks`,
                        "aria-hidden": `true`,
                        children: ce.map((e) =>
                          (0, r.jsxs)(
                            `span`,
                            {
                              style: { left: F * (1 - e / k) },
                              children: [`−`, e < 60 ? `${e}s` : p(e)],
                            },
                            e,
                          ),
                        ),
                      }),
                      (0, r.jsxs)(`div`, {
                        ref: P,
                        className: `ui-abr__track`,
                        style: { height: T.rows * i },
                        "data-hot": L ? `` : void 0,
                        children: [
                          (0, r.jsx)(`div`, {
                            className: `ui-abr__grid`,
                            "aria-hidden": `true`,
                            children: ce.map((e) =>
                              (0, r.jsx)(
                                `i`,
                                { style: { left: F * (1 - e / k) } },
                                e,
                              ),
                            ),
                          }),
                          Q &&
                            (0, r.jsx)(`div`, {
                              className: `ui-abr__lane ui-abr__lane--lead`,
                              "data-tone": Q.tone,
                              "data-faded":
                                !L ||
                                L === Q.agent.id ||
                                z(L)?.agent.parent === Q.agent.id
                                  ? void 0
                                  : ``,
                              children: (0, r.jsxs)(`button`, {
                                type: `button`,
                                className: `ui-abr__who`,
                                style: { left: 0 },
                                "data-busy": $ ? `` : void 0,
                                "aria-label": `${Q.agent.name}${$ ? `, working` : ``}`,
                                onPointerEnter: () => R(Q.agent.id),
                                onPointerLeave: () => R(null),
                                onFocus: () => R(Q.agent.id),
                                onBlur: () => R(null),
                                children: [
                                  (0, r.jsx)(g, { id: Q.agent.id, busy: $ }),
                                  (0, r.jsx)(`span`, {
                                    dir: `auto`,
                                    children: Q.agent.name,
                                  }),
                                ],
                              }),
                            }),
                          (0, r.jsxs)(`div`, {
                            className: `ui-abr__clip`,
                            children: [
                              (0, r.jsxs)(`svg`, {
                                className: `ui-abr__lines`,
                                width: F,
                                height: T.rows * i,
                                "aria-hidden": `true`,
                                children: [
                                  Z.map((e) => e.lines),
                                  Z.map((e) => e.waits),
                                ],
                              }),
                              Z.map((e) => e.points),
                              Z.map((e) => e.lanes),
                            ],
                          }),
                          (0, r.jsx)(`span`, {
                            className: `ui-abr__now`,
                            "aria-hidden": `true`,
                            children: (0, r.jsx)(`span`, { children: `now` }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, r.jsxs)(`div`, {
                className: `ui-abr__context`,
                role: `group`,
                "aria-label": `Context windows`,
                children: [
                  (0, r.jsxs)(`div`, {
                    className: `ui-abr__context-head`,
                    children: [
                      (0, r.jsx)(`span`, { children: `Context` }),
                      (0, r.jsxs)(`span`, { children: [Y(J), ` window each`] }),
                    ],
                  }),
                  (0, r.jsx)(`ul`, {
                    className: `ui-abr__context-list`,
                    children: se.map((e) =>
                      (0, r.jsxs)(
                        `li`,
                        {
                          "data-tone": e.lane.tone,
                          "data-full": e.used > J ? `` : void 0,
                          "data-idle": e.started ? void 0 : ``,
                          "data-faded":
                            L && L !== e.lane.agent.id ? `` : void 0,
                          children: [
                            (0, r.jsx)(g, {
                              id: e.lane.agent.id,
                              busy: e.busy,
                            }),
                            (0, r.jsx)(`span`, {
                              className: `ui-abr__context-name`,
                              dir: `auto`,
                              title: e.lane.agent.name,
                              children: e.lane.agent.name,
                            }),
                            (0, r.jsx)(`span`, {
                              className: `ui-abr__context-bar`,
                              "aria-hidden": `true`,
                              children: (0, r.jsx)(`i`, {
                                style: {
                                  width: `${d(e.used / J, 0, 1) * 100}%`,
                                },
                              }),
                            }),
                            (0, r.jsx)(`span`, {
                              className: `ui-abr__context-num`,
                              "aria-label": `${Y(e.used)} of ${Y(J)} tokens${e.used > J ? `, over the window` : ``}`,
                              title:
                                e.used > J ? `Over its context window` : void 0,
                              children: e.started ? Y(e.used) : `–`,
                            }),
                          ],
                        },
                        e.lane.agent.id,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          }),
          (0, r.jsx)(`p`, {
            className: `ui-abr__sr`,
            "aria-live": `polite`,
            children: H
              ? `${e}: done in ${p(T.total)} with ${T.lanes.length - 1} sub-agents`
              : K && q === K.kids.length
                ? `All ${q} sub-agents are back`
                : ``,
          }),
        ],
      })
    : (0, r.jsxs)(`section`, {
        className: [`ui-abr`, w].filter(Boolean).join(` `),
        "aria-label": `${e} – agent branches`,
        children: [
          (0, r.jsx)(`style`, {
            href: `ui-agent-branches`,
            precedence: `default`,
            children: b,
          }),
          (0, r.jsx)(`div`, {
            className: `ui-abr__card`,
            children: (0, r.jsx)(`p`, {
              className: `ui-abr__empty`,
              children: `No agents in this run yet`,
            }),
          }),
        ],
      });
}
var b = `/* CSS extracted to .css */`,
  x = [
    { id: `lead`, name: `Report lead` },
    {
      id: `market`,
      name: `Market research`,
      parent: `lead`,
      start: 6.5,
      summary: 2400,
    },
    {
      id: `rivals`,
      name: `Competitors`,
      parent: `lead`,
      start: 6.5,
      summary: 3100,
    },
    {
      id: `voice`,
      name: `Customer voice`,
      parent: `lead`,
      start: 6.5,
      summary: 1800,
    },
    {
      id: `facts`,
      name: `Fact check`,
      parent: `lead`,
      start: 46.5,
      summary: 1200,
    },
    {
      id: `style`,
      name: `Style edit`,
      parent: `lead`,
      start: 46.5,
      summary: 600,
    },
  ],
  S = [
    { id: `t1`, agent: `lead`, label: `Plan`, start: 0, end: 6, tokens: 4e3 },
    {
      id: `t2`,
      agent: `market`,
      label: `Search`,
      start: 8,
      end: 14,
      tokens: 18e3,
    },
    {
      id: `t3`,
      agent: `market`,
      label: `Read 12 sources`,
      start: 14,
      end: 22,
      tokens: 96e3,
    },
    {
      id: `t4`,
      agent: `market`,
      label: `Sum up`,
      start: 22,
      end: 25,
      tokens: 3e3,
    },
    {
      id: `t5`,
      agent: `rivals`,
      label: `Crawl 5 sites`,
      start: 8,
      end: 18,
      tokens: 54e3,
    },
    {
      id: `t6`,
      agent: `rivals`,
      label: `Compare pricing`,
      start: 18,
      end: 28,
      tokens: 22e3,
    },
    {
      id: `t7`,
      agent: `rivals`,
      label: `Sum up`,
      start: 28,
      end: 32,
      tokens: 3e3,
    },
    {
      id: `t8`,
      agent: `voice`,
      label: `Query CRM`,
      start: 8,
      end: 13,
      tokens: 12e3,
    },
    {
      id: `t9`,
      agent: `voice`,
      label: `Cluster 1,284 tickets`,
      start: 13,
      end: 23,
      tokens: 41e3,
    },
    {
      id: `t10`,
      agent: `lead`,
      label: `Write the draft`,
      start: 35,
      end: 46,
      tokens: 14e3,
    },
    {
      id: `t11`,
      agent: `facts`,
      label: `Check 18 claims`,
      start: 48,
      end: 55,
      tokens: 28e3,
    },
    {
      id: `t12`,
      agent: `style`,
      label: `Tone`,
      start: 48,
      end: 52,
      tokens: 9e3,
    },
    {
      id: `t13`,
      agent: `lead`,
      label: `Final edit`,
      start: 58,
      end: 64,
      tokens: 6e3,
    },
  ];
function C() {
  return (0, r.jsx)(`div`, {
    className: `abr-demo`,
    children: (0, r.jsx)(te, {
      title: `Q4 market report`,
      agents: x,
      tasks: S,
      duration: 64,
    }),
  });
}
export { C as default };

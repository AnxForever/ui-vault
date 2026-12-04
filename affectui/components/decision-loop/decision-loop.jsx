import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t(),
  i = 12,
  a = 4,
  o = () =>
    typeof window < `u` &&
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  s = (e, t, n) => Math.min(n, Math.max(t, e)),
  c = (e) => (typeof e == `number` && Number.isFinite(e) ? s(e, 0, 1) : 0),
  l = (e) => `${Math.round(e * 100)}%`,
  u = (e) =>
    new Intl.NumberFormat(
      `en`,
      e >= 1e4 ? { notation: `compact`, maximumFractionDigits: 1 } : {},
    ).format(Number.isFinite(e) ? e : 0),
  d = {
    in: 900,
    model: 1100,
    toRules: 600,
    rules: 0,
    route: 1200,
    learn: 1100,
  },
  ee = 360,
  f = 300,
  p = {
    ">=": `≥`,
    "<=": `≤`,
    "<": `<`,
    ">": `>`,
    "==": `is`,
    "===": `is`,
    "!=": `is not`,
    "!==": `is not`,
  },
  m = (e) => {
    let t = e.trim().match(/^(.+?)\s*(===|!==|==|!=|>=|<=|<|>)\s*(.+)$/);
    return t ? { field: t[1], op: p[t[2]] ?? t[2], value: t[3] } : null;
  },
  te = [`blue`, `purple`, `teal`, `orange`, `pink`, `green`],
  h = 0.5,
  g = 0.95,
  _ = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  ne = (e) => {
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
function re({ id: e, busy: t, person: n }) {
  let i = n ? [1, 1, 1, 1, 1, 1, 1, 1, 1] : ne(e);
  return (0, r.jsx)(`span`, {
    className: `ui-dlp__mark`,
    "data-busy": t ? `` : void 0,
    "data-person": n ? `` : void 0,
    "aria-hidden": `true`,
    children: i.map((e, t) =>
      (0, r.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${_[t]}ms` } },
        t,
      ),
    ),
  });
}
var ie = () =>
    (0, r.jsx)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `2.6`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, { d: `M5 12.5l4.5 4.5L19 7` }),
    }),
  ae = () =>
    (0, r.jsx)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `2.6`,
      strokeLinecap: `round`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, { d: `M7 7l10 10M17 7L7 17` }),
    }),
  oe = () =>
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
  se = () =>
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
  ce = () =>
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
      children: (0, r.jsx)(`path`, { d: `M15 6l-6 6 6 6` }),
    }),
  le = () =>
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
      children: (0, r.jsx)(`path`, { d: `M9 6l6 6-6 6` }),
    }),
  v = {
    width: 13,
    height: 13,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 1.8,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": !0,
  },
  ue = () =>
    (0, r.jsx)(`svg`, {
      ...v,
      children: (0, r.jsx)(`path`, {
        d: `M4.5 5.5h15a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-4.5 3.5v-3.5h-1a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Z`,
      }),
    }),
  de = () =>
    (0, r.jsxs)(`svg`, {
      ...v,
      children: [
        (0, r.jsx)(`path`, { d: `M4 16a8 8 0 1 1 16 0` }),
        (0, r.jsx)(`path`, { d: `M12 16l4-5` }),
      ],
    }),
  fe = ({ wrong: e }) =>
    (0, r.jsxs)(`svg`, {
      ...v,
      children: [
        (0, r.jsx)(`circle`, { cx: `12`, cy: `12`, r: `8.5` }),
        e
          ? (0, r.jsx)(`path`, { d: `M9 9l6 6M15 9l-6 6` })
          : (0, r.jsx)(`path`, { d: `M8 12.5l2.7 2.7L16 9.8` }),
      ],
    }),
  y = () =>
    (0, r.jsx)(`svg`, {
      width: `15`,
      height: `15`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.8`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, { d: `M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5` }),
    });
function pe({ d: e }) {
  let t = (0, n.useRef)(null);
  return (
    (0, n.useEffect)(() => {
      let e = t.current;
      if (!e || o()) return;
      let n = [...e.querySelectorAll(`path`)],
        r = n[0]?.getTotalLength() ?? 0;
      if (!r) return;
      let i = Math.min(72, r * 0.7),
        s = n.map((e, t) => {
          let n = (i * (t + 1)) / a;
          return (
            (e.style.strokeDasharray = `${n} ${r + i * 2}`),
            e.animate(
              [{ strokeDashoffset: n }, { strokeDashoffset: -(r + i) + n }],
              {
                duration: Math.max(600, r * 3),
                easing: `cubic-bezier(0.45, 0, 0.25, 1)`,
                fill: `forwards`,
              },
            )
          );
        });
      return () => s.forEach((e) => e.cancel());
    }, [e]),
    (0, r.jsx)(`g`, {
      ref: t,
      className: `ui-dlp__light`,
      children: Array.from({ length: a }, (t, n) =>
        (0, r.jsx)(
          `path`,
          { d: e, style: { strokeDasharray: `0 1000000` } },
          n,
        ),
      ),
    })
  );
}
function b({ on: e, dir: t = `x` }) {
  let [i, a] = (0, n.useState)(0);
  return (
    (0, n.useEffect)(() => {
      if (!e) return;
      a(0);
      let t = 0,
        n = requestAnimationFrame(
          () => (t = requestAnimationFrame(() => a((e) => e + 1))),
        );
      return () => {
        (cancelAnimationFrame(n), cancelAnimationFrame(t));
      };
    }, [e]),
    (0, r.jsx)(`span`, {
      className: `ui-dlp__wave`,
      "data-dir": t,
      "data-run": i ? `` : void 0,
      "aria-hidden": `true`,
      children: (0, r.jsxs)(`span`, {
        className: `ui-dlp__flood`,
        children: [
          (0, r.jsx)(`i`, {}),
          (0, r.jsx)(`i`, {}),
          (0, r.jsx)(`i`, {}),
        ],
      }),
    })
  );
}
function me({ id: e, children: t, className: i }) {
  let [a, o] = (0, n.useState)(null),
    s = (0, n.useRef)({ id: e, node: t });
  return (
    (0, n.useEffect)(() => {
      if (s.current.id === e) return;
      o(s.current);
      let t = window.setTimeout(() => o(null), 460);
      return () => window.clearTimeout(t);
    }, [e]),
    (0, n.useEffect)(() => {
      s.current = { id: e, node: t };
    }),
    (0, r.jsxs)(`div`, {
      className: [`ui-dlp__swap`, i].filter(Boolean).join(` `),
      children: [
        a &&
          a.id !== e &&
          (0, r.jsx)(
            `div`,
            {
              className: `ui-dlp__swap-layer`,
              "data-leave": ``,
              "aria-hidden": `true`,
              children: a.node,
            },
            `old-${a.id}`,
          ),
        (0, r.jsx)(
          `div`,
          {
            className: `ui-dlp__swap-layer`,
            "data-enter": a ? `` : void 0,
            children: t,
          },
          e,
        ),
      ],
    })
  );
}
function he({
  events: e,
  actions: t,
  rules: a = [],
  model: o,
  review: p = { label: `Human review` },
  threshold: _,
  defaultThreshold: ne = 0.85,
  onThresholdChange: v,
  autoPlay: he = !0,
  onRoute: _e,
  className: ve,
}) {
  let [ye, be] = (0, n.useState)(() => Math.round(c(ne) * 100) / 100),
    x = _ !== void 0 && Number.isFinite(_) ? Math.round(c(_) * 100) / 100 : ye,
    S = (e) => {
      let t = Math.round(s(e, h, g) * 100) / 100;
      (_ === void 0 && be(t), v?.(t));
    },
    C = (0, n.useMemo)(
      () => [
        {
          id: `__score`,
          code: `score >= ${x.toFixed(2)}`,
          why: `Sure enough to act alone`,
          test: (e) => c(e.decision.scores[e.decision.choice]) >= x,
        },
        ...a,
      ],
      [a, x],
    ),
    w = e.length,
    [T, E] = (0, n.useState)(0),
    [D, O] = (0, n.useState)(`in`),
    [k, A] = (0, n.useState)(0),
    [j, xe] = (0, n.useState)(he),
    [M, Se] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    let e = window.matchMedia(`(prefers-reduced-motion: reduce)`),
      t = () => Se(e.matches);
    return (
      t(),
      e.addEventListener(`change`, t),
      () => e.removeEventListener(`change`, t)
    );
  }, []);
  let N = w ? e[Math.min(T, w - 1)] : void 0,
    [Ce, we] = (0, n.useState)(T);
  (0, n.useEffect)(() => {
    if (M) return we(T);
    let e = window.setTimeout(() => we(T), f);
    return () => window.clearTimeout(e);
  }, [T, M]);
  let P = w ? (e[Math.min(Ce, w - 1)] ?? N) : void 0,
    Te = N
      ? C.map((e) => {
          try {
            return !!e.test(N);
          } catch {
            return !1;
          }
        })
      : [],
    F = Te.findIndex((e) => !e),
    I =
      N && F === -1 && t.some((e) => e.id === N.decision.choice)
        ? N.decision.choice
        : `review`,
    [Ee, De] = (0, n.useState)(() =>
      Object.fromEntries([
        ...t.map((e) => [e.id, e.count ?? 0]),
        [`review`, p.count ?? 0],
      ]),
    ),
    [Oe, L] = (0, n.useState)({}),
    [R, ke] = (0, n.useState)({ right: 0, known: 0 }),
    z = (0, n.useRef)(0);
  (0, n.useEffect)(() => {
    if ((window.clearTimeout(z.current), !N || !j || M)) return;
    let e = (e, t) => (z.current = window.setTimeout(t, e));
    if (D === `in`) e(d.in, () => O(`model`));
    else if (D === `model`) e(d.model, () => O(`toRules`));
    else if (D === `toRules`) e(d.toRules, () => (A(0), O(`rules`)));
    else if (D === `rules`) {
      let t = F === -1 ? C.length : F + 1;
      k < t ? e(ee, () => A((e) => e + 1)) : e(240, () => O(`route`));
    } else
      D === `route`
        ? e(d.route, () => {
            (De((e) => ({ ...e, [I]: (e[I] ?? 0) + 1 })),
              L((e) => ({
                ...e,
                [I]: {
                  title: N.title,
                  score: c(N.decision.scores[N.decision.choice]),
                },
              })),
              _e?.(N, I),
              O(`learn`));
          })
        : D === `learn` &&
          e(d.learn, () => {
            (N.outcome &&
              (ke((e) => ({
                right: e.right + +(N.outcome === `right`),
                known: e.known + 1,
              })),
              L((e) =>
                e[I] ? { ...e, [I]: { ...e[I], outcome: N.outcome } } : e,
              )),
              A(0),
              E((e) => (e + 1) % w),
              O(`in`));
          });
    return () => window.clearTimeout(z.current);
  }, [D, k, j, M, T, w]);
  let Ae = M || !j,
    B = M ? `route` : D,
    je = (e) =>
      M || B === `route` || B === `learn` || (B === `rules` && e < k)
        ? F !== -1 && e > F
          ? `skip`
          : Te[e]
            ? `ok`
            : `fail`
        : `wait`,
    V = B !== `in`,
    Me = B !== `in`,
    Ne = (0, n.useRef)(null),
    H = (0, n.useRef)(null),
    U = (0, n.useRef)(null),
    W = (0, n.useRef)(null),
    G = (0, n.useRef)(new Map()),
    [K, Pe] = (0, n.useState)([]),
    [q, Fe] = (0, n.useState)({ w: 0, h: 0 });
  (0, n.useLayoutEffect)(() => {
    let e = Ne.current;
    if (!e) return;
    let n = () => {
      let n = e.getBoundingClientRect(),
        r = e.offsetWidth ? n.width / e.offsetWidth : 1,
        a = (e) => {
          if (!e) return null;
          let t = e.getBoundingClientRect();
          return {
            l: (t.left - n.left) / r,
            t: (t.top - n.top) / r,
            r: (t.right - n.left) / r,
            b: (t.bottom - n.top) / r,
          };
        },
        o =
          getComputedStyle(e).getPropertyValue(`--ui-dlp-stacked`).trim() ===
          `1`,
        s = [],
        c = a(H.current),
        l = a(U.current),
        u = a(W.current);
      if (!o && c && l && u) {
        let e = (e, t, n, r) => {
            if (Math.abs(r - t) < 2) return `M${e} ${t}H${n}`;
            let a = (e + n) / 2,
              o = r > t ? 1 : -1,
              s = Math.min(i, Math.abs(r - t) / 2, Math.abs(n - e) / 2);
            return `M${e} ${t}H${a - s}Q${a} ${t} ${a} ${t + o * s}V${r - o * s}Q${a} ${r} ${a + s} ${r}H${n}`;
          },
          n = (c.t + c.b) / 2,
          r = (l.t + l.b) / 2;
        s.push({
          id: `in`,
          d: e(c.r, n, l.l, r),
          from: [c.r, n],
          to: [l.l, r],
        });
        let o = (l.l + l.r) / 2;
        s.push({
          id: `rules`,
          d: `M${o} ${l.b}V${u.t}`,
          from: [o, l.b],
          to: [o, u.t],
        });
        let d = (u.t + u.b) / 2,
          ee = [...t.map((e) => e.id), `review`],
          f = 0,
          p = 1 / 0,
          m = 0;
        if (
          (ee.forEach((t) => {
            let n = a(G.current.get(t));
            if (!n) return;
            let r = (n.t + n.b) / 2;
            ((f = Math.max(f, n.b)),
              (p = Math.min(p, n.l)),
              (m = Math.max(m, n.r)),
              s.push({
                id: `to-${t}`,
                d: e(u.r, d, n.l, r),
                from: [u.r, d],
                to: [n.l, r],
                dashed: t === `review`,
              }));
          }),
          f)
        ) {
          let e = Math.max(f, u.b, c.b) + 26,
            t = (p + m) / 2,
            n = (c.l + c.r) / 2,
            r = i;
          s.push({
            id: `learn`,
            d: `M${t} ${f}V${e - r}Q${t} ${e} ${t - r} ${e}H${n + r}Q${n} ${e} ${n} ${e - r}V${c.b}`,
            from: [t, f],
            to: [n, c.b],
            dashed: !0,
            mid: [(t + n) / 2, e],
          });
        }
      }
      (Pe(s), Fe({ w: e.offsetWidth, h: e.offsetHeight }));
    };
    n();
    let r = new ResizeObserver(n);
    return (
      r.observe(e),
      [H.current, U.current, W.current].forEach((e) => e && r.observe(e)),
      () => r.disconnect()
    );
  }, [t.length]);
  let J = K.find((e) => e.id === `learn`),
    Y =
      M || !j
        ? null
        : B === `in`
          ? `in`
          : B === `toRules`
            ? `rules`
            : B === `route`
              ? `to-${I}`
              : B === `learn`
                ? `learn`
                : null,
    [X, Z] = (0, n.useState)(null);
  (0, n.useEffect)(() => {
    if (!X) return;
    let e = (e) => {
        e.target?.closest(`.ui-dlp__pop, [data-dlpc-trigger]`) || Z(null);
      },
      t = (e) => e.key === `Escape` && Z(null);
    return (
      document.addEventListener(`pointerdown`, e),
      document.addEventListener(`keydown`, t),
      () => {
        (document.removeEventListener(`pointerdown`, e),
          document.removeEventListener(`keydown`, t));
      }
    );
  }, [X]);
  let Ie = (e, t) => ({
      "data-dlpc-trigger": ``,
      "aria-label": t,
      "aria-expanded": X === e,
      onClick: (t) => {
        (t.stopPropagation(), Z((t) => (t === e ? null : e)));
      },
    }),
    Q = N ? t.find((e) => e.id === N.decision.choice) : void 0,
    Le = N
      ? Object.entries(N.decision.scores)
          .map(([e, n]) => {
            let r = t.find((t) => t.id === e);
            return { id: e, s: c(n), label: r?.label ?? e, logo: r?.logo };
          })
          .sort((e, t) => t.s - e.s)
          .slice(0, 4)
      : [],
    $ = N ? c(N.decision.scores[N.decision.choice]) : 0,
    Re = (e) => {
      w && (E((t) => (t + e + w) % w), A(0), O(M || !j ? `route` : `in`));
    };
  return (0, r.jsxs)(`section`, {
    className: [`ui-dlp`, ve].filter(Boolean).join(` `),
    "aria-label": `${o.name} – decision loop`,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-decision-loop`,
        precedence: `default`,
        children: ge,
      }),
      N
        ? (0, r.jsxs)(`div`, {
            ref: Ne,
            className: `ui-dlp__stage`,
            children: [
              (0, r.jsxs)(`svg`, {
                className: `ui-dlp__wires`,
                width: q.w,
                height: q.h,
                viewBox: `0 0 ${q.w || 1} ${q.h || 1}`,
                "aria-hidden": `true`,
                children: [
                  K.map((e) =>
                    (0, r.jsx)(
                      `path`,
                      {
                        d: e.d,
                        className: `ui-dlp__wire`,
                        "data-dashed": e.dashed ? `` : void 0,
                        "data-on": Y === e.id ? `` : void 0,
                      },
                      e.id,
                    ),
                  ),
                  K.filter((e) => e.id === Y).map((e) =>
                    (0, r.jsx)(pe, { d: e.d }, `${e.id}-${T}`),
                  ),
                ],
              }),
              (0, r.jsx)(`svg`, {
                className: `ui-dlp__wires ui-dlp__ports`,
                width: q.w,
                height: q.h,
                viewBox: `0 0 ${q.w || 1} ${q.h || 1}`,
                "aria-hidden": `true`,
                children: K.flatMap((e) =>
                  [e.from, e.to].map((t, n) =>
                    (0, r.jsx)(
                      `circle`,
                      {
                        cx: t[0],
                        cy: t[1],
                        r: 3.25,
                        className: `ui-dlp__port`,
                        "data-on": Y === e.id ? `` : void 0,
                      },
                      `${e.id}${n}`,
                    ),
                  ),
                ),
              }),
              J?.mid &&
                (0, r.jsx)(`span`, {
                  className: `ui-dlp__learn`,
                  "data-on": Y === `learn` ? `` : void 0,
                  style: { left: J.mid[0], top: J.mid[1] },
                  "aria-hidden": `true`,
                  children: `Learn`,
                }),
              (0, r.jsxs)(`div`, {
                ref: H,
                className: `ui-dlp__card ui-dlp__input`,
                "data-on": B === `in` ? `` : void 0,
                children: [
                  !M && (0, r.jsx)(b, { on: B === `in`, dir: `up` }),
                  (0, r.jsxs)(`div`, {
                    className: `ui-dlp__head`,
                    children: [
                      (0, r.jsxs)(me, {
                        id: P.id,
                        className: `ui-dlp__head-swap`,
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-dlp__logo`,
                            children: P.source?.logo ?? (0, r.jsx)(y, {}),
                          }),
                          (0, r.jsxs)(`span`, {
                            className: `ui-dlp__who`,
                            children: [
                              (0, r.jsx)(`b`, {
                                dir: `auto`,
                                title: P.source?.name,
                                children: P.source?.name ?? `Event`,
                              }),
                              (0, r.jsx)(`span`, { children: `Input` }),
                            ],
                          }),
                        ],
                      }),
                      (0, r.jsx)(`button`, {
                        type: `button`,
                        className: `ui-dlp__icon-btn`,
                        "aria-label": j ? `Pause` : `Play`,
                        onClick: () => xe((e) => !e),
                        children:
                          j && !M ? (0, r.jsx)(oe, {}) : (0, r.jsx)(se, {}),
                      }),
                    ],
                  }),
                  (0, r.jsx)(`div`, {
                    className: `ui-dlp__event`,
                    children: (0, r.jsxs)(me, {
                      id: P.id,
                      children: [
                        (0, r.jsx)(`p`, {
                          className: `ui-dlp__event-title`,
                          dir: `auto`,
                          title: P.title,
                          children: P.title,
                        }),
                        P.text &&
                          (0, r.jsx)(`p`, {
                            className: `ui-dlp__event-text`,
                            dir: `auto`,
                            children: P.text,
                          }),
                        P.fields &&
                          P.fields.length > 0 &&
                          (0, r.jsx)(`ul`, {
                            className: `ui-dlp__chips`,
                            children: P.fields
                              .slice(0, 6)
                              .map((e, t) =>
                                (0, r.jsxs)(
                                  `li`,
                                  {
                                    title: `${e.label}: ${e.value}`,
                                    "data-tone": te[t % te.length],
                                    children: [
                                      (0, r.jsx)(`span`, { children: e.label }),
                                      ` `,
                                      String(e.value),
                                    ],
                                  },
                                  `${e.label}-${t}`,
                                ),
                              ),
                          }),
                      ],
                    }),
                  }),
                  w > 1 &&
                    (0, r.jsx)(`div`, {
                      className: `ui-dlp__nav-wrap`,
                      "data-open": Ae ? `` : void 0,
                      inert: !Ae,
                      children: (0, r.jsx)(`div`, {
                        className: `ui-dlp__nav-clip`,
                        children: (0, r.jsxs)(`div`, {
                          className: `ui-dlp__nav`,
                          children: [
                            (0, r.jsx)(`button`, {
                              type: `button`,
                              className: `ui-dlp__icon-btn`,
                              "aria-label": `Previous event`,
                              onClick: () => Re(-1),
                              children: (0, r.jsx)(ce, {}),
                            }),
                            (0, r.jsxs)(`span`, {
                              children: [Math.min(T, w - 1) + 1, ` / `, w],
                            }),
                            (0, r.jsx)(`button`, {
                              type: `button`,
                              className: `ui-dlp__icon-btn`,
                              "aria-label": `Next event`,
                              onClick: () => Re(1),
                              children: (0, r.jsx)(le, {}),
                            }),
                          ],
                        }),
                      }),
                    }),
                ],
              }),
              (0, r.jsxs)(`div`, {
                ref: U,
                className: `ui-dlp__card ui-dlp__model`,
                "data-on": B === `model` ? `` : void 0,
                "data-open": X === `model` ? `` : void 0,
                children: [
                  !M && (0, r.jsx)(b, { on: B === `model` }),
                  o.details &&
                    o.details.length > 0 &&
                    (0, r.jsx)(`button`, {
                      type: `button`,
                      className: `ui-dlp__hit`,
                      title: o.name,
                      ...Ie(`model`, `${o.name} – details`),
                    }),
                  (0, r.jsxs)(`div`, {
                    className: `ui-dlp__head`,
                    children: [
                      (0, r.jsx)(`span`, {
                        className: `ui-dlp__avatar`,
                        children: (0, r.jsx)(re, {
                          id: o.id,
                          busy: B === `model`,
                        }),
                      }),
                      (0, r.jsxs)(`span`, {
                        className: `ui-dlp__who`,
                        children: [
                          (0, r.jsx)(`b`, { dir: `auto`, children: o.name }),
                          (0, r.jsx)(`span`, {
                            children: o.subtitle ?? `Model`,
                          }),
                        ],
                      }),
                      (0, r.jsx)(`span`, {
                        className: `ui-dlp__tag`,
                        title: `Right of the decisions whose outcome is known`,
                        children: R.known
                          ? `${l(R.right / R.known)} right`
                          : `Typed output`,
                      }),
                    ],
                  }),
                  (0, r.jsxs)(`div`, {
                    className: `ui-dlp__choice`,
                    "data-shown": V ? `` : void 0,
                    children: [
                      (0, r.jsx)(`span`, {
                        className: `ui-dlp__choice-label`,
                        children: `Choice`,
                      }),
                      (0, r.jsx)(`b`, {
                        className: `ui-dlp__choice-value`,
                        dir: `auto`,
                        children: V
                          ? (Q?.label ?? N.decision.choice)
                          : `Deciding…`,
                      }),
                      (0, r.jsx)(`span`, {
                        className: `ui-dlp__score`,
                        "data-low": V && $ < x ? `` : void 0,
                        children: V ? $.toFixed(2) : `–`,
                      }),
                    ],
                  }),
                  (0, r.jsx)(`ul`, {
                    className: `ui-dlp__bars`,
                    "aria-label": `Scores`,
                    children: Le.map((e) =>
                      (0, r.jsxs)(
                        `li`,
                        {
                          "data-top": e.id === N.decision.choice ? `` : void 0,
                          children: [
                            (0, r.jsxs)(`span`, {
                              className: `ui-dlp__bar-label`,
                              dir: `auto`,
                              children: [
                                (0, r.jsx)(`span`, {
                                  className: `ui-dlp__bar-icon`,
                                  "aria-hidden": `true`,
                                  children: e.logo ?? (0, r.jsx)(y, {}),
                                }),
                                (0, r.jsx)(`span`, { children: e.label }),
                              ],
                            }),
                            (0, r.jsx)(`span`, {
                              className: `ui-dlp__bar`,
                              children: (0, r.jsx)(`i`, {
                                style: { width: Me ? `${e.s * 100}%` : `0%` },
                              }),
                            }),
                            (0, r.jsx)(`span`, {
                              className: `ui-dlp__bar-value`,
                              children: Me ? e.s.toFixed(2) : ``,
                            }),
                          ],
                        },
                        e.id,
                      ),
                    ),
                  }),
                  X === `model` &&
                    o.details &&
                    o.details.length > 0 &&
                    (0, r.jsx)(`div`, {
                      className: `ui-dlp__pop`,
                      role: `dialog`,
                      "aria-label": `${o.name} details`,
                      children: (0, r.jsx)(`dl`, {
                        className: `ui-dlp__facts`,
                        children: o.details.map((e) =>
                          (0, r.jsxs)(
                            `div`,
                            {
                              children: [
                                (0, r.jsxs)(`dt`, {
                                  children: [
                                    e.icon &&
                                      (0, r.jsx)(`span`, {
                                        className: `ui-dlp__fact-icon`,
                                        children: e.icon,
                                      }),
                                    e.label,
                                  ],
                                }),
                                (0, r.jsx)(`dd`, { children: e.value }),
                              ],
                            },
                            e.label,
                          ),
                        ),
                      }),
                    }),
                ],
              }),
              (0, r.jsxs)(`div`, {
                ref: W,
                className: `ui-dlp__card ui-dlp__rules`,
                "data-on": B === `rules` ? `` : void 0,
                children: [
                  !M && (0, r.jsx)(b, { on: B === `rules`, dir: `y` }),
                  (0, r.jsxs)(`div`, {
                    className: `ui-dlp__head`,
                    children: [
                      (0, r.jsx)(`span`, {
                        className: `ui-dlp__logo`,
                        children: (0, r.jsx)(y, {}),
                      }),
                      (0, r.jsxs)(`span`, {
                        className: `ui-dlp__who`,
                        children: [
                          (0, r.jsx)(`b`, { children: `Rules` }),
                          (0, r.jsx)(`span`, {
                            children: `Code, before anything happens`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, r.jsxs)(`ol`, {
                    className: `ui-dlp__checks`,
                    children: [
                      C.map((e, t) => {
                        let n = je(t),
                          i = m(e.code);
                        return (0, r.jsxs)(
                          `li`,
                          {
                            "data-state": n,
                            title: e.why,
                            children: [
                              t > 0 &&
                                (0, r.jsx)(`span`, {
                                  className: `ui-dlp__join`,
                                  "aria-hidden": `true`,
                                  children: (0, r.jsx)(`span`, {
                                    children: `and`,
                                  }),
                                }),
                              (0, r.jsxs)(`span`, {
                                className: `ui-dlp__cond`,
                                children: [
                                  (0, r.jsx)(`span`, {
                                    className: `ui-dlp__kw`,
                                    "data-kw": t ? `and` : `if`,
                                    children: t ? `And` : `If`,
                                  }),
                                  i
                                    ? (0, r.jsxs)(r.Fragment, {
                                        children: [
                                          (0, r.jsx)(`code`, {
                                            className: `ui-dlp__chip`,
                                            dir: `ltr`,
                                            children: i.field,
                                          }),
                                          (0, r.jsx)(`span`, {
                                            className: `ui-dlp__op`,
                                            children: i.op,
                                          }),
                                          e.id === `__score`
                                            ? (0, r.jsxs)(`span`, {
                                                className: `ui-dlp__step`,
                                                role: `group`,
                                                "aria-label": `Acts alone above`,
                                                children: [
                                                  (0, r.jsx)(`button`, {
                                                    type: `button`,
                                                    "aria-label": `Lower the threshold`,
                                                    "aria-disabled":
                                                      x <= h || void 0,
                                                    onClick: () =>
                                                      x > h && S(x - 0.05),
                                                    children: (0, r.jsx)(
                                                      ce,
                                                      {},
                                                    ),
                                                  }),
                                                  (0, r.jsx)(`code`, {
                                                    dir: `ltr`,
                                                    "aria-live": `polite`,
                                                    children: x.toFixed(2),
                                                  }),
                                                  (0, r.jsx)(`button`, {
                                                    type: `button`,
                                                    "aria-label": `Raise the threshold`,
                                                    "aria-disabled":
                                                      x >= g || void 0,
                                                    onClick: () =>
                                                      x < g && S(x + 0.05),
                                                    children: (0, r.jsx)(
                                                      le,
                                                      {},
                                                    ),
                                                  }),
                                                ],
                                              })
                                            : (0, r.jsx)(`code`, {
                                                className: `ui-dlp__chip`,
                                                "data-value": ``,
                                                dir: `ltr`,
                                                children: i.value,
                                              }),
                                        ],
                                      })
                                    : (0, r.jsx)(`code`, {
                                        className: `ui-dlp__chip`,
                                        dir: `ltr`,
                                        children: e.code,
                                      }),
                                  (0, r.jsx)(`span`, {
                                    className: `ui-dlp__tick`,
                                    "aria-label":
                                      n === `ok`
                                        ? `holds`
                                        : n === `fail`
                                          ? `fails`
                                          : n === `skip`
                                            ? `not checked`
                                            : `waiting`,
                                    children:
                                      n === `ok`
                                        ? (0, r.jsx)(ie, {})
                                        : n === `fail`
                                          ? (0, r.jsx)(ae, {})
                                          : n === `wait`
                                            ? (0, r.jsx)(`span`, {
                                                className: `ui-dlp__spin`,
                                              })
                                            : (0, r.jsx)(`i`, {}),
                                  }),
                                ],
                              }),
                            ],
                          },
                          e.id,
                        );
                      }),
                      (0, r.jsxs)(`li`, {
                        className: `ui-dlp__then`,
                        "data-to": I === `review` ? `review` : `auto`,
                        "data-shown":
                          B === `route` || B === `learn` ? `` : void 0,
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-dlp__kw`,
                            "data-kw": `then`,
                            children: `Then`,
                          }),
                          (0, r.jsx)(`span`, {
                            className: `ui-dlp__then-text`,
                            children: `Act alone`,
                          }),
                          (0, r.jsx)(`span`, {
                            className: `ui-dlp__kw`,
                            "data-kw": `else`,
                            children: `Else`,
                          }),
                          (0, r.jsx)(`span`, {
                            className: `ui-dlp__then-text`,
                            "data-else": ``,
                            children: `Ask a person`,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, r.jsx)(`ul`, {
                className: `ui-dlp__actions`,
                children: [
                  ...t,
                  {
                    id: `review`,
                    label: p.label,
                    via: p.via,
                    logo: void 0,
                    count: p.count,
                  },
                ].map((e) => {
                  let t = e.id === `review`,
                    n = (B === `route` || B === `learn`) && I === e.id,
                    i = Oe[e.id];
                  return (0, r.jsx)(
                    `li`,
                    {
                      children: (0, r.jsxs)(`div`, {
                        ref: (t) => {
                          t ? G.current.set(e.id, t) : G.current.delete(e.id);
                        },
                        className: `ui-dlp__card ui-dlp__action`,
                        "data-review": t ? `` : void 0,
                        "data-on": n ? `` : void 0,
                        "data-open": X === e.id ? `` : void 0,
                        children: [
                          !M && (0, r.jsx)(b, { on: n }),
                          (0, r.jsx)(`button`, {
                            type: `button`,
                            className: `ui-dlp__hit`,
                            title: [e.label, e.via].filter(Boolean).join(` · `),
                            ...Ie(e.id, `${e.label} – last decision`),
                          }),
                          (0, r.jsxs)(`div`, {
                            className: `ui-dlp__head`,
                            children: [
                              (0, r.jsx)(`span`, {
                                className: `ui-dlp__logo`,
                                children: t
                                  ? (0, r.jsx)(re, { id: `person`, person: !0 })
                                  : (e.logo ?? (0, r.jsx)(y, {})),
                              }),
                              (0, r.jsxs)(`span`, {
                                className: `ui-dlp__who`,
                                children: [
                                  (0, r.jsx)(`b`, {
                                    dir: `auto`,
                                    children: e.label,
                                  }),
                                  (0, r.jsx)(`span`, {
                                    dir: `auto`,
                                    children:
                                      e.via ??
                                      (t ? `When a rule fails` : `Action`),
                                  }),
                                ],
                              }),
                              (0, r.jsx)(
                                `span`,
                                {
                                  className: `ui-dlp__count`,
                                  children: u(Ee[e.id] ?? 0),
                                },
                                Ee[e.id],
                              ),
                            ],
                          }),
                          X === e.id &&
                            (0, r.jsx)(`div`, {
                              className: `ui-dlp__pop`,
                              role: `dialog`,
                              "aria-label": `${e.label}, last decision`,
                              children: i
                                ? (0, r.jsxs)(`dl`, {
                                    className: `ui-dlp__facts`,
                                    children: [
                                      (0, r.jsxs)(`div`, {
                                        children: [
                                          (0, r.jsxs)(`dt`, {
                                            children: [
                                              (0, r.jsx)(`span`, {
                                                className: `ui-dlp__fact-icon`,
                                                children: (0, r.jsx)(ue, {}),
                                              }),
                                              `Last`,
                                            ],
                                          }),
                                          (0, r.jsx)(`dd`, {
                                            dir: `auto`,
                                            children: i.title,
                                          }),
                                        ],
                                      }),
                                      (0, r.jsxs)(`div`, {
                                        children: [
                                          (0, r.jsxs)(`dt`, {
                                            children: [
                                              (0, r.jsx)(`span`, {
                                                className: `ui-dlp__fact-icon`,
                                                children: (0, r.jsx)(de, {}),
                                              }),
                                              `Score`,
                                            ],
                                          }),
                                          (0, r.jsx)(`dd`, {
                                            children: i.score.toFixed(2),
                                          }),
                                        ],
                                      }),
                                      (0, r.jsxs)(`div`, {
                                        children: [
                                          (0, r.jsxs)(`dt`, {
                                            children: [
                                              (0, r.jsx)(`span`, {
                                                className: `ui-dlp__fact-icon`,
                                                children: (0, r.jsx)(fe, {
                                                  wrong: i.outcome === `wrong`,
                                                }),
                                              }),
                                              `Outcome`,
                                            ],
                                          }),
                                          (0, r.jsx)(`dd`, {
                                            children:
                                              i.outcome === `right`
                                                ? `Right`
                                                : i.outcome === `wrong`
                                                  ? `Wrong`
                                                  : `Not known yet`,
                                          }),
                                        ],
                                      }),
                                    ],
                                  })
                                : (0, r.jsx)(`p`, {
                                    className: `ui-dlp__none`,
                                    children: `Nothing went here yet`,
                                  }),
                            }),
                        ],
                      }),
                    },
                    e.id,
                  );
                }),
              }),
              (0, r.jsx)(`p`, {
                className: `ui-dlp__sr`,
                "aria-live": `polite`,
                children:
                  B === `learn` || M
                    ? `${N.title}: ${Q?.label ?? N.decision.choice} at ${$.toFixed(2)} → ${I === `review` ? p.label : (Q?.label ?? I)}`
                    : ``,
              }),
            ],
          })
        : (0, r.jsx)(`p`, {
            className: `ui-dlp__empty`,
            children: `No events yet`,
          }),
    ],
  });
}
var ge = `/* CSS extracted to .css */`,
  _e = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`rect`, {
          width: `24`,
          height: `24`,
          rx: `6`,
          fill: `#1F8DED`,
        }),
        (0, r.jsx)(`rect`, {
          x: `4`,
          y: `4`,
          width: `16`,
          height: `16`,
          rx: `2`,
          fill: `#fff`,
        }),
        (0, r.jsx)(`path`, {
          transform: `translate(3.5 3.5) scale(0.7083)`,
          fill: `#1F8DED`,
          d: `M21 0H3C1.343 0 0 1.343 0 3v18c0 1.658 1.343 3 3 3h18c1.658 0 3-1.342 3-3V3c0-1.657-1.342-3-3-3zm-5.801 4.399c0-.44.36-.8.802-.8.44 0 .8.36.8.8v10.688c0 .442-.36.801-.8.801-.443 0-.802-.359-.802-.801V4.399zM11.2 3.994c0-.44.357-.799.8-.799s.8.359.8.799v11.602c0 .44-.357.8-.8.8s-.8-.36-.8-.8V3.994zm-4 .405c0-.44.359-.8.799-.8.443 0 .802.36.802.8v10.688c0 .442-.36.801-.802.801-.44 0-.799-.359-.799-.801V4.399zM3.199 6c0-.442.36-.8.802-.8.44 0 .799.358.799.8v7.195c0 .441-.359.8-.799.8-.443 0-.802-.36-.802-.8V6zM20.52 18.202c-.123.105-3.086 2.593-8.52 2.593-5.433 0-8.397-2.486-8.521-2.593-.335-.288-.375-.792-.086-1.128.285-.334.79-.375 1.125-.09.047.041 2.693 2.211 7.481 2.211 4.848 0 7.456-2.186 7.479-2.207.334-.289.839-.25 1.128.086.289.336.25.84-.086 1.128zm.281-5.007c0 .441-.36.8-.801.8-.441 0-.801-.36-.801-.8V6c0-.442.361-.8.801-.8.441 0 .801.357.801.8v7.195z`,
        }),
      ],
    }),
  ve = () =>
    (0, r.jsxs)(`svg`, {
      "aria-hidden": `true`,
      viewBox: `52 42 88 66`,
      children: [
        (0, r.jsx)(`path`, {
          fill: `#4285F4`,
          d: `M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#34A853`,
          d: `M120 108h14c3.32 0 6-2.69 6-6V59l-20 15`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#FBBC04`,
          d: `M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#EA4335`,
          d: `M72 74V48l24 18 24-18v26L96 92`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#C5221F`,
          d: `M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2`,
        }),
      ],
    }),
  ye = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`rect`, {
          width: `24`,
          height: `24`,
          rx: `6`,
          fill: `#635BFF`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#fff`,
          transform: `translate(5 5) scale(0.5833)`,
          d: `M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z`,
        }),
      ],
    }),
  be = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `#5E6AD2`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z`,
      }),
    });
function x() {
  let e = `dlp-folder` + (0, n.useId)().replace(/[^a-zA-Z0-9_-]/g, ``);
  return (0, r.jsxs)(`svg`, {
    viewBox: `0 0 32 26`,
    "aria-hidden": `true`,
    children: [
      (0, r.jsxs)(`defs`, {
        children: [
          (0, r.jsxs)(`linearGradient`, {
            id: `${e}b`,
            x1: `0`,
            y1: `0`,
            x2: `0`,
            y2: `1`,
            children: [
              (0, r.jsx)(`stop`, { offset: `0`, stopColor: `#3E9FDF` }),
              (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#2B88D2` }),
            ],
          }),
          (0, r.jsxs)(`linearGradient`, {
            id: `${e}f`,
            x1: `0`,
            y1: `0`,
            x2: `0`,
            y2: `1`,
            children: [
              (0, r.jsx)(`stop`, { offset: `0`, stopColor: `#74C9F9` }),
              (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#5BB6EE` }),
            ],
          }),
        ],
      }),
      (0, r.jsx)(`path`, {
        d: `M3.2 0h7.6c1.1 0 1.8.3 2.6 1l1.5 1.3c.6.5 1.2.7 2 .7h11.9A3.2 3.2 0 0 1 32 6.2v16.6a3.2 3.2 0 0 1-3.2 3.2H3.2A3.2 3.2 0 0 1 0 22.8V3.2A3.2 3.2 0 0 1 3.2 0Z`,
        fill: `url(#${e}b)`,
      }),
      (0, r.jsx)(`rect`, {
        y: `5`,
        width: `32`,
        height: `21`,
        rx: `3.2`,
        fill: `url(#${e}f)`,
      }),
      (0, r.jsx)(`rect`, {
        x: `0.6`,
        y: `5.3`,
        width: `30.8`,
        height: `0.8`,
        rx: `0.4`,
        fill: `#fff`,
        opacity: `0.28`,
      }),
    ],
  });
}
var S = { name: `Intercom`, logo: (0, r.jsx)(_e, {}) },
  C = { name: `Gmail`, logo: (0, r.jsx)(ve, {}) },
  w = [
    {
      id: `e1`,
      source: S,
      title: `Charged twice for my plan`,
      text: `Hi, I see two charges of $38 on my card from this morning. Can you refund one of them?`,
      fields: [
        { label: `Amount`, value: `$38` },
        { label: `Plan`, value: `Pro` },
        { label: `Refunds`, value: 0 },
      ],
      decision: {
        choice: `refund`,
        scores: { refund: 0.94, reply: 0.04, bug: 0.02 },
      },
      outcome: `right`,
    },
    {
      id: `e2`,
      source: C,
      title: `Export to CSV is broken`,
      text: `Since yesterday the CSV export only downloads an empty file. Happens in Chrome and Safari.`,
      fields: [
        { label: `Plan`, value: `Team` },
        { label: `Seats`, value: 12 },
      ],
      decision: {
        choice: `bug`,
        scores: { bug: 0.91, reply: 0.07, refund: 0.02 },
      },
      outcome: `right`,
    },
    {
      id: `e3`,
      source: S,
      title: `Not sure the yearly plan is for me`,
      text: `I upgraded last week but I'm not using it much. Could I switch back or get something back?`,
      fields: [
        { label: `Amount`, value: `$240` },
        { label: `Plan`, value: `Yearly` },
      ],
      decision: {
        choice: `refund`,
        scores: { refund: 0.62, reply: 0.33, bug: 0.05 },
      },
      outcome: `wrong`,
    },
    {
      id: `e4`,
      source: C,
      title: `How do I add a teammate?`,
      text: `Where do I invite someone from my team? I can't find it in the settings.`,
      fields: [
        { label: `Plan`, value: `Team` },
        { label: `Seats`, value: 4 },
      ],
      decision: {
        choice: `reply`,
        scores: { reply: 0.97, bug: 0.02, refund: 0.01 },
      },
      outcome: `right`,
    },
    {
      id: `e5`,
      source: S,
      title: `Refund for the unused add-on`,
      text: `I bought the analytics add-on by mistake and never used it – $120. Please refund it.`,
      fields: [
        { label: `Amount`, value: `$120` },
        { label: `Plan`, value: `Pro` },
        { label: `Refunds`, value: 0 },
      ],
      decision: {
        choice: `refund`,
        scores: { refund: 0.93, reply: 0.05, bug: 0.02 },
      },
      outcome: `right`,
    },
    {
      id: `e6`,
      source: C,
      title: `Invoice shows the wrong company name`,
      text: `Our invoice for November still has our old name on it. Can you send a corrected one?`,
      fields: [{ label: `Plan`, value: `Team` }],
      decision: {
        choice: `reply`,
        scores: { reply: 0.88, bug: 0.08, refund: 0.04 },
      },
      outcome: `right`,
    },
  ],
  T = [
    {
      id: `refund`,
      label: `Refund`,
      via: `Stripe`,
      logo: (0, r.jsx)(ye, {}),
      count: 41,
    },
    {
      id: `reply`,
      label: `Reply`,
      via: `Help center`,
      logo: (0, r.jsx)(x, {}),
      count: 128,
    },
    {
      id: `bug`,
      label: `Bug report`,
      via: `Linear`,
      logo: (0, r.jsx)(be, {}),
      count: 17,
    },
  ],
  E = (e, t) => e.fields?.find((e) => e.label === t)?.value,
  D = (e) => Number(String(E(e, `Amount`) ?? `0`).replace(/[^0-9.]/g, ``)) || 0,
  O = [
    {
      id: `amount`,
      code: `amount <= 50`,
      why: `Bigger refunds always go to a person`,
      test: (e) => D(e) <= 50,
    },
    {
      id: `repeat`,
      code: `refunds < 2`,
      why: `Stops refund loops`,
      test: (e) => Number(E(e, `Refunds`) ?? 0) < 2,
    },
  ],
  k = {
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 1.8,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": !0,
  },
  A = () =>
    (0, r.jsx)(`svg`, {
      ...k,
      children: (0, r.jsx)(`path`, {
        d: `M8 4c-2 0-2.5 1-2.5 3v2c0 1.5-.8 2.5-2 3 1.2.5 2 1.5 2 3v2c0 2 .5 3 2.5 3M16 4c2 0 2.5 1 2.5 3v2c0 1.5.8 2.5 2 3-1.2.5-2 1.5-2 3v2c0 2-.5 3-2.5 3`,
      }),
    }),
  j = () =>
    (0, r.jsxs)(`svg`, {
      ...k,
      children: [
        (0, r.jsx)(`circle`, { cx: `12`, cy: `12`, r: `8.5` }),
        (0, r.jsx)(`path`, { d: `M12 7.5V12l3 2` }),
      ],
    }),
  xe = () =>
    (0, r.jsxs)(`svg`, {
      ...k,
      children: [
        (0, r.jsx)(`path`, {
          d: `M3.5 12.2V5a1.5 1.5 0 0 1 1.5-1.5h7.2c.4 0 .8.2 1.1.4l7.3 7.3a1.5 1.5 0 0 1 0 2.1l-7.2 7.2a1.5 1.5 0 0 1-2.1 0l-7.3-7.3a1.5 1.5 0 0 1-.5-1Z`,
        }),
        (0, r.jsx)(`circle`, { cx: `8`, cy: `8`, r: `1.2` }),
      ],
    });
function M() {
  return (0, r.jsx)(`div`, {
    className: `dlp-demo`,
    children: (0, r.jsx)(he, {
      events: w,
      actions: T,
      rules: O,
      defaultThreshold: 0.85,
      model: {
        id: `ticket-triage`,
        name: `Ticket triage`,
        subtitle: `Claude Haiku 5.5`,
        details: [
          {
            label: `Output`,
            value: `refund | reply | bug`,
            icon: (0, r.jsx)(A, {}),
          },
          { label: `Latency`, value: `380 ms`, icon: (0, r.jsx)(j, {}) },
          { label: `Version`, value: `v14 · Nov 28`, icon: (0, r.jsx)(xe, {}) },
        ],
      },
      review: { label: `Human review`, via: `Support team`, count: 23 },
    }),
  });
}
export { M as default };

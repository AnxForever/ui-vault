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
    e > 0 && e < 0.005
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
  f = (e, t) => {
    let n = 0,
      r = 0,
      i = e;
    for (; i && i !== t;)
      ((n += i.offsetLeft), (r += i.offsetTop), (i = i.offsetParent));
    return { x: n, y: r, w: e.offsetWidth, h: e.offsetHeight };
  },
  p = () =>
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
  m = ({ status: e }) =>
    e === `running`
      ? (0, r.jsxs)(`svg`, {
          className: `ui-agt__spin`,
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
  h = () =>
    (0, r.jsx)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.8`,
      }),
    }),
  g = 280,
  _ = 420,
  v = 60,
  y = `cubic-bezier(0.32, 0.72, 0.24, 1)`,
  b = (e) => [e, ...e.kids.flatMap(b)],
  x = (e) => Math.max(0, ...e.kids.map((e) => x(e) + 1)),
  S = { subs: new Set(), id: 0 },
  ee = (e) => {
    let [t, r] = (0, n.useState)(() => Date.now());
    return (
      (0, n.useEffect)(() => {
        if (!e) return;
        let t = () => r(Date.now());
        return (
          t(),
          S.subs.add(t),
          (S.id ||= window.setInterval(() => S.subs.forEach((e) => e()), 1e3)),
          () => {
            (S.subs.delete(t),
              S.subs.size || (window.clearInterval(S.id), (S.id = 0)));
          }
        );
      }, [e]),
      t
    );
  },
  te = ({ since: e, until: t, now: n }) => {
    let i = ee(t === void 0 && n === void 0);
    return (0, r.jsx)(r.Fragment, { children: s((t ?? n ?? i) - e) });
  };
function ne({
  root: e,
  beside: t,
  top: s,
  collapsed: S,
  defaultCollapsed: ee = [],
  onCollapsedChange: ne,
  onSelect: C,
  selected: w,
  onResolve: ie,
  now: ae,
  formatCost: oe = a,
  title: T = `Agents`,
  className: se,
}) {
  let E = (0, n.useRef)(null),
    [ce, le] = (0, n.useState)(ee),
    D = S ?? ce,
    ue = (e) => {
      let t = D.includes(e) ? D.filter((t) => t !== e) : [...D, e];
      (le(t), ne?.(t));
    },
    [O, k] = (0, n.useState)(null),
    de = (0, n.useRef)(null);
  (0, n.useEffect)(() => {
    if (!O) return;
    let e = (e) => {
      de.current?.contains(e.target) || k(null);
    };
    return (
      document.addEventListener(`pointerdown`, e),
      () => document.removeEventListener(`pointerdown`, e)
    );
  }, [O]);
  let A = [...l(e), ...(t ? l(t) : [])],
    fe = w && w !== e.id ? A.find((e) => e.id === w) : void 0,
    pe = fe ? new Set(l(fe).map((e) => e.id)) : null,
    [j, me] = (0, n.useState)(null),
    he = (e) => ({
      agent: e,
      kids: D.includes(e.id) ? [] : (e.children ?? []).map(he),
    }),
    M = he(e),
    N = new Set(b(M).map((e) => e.agent.id)),
    [ge, _e] = (0, n.useState)([]),
    ve = ge.filter((e) => !N.has(e.shown.agent.id)),
    ye = (e) => {
      let t = e.kids.map(ye);
      return (
        ve
          .filter((t) => t.parent === e.agent.id)
          .sort((e, t) => e.index - t.index)
          .forEach((e) => t.splice(Math.min(e.index, t.length), 0, e.shown)),
        { ...e, kids: t }
      );
    },
    P = ye(M),
    F = b(P),
    I =
      !j ||
      j.w >=
        Math.max(
          560,
          P.kids.reduce(
            (e, t) => e + j.card + j.indent * Math.max(1, x(t)),
            0,
          ) +
            Math.max(0, P.kids.length - 1) * 8,
        ),
    L = (0, n.useRef)(new Map()),
    R = (0, n.useRef)(!1),
    be = 0;
  for (let e of F)
    e.leaving !== void 0 ||
      L.current.has(e.agent.id) ||
      L.current.set(
        e.agent.id,
        e === P ? 0 : (R.current ? 160 : 200) + Math.min(be++, 12) * v,
      );
  let z = (0, n.useRef)(new Map()),
    [B, xe] = (0, n.useState)([]),
    [V, Se] = (0, n.useState)({ w: 0, h: 0 }),
    H = (0, n.useRef)({ links: ``, w: 0, h: 0 }),
    U = (0, n.useRef)(new Map()),
    Ce = JSON.stringify([
      I,
      D,
      F.map((e) => [
        e.agent.id,
        e.agent.status,
        e.leaving ?? ``,
        e.kids.map((e) => e.agent.id),
      ]),
      t ? [t.id, t.status] : null,
    ]),
    W = () => {
      let n = E.current;
      if (!n) return;
      let r = n.getBoundingClientRect(),
        i = n.offsetWidth ? r.width / n.offsetWidth : 1,
        a = (e) => {
          let t = e.getBoundingClientRect();
          return {
            x: (t.left - r.left) / i,
            y: (t.top - r.top) / i,
            w: t.width / i,
            h: t.height / i,
          };
        },
        o = [],
        s = n.querySelector(`:scope > .ui-agt__level`),
        c = s ? a(s).y : null,
        l = t ? z.current.get(t.id) : void 0,
        u = l ? a(l).y + a(l).h : 0,
        d = (e, t) => {
          let n = z.current.get(e.agent.id);
          for (let r of e.kids) {
            let i = z.current.get(r.agent.id);
            if (n && i) {
              let s = a(n),
                l = a(i),
                d = r.agent.status === `queued` || r.agent.status === `stopped`,
                f = {
                  id: `${e.agent.id}>${r.agent.id}`,
                  muted: d,
                  leaving: r.leaving,
                  enter: L.current.get(r.agent.id) ?? 0,
                };
              if (I && t === 0) {
                let t = s.x + s.w / 2,
                  n = s.y + s.h,
                  i = l.x + l.w / 2,
                  a = l.y,
                  p = Math.max(n, u),
                  m = Math.round(p + ((c ?? a) - p) / 2),
                  h = i - t,
                  g = Math.max(0, Math.min(8, Math.abs(h) / 2, (a - m) / 2)),
                  _ = Math.sign(h),
                  v = Math.max(
                    0,
                    Math.min(8, Math.abs(h) / 2 - g, (m - n) / 2),
                  ),
                  y = d
                    ? `M${t + _ * v} ${m}`
                    : `M${t} ${n}V${m - v}Q${t} ${m} ${t + _ * v} ${m}`,
                  b =
                    Math.abs(h) < 12
                      ? `${d ? `M${t} ${m}` : `M${t} ${n}V${m}`}V${a}`
                      : `${y}H${i - _ * g}Q${i} ${m} ${i} ${m + g}V${a}`;
                o.push({ ...f, d: b, dot: [t, n] });
                let x = `${e.agent.id}>stem`,
                  S = o.find((e) => e.id === x);
                S
                  ? ((S.muted = S.muted && d),
                    (S.leaving =
                      S.leaving === void 0 || r.leaving === void 0
                        ? void 0
                        : Math.max(S.leaving, r.leaving)),
                    (S.enter = Math.min(S.enter, f.enter)))
                  : o.push({
                      id: x,
                      d: `M${t} ${n}V${m}`,
                      dot: [t, n],
                      muted: d,
                      leaving: r.leaving,
                      enter: f.enter,
                    });
              } else {
                let e = s.x + 21,
                  t = s.y + s.h,
                  n = l.x,
                  r = l.y + 20,
                  i = Math.max(0, Math.min(8, (n - e) / 2, (r - t) / 2)),
                  a =
                    n - e < 2
                      ? `M${e} ${t}V${l.y}`
                      : `M${e} ${t}V${r - i}Q${e} ${r} ${e + i} ${r}H${n}`;
                o.push({ ...f, d: a, dot: [e, t] });
              }
            }
            d(r, t + 1);
          }
        };
      d(P, 0);
      let f = z.current.get(e.id),
        p = t ? z.current.get(t.id) : void 0;
      if (f && p) {
        let e = a(f),
          n = a(p),
          r = t.status === `queued` || t.status === `stopped`;
        if (n.x > e.x + e.w) {
          let t = Math.round(e.y + Math.min(e.h, n.h) / 2);
          o.push({
            id: `beside`,
            d: `M${e.x + e.w} ${t}H${n.x}`,
            dot: [e.x + e.w, t],
            muted: r,
            enter: 0,
            dashed: !0,
          });
        } else {
          let t = e.x + 21,
            i = e.y + e.h,
            a = n.y + 20,
            s = Math.max(0, Math.min(8, (n.x - t) / 2, (a - i) / 2));
          o.push({
            id: `beside`,
            d: `M${t} ${i}V${a - s}Q${t} ${a} ${t + s} ${a}H${n.x}`,
            dot: [t, i],
            muted: r,
            enter: 0,
            dashed: !0,
          });
        }
      }
      for (let e of [...U.current.keys()])
        o.some((t) => t.id === e) || U.current.delete(e);
      let m = JSON.stringify(o);
      m !== H.current.links && ((H.current.links = m), xe(o));
      let h = [...z.current.values()].map(a),
        g = Math.ceil(Math.max(n.clientWidth, ...h.map((e) => e.x + e.w))),
        _ = Math.ceil(Math.max(n.clientHeight, ...h.map((e) => e.y + e.h)));
      (g !== H.current.w || _ !== H.current.h) &&
        ((H.current.w = g), (H.current.h = _), Se({ w: g, h: _ }));
    },
    G = (0, n.useRef)(W);
  G.current = W;
  let K = (0, n.useRef)(0),
    q = (0, n.useRef)(0),
    J = (e) => {
      if (((K.current = Math.max(K.current, performance.now() + e)), q.current))
        return;
      let t = () => {
        (G.current(),
          (q.current =
            performance.now() < K.current ? requestAnimationFrame(t) : 0));
      };
      q.current = requestAnimationFrame(t);
    };
  (0, n.useEffect)(
    () => () => {
      (cancelAnimationFrame(q.current), (q.current = 0));
    },
    [],
  );
  let we = (0, n.useRef)(0),
    Y = (0, n.useRef)(new WeakMap()),
    X = (0, n.useRef)(new Set()),
    Z = (0, n.useRef)(null),
    Te = (e) => {
      let t = e.parentElement,
        n = e.offsetHeight,
        r = Y.current.get(e);
      if (
        (Y.current.set(e, n),
        !t || r === void 0 || Math.abs(r - n) < 0.5 || d())
      )
        return;
      let i = t.getAnimations(),
        a = i.length ? t.offsetHeight : r;
      i.forEach((e) => e.cancel());
      let o = `inset(-12px -12px 0 -12px)`;
      (t.animate(
        [
          { height: `${a}px`, clipPath: o },
          { height: `${n}px`, clipPath: o },
        ],
        { duration: _, easing: y },
      ),
        (we.current = performance.now() + _),
        J(460));
    },
    Ee = (e, t) => {
      e &&
        (R.current &&
          Q.current.has(t) &&
          !Y.current.has(e) &&
          Y.current.set(e, 0),
        X.current.add(e),
        typeof ResizeObserver < `u` &&
          ((Z.current ??= new ResizeObserver((e) =>
            e.forEach((e) => Te(e.target)),
          )),
          Z.current.observe(e)));
    };
  ((0, n.useLayoutEffect)(() => {
    for (let e of X.current)
      e.isConnected ? Te(e) : (X.current.delete(e), Z.current?.unobserve(e));
  }),
    (0, n.useEffect)(() => () => Z.current?.disconnect(), []));
  let Q = (0, n.useRef)(new Map());
  (0, n.useLayoutEffect)(() => {
    let e = E.current;
    if (!e) return;
    let t = !1;
    for (let [n, r] of z.current) {
      let i = f(r, e),
        a = Q.current.get(n),
        o = a ? Math.max(Math.abs(a.x - i.x), Math.abs(a.y - i.y)) : 0;
      (a &&
        o > 0.5 &&
        !(performance.now() < we.current && o < 40) &&
        !d() &&
        (r.animate(
          [
            { translate: `${a.x - i.x}px ${a.y - i.y}px` },
            { translate: `0px 0px` },
          ],
          { duration: _, easing: y },
        ),
        (t = !0)),
        Q.current.set(n, i));
    }
    for (let e of [...Q.current.keys()])
      z.current.has(e) || Q.current.delete(e);
    t && J(460);
  });
  let De = (0, n.useRef)(null);
  ((0, n.useLayoutEffect)(() => {
    let t = De.current;
    ((De.current = M), (R.current = !0));
    for (let e of [...L.current.keys()])
      F.some((t) => t.agent.id === e && t.leaving === void 0) ||
        L.current.delete(e);
    if (!t || d()) return;
    let n = [],
      r = (e) =>
        e.kids.forEach((t, i) => {
          N.has(t.agent.id)
            ? r(t)
            : n.push({ shown: t, parent: e.agent.id, index: i });
        });
    if ((r(t), !n.length)) return;
    let i = n.flatMap((e) => b(e.shown)).reverse(),
      a = new Map(i.map((e, t) => [e.agent.id, t * v])),
      o = (e) => ({
        ...e,
        leaving: a.get(e.agent.id) ?? 0,
        kids: e.kids.map(o),
      }),
      s = n
        .filter((t) => N.has(t.parent) || t.parent === e.id)
        .map((e) => ({ ...e, shown: o(e.shown) })),
      c = new Set(s.map((e) => e.shown.agent.id));
    _e((e) => [...e.filter((e) => !c.has(e.shown.agent.id)), ...s]);
    let l = g + (i.length - 1) * v;
    (window.setTimeout(
      () => _e((e) => e.filter((e) => !c.has(e.shown.agent.id))),
      l + 30,
    ),
      J(l + _ + 60));
  }),
    (0, n.useLayoutEffect)(() => {
      (W(), J(900 + Math.min(be, 12) * v));
    }, [Ce]),
    (0, n.useLayoutEffect)(() => {
      let e = E.current;
      if (!e) return;
      let t = new ResizeObserver(() => {
        let t = getComputedStyle(e);
        (me({
          w: e.offsetWidth,
          card: parseFloat(t.getPropertyValue(`--ui-agt-card-w`)) || 216,
          indent: parseFloat(t.getPropertyValue(`--ui-agt-indent`)) || 32,
        }),
          G.current());
      });
      return (t.observe(e), () => t.disconnect());
    }, []));
  let Oe = Date.now();
  for (let e of B) U.current.has(e.id) || U.current.set(e.id, Oe);
  let ke = new Set(
      B.filter((e) => Oe - U.current.get(e.id) < 700 + e.enter).map(
        (e) => e.id,
      ),
    ),
    Ae = (e, t) => {
      let n = e.agent,
        a = n.children ?? [],
        o = D.includes(n.id),
        s = a.length ? u(n) : (n.cost ?? 0),
        d =
          n.ended ??
          (n.status === `running` || n.status === `waiting`
            ? void 0
            : n.started),
        f = o ? l(n).length - 1 : 0,
        p = e.leaving !== void 0;
      return (0, r.jsxs)(`div`, {
        className: `ui-agt__node`,
        "data-status": n.status,
        "data-depth": t,
        "data-leaving": p ? `` : void 0,
        "aria-hidden": p || void 0,
        style: {
          animationDelay: `${p ? e.leaving : (L.current.get(n.id) ?? 0)}ms`,
        },
        ref: (e) => {
          e ? z.current.set(n.id, e) : z.current.delete(n.id);
        },
        onClick: C && !p ? () => C(n) : void 0,
        tabIndex: C && !p ? 0 : void 0,
        onKeyDown: C
          ? (e) => {
              e.target === e.currentTarget &&
                (e.key === `Enter` || e.key === ` `) &&
                (e.preventDefault(), C(n));
            }
          : void 0,
        "data-clickable": C ? `` : void 0,
        "data-kept": pe?.has(n.id) ? `` : void 0,
        "aria-current": w === n.id ? `true` : void 0,
        children: [
          (0, r.jsxs)(`div`, {
            className: `ui-agt__card`,
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-agt__top`,
                children: [
                  (0, r.jsx)(`span`, {
                    className: `ui-agt__avatar`,
                    "data-logo": n.avatar ? `` : void 0,
                    children: n.avatar ?? c(n.name),
                  }),
                  (0, r.jsxs)(`span`, {
                    className: `ui-agt__who`,
                    children: [
                      (0, r.jsx)(`span`, {
                        className: `ui-agt__name`,
                        dir: `auto`,
                        title: n.name,
                        children: n.name,
                      }),
                      n.model &&
                        (0, r.jsx)(`span`, {
                          className: `ui-agt__model`,
                          title: n.model,
                          children: n.model,
                        }),
                    ],
                  }),
                  (0, r.jsxs)(`span`, {
                    className: `ui-agt__status`,
                    "data-status": n.status,
                    children: [
                      (0, r.jsx)(m, { status: n.status }),
                      i[n.status],
                    ],
                  }),
                ],
              }),
              n.task || n.tools?.length
                ? (0, r.jsxs)(`p`, {
                    className: `ui-agt__task`,
                    dir: `auto`,
                    title: n.task,
                    children: [
                      n.tools &&
                        n.tools.length > 0 &&
                        (0, r.jsxs)(`span`, {
                          className: `ui-agt__tools`,
                          "aria-hidden": `true`,
                          children: [
                            (n.tools.length > 4
                              ? n.tools.slice(0, 3)
                              : n.tools
                            ).map((e, t) =>
                              (0, r.jsx)(
                                `span`,
                                { className: `ui-agt__tool`, children: e },
                                t,
                              ),
                            ),
                            n.tools.length > 4 &&
                              (0, r.jsxs)(`span`, {
                                className: `ui-agt__tool ui-agt__tool--more`,
                                children: [`+`, n.tools.length - 3],
                              }),
                          ],
                        }),
                      n.task,
                    ],
                  })
                : null,
            ],
          }),
          n.extra &&
            (0, r.jsx)(`div`, {
              className: `ui-agt__extra`,
              children: (0, r.jsx)(`div`, {
                className: `ui-agt__extra-in`,
                ref: (e) => Ee(e, n.id),
                children: n.extra,
              }),
            }),
          (0, r.jsxs)(`div`, {
            className: `ui-agt__meta`,
            children: [
              (0, r.jsxs)(`span`, {
                className: `ui-agt__cost`,
                title: a.length ? `This branch, with its sub-agents` : void 0,
                children: [
                  (0, r.jsx)(`span`, {
                    className: `ui-agt__amount`,
                    "data-live": l(n).some((e) => e.status === `running`)
                      ? ``
                      : void 0,
                    children: oe(s),
                  }),
                  n.started
                    ? (0, r.jsxs)(`span`, {
                        className: `ui-agt__time`,
                        children: [
                          ` · `,
                          (0, r.jsx)(te, {
                            since: n.started,
                            until: d,
                            now: ae,
                          }),
                        ],
                      })
                    : null,
                ],
              }),
              a.length > 0 &&
                (0, r.jsxs)(`button`, {
                  type: `button`,
                  className: `ui-agt__fold`,
                  "aria-expanded": !o,
                  "aria-label": o
                    ? `Show ${f} sub-agents of ${n.name}`
                    : `Fold the sub-agents of ${n.name}`,
                  tabIndex: p ? -1 : void 0,
                  onClick: (e) => {
                    (e.stopPropagation(), ue(n.id));
                  },
                  children: [o ? `+${f}` : a.length, (0, r.jsx)(h, {})],
                }),
            ],
          }),
        ],
      });
    },
    je = (e, t) =>
      (0, r.jsxs)(
        `div`,
        {
          className: `ui-agt__hang`,
          style: t === 1 ? { "--ui-agt-col": Math.max(1, x(e)) } : void 0,
          role: `treeitem`,
          "aria-expanded": e.agent.children?.length
            ? !D.includes(e.agent.id)
            : void 0,
          "aria-label": `${e.agent.name}: ${i[e.agent.status]}`,
          children: [
            Ae(e, t),
            e.kids.length > 0 &&
              (0, r.jsx)(`div`, {
                className: `ui-agt__below`,
                role: `group`,
                children: e.kids.map((e) => je(e, t + 1)),
              }),
          ],
        },
        e.agent.id,
      ),
    Me = (e, t) => Math.max(t, ...e.kids.map((e) => Me(e, t + 1))),
    Ne = Me(P, 0),
    Pe = u(e),
    Fe = A.filter((e) => e.status === `running`).length,
    Ie = A.filter((e) => e.status === `waiting`).length,
    Le = A.filter((e) => e.status === `failed`).length,
    Re = O ? A.filter((e) => e.status === O) : [],
    ze = (e, t) => {
      (ie?.(e, t), Re.length <= 1 && k(null));
    },
    $ = new Map();
  for (let e of B) {
    let t = e.dot.join(`,`),
      n = $.get(t),
      r = e.leaving;
    n
      ? $.set(t, {
          at: n.at,
          muted: n.muted && e.muted,
          leaving:
            n.leaving === void 0 || r === void 0
              ? void 0
              : Math.max(n.leaving, r),
        })
      : $.set(t, { at: e.dot, muted: e.muted, leaving: r });
  }
  return (0, r.jsxs)(`div`, {
    className: [`ui-agt`, se].filter(Boolean).join(` `),
    "data-wide": I ? `` : void 0,
    "data-picking": pe ? `` : void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-agent-tree`,
        precedence: `default`,
        children: re,
      }),
      (0, r.jsxs)(`header`, {
        ref: de,
        className: `ui-agt__bar`,
        children: [
          (0, r.jsx)(`span`, {
            className: `ui-agt__spark`,
            children: (0, r.jsx)(p, {}),
          }),
          (0, r.jsx)(`span`, {
            className: `ui-agt__title`,
            dir: `auto`,
            title: T,
            children: T,
          }),
          (0, r.jsxs)(`span`, {
            className: `ui-agt__sum`,
            "aria-live": `polite`,
            children: [
              (0, r.jsx)(`span`, {
                children:
                  A.length === 1 ? `1 agent` : `${o.format(A.length)} agents`,
              }),
              Fe > 0 &&
                (0, r.jsxs)(`span`, {
                  className: `ui-agt__sum-run`,
                  children: [o.format(Fe), ` running`],
                }),
              Ie > 0 &&
                (0, r.jsxs)(`button`, {
                  type: `button`,
                  className: `ui-agt__sum-btn`,
                  "data-kind": `waiting`,
                  "aria-expanded": O === `waiting`,
                  "aria-haspopup": `dialog`,
                  onClick: () => k((e) => (e === `waiting` ? null : `waiting`)),
                  children: [o.format(Ie), ` needs you`, (0, r.jsx)(h, {})],
                }),
              Le > 0 &&
                (0, r.jsxs)(`button`, {
                  type: `button`,
                  className: `ui-agt__sum-btn`,
                  "data-kind": `failed`,
                  "aria-expanded": O === `failed`,
                  "aria-haspopup": `dialog`,
                  onClick: () => k((e) => (e === `failed` ? null : `failed`)),
                  children: [o.format(Le), ` failed`, (0, r.jsx)(h, {})],
                }),
              (0, r.jsx)(`span`, {
                className: `ui-agt__sum-cost`,
                children: (0, r.jsx)(`span`, {
                  className: `ui-agt__amount`,
                  "data-live": Fe > 0 ? `` : void 0,
                  children: oe(Pe),
                }),
              }),
            ],
          }),
          O &&
            Re.length > 0 &&
            (0, r.jsx)(`div`, {
              className: `ui-agt__pop`,
              role: `dialog`,
              "aria-label":
                O === `waiting` ? `Agents that need you` : `Agents that failed`,
              onKeyDown: (e) => e.key === `Escape` && k(null),
              children: Re.map((e, t) =>
                (0, r.jsxs)(
                  `div`,
                  {
                    className: `ui-agt__pop-item`,
                    children: [
                      (0, r.jsxs)(`span`, {
                        className: `ui-agt__pop-head`,
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-agt__status`,
                            "data-status": e.status,
                            children: (0, r.jsx)(m, { status: e.status }),
                          }),
                          (0, r.jsx)(`span`, {
                            className: `ui-agt__pop-name`,
                            dir: `auto`,
                            children: e.name,
                          }),
                          (0, r.jsx)(`span`, {
                            className: `ui-agt__pop-task`,
                            dir: `auto`,
                            children: e.task,
                          }),
                        ],
                      }),
                      (O === `waiting` ? e.ask : e.error) &&
                        (0, r.jsx)(`span`, {
                          className: `ui-agt__pop-text`,
                          dir: `auto`,
                          children: O === `waiting` ? e.ask : e.error,
                        }),
                      (0, r.jsxs)(`span`, {
                        className: `ui-agt__pop-actions`,
                        children: [
                          (0, r.jsx)(`button`, {
                            type: `button`,
                            className: `ui-agt__btn`,
                            onClick: () =>
                              ze(e, O === `waiting` ? `reject` : `dismiss`),
                            children: O === `waiting` ? `Reject` : `Dismiss`,
                          }),
                          (0, r.jsx)(`button`, {
                            type: `button`,
                            className: `ui-agt__btn ui-agt__btn--primary`,
                            autoFocus: t === 0,
                            onClick: () =>
                              ze(e, O === `waiting` ? `approve` : `retry`),
                            children: O === `waiting` ? `Approve` : `Retry`,
                          }),
                        ],
                      }),
                    ],
                  },
                  e.id,
                ),
              ),
            }),
        ],
      }),
      s && (0, r.jsx)(`div`, { className: `ui-agt__lead`, children: s }),
      (0, r.jsxs)(`div`, {
        ref: E,
        className: `ui-agt__tree`,
        role: `tree`,
        "aria-label": T,
        style: { "--ui-agt-depth": Ne },
        children: [
          (0, r.jsx)(`svg`, {
            className: `ui-agt__links`,
            width: V.w,
            height: V.h,
            "aria-hidden": `true`,
            children: B.map((e) =>
              (0, r.jsx)(
                `g`,
                {
                  "data-dashed": e.dashed ? `` : void 0,
                  "data-muted": e.muted ? `` : void 0,
                  "data-fresh":
                    ke.has(e.id) && e.leaving === void 0 && !d() ? `` : void 0,
                  "data-leaving": e.leaving === void 0 ? void 0 : ``,
                  children: (0, r.jsx)(`path`, {
                    d: e.d,
                    pathLength: e.dashed ? void 0 : 1,
                    className: `ui-agt__link`,
                    style: {
                      animationDelay: `${e.leaving === void 0 ? Math.max(0, e.enter - 160) : e.leaving}ms`,
                    },
                  }),
                },
                e.id,
              ),
            ),
          }),
          (0, r.jsxs)(`div`, {
            className: `ui-agt__root`,
            "data-beside": t ? `` : void 0,
            role: `treeitem`,
            "aria-expanded": e.children?.length ? !D.includes(e.id) : void 0,
            "aria-label": `${e.name}: ${i[e.status]}`,
            children: [
              Ae(P, 0),
              t &&
                (0, r.jsx)(`div`, {
                  className: `ui-agt__beside`,
                  role: `treeitem`,
                  "aria-label": `${t.name}: ${i[t.status]}, beside ${e.name}`,
                  children: Ae({ agent: t, kids: [] }, 0),
                }),
            ],
          }),
          P.kids.length > 0 &&
            (0, r.jsx)(`div`, {
              className: `ui-agt__level`,
              role: `group`,
              children: P.kids.map((e) => je(e, 1)),
            }),
          (0, r.jsx)(`svg`, {
            className: `ui-agt__links ui-agt__dots`,
            width: V.w,
            height: V.h,
            "aria-hidden": `true`,
            children: [...$].map(([e, t]) =>
              (0, r.jsx)(
                `circle`,
                {
                  cx: t.at[0],
                  cy: t.at[1],
                  r: 3.25,
                  className: `ui-agt__dot`,
                  "data-muted": t.muted ? `` : void 0,
                  "data-leaving": t.leaving === void 0 ? void 0 : ``,
                  style:
                    t.leaving === void 0
                      ? void 0
                      : { animationDelay: `${t.leaving}ms` },
                },
                e,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
var re = `/* CSS extracted to .css */`;
export { ne as t };

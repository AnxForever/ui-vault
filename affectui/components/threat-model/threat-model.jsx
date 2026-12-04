import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t(),
  i = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  a = (e) => {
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
function o({ id: e, busy: t }) {
  return (0, r.jsx)(`span`, {
    className: `ui-tm__mark`,
    "data-busy": t ? `` : void 0,
    "aria-hidden": `true`,
    children: a(e || `agent`).map((e, t) =>
      (0, r.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${i[t]}ms` } },
        t,
      ),
    ),
  });
}
function s({ name: e, photo: t }) {
  let [i, a] = (0, n.useState)(!1),
    o = Array.from(String(e || `?`).trim())[0]?.toUpperCase() || `?`;
  return (0, r.jsx)(`span`, {
    className: `ui-tm__face`,
    children:
      t && !i
        ? (0, r.jsx)(`img`, { src: t, alt: ``, onError: () => a(!0) })
        : o,
  });
}
var c = ({ d: e, size: t = 13, w: n = 1.8 }) =>
    (0, r.jsx)(`svg`, {
      width: t,
      height: t,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: n,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: e,
    }),
  l = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsxs)(r.Fragment, {
        children: [
          (0, r.jsx)(`rect`, {
            x: `4.5`,
            y: `10`,
            width: `15`,
            height: `11`,
            rx: `3`,
          }),
          (0, r.jsx)(`path`, { d: `M8 10V7a4 4 0 1 1 8 0v3` }),
        ],
      }),
    }),
  u = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsxs)(r.Fragment, {
        children: [
          (0, r.jsx)(`path`, {
            d: `M5.32 9.81C7.73 5.6 8.93 3.5 10.59 2.96a4.5 4.5 0 0 1 2.82 0c1.66.54 2.86 2.64 5.27 6.85 2.41 4.21 3.61 6.32 3.25 8.03a4.5 4.5 0 0 1-1.41 2.46C19.22 21.5 16.82 21.5 12 21.5s-7.22 0-8.52-1.2a4.5 4.5 0 0 1-1.41-2.46c-.36-1.71.84-3.82 3.25-8.03Z`,
          }),
          (0, r.jsx)(`path`, { d: `M12 8v5` }),
          (0, r.jsx)(`path`, { d: `M12 16.5v.01` }),
        ],
      }),
    }),
  d = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsxs)(r.Fragment, {
        children: [
          (0, r.jsx)(`circle`, { cx: `12`, cy: `12`, r: `8.5` }),
          (0, r.jsx)(`path`, { d: `M8 12.5l2.7 2.7L16 9.8` }),
        ],
      }),
    }),
  f = () =>
    (0, r.jsx)(c, {
      size: 16,
      w: 1.6,
      d: (0, r.jsxs)(r.Fragment, {
        children: [
          (0, r.jsx)(`ellipse`, { cx: `12`, cy: `5.5`, rx: `8`, ry: `3` }),
          (0, r.jsx)(`path`, {
            d: `M4 5.5v6.5c0 1.66 3.58 3 8 3s8-1.34 8-3V5.5`,
          }),
          (0, r.jsx)(`path`, {
            d: `M4 12v6.5c0 1.66 3.58 3 8 3s8-1.34 8-3V12`,
          }),
        ],
      }),
    }),
  p = () =>
    (0, r.jsx)(c, {
      size: 16,
      w: 1.6,
      d: (0, r.jsxs)(r.Fragment, {
        children: [
          (0, r.jsx)(`circle`, { cx: `12`, cy: `12`, r: `8.5` }),
          (0, r.jsx)(`path`, {
            d: `M3.5 12h17M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.2-3.5-8.5s1.2-6.1 3.5-8.5Z`,
          }),
        ],
      }),
    }),
  ee = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsx)(`rect`, {
        x: `3.5`,
        y: `3.5`,
        width: `17`,
        height: `17`,
        rx: `4`,
        strokeDasharray: `3 3`,
      }),
    }),
  m = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsxs)(r.Fragment, {
        children: [
          (0, r.jsx)(`path`, {
            d: `M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z`,
          }),
          (0, r.jsx)(`circle`, { cx: `12`, cy: `12`, r: `3` }),
        ],
      }),
    }),
  te = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsxs)(r.Fragment, {
        children: [
          (0, r.jsx)(`path`, { d: `M4 8h12m0 0-3-3m3 3-3 3` }),
          (0, r.jsx)(`path`, { d: `M20 16H8m0 0 3-3m-3 3 3 3` }),
        ],
      }),
    }),
  h = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsx)(r.Fragment, {
        children: (0, r.jsx)(`path`, { d: `M4 7h16M4 12h16M4 17h10` }),
      }),
    }),
  ne = {
    pii: `Personal data`,
    secret: `Secret`,
    internal: `Internal`,
    public: `Public`,
  },
  g = {
    person: `Person`,
    agent: `Agent`,
    service: `Service`,
    store: `Data store`,
  },
  _ = { col: 340, row: 136, node: [204, 84], bpad: 14, label: 28 },
  re = { x: 118, y: 86 },
  v = 12,
  ie = 4,
  ae = () =>
    typeof window < `u` &&
    !!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,
  y = (e) => (typeof e == `number` && Number.isFinite(e) ? e : 0),
  oe = (e) =>
    !!e &&
    typeof CSS < `u` &&
    typeof CSS.supports == `function` &&
    CSS.supports(`color`, e);
function se(e, t, n, r, i) {
  if (i) {
    let i = n - e;
    if (Math.abs(i) < 1) return `M${e} ${t}V${r}`;
    let a = (t + r) / 2,
      o = Math.max(0, Math.min(v, Math.abs(i) / 2, Math.abs(a - t))),
      s = Math.sign(i),
      c = r >= t ? 1 : -1;
    return `M${e} ${t}V${a - c * o}Q${e} ${a} ${e + s * o} ${a}H${n - s * o}Q${n} ${a} ${n} ${a + c * o}V${r}`;
  }
  let a = r - t;
  if (Math.abs(a) < 1) return `M${e} ${t}H${n}`;
  let o = (e + n) / 2,
    s = Math.max(0, Math.min(v, Math.abs(a) / 2, Math.abs(o - e))),
    c = Math.sign(a),
    l = n >= e ? 1 : -1;
  return `M${e} ${t}H${o - l * s}Q${o} ${t} ${o} ${t + c * s}V${r - c * s}Q${o} ${r} ${o + l * s} ${r}H${n}`;
}
function ce({ d: e, ms: t, risk: i, onArrive: a }) {
  let o = (0, n.useRef)(null),
    s = (0, n.useRef)(a);
  return (
    (s.current = a),
    (0, n.useEffect)(() => {
      let e = o.current;
      if (!e) return;
      let n = [...e.querySelectorAll(`path`)],
        r = n[0]?.getTotalLength?.() ?? 0,
        i = Math.min(t * 0.75, Math.max(600, r * 3));
      if (!r || ae()) {
        let e = window.setTimeout(() => s.current(), ae() ? 0 : i);
        return () => window.clearTimeout(e);
      }
      let a = Math.min(72, r * 0.7),
        c = n.map((e, t) => {
          let n = (a * (t + 1)) / ie;
          return (
            (e.style.strokeDasharray = `${n} ${r + a * 2}`),
            e.animate(
              [{ strokeDashoffset: n }, { strokeDashoffset: -(r + a) + n }],
              {
                duration: i,
                easing: `cubic-bezier(0.45, 0, 0.25, 1)`,
                fill: `forwards`,
              },
            )
          );
        }),
        l = window.setTimeout(() => s.current(), i * 0.72);
      return () => {
        (window.clearTimeout(l), c.forEach((e) => e.cancel()));
      };
    }, [e, t]),
    (0, r.jsx)(`g`, {
      ref: o,
      className: `ui-tm__light`,
      "data-risk": i,
      children: Array.from({ length: ie }, (t, n) =>
        (0, r.jsx)(
          `path`,
          { d: e, style: { strokeDasharray: `0 1000000` } },
          n,
        ),
      ),
    })
  );
}
function le({ run: e, dir: t, risk: i }) {
  let [a, o] = (0, n.useState)(0);
  return (
    (0, n.useEffect)(() => {
      if (!e) return;
      o(0);
      let t = 0,
        n = requestAnimationFrame(
          () => (t = requestAnimationFrame(() => o(e))),
        );
      return () => {
        (cancelAnimationFrame(n), cancelAnimationFrame(t));
      };
    }, [e]),
    (0, r.jsx)(`span`, {
      className: `ui-tm__wave`,
      "data-dir": t,
      "data-risk": i,
      "data-run": a ? `` : void 0,
      "aria-hidden": `true`,
      children: (0, r.jsxs)(`span`, {
        className: `ui-tm__flood`,
        children: [
          (0, r.jsx)(`i`, {}),
          (0, r.jsx)(`i`, {}),
          (0, r.jsx)(`i`, {}),
        ],
      }),
    })
  );
}
function b({
  name: e,
  nodes: t,
  boundaries: i = [],
  flows: a,
  trace: c,
  pace: v = 1300,
  onResolve: ie,
  className: ae,
}) {
  let b = (e) => {
      let t = new Set();
      return (Array.isArray(e) ? e : []).filter(
        (e) => e && typeof e.id == `string` && !t.has(e.id) && !!t.add(e.id),
      );
    },
    x = b(t),
    S = new Map(x.map((e) => [e.id, e])),
    C = b(i)
      .map((e) => ({
        ...e,
        nodes: (Array.isArray(e.nodes) ? e.nodes : []).filter((e) => S.has(e)),
      }))
      .filter((e) => e.nodes.length),
    w = b(a).filter((e) => S.has(e.from) && S.has(e.to) && e.from !== e.to),
    T = Number.isFinite(v) ? Math.min(4e3, Math.max(500, v)) : 1300,
    [E, D] = _.node,
    O = (e) => re.x + Math.max(0, y(e.col)) * _.col,
    k = (e) => re.y + Math.max(0, y(e.row)) * _.row,
    de = (e) => C.find((t) => t.nodes.includes(e))?.id,
    A = (e) => S.get(e)?.name?.trim() || `Untitled`,
    j = w.map((e) => {
      let t = S.get(e.from),
        n = S.get(e.to),
        r = O(t),
        i = k(t),
        a = O(n),
        o = k(n),
        s = Math.abs(r - a) < 2,
        c,
        l,
        u,
        d,
        f,
        p;
      if (s) {
        let e = o > i;
        ((l = i + ((e ? 1 : -1) * D) / 2),
          (d = o - ((e ? 1 : -1) * D) / 2),
          (c = r),
          (u = a),
          (f = e ? `y` : `up`),
          (p = { x: r, y: (l + d) / 2 }));
      } else {
        let e = a > r;
        ((c = r + ((e ? 1 : -1) * E) / 2),
          (u = a - ((e ? 1 : -1) * E) / 2),
          (l = i),
          (d = o),
          (f = e ? `x` : `left`),
          (p = { x: (c + u) / 2, y: (l + d) / 2 }));
      }
      let ee = de(e.from),
        m = de(e.to),
        te = (e) =>
          e ? C.find((t) => t.id === e)?.label?.trim() || `Unnamed` : `Outside`;
      return {
        ...e,
        d: se(c, l, u, d, s),
        chip: p,
        from2: [c, l],
        to2: [u, d],
        dir: f,
        crosses: ee === m ? [] : [te(ee), te(m)],
      };
    }),
    fe = Math.max(0, ...x.map((e) => Math.max(0, y(e.col)))),
    pe = Math.max(0, ...x.map((e) => Math.max(0, y(e.row)))),
    M = re.x * 2 + fe * _.col,
    N = re.y + pe * _.row + D / 2 + _.bpad + 2,
    me = C.map((e) => {
      let t = e.nodes.map((e) => S.get(e)),
        n = Math.min(...t.map((e) => O(e) - E / 2)) - _.bpad,
        r = Math.max(...t.map((e) => O(e) + E / 2)) + _.bpad,
        i = Math.min(...t.map((e) => k(e) - D / 2)) - _.bpad - _.label,
        a = Math.max(...t.map((e) => k(e) + D / 2)) + _.bpad;
      return { ...e, l: n, t: i, w: r - n, h: a - i };
    }),
    [he, ge] = (0, n.useState)(() => new Set()),
    _e = (e) => !!e.risk && !he.has(e.id),
    P = (e) =>
      e && _e(e) ? (e.risk.level === `medium` ? `medium` : `high`) : void 0,
    ve = (e) => w.filter((t) => t.from === e || t.to === e),
    F = (e) => ve(e).length,
    ye = (e) =>
      w.some((t) => t.to === e && t.data === `pii`) &&
      S.get(e)?.kind !== `person`,
    I = (e) => w.filter((t) => t.to === e && _e(t)).length,
    be = (e) => {
      let t = w.filter((t) => t.to === e && _e(t));
      return t.length
        ? t.some((e) => P(e) === `high`)
          ? `high`
          : `medium`
        : void 0;
    },
    L = (c?.length ? c : w.map((e) => e.id)).filter((e) =>
      w.some((t) => t.id === e),
    ),
    [R, xe] = (0, n.useState)(0),
    [z, Se] = (0, n.useState)(!1),
    [B, Ce] = (0, n.useState)(null),
    V = L.length ? j.find((e) => e.id === L[R % L.length]) : void 0;
  (0, n.useEffect)(() => {
    if (z || !L.length) return;
    let e = R % L.length === L.length - 1,
      t = window.setTimeout(() => xe((e) => e + 1), T + (e ? 1400 : 200));
    return () => window.clearTimeout(t);
  }, [R, z, L.length, T]);
  let H = (0, n.useRef)(null),
    [we, Te] = (0, n.useState)(1);
  (0, n.useLayoutEffect)(() => {
    let e = H.current;
    if (!e) return;
    let t = () => Te(Math.max(0.62, Math.min(1, (e.clientWidth - 2) / M)));
    t();
    let n = new ResizeObserver(t);
    return (n.observe(e), () => n.disconnect());
  }, [M]);
  let [U, Ee] = (0, n.useState)({ l: !1, r: !1 });
  (0, n.useEffect)(() => {
    let e = H.current;
    if (!e) return;
    let t = () => {
      let t = e.scrollWidth - e.clientWidth,
        n = Math.abs(e.scrollLeft),
        r = getComputedStyle(e).direction === `rtl`,
        i = t > 2 && n > 2,
        a = t > 2 && n < t - 2,
        o = r ? a : i,
        s = r ? i : a;
      Ee((e) => (e.l === o && e.r === s ? e : { l: o, r: s }));
    };
    (t(), e.addEventListener(`scroll`, t, { passive: !0 }));
    let n = new ResizeObserver(t);
    return (
      n.observe(e),
      () => {
        (e.removeEventListener(`scroll`, t), n.disconnect());
      }
    );
  }, [we, M]);
  let [W, De] = (0, n.useState)(null),
    [G, Oe] = (0, n.useState)(null),
    K = (e) => {
      (Oe(null), De(e));
    },
    ke = (e) => {
      (De(null), Oe((t) => (t === e ? null : e)));
    };
  (0, n.useEffect)(() => Se(!!W || !!G), [W, G]);
  let q = (0, n.useRef)(null),
    J = (0, n.useRef)(!1),
    Ae = (e) => {
      ((q.current = e.currentTarget), (J.current = e.detail === 0));
    },
    je = (0, n.useRef)(null),
    Me = (0, n.useRef)(null),
    Y = (0, n.useRef)(null),
    X = `ui-tm-pop` + (0, n.useId)().replace(/[^a-zA-Z0-9_-]/g, ``),
    [Z, Ne] = (0, n.useState)({ top: 0, left: 0 });
  ((0, n.useLayoutEffect)(() => {
    if (!W && !G) return;
    let e = je.current,
      t = Me.current?.querySelector(
        W ? `[data-chip="${CSS.escape(W)}"]` : `[data-node="${CSS.escape(G)}"]`,
      );
    if (!e || !t) return;
    let n = e.getBoundingClientRect(),
      r = e.offsetWidth ? n.width / e.offsetWidth : 1,
      i = t.getBoundingClientRect(),
      a = Math.min(300, e.offsetWidth - 16),
      o = Y.current?.offsetHeight ?? 0,
      s = (i.bottom - n.top) / r + 8,
      c = (i.top - n.top) / r - 8 - o,
      l = -1 / 0,
      u = 1 / 0;
    for (
      let t = e.parentElement;
      t && t !== document.body && t !== document.documentElement;
      t = t.parentElement
    ) {
      if (getComputedStyle(t).overflowY === `visible`) continue;
      let e = t.getBoundingClientRect();
      ((l = (e.top - n.top) / r + 6), (u = (e.bottom - n.top) / r - 6));
      break;
    }
    let d = s + o <= u,
      f =
        !o || d
          ? s
          : c >= l
            ? c
            : u - s >= (i.top - n.top) / r - l
              ? Math.max(l, u - o)
              : Math.max(l, c),
      p = (i.left + i.width / 2 - n.left) / r;
    Ne({
      top: f,
      left: Math.max(8, Math.min(e.offsetWidth - a - 8, p - a / 2)),
    });
  }, [W, G, we]),
    (0, n.useEffect)(() => {
      if (!W && !G) return;
      let e = (e) => {
          e.target?.closest?.(`.ui-tm__chip, .ui-tm__hit, .ui-tm__pop`) ||
            K(null);
        },
        t = (e) => {
          if (e.key !== `Escape`) return;
          K(null);
          let t = q.current;
          t &&
            (je.current?.contains(document.activeElement) ||
              document.activeElement === document.body) &&
            t.focus();
        },
        n = () => K(null),
        r = H.current;
      return (
        document.addEventListener(`pointerdown`, e),
        document.addEventListener(`keydown`, t),
        r?.addEventListener(`scroll`, n, { passive: !0 }),
        () => {
          (document.removeEventListener(`pointerdown`, e),
            document.removeEventListener(`keydown`, t),
            r?.removeEventListener(`scroll`, n));
        }
      );
    }, [W, G]));
  let Pe = (e) => {
    e.key === `Escape` && K(null);
  };
  (0, n.useEffect)(() => {
    (W || G) && J.current && ((J.current = !1), Y.current?.focus());
  }, [W, G]);
  let Q = W ? j.find((e) => e.id === W) : void 0,
    $ = G ? S.get(G) : void 0;
  return (0, r.jsxs)(`section`, {
    ref: je,
    className: [`ui-tm`, ae].filter(Boolean).join(` `),
    "aria-label": `Threat model: ${e?.trim() || `Untitled`}`,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-threat-model`,
        precedence: `default`,
        children: ue,
      }),
      (0, r.jsx)(`div`, {
        ref: H,
        className: `ui-tm__frame`,
        "data-more": U.l && U.r ? `both` : U.l ? `start` : U.r ? `end` : void 0,
        children: x.length
          ? (0, r.jsxs)(`div`, {
              ref: Me,
              className: `ui-tm__stage`,
              style: { width: M, height: N, zoom: we },
              role: `group`,
              "aria-label": `Data flows of ${e?.trim() || `the system`}`,
              children: [
                me.map((e) =>
                  (0, r.jsx)(
                    `div`,
                    {
                      className: `ui-tm__boundary`,
                      style: { left: e.l, top: e.t, width: e.w, height: e.h },
                      children: (0, r.jsx)(`span`, {
                        className: `ui-tm__boundary-label`,
                        dir: `auto`,
                        children: e.label?.trim() || `Boundary`,
                      }),
                    },
                    e.id,
                  ),
                ),
                (0, r.jsxs)(`svg`, {
                  className: `ui-tm__wires`,
                  width: M,
                  height: N,
                  viewBox: `0 0 ${M} ${N}`,
                  "aria-hidden": `true`,
                  children: [
                    j.map((e) =>
                      (0, r.jsx)(
                        `path`,
                        {
                          d: e.d,
                          className: `ui-tm__wire`,
                          "data-on": V?.id === e.id ? `` : void 0,
                          "data-risk": V?.id === e.id ? P(e) : void 0,
                        },
                        e.id,
                      ),
                    ),
                    V
                      ? (0, r.jsx)(
                          ce,
                          {
                            d: V.d,
                            ms: T,
                            risk: P(V),
                            onArrive: () =>
                              Ce((e) => ({
                                node: V.to,
                                run: (e?.run ?? 0) + 1,
                                dir: V.dir,
                                risk: P(V),
                              })),
                          },
                          `${V.id}-${R}`,
                        )
                      : null,
                  ],
                }),
                (0, r.jsx)(`svg`, {
                  className: `ui-tm__wires ui-tm__ports`,
                  width: M,
                  height: N,
                  viewBox: `0 0 ${M} ${N}`,
                  "aria-hidden": `true`,
                  children: j.flatMap((e) =>
                    [e.from2, e.to2].map((t, n) =>
                      (0, r.jsx)(
                        `circle`,
                        {
                          cx: t[0],
                          cy: t[1],
                          r: 3.25,
                          className: `ui-tm__port`,
                          "data-on": V?.id === e.id ? `` : void 0,
                          "data-risk": V?.id === e.id ? P(e) : void 0,
                        },
                        `${e.id}${n}`,
                      ),
                    ),
                  ),
                }),
                x.map((e) => {
                  let t = e.kind === `agent` && V?.from === e.id && !z,
                    n = B?.node === e.id;
                  return (0, r.jsxs)(
                    `div`,
                    {
                      "data-node": e.id,
                      className: `ui-tm__node`,
                      "data-kind": e.kind,
                      "data-open": G === e.id ? `` : void 0,
                      style: { left: O(e), top: k(e), width: E, height: D },
                      children: [
                        (0, r.jsx)(le, {
                          run: n ? B.run : 0,
                          dir: n ? B.dir : `x`,
                          risk: n ? B.risk : void 0,
                        }),
                        (0, r.jsx)(`button`, {
                          type: `button`,
                          className: `ui-tm__hit`,
                          title: [
                            e.name?.trim() || `Untitled`,
                            e.detail?.trim(),
                          ]
                            .filter(Boolean)
                            .join(` · `),
                          "aria-label": `${e.name?.trim() || `Untitled`}, ${g[e.kind] ?? `node`}, ${F(e.id)} ${F(e.id) === 1 ? `flow` : `flows`}${I(e.id) ? `, ${I(e.id)} open ${I(e.id) === 1 ? `risk` : `risks`}` : ``}`,
                          "aria-expanded": G === e.id,
                          "aria-controls": G === e.id ? X : void 0,
                          onClick: (t) => {
                            (Ae(t), ke(e.id));
                          },
                        }),
                        (0, r.jsxs)(`div`, {
                          className: `ui-tm__head`,
                          children: [
                            (0, r.jsx)(`span`, {
                              className: `ui-tm__logo`,
                              "data-kind": e.kind,
                              style:
                                e.kind === `agent` && oe(e.color)
                                  ? { "--ui-tm-tint": e.color }
                                  : void 0,
                              children:
                                e.kind === `person`
                                  ? (0, r.jsx)(s, {
                                      name: e.name,
                                      photo: e.photo,
                                    })
                                  : e.kind === `agent`
                                    ? (0, r.jsx)(o, { id: e.id, busy: t })
                                    : (e.logo ??
                                      (e.kind === `store`
                                        ? (0, r.jsx)(f, {})
                                        : (0, r.jsx)(p, {}))),
                            }),
                            (0, r.jsxs)(`span`, {
                              className: `ui-tm__who`,
                              children: [
                                (0, r.jsx)(`b`, {
                                  dir: `auto`,
                                  children: e.name?.trim() || `Untitled`,
                                }),
                                (0, r.jsx)(`span`, {
                                  dir: `auto`,
                                  children: e.detail?.trim() || g[e.kind] || ``,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, r.jsxs)(`div`, {
                          className: `ui-tm__meta`,
                          children: [
                            (0, r.jsxs)(`span`, {
                              className: `ui-tm__meta-tags`,
                              children: [
                                ye(e.id)
                                  ? (0, r.jsx)(`span`, {
                                      className: `ui-tm__tag`,
                                      "data-data": `pii`,
                                      title: `Receives personal data`,
                                      children: `PII`,
                                    })
                                  : null,
                                (Array.isArray(e.tags) ? e.tags : [])
                                  .filter(
                                    (e) => typeof e == `string` && e.trim(),
                                  )
                                  .slice(0, 3)
                                  .map((e, t) =>
                                    (0, r.jsx)(
                                      `span`,
                                      {
                                        className: `ui-tm__tag`,
                                        dir: `auto`,
                                        children: e,
                                      },
                                      t,
                                    ),
                                  ),
                              ],
                            }),
                            be(e.id)
                              ? (0, r.jsxs)(`span`, {
                                  className: `ui-tm__count`,
                                  "data-risk":
                                    be(e.id) === `high` ? `high` : `medium`,
                                  children: [(0, r.jsx)(u, {}), I(e.id)],
                                })
                              : (0, r.jsxs)(`span`, {
                                  className: `ui-tm__count`,
                                  title: `${F(e.id)} ${F(e.id) === 1 ? `flow` : `flows`}`,
                                  children: [(0, r.jsx)(te, {}), F(e.id)],
                                }),
                          ],
                        }),
                      ],
                    },
                    e.id,
                  );
                }),
                j.map((e) => {
                  let t = P(e);
                  return (0, r.jsxs)(
                    `button`,
                    {
                      type: `button`,
                      "data-chip": e.id,
                      className: `ui-tm__chip`,
                      "data-risk": t,
                      "data-live": V?.id === e.id && !z ? `` : void 0,
                      "data-open": W === e.id ? `` : void 0,
                      style: { left: e.chip.x, top: e.chip.y },
                      "aria-label": `${e.label?.trim() || `Data`} from ${A(e.from)} to ${A(e.to)}${t ? `, ${t} risk` : ``}`,
                      "aria-expanded": W === e.id,
                      "aria-controls": W === e.id ? X : void 0,
                      onClick: (t) => {
                        (Ae(t), K((t) => (t === e.id ? null : e.id)));
                      },
                      onKeyDown: Pe,
                      children: [
                        t
                          ? (0, r.jsx)(u, {})
                          : e.encrypted
                            ? (0, r.jsx)(l, {})
                            : (0, r.jsx)(h, {}),
                        (0, r.jsx)(`span`, {
                          className: `ui-tm__tip`,
                          role: `tooltip`,
                          dir: `auto`,
                          children: e.label?.trim() || `Data`,
                        }),
                      ],
                    },
                    e.id,
                  );
                }),
              ],
            })
          : (0, r.jsx)(`p`, {
              className: `ui-tm__empty`,
              children: `Nothing modelled yet`,
            }),
      }),
      $
        ? (0, r.jsxs)(`div`, {
            ref: Y,
            id: X,
            className: `ui-tm__pop`,
            tabIndex: -1,
            role: `dialog`,
            "aria-label": $.name?.trim() || `Untitled`,
            style: { top: Z.top, left: Z.left },
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-tm__head`,
                children: [
                  (0, r.jsx)(`span`, {
                    className: `ui-tm__logo`,
                    "data-kind": $.kind,
                    style:
                      $.kind === `agent` && oe($.color)
                        ? { "--ui-tm-tint": $.color }
                        : void 0,
                    children:
                      $.kind === `person`
                        ? (0, r.jsx)(s, { name: $.name, photo: $.photo })
                        : $.kind === `agent`
                          ? (0, r.jsx)(o, { id: $.id })
                          : ($.logo ??
                            ($.kind === `store`
                              ? (0, r.jsx)(f, {})
                              : (0, r.jsx)(p, {}))),
                  }),
                  (0, r.jsxs)(`span`, {
                    className: `ui-tm__who`,
                    children: [
                      (0, r.jsx)(`b`, {
                        dir: `auto`,
                        children: $.name?.trim() || `Untitled`,
                      }),
                      (0, r.jsx)(`span`, {
                        dir: `auto`,
                        children: $.detail?.trim() || g[$.kind] || ``,
                      }),
                    ],
                  }),
                  (0, r.jsx)(`span`, {
                    className: `ui-tm__tag`,
                    children: g[$.kind] ?? `Node`,
                  }),
                ],
              }),
              (0, r.jsxs)(`dl`, {
                className: `ui-tm__facts`,
                children: [
                  (0, r.jsxs)(`div`, {
                    children: [
                      (0, r.jsxs)(`dt`, {
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-tm__fact-icon`,
                            children: (0, r.jsx)(ee, {}),
                          }),
                          `Boundary`,
                        ],
                      }),
                      (0, r.jsx)(`dd`, {
                        dir: `auto`,
                        children:
                          C.find((e) =>
                            e.nodes.includes($.id),
                          )?.label?.trim() || `Outside`,
                      }),
                    ],
                  }),
                  (0, r.jsxs)(`div`, {
                    children: [
                      (0, r.jsxs)(`dt`, {
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-tm__fact-icon`,
                            children: (0, r.jsx)(m, {}),
                          }),
                          `Personal data`,
                        ],
                      }),
                      (0, r.jsx)(`dd`, {
                        children: ye($.id)
                          ? `Receives it`
                          : $.kind === `person`
                            ? `Its own`
                            : `None`,
                      }),
                    ],
                  }),
                  (Array.isArray($.tags) ? $.tags : []).filter(
                    (e) => typeof e == `string` && e.trim(),
                  ).length
                    ? (0, r.jsxs)(`div`, {
                        children: [
                          (0, r.jsxs)(`dt`, {
                            children: [
                              (0, r.jsx)(`span`, {
                                className: `ui-tm__fact-icon`,
                                children: (0, r.jsx)(h, {}),
                              }),
                              `Facts`,
                            ],
                          }),
                          (0, r.jsx)(`dd`, {
                            dir: `auto`,
                            children: $.tags
                              .filter((e) => typeof e == `string` && e.trim())
                              .join(` · `),
                          }),
                        ],
                      })
                    : null,
                ],
              }),
              ve($.id).length
                ? (0, r.jsx)(`ul`, {
                    className: `ui-tm__flows`,
                    "aria-label": `Flows`,
                    children: j
                      .filter((e) => e.from === $.id || e.to === $.id)
                      .map((e) => {
                        let t = e.from === $.id,
                          n = P(e);
                        return (0, r.jsx)(
                          `li`,
                          {
                            children: (0, r.jsxs)(`button`, {
                              type: `button`,
                              className: `ui-tm__flow`,
                              "data-risk": n,
                              onClick: (t) => {
                                ((J.current = t.detail === 0),
                                  (q.current =
                                    Me.current?.querySelector(
                                      `[data-chip="${CSS.escape(e.id)}"]`,
                                    ) ?? q.current),
                                  K(e.id));
                              },
                              children: [
                                (0, r.jsx)(`span`, {
                                  className: `ui-tm__flow-icon`,
                                  "data-risk": n,
                                  children: n
                                    ? (0, r.jsx)(u, {})
                                    : e.encrypted
                                      ? (0, r.jsx)(l, {})
                                      : (0, r.jsx)(h, {}),
                                }),
                                (0, r.jsx)(`span`, {
                                  className: `ui-tm__flow-label`,
                                  dir: `auto`,
                                  children: e.label?.trim() || `Data`,
                                }),
                                (0, r.jsxs)(`span`, {
                                  className: `ui-tm__flow-to`,
                                  dir: `auto`,
                                  children: [
                                    t ? `to` : `from`,
                                    ` `,
                                    (0, r.jsx)(`bdi`, {
                                      children: A(t ? e.to : e.from),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          },
                          e.id,
                        );
                      }),
                  })
                : (0, r.jsx)(`p`, {
                    className: `ui-tm__none`,
                    children: `No flows yet`,
                  }),
            ],
          })
        : null,
      Q
        ? (0, r.jsxs)(`div`, {
            ref: Y,
            id: X,
            className: `ui-tm__pop`,
            tabIndex: -1,
            role: `dialog`,
            "aria-label": Q.label?.trim() || `Data`,
            style: { top: Z.top, left: Z.left },
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-tm__head`,
                children: [
                  (0, r.jsx)(`span`, {
                    className: `ui-tm__logo`,
                    "data-risk": P(Q),
                    children: P(Q)
                      ? (0, r.jsx)(u, {})
                      : Q.encrypted
                        ? (0, r.jsx)(l, {})
                        : (0, r.jsx)(h, {}),
                  }),
                  (0, r.jsxs)(`span`, {
                    className: `ui-tm__who`,
                    children: [
                      (0, r.jsx)(`b`, {
                        dir: `auto`,
                        children: Q.label?.trim() || `Data`,
                      }),
                      (0, r.jsxs)(`span`, {
                        dir: `ltr`,
                        children: [
                          (0, r.jsx)(`bdi`, { children: A(Q.from) }),
                          ` → `,
                          (0, r.jsx)(`bdi`, { children: A(Q.to) }),
                        ],
                      }),
                    ],
                  }),
                  (0, r.jsx)(`span`, {
                    className: `ui-tm__tag`,
                    "data-data": Q.data && ne[Q.data] ? Q.data : `internal`,
                    children: (Q.data && ne[Q.data]) || `Internal`,
                  }),
                ],
              }),
              (0, r.jsxs)(`dl`, {
                className: `ui-tm__facts`,
                children: [
                  (0, r.jsxs)(`div`, {
                    children: [
                      (0, r.jsxs)(`dt`, {
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-tm__fact-icon`,
                            children: (0, r.jsx)(ee, {}),
                          }),
                          `Boundary`,
                        ],
                      }),
                      (0, r.jsx)(`dd`, {
                        dir: `auto`,
                        children: Q.crosses.length
                          ? Q.crosses.map((e, t) =>
                              (0, r.jsxs)(
                                `bdi`,
                                { children: [t ? ` → ` : ``, e] },
                                t,
                              ),
                            )
                          : `Stays inside`,
                      }),
                    ],
                  }),
                  (0, r.jsxs)(`div`, {
                    children: [
                      (0, r.jsxs)(`dt`, {
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-tm__fact-icon`,
                            children: (0, r.jsx)(l, {}),
                          }),
                          `In transit`,
                        ],
                      }),
                      (0, r.jsx)(`dd`, {
                        "data-bad": Q.encrypted ? void 0 : ``,
                        children: Q.encrypted ? `Encrypted` : `Not encrypted`,
                      }),
                    ],
                  }),
                  Q.data === `pii`
                    ? (0, r.jsxs)(`div`, {
                        children: [
                          (0, r.jsxs)(`dt`, {
                            children: [
                              (0, r.jsx)(`span`, {
                                className: `ui-tm__fact-icon`,
                                children: (0, r.jsx)(m, {}),
                              }),
                              `Personal data`,
                            ],
                          }),
                          (0, r.jsx)(`dd`, {
                            "data-bad": Q.redacted ? void 0 : ``,
                            children: Q.redacted ? `Redacted` : `Sent as is`,
                          }),
                        ],
                      })
                    : null,
                ],
              }),
              Q.risk
                ? (0, r.jsxs)(`div`, {
                    className: `ui-tm__risk`,
                    "data-level": P(Q) ?? `fixed`,
                    children: [
                      (0, r.jsxs)(`span`, {
                        className: `ui-tm__risk-head`,
                        children: [
                          P(Q) ? (0, r.jsx)(u, {}) : (0, r.jsx)(d, {}),
                          (0, r.jsx)(`b`, {
                            dir: `auto`,
                            children: P(Q)
                              ? Q.risk.title?.trim() ||
                                `${P(Q) === `medium` ? `Medium` : `High`} risk`
                              : `Marked fixed`,
                          }),
                        ],
                      }),
                      P(Q) && Q.risk.fix?.trim()
                        ? (0, r.jsx)(`span`, {
                            className: `ui-tm__fix`,
                            dir: `auto`,
                            children: Q.risk.fix,
                          })
                        : null,
                    ],
                  })
                : null,
              P(Q)
                ? (0, r.jsxs)(`button`, {
                    type: `button`,
                    className: `ui-tm__btn`,
                    onClick: () => {
                      (ge((e) => new Set(e).add(Q.id)),
                        ie?.(Q.id),
                        Y.current?.focus());
                    },
                    children: [(0, r.jsx)(d, {}), `Mark fixed`],
                  })
                : null,
            ],
          })
        : null,
      (0, r.jsx)(`span`, {
        className: `ui-tm__sr`,
        "aria-live": `polite`,
        children:
          V && !z
            ? `${V.label}: ${A(V.from)} to ${A(V.to)}${P(V) ? ` – ${V.risk.title}` : ``}`
            : ``,
      }),
    ],
  });
}
var ue = `/* CSS extracted to .css */`,
  x = [
    {
      id: `customer`,
      name: `Customer`,
      detail: `Web chat`,
      kind: `person`,
      col: 0,
      row: 1,
      photo: `/avatars/sofia.jpg`,
      tags: [`Signed in`],
    },
    {
      id: `support-agent`,
      name: `Support agent`,
      detail: `Your agent`,
      kind: `agent`,
      col: 1,
      row: 1,
      tags: [`eu-west-1`],
    },
    {
      id: `docs`,
      name: `Help docs`,
      detail: `Vector index`,
      kind: `store`,
      col: 1,
      row: 0,
      tags: [`Public`],
    },
    {
      id: `orders`,
      name: `Customers`,
      detail: `Postgres`,
      kind: `store`,
      col: 1,
      row: 2,
      tags: [`Encrypted`],
    },
    {
      id: `claude`,
      name: `Claude`,
      detail: `Model provider`,
      kind: `service`,
      col: 2,
      row: 0,
      logo: (0, r.jsx)(`svg`, {
        viewBox: `0 0 1200 1200`,
        "aria-hidden": `true`,
        children: (0, r.jsx)(`path`, {
          fill: `#D97757`,
          d: `M 233.959793 800.214905 L 468.644287 668.536987 L 472.590637 657.100647 L 468.644287 650.738403 L 457.208069 650.738403 L 417.986633 648.322144 L 283.892639 644.69812 L 167.597321 639.865845 L 54.926208 633.825623 L 26.577238 627.785339 L 3.3e-05 592.751709 L 2.73832 575.27533 L 26.577238 559.248352 L 60.724873 562.228149 L 136.187973 567.382629 L 249.422867 575.194763 L 331.570496 580.026978 L 453.261841 592.671082 L 472.590637 592.671082 L 475.328857 584.859009 L 468.724915 580.026978 L 463.570557 575.194763 L 346.389313 495.785217 L 219.543671 411.865906 L 153.100723 363.543762 L 117.181267 339.060425 L 99.060455 316.107361 L 91.248367 266.01355 L 123.865784 230.093994 L 167.677887 233.073853 L 178.872513 236.053772 L 223.248367 270.201477 L 318.040283 343.570496 L 441.825592 434.738342 L 459.946411 449.798706 L 467.194672 444.64447 L 468.080597 441.020203 L 459.946411 427.409485 L 392.617493 305.718323 L 320.778564 181.932983 L 288.80542 130.630859 L 280.348999 99.865845 C 277.369171 87.221436 275.194641 76.590698 275.194641 63.624268 L 312.322174 13.20813 L 332.8591 6.604126 L 382.389313 13.20813 L 403.248352 31.328979 L 434.013519 101.71814 L 483.865753 212.537048 L 561.181274 363.221497 L 583.812134 407.919434 L 595.892639 449.315491 L 600.40271 461.959839 L 608.214783 461.959839 L 608.214783 454.711609 L 614.577271 369.825623 L 626.335632 265.61084 L 637.771851 131.516846 L 641.718201 93.745117 L 660.402832 48.483276 L 697.530334 24.000122 L 726.52356 37.852417 L 750.362549 72 L 747.060486 94.067139 L 732.886047 186.201416 L 705.100708 330.52356 L 686.979919 427.167847 L 697.530334 427.167847 L 709.61084 415.087341 L 758.496704 350.174561 L 840.644348 247.490051 L 876.885925 206.738342 L 919.167847 161.71814 L 946.308838 140.29541 L 997.61084 140.29541 L 1035.38269 196.429626 L 1018.469849 254.416199 L 965.637634 321.422852 L 921.825562 378.201538 L 859.006714 462.765259 L 819.785278 530.41626 L 823.409424 535.812073 L 832.75177 534.92627 L 974.657776 504.724915 L 1051.328979 490.872559 L 1142.818848 475.167786 L 1184.214844 494.496582 L 1188.724854 514.147644 L 1172.456421 554.335693 L 1074.604126 578.496765 L 959.838989 601.449829 L 788.939636 641.879272 L 786.845764 643.409485 L 789.261841 646.389343 L 866.255127 653.637634 L 899.194702 655.409424 L 979.812134 655.409424 L 1129.932861 666.604187 L 1169.154419 692.537109 L 1192.671265 724.268677 L 1188.724854 748.429688 L 1128.322144 779.194641 L 1046.818848 759.865845 L 856.590759 714.604126 L 791.355774 698.335754 L 782.335693 698.335754 L 782.335693 703.731567 L 836.69812 756.885986 L 936.322205 846.845581 L 1061.073975 962.81897 L 1067.436279 991.490112 L 1051.409424 1014.120911 L 1034.496704 1011.704712 L 924.885986 929.234924 L 882.604126 892.107544 L 786.845764 811.48999 L 780.483276 811.48999 L 780.483276 819.946289 L 802.550415 852.241699 L 919.087341 1027.409424 L 925.127625 1081.127686 L 916.671204 1098.604126 L 886.469849 1109.154419 L 853.288696 1103.114136 L 785.073914 1007.355835 L 714.684631 899.516785 L 657.906067 802.872498 L 650.979858 806.81897 L 617.476624 1167.704834 L 601.771851 1186.147705 L 565.530212 1200 L 535.328857 1177.046997 L 519.302124 1139.919556 L 535.328857 1066.550537 L 554.657776 970.792053 L 570.362488 894.68457 L 584.536926 800.134277 L 592.993347 768.724976 L 592.429626 766.630859 L 585.503479 767.516968 L 514.22821 865.369263 L 405.825531 1011.865906 L 320.053711 1103.677979 L 299.516815 1111.812256 L 263.919525 1093.369263 L 267.221497 1060.429688 L 287.114136 1031.114136 L 405.825531 880.107361 L 477.422913 786.52356 L 523.651062 732.483276 L 523.328918 724.671265 L 520.590698 724.671265 L 205.288605 929.395935 L 149.154434 936.644409 L 124.993355 914.01355 L 127.973183 876.885986 L 139.409409 864.80542 L 234.201385 799.570435 L 233.879227 799.8927 Z`,
        }),
      }),
      tags: [`30-day retention`],
    },
    {
      id: `stripe`,
      name: `Stripe`,
      detail: `Payments`,
      kind: `service`,
      col: 2,
      row: 1,
      logo: (0, r.jsx)(`svg`, {
        viewBox: `0 0 24 24`,
        fill: `#635BFF`,
        "aria-hidden": `true`,
        children: (0, r.jsx)(`path`, {
          d: `M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z`,
        }),
      }),
      tags: [`PCI DSS`],
    },
    {
      id: `slack`,
      name: `Slack`,
      detail: `#support`,
      kind: `service`,
      col: 2,
      row: 2,
      logo: (0, r.jsxs)(`svg`, {
        viewBox: `0 0 24 24`,
        "aria-hidden": `true`,
        children: [
          (0, r.jsx)(`path`, {
            fill: `#E01E5A`,
            d: `M5.04 15.17a2.53 2.53 0 0 1-2.52 2.52A2.53 2.53 0 0 1 0 15.17a2.53 2.53 0 0 1 2.52-2.53h2.52zm1.27 0a2.53 2.53 0 0 1 2.53-2.53 2.53 2.53 0 0 1 2.52 2.53v6.31A2.53 2.53 0 0 1 8.84 24a2.53 2.53 0 0 1-2.53-2.52z`,
          }),
          (0, r.jsx)(`path`, {
            fill: `#36C5F0`,
            d: `M8.84 5.04a2.53 2.53 0 0 1-2.53-2.52A2.53 2.53 0 0 1 8.84 0a2.53 2.53 0 0 1 2.52 2.52v2.52zm0 1.27a2.53 2.53 0 0 1 2.52 2.53 2.53 2.53 0 0 1-2.52 2.52H2.52A2.53 2.53 0 0 1 0 8.84a2.53 2.53 0 0 1 2.52-2.53z`,
          }),
          (0, r.jsx)(`path`, {
            fill: `#2EB67D`,
            d: `M18.96 8.84a2.53 2.53 0 0 1 2.52-2.53A2.53 2.53 0 0 1 24 8.84a2.53 2.53 0 0 1-2.52 2.52h-2.52zm-1.27 0a2.53 2.53 0 0 1-2.53 2.52 2.53 2.53 0 0 1-2.52-2.52V2.52A2.53 2.53 0 0 1 15.16 0a2.53 2.53 0 0 1 2.53 2.52z`,
          }),
          (0, r.jsx)(`path`, {
            fill: `#ECB22E`,
            d: `M15.16 18.96a2.53 2.53 0 0 1 2.53 2.52A2.53 2.53 0 0 1 15.16 24a2.53 2.53 0 0 1-2.52-2.52v-2.52zm0-1.27a2.53 2.53 0 0 1-2.52-2.53 2.53 2.53 0 0 1 2.52-2.52h6.32A2.53 2.53 0 0 1 24 15.16a2.53 2.53 0 0 1-2.52 2.53z`,
          }),
        ],
      }),
      tags: [`Shared channel`],
    },
  ],
  S = [
    {
      id: `cloud`,
      label: `Your cloud`,
      nodes: [`support-agent`, `docs`, `orders`],
    },
    {
      id: `vendors`,
      label: `Third parties`,
      nodes: [`claude`, `stripe`, `slack`],
    },
  ],
  C = [
    {
      id: `chat`,
      from: `customer`,
      to: `support-agent`,
      label: `Chat message`,
      data: `pii`,
      encrypted: !0,
    },
    {
      id: `search`,
      from: `support-agent`,
      to: `docs`,
      label: `Search query`,
      data: `internal`,
      encrypted: !0,
    },
    {
      id: `lookup`,
      from: `support-agent`,
      to: `orders`,
      label: `Order lookup`,
      data: `pii`,
      encrypted: !0,
    },
    {
      id: `prompt`,
      from: `support-agent`,
      to: `claude`,
      label: `Prompt + order`,
      data: `pii`,
      encrypted: !0,
      risk: {
        level: `high`,
        title: `Customer PII sent to the model unredacted`,
        fix: `Redact emails and addresses before the prompt, or turn on zero data retention`,
      },
    },
    {
      id: `refund`,
      from: `support-agent`,
      to: `stripe`,
      label: `Refund request`,
      data: `secret`,
      encrypted: !0,
      redacted: !0,
    },
    {
      id: `escalate`,
      from: `support-agent`,
      to: `slack`,
      label: `Full transcript`,
      data: `pii`,
      encrypted: !0,
      risk: {
        level: `medium`,
        title: `Full transcript posted to a shared channel`,
        fix: `Post a summary with a link to the ticket instead`,
      },
    },
  ],
  w = [`chat`, `search`, `lookup`, `prompt`, `refund`, `escalate`];
function T() {
  return (0, r.jsx)(`div`, {
    className: `tm-demo`,
    children: (0, r.jsx)(b, {
      name: `Support agent`,
      nodes: x,
      boundaries: S,
      flows: C,
      trace: w,
    }),
  });
}
export { T as default };

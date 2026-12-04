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
function o({ id: e, busy: t, color: n }) {
  return (0, r.jsx)(`span`, {
    className: `ui-pn__mark`,
    "data-busy": t ? `` : void 0,
    style: n ? { "--ui-pn-mark": n } : void 0,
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
    className: `ui-pn__face`,
    "aria-hidden": `true`,
    children:
      t && !i
        ? (0, r.jsx)(`img`, { src: t, alt: ``, onError: () => a(!0) })
        : o,
  });
}
var c = () =>
    (0, r.jsx)(`svg`, {
      width: `13`,
      height: `13`,
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M18.89 12.85c-.35 1.34-2.02 2.29-5.36 4.19-3.23 1.83-4.84 2.75-6.14 2.38a3.2 3.2 0 0 1-1.42-.83C5 17.6 5 15.73 5 12s0-5.6.97-6.59c.4-.4.89-.69 1.42-.84 1.3-.36 2.91.56 6.14 2.39 3.34 1.9 5.01 2.85 5.36 4.19.15.55.15 1.14 0 1.7Z`,
      }),
    }),
  l = () =>
    (0, r.jsxs)(`svg`, {
      width: `13`,
      height: `13`,
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`rect`, {
          x: `5`,
          y: `4`,
          width: `5`,
          height: `16`,
          rx: `1.8`,
        }),
        (0, r.jsx)(`rect`, {
          x: `14`,
          y: `4`,
          width: `5`,
          height: `16`,
          rx: `1.8`,
        }),
      ],
    }),
  ee = () =>
    (0, r.jsxs)(`svg`, {
      width: `13`,
      height: `13`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.9`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, { d: `M20 12a8 8 0 1 1-2.34-5.66L20 8.5` }),
        (0, r.jsx)(`path`, { d: `M20 4v4.5h-4.5` }),
      ],
    }),
  u = [0.45, 0, 0.25, 1];
function d(e) {
  let [t, n, r, i] = u,
    a = (e, t, n) =>
      3 * t * e * (1 - e) ** 2 + 3 * n * e * e * (1 - e) + e ** 3,
    o = 0;
  for (let s = 0; s <= 200; s++) {
    let c = s / 200;
    if (a(c, n, i) >= e) {
      o = a(c, t, r);
      break;
    }
  }
  return o;
}
function te({ d: e, ms: t, tip: i }) {
  let a = (0, n.useRef)(null);
  (0, n.useEffect)(() => {
    let e = a.current;
    if (!e || _()) return;
    let n = Math.max(500, t),
      r = [...e.querySelectorAll(`path[data-dash]`)].map((e, t, r) => {
        let i = (0.22 * (r.length - t)) / r.length;
        return (
          (e.style.strokeDasharray = `${i} 3`),
          e.animate([{ strokeDashoffset: i }, { strokeDashoffset: i - 1.15 }], {
            duration: n,
            easing: `cubic-bezier(${u.join(`, `)})`,
            iterations: 1 / 0,
          })
        );
      }),
      i = e.querySelector(`path[data-tip]`),
      o = d(1 / 1.15);
    return (
      i &&
        r.push(
          i.animate(
            [
              { opacity: 0, offset: 0 },
              { opacity: 0, offset: Math.max(0, o - 0.05) },
              { opacity: 1, offset: o },
              { opacity: 1, offset: Math.min(0.97, o + 0.08) },
              { opacity: 0, offset: Math.min(0.99, o + 0.26) },
              { opacity: 0, offset: 1 },
            ],
            { duration: n, iterations: 1 / 0 },
          ),
        ),
      () => r.forEach((e) => e.cancel())
    );
  }, [e, t]);
  let [o, s] = i;
  return (0, r.jsxs)(`g`, {
    ref: a,
    className: `ui-pn__run`,
    children: [
      [0, 1, 2, 3].map((t) =>
        (0, r.jsx)(
          `path`,
          {
            "data-dash": ``,
            d: e,
            pathLength: 1,
            style: { strokeDasharray: `0 3` },
          },
          t,
        ),
      ),
      (0, r.jsx)(`path`, {
        "data-tip": ``,
        d: `M${o} ${s - 2.4}L${o + 4.9} ${s}L${o} ${s + 2.4}Z`,
        className: `ui-pn__run-tip`,
        style: { opacity: 0 },
      }),
    ],
  });
}
var ne = () =>
    (0, r.jsxs)(`svg`, {
      width: `13`,
      height: `13`,
      viewBox: `0 0 16 16`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`rect`, {
          x: `2.5`,
          y: `8.5`,
          width: `4.5`,
          height: `4.5`,
          rx: `1.1`,
        }),
        (0, r.jsx)(`rect`, {
          x: `9`,
          y: `8.5`,
          width: `4.5`,
          height: `4.5`,
          rx: `1.1`,
        }),
        (0, r.jsx)(`rect`, {
          x: `5.75`,
          y: `2.75`,
          width: `4.5`,
          height: `4.5`,
          rx: `1.1`,
        }),
      ],
    }),
  re = () =>
    (0, r.jsxs)(`svg`, {
      width: `13`,
      height: `13`,
      viewBox: `0 0 16 16`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`circle`, { cx: `8`, cy: `8`, r: `6.25` }),
        (0, r.jsx)(`path`, { d: `M5.4 8.2l1.8 1.8 3.4-3.6` }),
      ],
    });
function ie({ value: e }) {
  let t = Math.max(0, Math.min(1, Number.isFinite(e) ? e : 0)),
    n = 2 * Math.PI * 4.5;
  return (0, r.jsxs)(`svg`, {
    className: `ui-pn__progress`,
    width: `11`,
    height: `11`,
    viewBox: `0 0 11 11`,
    "aria-hidden": `true`,
    children: [
      (0, r.jsx)(`circle`, {
        cx: `5.5`,
        cy: `5.5`,
        r: `4.5`,
        className: `ui-pn__progress-track`,
      }),
      t > 0
        ? (0, r.jsx)(`circle`, {
            cx: `5.5`,
            cy: `5.5`,
            r: `4.5`,
            className: `ui-pn__progress-arc`,
            style: { strokeDasharray: `${t * n} ${n}` },
          })
        : null,
    ],
  });
}
var f = ({ size: e = 10 }) =>
    (0, r.jsx)(`svg`, {
      width: e,
      height: e,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `3`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, { d: `M5 13l4 4L19 7` }),
    }),
  p = { col: 132, row: 118, padX: 48, padY: 64, place: 28, step: [172, 94] },
  m = 8,
  h = 6,
  g = (e) =>
    !!e &&
    typeof CSS < `u` &&
    typeof CSS.supports == `function` &&
    CSS.supports(`color`, e),
  _ = () =>
    typeof window < `u` &&
    !!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,
  v = (e, t = 0) => (typeof e == `number` && Number.isFinite(e) ? e : t);
function ae(e, t, n, r) {
  let i = r - t;
  if (Math.abs(i) < 1) return `M${e} ${t}H${n}`;
  let a = Math.round((e + n) / 2),
    o = Math.max(
      0,
      Math.min(m, Math.abs(i) / 2, Math.abs(a - e), Math.abs(n - a)),
    ),
    s = Math.sign(i),
    c = n >= e ? 1 : -1;
  return `M${e} ${t}H${a - c * o}Q${a} ${t} ${a} ${t + s * o}V${r - s * o}Q${a} ${r} ${a + c * o} ${r}H${n}`;
}
function oe({
  name: e,
  places: t,
  transitions: i,
  run: a,
  loop: u = !0,
  pace: d = 650,
  onFire: m,
  className: oe,
}) {
  let y = (e) => {
      let t = new Set();
      return (Array.isArray(e) ? e : []).filter(
        (e) => e && typeof e.id == `string` && !t.has(e.id) && !!t.add(e.id),
      );
    },
    b = y(t),
    x = new Set(b.map((e) => e.id)),
    S = y(i).map((e) => ({
      ...e,
      inputs: (Array.isArray(e.inputs) ? e.inputs : []).filter((e) => x.has(e)),
      outputs: (Array.isArray(e.outputs) ? e.outputs : []).filter((e) =>
        x.has(e),
      ),
    })),
    C = Number.isFinite(d) ? Math.min(3e3, Math.max(200, d)) : 650,
    w = (e) => p.padX + Math.max(0, v(e)) * p.col,
    T = (e) => p.padY + Math.max(0, v(e)) * p.row,
    ce = (0, n.useCallback)(
      () =>
        Object.fromEntries(
          b.map((e) => [e.id, Math.max(0, Math.floor(v(e.tokens)))]),
        ),
      [b.map((e) => `${e.id}:${e.tokens}`).join(`|`)],
    ),
    [E, D] = (0, n.useState)(ce),
    O = (0, n.useRef)(E);
  O.current = E;
  let [k, A] = (0, n.useState)({}),
    [j, le] = (0, n.useState)({}),
    [M, ue] = (0, n.useState)({}),
    [de, N] = (0, n.useState)(``),
    P = (0, n.useRef)([]);
  (0, n.useEffect)(
    () => () => P.current.forEach((e) => window.clearTimeout(e)),
    [],
  );
  let fe = (0, n.useRef)(null),
    F = () => p.step[0],
    I = new Map(b.map((e) => [e.id, e])),
    L = S.flatMap((e) => [
      ...e.inputs.map((t) => {
        let n = I.get(t);
        return {
          key: `${t}>${e.id}`,
          t: e.id,
          place: t,
          dir: `in`,
          d: ae(
            w(n.col) + p.place / 2 + 5,
            T(n.row),
            w(e.col) - F() / 2 - 5 - h,
            T(e.row),
          ),
          end: [w(e.col) - F() / 2 - 5 - h, T(e.row)],
        };
      }),
      ...e.outputs.map((t) => {
        let n = I.get(t);
        return {
          key: `${e.id}>${t}`,
          t: e.id,
          place: t,
          dir: `out`,
          d: ae(
            w(e.col) + F() / 2 + 5,
            T(e.row),
            w(n.col) - p.place / 2 - 5 - h,
            T(n.row),
          ),
          end: [w(n.col) - p.place / 2 - 5 - h, T(n.row)],
        };
      }),
    ]),
    pe = Math.max(
      1,
      ...b.map((e) => Math.max(0, v(e.col))),
      ...S.map((e) => Math.max(0, v(e.col))),
    ),
    me = Math.max(
      0,
      ...b.map((e) => Math.max(0, v(e.row))),
      ...S.map((e) => Math.max(0, v(e.row))),
    ),
    R = p.padX * 2 + pe * p.col,
    z = p.padY * 2 + me * p.row,
    B = (0, n.useRef)(null),
    [V, he] = (0, n.useState)(1);
  (0, n.useLayoutEffect)(() => {
    let e = B.current;
    if (!e) return;
    let t = () => he(Math.max(0.62, Math.min(1, (e.clientWidth - 2) / R)));
    t();
    let n = new ResizeObserver(t);
    return (n.observe(e), () => n.disconnect());
  }, [R]);
  let H = (e, t = O.current) =>
      !k[e.id] && e.inputs.length > 0 && e.inputs.every((e) => (t[e] ?? 0) > 0),
    ge = (0, n.useCallback)(
      (e) => {
        let t = S.find((t) => t.id === e);
        if (!t || !t.inputs.every((e) => (O.current[e] ?? 0) > 0)) return !1;
        let n = { ...O.current };
        (t.inputs.forEach((e) => (n[e] = (n[e] ?? 0) - 1)),
          (O.current = n),
          D(n),
          A((t) => ({ ...t, [e]: `in` })));
        let r = _(),
          i = (e, t) => P.current.push(window.setTimeout(e, r ? 0 : t));
        return (
          i(() => A((t) => ({ ...t, [e]: `work` })), C),
          i(() => A((t) => ({ ...t, [e]: `out` })), C * 3),
          i(() => {
            let n = { ...O.current };
            (t.outputs.forEach((e) => (n[e] = (n[e] ?? 0) + 1)),
              (O.current = n),
              D(n),
              ue((e) => ({
                ...e,
                ...Object.fromEntries(
                  t.outputs.map((t) => [t, (e[t] ?? 0) + 1]),
                ),
              })),
              A((t) => {
                let { [e]: n, ...r } = t;
                return r;
              }),
              le((t) => ({ ...t, [e]: (t[e] ?? 0) + 1 })),
              N(
                `${t.label} fired${t.outputs.length ? ` – ${t.outputs.map((e) => I.get(e)?.label).join(`, `)}` : ``}`,
              ),
              m?.(e));
          }, C * 4),
          !0
        );
      },
      [S.length, b.length, C, m],
    ),
    U = (0, n.useRef)(0),
    _e = () => {
      (P.current.forEach((e) => window.clearTimeout(e)), (P.current = []));
      let e = ce();
      ((O.current = e), D(e), A({}), le({}), N(``), (U.current = 0));
    },
    [W, ve] = (0, n.useState)(!!a?.length),
    [G, K] = (0, n.useState)(null),
    ye = Object.keys(k).length > 0;
  (0, n.useEffect)(() => {
    if (!W || !a?.length) return;
    let e = a.map((e) => (Array.isArray(e) ? e : [e]));
    if (U.current >= e.length) {
      if (ye) return;
      let e = window.setTimeout(() => {
        u ? _e() : ve(!1);
      }, 2600);
      return () => window.clearTimeout(e);
    }
    let t = e[U.current].filter((e) => S.some((t) => t.id === e));
    if (!t.length) {
      (U.current++, N((e) => e + ` `));
      return;
    }
    if (!t.every((e) => H(S.find((t) => t.id === e)))) return;
    let n = t.find((e) => S.find((t) => t.id === e)?.person);
    n && K(n);
    let r = window.setTimeout(
      () => {
        (K(null), t.forEach((e) => ge(e)), U.current++);
      },
      n ? C * 3.2 : C * 0.9,
    );
    return () => window.clearTimeout(r);
  }, [W, E, k, a?.length]);
  let [q, J] = (0, n.useState)(null),
    be = (0, n.useRef)(null),
    Y = `ui-pn-pop` + (0, n.useId)().replace(/[^a-zA-Z0-9_-]/g, ``),
    [X, xe] = (0, n.useState)({ top: 0, left: 0 }),
    Se = (0, n.useRef)(null);
  ((0, n.useLayoutEffect)(() => {
    if (!q) return;
    let e = be.current,
      t = fe.current?.querySelector(`[data-step="${CSS.escape(q)}"]`);
    if (!e || !t) return;
    let n = e.getBoundingClientRect(),
      r = e.offsetWidth ? n.width / e.offsetWidth : 1,
      i = t.getBoundingClientRect(),
      a = Math.min(280, e.offsetWidth - 16),
      o = (i.left + i.width / 2 - n.left) / r,
      s = Se.current?.offsetHeight ?? 0,
      c = (i.bottom - n.top) / r + 10,
      l = (i.top - n.top) / r - 10 - s,
      ee = s && c + s > e.offsetHeight - 6 && l >= 6 ? l : c;
    xe({
      top: ee,
      left: Math.max(8, Math.min(e.offsetWidth - a - 8, o - a / 2)),
    });
  }, [q, V]),
    (0, n.useEffect)(() => {
      if (!q) return;
      let e = (e) => {
          e.target?.closest?.(`.ui-pn__t, .ui-pn__pop`) || J(null);
        },
        t = (e) => {
          e.key === `Escape` && J(null);
        };
      return (
        document.addEventListener(`pointerdown`, e),
        document.addEventListener(`keydown`, t),
        () => {
          (document.removeEventListener(`pointerdown`, e),
            document.removeEventListener(`keydown`, t));
        }
      );
    }, [q]));
  let Z =
      Object.values(E).reduce((e, t) => e + t, 0) +
      Object.values(k).filter(Boolean).length,
    Ce = S.filter((e) => j[e.id]).length,
    we = Object.entries(k)
      .filter(([, e]) => e === `work`)
      .map(([e]) => e),
    Q = q ? S.find((e) => e.id === q) : void 0,
    $ = (e) =>
      k[e.id] === `work`
        ? `work`
        : k[e.id]
          ? `moving`
          : G === e.id
            ? `wait`
            : H(e, E)
              ? e.person
                ? `wait`
                : `ready`
              : j[e.id]
                ? `done`
                : `idle`,
    Te = {
      ready: `Can fire`,
      wait: `Waiting for you`,
      work: `Working`,
      moving: `Firing`,
      done: `Fired`,
      idle: `Needs inputs`,
    },
    Ee = {
      ready: `Ready`,
      wait: `Waiting`,
      work: `Working`,
      moving: `Starting`,
      done: `Done`,
      idle: ``,
    },
    De = (e) => {
      let t = k[e.t];
      return e.dir === `in` ? !!t : t === `out`;
    },
    Oe = (e) => {
      e.key === `Escape` && J(null);
    };
  return (0, r.jsxs)(`section`, {
    ref: be,
    className: [`ui-pn`, oe].filter(Boolean).join(` `),
    "aria-label": `Petri net: ${e}`,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-petri-net`,
        precedence: `default`,
        children: se,
      }),
      (0, r.jsxs)(`header`, {
        className: `ui-pn__head`,
        children: [
          (0, r.jsx)(o, { id: e || `net`, busy: ye }),
          (0, r.jsx)(`span`, {
            className: `ui-pn__name`,
            dir: `auto`,
            children: e?.trim() || `Untitled run`,
          }),
          (0, r.jsxs)(`span`, {
            className: `ui-pn__stat`,
            title: `${Z} ${Z === 1 ? `token` : `tokens`} in play`,
            children: [
              (0, r.jsx)(ne, {}),
              (0, r.jsx)(`b`, { children: Z }),
              ` `,
              Z === 1 ? `token` : `tokens`,
            ],
          }),
          (0, r.jsxs)(`span`, {
            className: `ui-pn__stat`,
            title: `${Ce} of ${S.length} steps fired`,
            children: [
              (0, r.jsx)(re, {}),
              (0, r.jsxs)(`b`, { children: [Ce, `/`, S.length] }),
              ` `,
              `fired`,
            ],
          }),
          a?.length
            ? (0, r.jsxs)(`span`, {
                className: `ui-pn__ctrl`,
                children: [
                  (0, r.jsx)(`button`, {
                    type: `button`,
                    className: `ui-pn__icon`,
                    "aria-label": W ? `Pause` : `Play`,
                    title: W ? `Pause` : `Play`,
                    onClick: () => ve((e) => !e),
                    children: W ? (0, r.jsx)(l, {}) : (0, r.jsx)(c, {}),
                  }),
                  (0, r.jsx)(`button`, {
                    type: `button`,
                    className: `ui-pn__icon`,
                    "aria-label": `Reset`,
                    title: `Reset`,
                    onClick: _e,
                    children: (0, r.jsx)(ee, {}),
                  }),
                ],
              })
            : null,
        ],
      }),
      (0, r.jsx)(`div`, {
        ref: B,
        className: `ui-pn__frame`,
        children:
          b.length || S.length
            ? (0, r.jsxs)(`div`, {
                ref: fe,
                className: `ui-pn__stage`,
                style: { width: R, height: z, zoom: V },
                role: `group`,
                "aria-label": e,
                children: [
                  (0, r.jsxs)(`svg`, {
                    className: `ui-pn__arcs`,
                    width: R,
                    height: z,
                    viewBox: `0 0 ${R} ${z}`,
                    "aria-hidden": `true`,
                    children: [
                      (0, r.jsx)(`defs`, {
                        children: (0, r.jsx)(`marker`, {
                          id: `${Y}-a`,
                          viewBox: `0 0 8 8`,
                          refX: `0.5`,
                          refY: `4`,
                          markerWidth: h,
                          markerHeight: h,
                          markerUnits: `userSpaceOnUse`,
                          orient: `auto-start-reverse`,
                          children: (0, r.jsx)(`path`, {
                            d: `M0.5 0.8L7 4L0.5 7.2Z`,
                            className: `ui-pn__tip`,
                          }),
                        }),
                      }),
                      L.map((e) =>
                        (0, r.jsx)(
                          `path`,
                          {
                            d: e.d,
                            className: `ui-pn__arc`,
                            markerEnd: `url(#${Y}-a)`,
                          },
                          e.key,
                        ),
                      ),
                      L.filter(De).map((e) =>
                        (0, r.jsx)(
                          te,
                          { d: e.d, ms: C * 1.25, tip: e.end },
                          `f${e.key}`,
                        ),
                      ),
                    ],
                  }),
                  b.map((e) => {
                    let t = E[e.id] ?? 0,
                      n = e.kind === `end`;
                    return (0, r.jsxs)(
                      `div`,
                      {
                        className: `ui-pn__p`,
                        style: {
                          left: w(e.col),
                          top: T(e.row),
                          width: p.place,
                          height: p.place,
                        },
                        "data-full": t ? `` : void 0,
                        "data-end": n ? `` : void 0,
                        title: `${e.label} – ${t} ${t === 1 ? `token` : `tokens`}`,
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-pn__shape`,
                            children:
                              n && t
                                ? (0, r.jsx)(
                                    `span`,
                                    {
                                      className: `ui-pn__check`,
                                      children: (0, r.jsx)(f, { size: 12 }),
                                    },
                                    `c${M[e.id] ?? 0}`,
                                  )
                                : t > 0 && t <= 3
                                  ? (0, r.jsx)(
                                      `span`,
                                      {
                                        className: `ui-pn__dots`,
                                        "data-n": t,
                                        children: Array.from(
                                          { length: t },
                                          (e, t) => (0, r.jsx)(`i`, {}, t),
                                        ),
                                      },
                                      `d${t}-${M[e.id] ?? 0}`,
                                    )
                                  : t > 0
                                    ? (0, r.jsx)(
                                        `span`,
                                        {
                                          className: `ui-pn__count`,
                                          children: t > 99 ? `99+` : t,
                                        },
                                        `n${t}-${M[e.id] ?? 0}`,
                                      )
                                    : null,
                          }),
                          (0, r.jsx)(`span`, {
                            className: `ui-pn__label`,
                            dir: `auto`,
                            children: e.label,
                          }),
                        ],
                      },
                      e.id,
                    );
                  }),
                  S.map((e) => {
                    let t = $(e),
                      n = e.person
                        ? (0, r.jsx)(s, {
                            name: e.person.name,
                            photo: e.person.photo,
                          })
                        : e.agent
                          ? (0, r.jsx)(o, {
                              id: e.agent.id || e.id,
                              busy: t === `work`,
                              color: g(e.agent.color) ? e.agent.color : void 0,
                            })
                          : (0, r.jsx)(`span`, { className: `ui-pn__dot` });
                    return (0, r.jsxs)(
                      `button`,
                      {
                        type: `button`,
                        "data-step": e.id,
                        className: `ui-pn__t`,
                        "data-state": t,
                        "data-open": q === e.id ? `` : void 0,
                        style: {
                          left: w(e.col),
                          top: T(e.row),
                          width: p.step[0] || void 0,
                          height: p.step[1],
                        },
                        "aria-label": `${e.label}${e.person ? `, ${e.person.name}` : e.agent ? `, ${e.agent.name}` : ``} – ${Te[t].toLowerCase()}`,
                        "aria-expanded": q === e.id,
                        "aria-controls": q === e.id ? Y : void 0,
                        onClick: () => J((t) => (t === e.id ? null : e.id)),
                        onKeyDown: Oe,
                        children: [
                          (0, r.jsxs)(`span`, {
                            className: `ui-pn__head-row`,
                            children: [
                              (0, r.jsx)(`span`, {
                                className: `ui-pn__tile`,
                                "data-person": e.person ? `` : void 0,
                                style: g(e.agent?.color)
                                  ? { "--ui-pn-tint": e.agent.color }
                                  : void 0,
                                children: n,
                              }),
                              (0, r.jsx)(`span`, {
                                className: `ui-pn__by`,
                                dir: `auto`,
                                children:
                                  (e.person
                                    ? e.person.name?.trim() || `Person`
                                    : e.agent?.name?.trim()) || `Step`,
                              }),
                            ],
                          }),
                          (0, r.jsx)(`span`, {
                            className: `ui-pn__title`,
                            dir: `auto`,
                            "data-shine": t === `work` ? `` : void 0,
                            children: e.label?.trim() || `Untitled step`,
                          }),
                          (0, r.jsxs)(`span`, {
                            className: `ui-pn__foot-row`,
                            children: [
                              (() => {
                                let t = k[e.id]
                                  ? e.inputs.length
                                  : e.inputs.filter((e) => (E[e] ?? 0) > 0)
                                      .length;
                                return (0, r.jsxs)(`span`, {
                                  className: `ui-pn__ins`,
                                  title: `${t} of ${e.inputs.length} inputs hold a token`,
                                  children: [
                                    (0, r.jsx)(ie, {
                                      value: e.inputs.length
                                        ? t / e.inputs.length
                                        : 0,
                                    }),
                                    t,
                                    `/`,
                                    e.inputs.length,
                                    ` `,
                                    e.inputs.length === 1 ? `input` : `inputs`,
                                  ],
                                });
                              })(),
                              Ee[t]
                                ? (0, r.jsxs)(`span`, {
                                    className: `ui-pn__state`,
                                    "data-state": t,
                                    children: [
                                      t === `done`
                                        ? (0, r.jsx)(f, { size: 9 })
                                        : null,
                                      Ee[t],
                                    ],
                                  })
                                : null,
                            ],
                          }),
                        ],
                      },
                      e.id,
                    );
                  }),
                ],
              })
            : (0, r.jsx)(`p`, {
                className: `ui-pn__empty`,
                children: `No places or transitions yet`,
              }),
      }),
      Q
        ? (0, r.jsxs)(`div`, {
            ref: Se,
            id: Y,
            className: `ui-pn__pop`,
            role: `dialog`,
            "aria-label": Q.label,
            style: { top: X.top, left: X.left },
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-pn__pop-head`,
                children: [
                  (0, r.jsx)(`span`, {
                    className: `ui-pn__avatar`,
                    "data-person": Q.person ? `` : void 0,
                    children: Q.person
                      ? (0, r.jsx)(s, {
                          name: Q.person.name,
                          photo: Q.person.photo,
                        })
                      : Q.agent
                        ? (0, r.jsx)(o, {
                            id: Q.agent.id || Q.id,
                            busy: k[Q.id] === `work`,
                            color: g(Q.agent.color) ? Q.agent.color : void 0,
                          })
                        : null,
                  }),
                  (0, r.jsxs)(`span`, {
                    className: `ui-pn__pop-who`,
                    children: [
                      (0, r.jsx)(`b`, { dir: `auto`, children: Q.label }),
                      (0, r.jsx)(`span`, {
                        dir: `auto`,
                        children: Q.person?.name ?? Q.agent?.name ?? `Step`,
                      }),
                    ],
                  }),
                  (0, r.jsx)(`span`, {
                    className: `ui-pn__tag`,
                    "data-state": $(Q),
                    children: Te[$(Q)],
                  }),
                ],
              }),
              (0, r.jsxs)(`dl`, {
                className: `ui-pn__io`,
                children: [
                  (0, r.jsxs)(`div`, {
                    children: [
                      (0, r.jsx)(`dt`, { children: `Needs` }),
                      (0, r.jsx)(`dd`, {
                        children: Q.inputs.length
                          ? Q.inputs.map((e) =>
                              (0, r.jsxs)(
                                `span`,
                                {
                                  className: `ui-pn__need`,
                                  "data-ok": (E[e] ?? 0) > 0 ? `` : void 0,
                                  children: [
                                    (E[e] ?? 0) > 0
                                      ? (0, r.jsx)(f, {})
                                      : (0, r.jsx)(`i`, {}),
                                    (0, r.jsx)(`span`, {
                                      dir: `auto`,
                                      children: I.get(e)?.label,
                                    }),
                                  ],
                                },
                                e,
                              ),
                            )
                          : (0, r.jsx)(`span`, {
                              className: `ui-pn__quiet`,
                              children: `Nothing – it can't fire`,
                            }),
                      }),
                    ],
                  }),
                  (0, r.jsxs)(`div`, {
                    children: [
                      (0, r.jsx)(`dt`, { children: `Gives` }),
                      (0, r.jsx)(`dd`, {
                        children: Q.outputs.length
                          ? Q.outputs.map((e) =>
                              (0, r.jsx)(
                                `span`,
                                {
                                  className: `ui-pn__give`,
                                  dir: `auto`,
                                  children: I.get(e)?.label,
                                },
                                e,
                              ),
                            )
                          : (0, r.jsx)(`span`, {
                              className: `ui-pn__quiet`,
                              children: `Nothing`,
                            }),
                      }),
                    ],
                  }),
                ],
              }),
              H(Q, E)
                ? (0, r.jsx)(`button`, {
                    type: `button`,
                    className: `ui-pn__btn`,
                    onClick: () => {
                      (G === Q.id && K(null),
                        ge(Q.id) &&
                          a?.length &&
                          a
                            .map((e) => (Array.isArray(e) ? e : [e]))
                            [U.current]?.includes(Q.id) &&
                          U.current++,
                        J(null));
                    },
                    children: Q.person ? `Approve` : `Fire`,
                  })
                : null,
            ],
          })
        : null,
      (0, r.jsx)(`span`, {
        className: `ui-pn__sr`,
        "aria-live": `polite`,
        children: we.length
          ? `${we.map((e) => S.find((t) => t.id === e)?.label).join(`, `)} working`
          : G
            ? `Waiting for ${S.find((e) => e.id === G)?.person?.name ?? `approval`}`
            : de.trim(),
      }),
    ],
  });
}
var se = `/* CSS extracted to .css */`,
  y = [
    { id: `api-todo`, label: `API to build`, col: 0, row: 0, tokens: 1 },
    { id: `ui-todo`, label: `UI to build`, col: 0, row: 1, tokens: 1 },
    { id: `docs-todo`, label: `Docs to write`, col: 0, row: 2, tokens: 1 },
    { id: `api-ready`, label: `API ready`, col: 2, row: 0 },
    { id: `ui-ready`, label: `UI ready`, col: 2, row: 1 },
    { id: `docs-ready`, label: `Docs drafted`, col: 2, row: 2 },
    { id: `tested`, label: `Tests pass`, col: 4, row: 0.5 },
    { id: `approved`, label: `Docs approved`, col: 4, row: 2 },
    { id: `shipped`, label: `Shipped`, col: 6, row: 1.25, kind: `end` },
  ],
  b = [
    {
      id: `build-api`,
      label: `Build API`,
      col: 1,
      row: 0,
      inputs: [`api-todo`],
      outputs: [`api-ready`],
      agent: {
        id: `backend-agent`,
        name: `Backend agent`,
        color: `var(--aui-teal, #13b3a0)`,
      },
    },
    {
      id: `build-ui`,
      label: `Build UI`,
      col: 1,
      row: 1,
      inputs: [`ui-todo`],
      outputs: [`ui-ready`],
      agent: {
        id: `frontend-agent`,
        name: `Frontend agent`,
        color: `var(--aui-pink, #ee3e9e)`,
      },
    },
    {
      id: `write-docs`,
      label: `Write docs`,
      col: 1,
      row: 2,
      inputs: [`docs-todo`],
      outputs: [`docs-ready`],
      agent: {
        id: `docs-agent`,
        name: `Docs agent`,
        color: `var(--aui-purple, #a651f0)`,
      },
    },
    {
      id: `integrate`,
      label: `Integrate`,
      col: 3,
      row: 0.5,
      inputs: [`api-ready`, `ui-ready`],
      outputs: [`tested`],
      agent: { id: `qa-agent`, name: `QA agent` },
    },
    {
      id: `review`,
      label: `Review docs`,
      col: 3,
      row: 2,
      inputs: [`docs-ready`],
      outputs: [`approved`],
      agent: {
        id: `reviewer`,
        name: `Review agent`,
        color: `var(--aui-amber, #e8b000)`,
      },
    },
    {
      id: `release`,
      label: `Release`,
      col: 5,
      row: 1.25,
      inputs: [`tested`, `approved`],
      outputs: [`shipped`],
      agent: {
        id: `release`,
        name: `Release agent`,
        color: `var(--aui-green, #5fc88a)`,
      },
    },
  ],
  x = [
    [`build-ui`, `write-docs`],
    `build-api`,
    `integrate`,
    `review`,
    `release`,
  ];
function S() {
  return (0, r.jsx)(`div`, {
    className: `pn-demo`,
    children: (0, r.jsx)(oe, {
      name: `Ship v2.4`,
      places: y,
      transitions: b,
      run: x,
    }),
  });
}
export { S as default };

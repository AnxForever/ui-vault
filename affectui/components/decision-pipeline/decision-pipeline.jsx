import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t(),
  i = 12,
  a = 4,
  o = 760,
  s = 600,
  c = 560,
  l = 2800,
  u = 3,
  d = () =>
    typeof window < `u` &&
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  ee = (e) =>
    typeof e == `number` && Number.isFinite(e)
      ? Math.min(1, Math.max(0, e))
      : void 0,
  f = (e) =>
    !Number.isFinite(e) || e < 0
      ? `–`
      : e < 0.01
        ? `<0.01 ms`
        : e < 10
          ? `${e.toFixed(2)} ms`
          : e < 1e3
            ? `${Math.round(e)} ms`
            : e < 6e4
              ? `${(e / 1e3).toFixed(1)} s`
              : `${(e / 6e4).toFixed(1)} min`,
  p = new Intl.NumberFormat(`en-US`, { style: `currency`, currency: `USD` }),
  m = (e) =>
    !Number.isFinite(e) || e < 0
      ? `–`
      : e === 0
        ? `$0`
        : e < 1e-6
          ? `<$0.000001`
          : e < 0.01
            ? `$${Number(e.toPrecision(2))}`
            : p.format(e);
function h() {
  return (0, r.jsx)(`span`, {
    className: `ui-dpp__mark`,
    "aria-hidden": `true`,
    children: Array.from({ length: 9 }, (e, t) => (0, r.jsx)(`i`, {}, t)),
  });
}
var g = {
    width: 16,
    height: 16,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 1.8,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": !0,
  },
  _ = {
    extract: (0, r.jsxs)(`svg`, {
      ...g,
      children: [
        (0, r.jsx)(`circle`, { cx: `11`, cy: `11`, r: `6.5` }),
        (0, r.jsx)(`path`, { d: `M20 20l-4.2-4.2M8.5 11h5M11 8.5v5` }),
      ],
    }),
    check: (0, r.jsxs)(`svg`, {
      ...g,
      children: [
        (0, r.jsx)(`circle`, { cx: `12`, cy: `12`, r: `8.5` }),
        (0, r.jsx)(`path`, { d: `M8.5 12.3l2.4 2.4 4.8-5` }),
      ],
    }),
    infer: (0, r.jsxs)(`svg`, {
      ...g,
      children: [
        (0, r.jsx)(`circle`, { cx: `6`, cy: `6`, r: `2.2` }),
        (0, r.jsx)(`circle`, { cx: `6`, cy: `18`, r: `2.2` }),
        (0, r.jsx)(`circle`, { cx: `18`, cy: `12`, r: `2.2` }),
        (0, r.jsx)(`path`, {
          d: `M8.2 6.6c4 .8 5.6 2.6 7.6 4.6M8.2 17.4c4-.8 5.6-2.6 7.6-4.6`,
        }),
      ],
    }),
    route: (0, r.jsxs)(`svg`, {
      ...g,
      children: [
        (0, r.jsx)(`path`, { d: `M4 12h6l4-5h6M14 17h6M10 12l4 5` }),
        (0, r.jsx)(`path`, {
          d: `M17.5 4.5L20 7l-2.5 2.5M17.5 14.5L20 17l-2.5 2.5`,
        }),
      ],
    }),
  },
  v = () =>
    (0, r.jsxs)(`svg`, {
      ...g,
      children: [
        (0, r.jsx)(`path`, {
          d: `M6.5 3.5h7l4 4v12a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1Z`,
        }),
        (0, r.jsx)(`path`, { d: `M13.5 3.5v4h4M9 12.5h6M9 16h4` }),
      ],
    }),
  te = () =>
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
  y = () =>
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
  ne = () =>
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
  b = ({ left: e }) =>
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
      children: (0, r.jsx)(`path`, {
        d: e ? `M15 6l-6 6 6 6` : `M9 6l6 6-6 6`,
      }),
    });
function x({ d: e }) {
  let t = (0, n.useRef)(null);
  return (
    (0, n.useEffect)(() => {
      let e = t.current;
      if (!e || d()) return;
      let n = [...e.querySelectorAll(`path`)],
        r = n[0]?.getTotalLength() ?? 0;
      if (!r) return;
      let i = Math.min(72, r * 0.7),
        o = n.map((e, t) => {
          let n = (i * (t + 1)) / a;
          return (
            (e.style.strokeDasharray = `${n} ${r + i * 2}`),
            e.animate(
              [{ strokeDashoffset: n }, { strokeDashoffset: -(r + i) + n }],
              {
                duration: Math.max(c, Math.min(1100, r * 3)),
                easing: `cubic-bezier(0.45, 0, 0.25, 1)`,
                fill: `forwards`,
              },
            )
          );
        });
      return () => o.forEach((e) => e.cancel());
    }, [e]),
    (0, r.jsx)(`g`, {
      ref: t,
      className: `ui-dpp__light`,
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
function S({ on: e, dir: t = `x` }) {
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
      className: `ui-dpp__wave`,
      "data-dir": t,
      "data-run": i ? `` : void 0,
      "aria-hidden": `true`,
      children: (0, r.jsxs)(`span`, {
        className: `ui-dpp__flood`,
        children: [
          (0, r.jsx)(`i`, {}),
          (0, r.jsx)(`i`, {}),
          (0, r.jsx)(`i`, {}),
        ],
      }),
    })
  );
}
function C({ id: e, children: t, className: i }) {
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
      className: [`ui-dpp__swap`, i].filter(Boolean).join(` `),
      children: [
        a &&
          a.id !== e &&
          (0, r.jsx)(
            `div`,
            {
              className: `ui-dpp__swap-layer`,
              "data-leave": ``,
              "aria-hidden": `true`,
              children: a.node,
            },
            `old-${a.id}`,
          ),
        (0, r.jsx)(
          `div`,
          {
            className: `ui-dpp__swap-layer`,
            "data-enter": a ? `` : void 0,
            children: t,
          },
          e,
        ),
      ],
    })
  );
}
function w({ steps: e, runs: t, autoPlay: a = !0, className: d }) {
  let p = t.length,
    [g, w] = (0, n.useState)(0),
    T = p ? t[Math.min(g, p - 1)] : void 0,
    E = e.length + 2,
    D = E - 1,
    [O, k] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    let e = window.matchMedia(`(prefers-reduced-motion: reduce)`),
      t = () => k(e.matches);
    return (
      t(),
      e.addEventListener(`change`, t),
      () => e.removeEventListener(`change`, t)
    );
  }, []);
  let [A, j] = (0, n.useState)(a),
    [M, N] = (0, n.useState)(null);
  (0, n.useEffect)(() => {
    if (!M) return;
    let e = (e) => {
        e.target?.closest(`.ui-dpp__info, [data-dppc-trigger]`) || N(null);
      },
      t = (e) => e.key === `Escape` && N(null);
    return (
      document.addEventListener(`pointerdown`, e),
      document.addEventListener(`keydown`, t),
      () => {
        (document.removeEventListener(`pointerdown`, e),
          document.removeEventListener(`keydown`, t));
      }
    );
  }, [M]);
  let P = (0, n.useId)().replace(/[^a-zA-Z0-9_-]/g, ``),
    F = (e, t) => ({
      "data-dppc-trigger": ``,
      "aria-label": t,
      "aria-expanded": M === e,
      "aria-controls": `${P}-${e === `__action` ? `action` : e}`,
      onClick: () => N((t) => (t === e ? null : e)),
    }),
    I = 2 * D + 1,
    [L, R] = (0, n.useState)(0),
    z = O ? I : L;
  (0, n.useEffect)(() => {
    if (!T || O || !A || M) return;
    let e = L >= I ? l : L % 2 ? c : L === 0 ? s : o,
      t = window.setTimeout(() => {
        L < I ? R((e) => e + 1) : p > 1 && (R(0), w((e) => (e + 1) % p));
      }, e);
    return () => window.clearTimeout(t);
  }, [T, L, I, A, O, p, M]);
  let B = (e) => {
      p && (w((t) => (t + e + p) % p), R(A && !O ? 0 : I));
    },
    V = (e) => !O && A && z === 2 * e,
    H = (e) => z > 2 * e,
    U = (e) => !O && A && z === 2 * e + 1,
    W = (0, n.useRef)(null),
    G = (0, n.useRef)([]),
    [K, q] = (0, n.useState)([]),
    [J, Y] = (0, n.useState)({ w: 0, h: 0 });
  (0, n.useLayoutEffect)(() => {
    let e = W.current;
    if (!e) return;
    let t = () => {
      let t = e.getBoundingClientRect(),
        n = e.offsetWidth ? t.width / e.offsetWidth : 1,
        r =
          getComputedStyle(e).getPropertyValue(`--ui-dpp-stacked`).trim() ===
          `1`,
        a = (e) => {
          let i = G.current[e],
            a =
              r && i?.parentElement?.classList.contains(`ui-dpp__slot`)
                ? i.parentElement
                : i;
          if (!a) return null;
          let o = a.getBoundingClientRect();
          return {
            l: (o.left - t.left) / n,
            t: (o.top - t.top) / n,
            r: (o.right - t.left) / n,
            b: (o.bottom - t.top) / n,
          };
        },
        o = [];
      for (let e = 0; e < D; e++) {
        let t = a(e),
          n = a(e + 1);
        if (t && n) {
          if (r || n.t >= t.b - 1) {
            let r = (t.l + t.r) / 2,
              a = (n.l + n.r) / 2,
              s = (t.b + n.t) / 2;
            if (Math.abs(r - a) < 2)
              o.push({
                id: e,
                d: `M${r} ${t.b}V${n.t}`,
                from: [r, t.b],
                to: [a, n.t],
                mid: [r, s],
              });
            else {
              let c = a < r ? -1 : 1,
                l = Math.min(i, (n.t - t.b) / 2, Math.abs(a - r) / 2);
              o.push({
                id: e,
                d: `M${r} ${t.b}V${s - l}Q${r} ${s} ${r + c * l} ${s}H${a - c * l}Q${a} ${s} ${a} ${s + l}V${n.t}`,
                from: [r, t.b],
                to: [a, n.t],
                mid: [(r + a) / 2, s],
              });
            }
          } else {
            let r = (t.t + t.b) / 2,
              a = (n.t + n.b) / 2,
              s = (t.r + n.l) / 2,
              c = `M${t.r} ${r}H${n.l}`;
            if (Math.abs(a - r) >= 2) {
              let e = a > r ? 1 : -1,
                o = Math.min(i, Math.abs(a - r) / 2, (n.l - t.r) / 2);
              c = `M${t.r} ${r}H${s - o}Q${s} ${r} ${s} ${r + e * o}V${a - e * o}Q${s} ${a} ${s + o} ${a}H${n.l}`;
            }
            o.push({
              id: e,
              d: c,
              from: [t.r, r],
              to: [n.l, a],
              mid: [s, Math.min(r, a)],
              side: !0,
            });
          }
        }
      }
      (q(o), Y({ w: e.offsetWidth, h: e.offsetHeight }));
    };
    t();
    let n = new ResizeObserver(t);
    return (
      n.observe(e),
      G.current.forEach((e) => {
        e &&
          (n.observe(e),
          e.parentElement?.classList.contains(`ui-dpp__slot`) &&
            n.observe(e.parentElement));
      }),
      () => n.disconnect()
    );
  }, [E, !!T]);
  let X = (t) => {
      if (!T) return;
      if (t === 0) return T.source?.name ? `text` : `input`;
      let n = e[t - 1],
        r = n ? T.results[n.id] : void 0;
      return r
        ? r.wire
          ? r.wire
          : r.missing
            ? `null`
            : typeof r.value == `string` || typeof r.value == `number`
              ? String(r.value)
              : `value`
        : `–`;
    },
    Z = e.reduce(
      (e, t) => {
        let n = T?.results[t.id];
        return n
          ? {
              ms: e.ms + (Number.isFinite(n.ms) ? n.ms : 0),
              cost: e.cost + (Number.isFinite(n.cost) ? n.cost : 0),
              calls: e.calls + 1,
            }
          : e;
      },
      { ms: 0, cost: 0, calls: 0 },
    ),
    Q = z >= I - 1,
    ie = (t) => t > 0 && t < D && !T?.results[e[t - 1]?.id ?? ``],
    $ = (e) =>
      H(e) && ie(e)
        ? (0, r.jsx)(`span`, {
            className: `ui-dpp__dot`,
            "data-skip": ``,
            "aria-label": `skipped`,
          })
        : V(e)
          ? (0, r.jsx)(`span`, {
              className: `ui-dpp__spin`,
              "aria-label": `working`,
            })
          : H(e)
            ? (0, r.jsx)(`span`, {
                className: `ui-dpp__ok`,
                "aria-label": `done`,
                children: (0, r.jsx)(te, {}),
              })
            : (0, r.jsx)(`span`, {
                className: `ui-dpp__dot`,
                "aria-label": `waiting`,
              });
  return (0, r.jsxs)(`section`, {
    className: [`ui-dpp`, d].filter(Boolean).join(` `),
    "aria-label": `Decision pipeline`,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-decision-pipeline`,
        precedence: `default`,
        children: re,
      }),
      T
        ? (0, r.jsxs)(`div`, {
            ref: W,
            className: `ui-dpp__stage`,
            style: { "--ui-dpp-cols": Math.min(u, E) },
            children: [
              (0, r.jsxs)(`svg`, {
                className: `ui-dpp__wires`,
                width: J.w,
                height: J.h,
                viewBox: `0 0 ${J.w || 1} ${J.h || 1}`,
                "aria-hidden": `true`,
                children: [
                  K.map((e) =>
                    (0, r.jsx)(
                      `path`,
                      {
                        d: e.d,
                        className: `ui-dpp__wire`,
                        "data-on": U(e.id) ? `` : void 0,
                        "data-done": H(e.id) ? `` : void 0,
                      },
                      e.id,
                    ),
                  ),
                  K.filter((e) => U(e.id)).map((e) =>
                    (0, r.jsx)(x, { d: e.d }, `${e.id}-${g}`),
                  ),
                ],
              }),
              (0, r.jsx)(`svg`, {
                className: `ui-dpp__wires ui-dpp__ports`,
                width: J.w,
                height: J.h,
                viewBox: `0 0 ${J.w || 1} ${J.h || 1}`,
                "aria-hidden": `true`,
                children: K.flatMap((e) =>
                  [e.from, e.to].map((t, n) =>
                    (0, r.jsx)(
                      `circle`,
                      {
                        cx: t[0],
                        cy: t[1],
                        r: 3.25,
                        className: `ui-dpp__port`,
                        "data-on":
                          U(e.id) || (H(e.id) && n === 0) ? `` : void 0,
                      },
                      `${e.id}${n}`,
                    ),
                  ),
                ),
              }),
              K.map((e) => {
                let t = X(e.id),
                  n = z >= 2 * e.id + 1;
                return (0, r.jsx)(
                  `span`,
                  {
                    className: `ui-dpp__value`,
                    "data-above": e.side ? `` : void 0,
                    "data-shown": n ? `` : void 0,
                    style: { left: e.mid[0], top: e.mid[1] },
                    title: t,
                    "aria-hidden": `true`,
                    children: t,
                  },
                  `${T.id}-${e.id}`,
                );
              }),
              (0, r.jsxs)(`div`, {
                className: `ui-dpp__slot`,
                "data-side": `top`,
                "data-open": p > 1 && (O || !A) ? `` : void 0,
                children: [
                  (0, r.jsxs)(`div`, {
                    ref: (e) => void (G.current[0] = e),
                    className: `ui-dpp__card ui-dpp__input`,
                    "data-on": V(0) ? `` : void 0,
                    children: [
                      !O && (0, r.jsx)(S, { on: V(0) }),
                      (0, r.jsxs)(`div`, {
                        className: `ui-dpp__head`,
                        children: [
                          (0, r.jsxs)(C, {
                            id: T.id,
                            className: `ui-dpp__head-swap`,
                            children: [
                              (0, r.jsx)(`span`, {
                                className: `ui-dpp__logo`,
                                children: T.source?.logo ?? (0, r.jsx)(v, {}),
                              }),
                              (0, r.jsxs)(`span`, {
                                className: `ui-dpp__who`,
                                children: [
                                  (0, r.jsx)(`b`, {
                                    dir: `auto`,
                                    title: T.source?.name,
                                    children: T.source?.name ?? `Request`,
                                  }),
                                  (0, r.jsx)(`span`, { children: `Input` }),
                                ],
                              }),
                            ],
                          }),
                          p > 1 &&
                            !O &&
                            (0, r.jsx)(`button`, {
                              type: `button`,
                              className: `ui-dpp__icon-btn`,
                              "aria-label": A ? `Pause` : `Play`,
                              onClick: () => j((e) => !e),
                              children: A
                                ? (0, r.jsx)(y, {})
                                : (0, r.jsx)(ne, {}),
                            }),
                        ],
                      }),
                      (0, r.jsx)(`div`, {
                        className: `ui-dpp__body`,
                        children: (0, r.jsxs)(C, {
                          id: T.id,
                          children: [
                            (0, r.jsx)(`p`, {
                              className: `ui-dpp__title`,
                              dir: `auto`,
                              title: T.title,
                              children: T.title,
                            }),
                            T.text &&
                              (0, r.jsx)(`p`, {
                                className: `ui-dpp__text`,
                                dir: `auto`,
                                children: T.text,
                              }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  p > 1 &&
                    (0, r.jsxs)(`div`, {
                      className: `ui-dpp__tray ui-dpp__runs`,
                      "data-open": O || !A ? `` : void 0,
                      inert: !(O || !A),
                      children: [
                        (0, r.jsx)(`button`, {
                          type: `button`,
                          className: `ui-dpp__icon-btn`,
                          "aria-label": `Previous run`,
                          onClick: () => B(-1),
                          children: (0, r.jsx)(b, { left: !0 }),
                        }),
                        (0, r.jsxs)(`span`, {
                          children: [Math.min(g, p - 1) + 1, ` / `, p],
                        }),
                        (0, r.jsx)(`button`, {
                          type: `button`,
                          className: `ui-dpp__icon-btn`,
                          "aria-label": `Next run`,
                          onClick: () => B(1),
                          children: (0, r.jsx)(b, {}),
                        }),
                      ],
                    }),
                ],
              }),
              e.map((e, t) => {
                let n = t + 1,
                  i = T.results[e.id],
                  a = ee(i?.score),
                  o = H(n) && !!i,
                  s = n % u === 0,
                  c = Math.floor(n / u) === 0 ? `top` : `bottom`;
                return (0, r.jsxs)(
                  `div`,
                  {
                    className: `ui-dpp__slot`,
                    "data-side": c,
                    "data-open": M === e.id ? `` : void 0,
                    children: [
                      (0, r.jsxs)(`div`, {
                        className: `ui-dpp__tray ui-dpp__info`,
                        id: `${P}-${e.id}`,
                        role: `region`,
                        "aria-label": `${e.label} – in and out`,
                        hidden: M !== e.id || void 0,
                        children: [
                          (0, r.jsxs)(`span`, {
                            className: `ui-dpp__line`,
                            children: [
                              (0, r.jsx)(`span`, {
                                className: `ui-dpp__key`,
                                children: `Got`,
                              }),
                              (0, r.jsx)(`code`, {
                                title: X(n - 1),
                                children: X(n - 1),
                              }),
                            ],
                          }),
                          (0, r.jsxs)(`span`, {
                            className: `ui-dpp__line`,
                            children: [
                              (0, r.jsx)(`span`, {
                                className: `ui-dpp__key`,
                                children: `Hands on`,
                              }),
                              (0, r.jsx)(`code`, {
                                title: o ? X(n) : void 0,
                                children: o ? X(n) : `–`,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, r.jsxs)(`div`, {
                        ref: (e) => void (G.current[n] = e),
                        className: `ui-dpp__card ui-dpp__step`,
                        "data-skip": H(n) && !i ? `` : void 0,
                        "data-on": V(n) ? `` : void 0,
                        "data-wait": !H(n) && !V(n) ? `` : void 0,
                        children: [
                          !O && (0, r.jsx)(S, { on: V(n), dir: s ? `y` : `x` }),
                          (0, r.jsx)(`button`, {
                            type: `button`,
                            className: `ui-dpp__hit`,
                            ...F(e.id, `${e.label} – details`),
                          }),
                          (0, r.jsxs)(`div`, {
                            className: `ui-dpp__head`,
                            children: [
                              (0, r.jsx)(`span`, {
                                className: `ui-dpp__logo`,
                                children: _[e.kind] ?? _.route,
                              }),
                              (0, r.jsxs)(`span`, {
                                className: `ui-dpp__who`,
                                children: [
                                  (0, r.jsx)(`b`, {
                                    dir: `auto`,
                                    title: e.label,
                                    children: e.label,
                                  }),
                                  (0, r.jsx)(`span`, {
                                    children:
                                      e.kind === `extract`
                                        ? `Extraction`
                                        : e.kind === `check`
                                          ? `Fact check`
                                          : e.kind === `infer`
                                            ? `Inference`
                                            : e.kind === `route`
                                              ? `Decision`
                                              : e.kind,
                                  }),
                                ],
                              }),
                              $(n),
                            ],
                          }),
                          (0, r.jsx)(`div`, {
                            className: `ui-dpp__body ui-dpp__rows`,
                            children: (0, r.jsxs)(C, {
                              id: T.id,
                              children: [
                                (0, r.jsxs)(`div`, {
                                  className: `ui-dpp__row`,
                                  children: [
                                    (0, r.jsx)(`span`, {
                                      className: `ui-dpp__key`,
                                      children: `Asks`,
                                    }),
                                    (0, r.jsx)(`span`, {
                                      className: `ui-dpp__val`,
                                      dir: `auto`,
                                      title: i?.ask ?? e.ask,
                                      children: i?.ask ?? e.ask ?? `–`,
                                    }),
                                  ],
                                }),
                                (0, r.jsxs)(`div`, {
                                  className: `ui-dpp__row`,
                                  children: [
                                    (0, r.jsx)(`span`, {
                                      className: `ui-dpp__key`,
                                      children: `Answer`,
                                    }),
                                    o
                                      ? (0, r.jsxs)(r.Fragment, {
                                          children: [
                                            (0, r.jsx)(`span`, {
                                              className: `ui-dpp__val ui-dpp__answer`,
                                              "data-missing": i.missing
                                                ? ``
                                                : void 0,
                                              dir: `auto`,
                                              children: i.value,
                                            }),
                                            a !== void 0 &&
                                              (0, r.jsx)(`span`, {
                                                className: `ui-dpp__score`,
                                                children: a.toFixed(2),
                                              }),
                                          ],
                                        })
                                      : H(n)
                                        ? (0, r.jsx)(`span`, {
                                            className: `ui-dpp__val ui-dpp__none`,
                                            children: `Skipped`,
                                          })
                                        : (0, r.jsx)(`i`, {
                                            className: `ui-dpp__skel`,
                                          }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                          (0, r.jsxs)(`div`, {
                            className: `ui-dpp__meta`,
                            children: [
                              (0, r.jsx)(`span`, {
                                children: o ? f(i.ms) : `–`,
                              }),
                              (0, r.jsx)(`span`, {
                                children: o ? m(i.cost) : ``,
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  },
                  e.id,
                );
              }),
              (0, r.jsxs)(`div`, {
                className: `ui-dpp__slot`,
                "data-side": Math.floor(D / u) === 0 ? `top` : `bottom`,
                "data-open": M === `__action` ? `` : void 0,
                children: [
                  (0, r.jsxs)(`div`, {
                    className: `ui-dpp__tray ui-dpp__info`,
                    id: `${P}-action`,
                    role: `region`,
                    "aria-label": `${T.action.label} – in and out`,
                    hidden: M !== `__action` || void 0,
                    children: [
                      (0, r.jsxs)(`span`, {
                        className: `ui-dpp__line`,
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-dpp__key`,
                            children: `Got`,
                          }),
                          (0, r.jsx)(`code`, {
                            title: X(D - 1),
                            children: X(D - 1),
                          }),
                        ],
                      }),
                      (0, r.jsxs)(`span`, {
                        className: `ui-dpp__line`,
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-dpp__key`,
                            children: `Run`,
                          }),
                          (0, r.jsx)(`span`, {
                            className: `ui-dpp__plain`,
                            children: Q
                              ? `${Z.calls} calls · ${f(Z.ms)} · ${m(Z.cost)}`
                              : `–`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, r.jsxs)(`div`, {
                    ref: (e) => void (G.current[D] = e),
                    className: `ui-dpp__card ui-dpp__action`,
                    "data-on": V(D) ? `` : void 0,
                    "data-wait": !H(D) && !V(D) ? `` : void 0,
                    "data-person": T.action.person ? `` : void 0,
                    children: [
                      !O && (0, r.jsx)(S, { on: V(D) }),
                      (0, r.jsx)(`button`, {
                        type: `button`,
                        className: `ui-dpp__hit`,
                        ...F(`__action`, `${T.action.label} – details`),
                      }),
                      (0, r.jsxs)(`div`, {
                        className: `ui-dpp__head`,
                        children: [
                          (0, r.jsxs)(C, {
                            id: T.id,
                            className: `ui-dpp__head-swap`,
                            children: [
                              (0, r.jsx)(`span`, {
                                className: `ui-dpp__logo`,
                                children: T.action.person
                                  ? (0, r.jsx)(h, {})
                                  : (T.action.logo ?? (0, r.jsx)(v, {})),
                              }),
                              (0, r.jsxs)(`span`, {
                                className: `ui-dpp__who`,
                                children: [
                                  (0, r.jsx)(`b`, {
                                    dir: `auto`,
                                    title: T.action.label,
                                    children: T.action.label,
                                  }),
                                  (0, r.jsx)(`span`, {
                                    dir: `auto`,
                                    children: T.action.via ?? `Action`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          $(D),
                        ],
                      }),
                      (0, r.jsx)(`div`, {
                        className: `ui-dpp__body ui-dpp__rows`,
                        children: (0, r.jsxs)(C, {
                          id: T.id,
                          children: [
                            (0, r.jsxs)(`div`, {
                              className: `ui-dpp__row`,
                              children: [
                                (0, r.jsx)(`span`, {
                                  className: `ui-dpp__key`,
                                  children: `Result`,
                                }),
                                H(D)
                                  ? (0, r.jsx)(`span`, {
                                      className: `ui-dpp__status`,
                                      "data-person": T.action.person
                                        ? ``
                                        : void 0,
                                      dir: `auto`,
                                      title: T.action.status,
                                      children: T.action.status,
                                    })
                                  : (0, r.jsx)(`i`, {
                                      className: `ui-dpp__skel`,
                                    }),
                              ],
                            }),
                            (0, r.jsxs)(`div`, {
                              className: `ui-dpp__row`,
                              children: [
                                (0, r.jsx)(`span`, {
                                  className: `ui-dpp__key`,
                                  children: `Calls`,
                                }),
                                Q
                                  ? (0, r.jsxs)(`span`, {
                                      className: `ui-dpp__val ui-dpp__answer`,
                                      children: [
                                        Z.calls,
                                        ` model `,
                                        Z.calls === 1 ? `call` : `calls`,
                                      ],
                                    })
                                  : (0, r.jsx)(`i`, {
                                      className: `ui-dpp__skel`,
                                    }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      (0, r.jsxs)(`div`, {
                        className: `ui-dpp__meta`,
                        children: [
                          (0, r.jsx)(`span`, {
                            children: Q ? `${f(Z.ms)} total` : `–`,
                          }),
                          (0, r.jsx)(`span`, { children: Q ? m(Z.cost) : `` }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, r.jsx)(`p`, {
                className: `ui-dpp__sr`,
                "aria-live": `polite`,
                children: Q
                  ? `${T.title}: ${T.action.label}, ${T.action.status} – ${Z.calls} calls in ${f(Z.ms)} for ${m(Z.cost)}`
                  : ``,
              }),
            ],
          })
        : (0, r.jsx)(`p`, {
            className: `ui-dpp__empty`,
            children: `No runs yet`,
          }),
    ],
  });
}
var re = `/* CSS extracted to .css */`,
  T = () =>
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
  E = () =>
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
  D = () =>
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
  O = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `#5E6AD2`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z`,
      }),
    }),
  k = [
    {
      id: `extract`,
      label: `Extract`,
      kind: `extract`,
      ask: `Amount and plan`,
    },
    { id: `check`, label: `Check`, kind: `check`, ask: `Charged twice?` },
    { id: `infer`, label: `Infer`, kind: `infer`, ask: `In refund policy?` },
    { id: `route`, label: `Route`, kind: `route`, ask: `Where to send it?` },
  ],
  A = [
    {
      id: `r1`,
      source: { name: `Intercom`, logo: (0, r.jsx)(T, {}) },
      title: `Charged twice for my plan`,
      text: `Hi, I see two charges of $38 on my card from this morning. Can you refund one of them?`,
      results: {
        extract: {
          value: `$38 · Pro`,
          wire: `amount: 38`,
          ms: 0.42,
          cost: 2e-5,
        },
        check: { value: `true`, score: 0.97, ms: 0.31, cost: 1e-5 },
        infer: { value: `true`, score: 0.92, ms: 0.38, cost: 2e-5 },
        route: {
          value: `refund`,
          score: 0.94,
          wire: `"refund"`,
          ms: 0.29,
          cost: 1e-5,
        },
      },
      action: {
        label: `Refund $38`,
        via: `Stripe`,
        logo: (0, r.jsx)(D, {}),
        status: `Refunded`,
      },
    },
    {
      id: `r2`,
      source: { name: `Gmail`, logo: (0, r.jsx)(E, {}) },
      title: `Export to CSV is broken`,
      text: `Since yesterday the CSV export only downloads an empty file. Happens in Chrome and Safari.`,
      results: {
        extract: {
          ask: `Feature and plan`,
          value: `export · Team`,
          wire: `export`,
          ms: 0.44,
          cost: 2e-5,
        },
        check: {
          ask: `Export empty?`,
          value: `true`,
          score: 0.91,
          ms: 0.33,
          cost: 1e-5,
        },
        infer: {
          ask: `Is it a bug?`,
          value: `true`,
          score: 0.89,
          ms: 0.36,
          cost: 2e-5,
        },
        route: {
          value: `bug`,
          score: 0.93,
          wire: `"bug"`,
          ms: 0.3,
          cost: 1e-5,
        },
      },
      action: {
        label: `Bug report`,
        via: `Linear`,
        logo: (0, r.jsx)(O, {}),
        status: `Filed ENG-2291`,
      },
    },
    {
      id: `r3`,
      source: { name: `Intercom`, logo: (0, r.jsx)(T, {}) },
      title: `Not sure the yearly plan is for me`,
      text: `I upgraded last week but I'm not using it much. Could I switch back or get something back?`,
      results: {
        extract: {
          value: `Not in input`,
          missing: !0,
          wire: `amount: null`,
          ms: 0.4,
          cost: 2e-5,
        },
        check: {
          ask: `Wants money back?`,
          value: `true`,
          score: 0.71,
          ms: 0.32,
          cost: 1e-5,
        },
        infer: {
          value: `unknown`,
          score: 0.48,
          wire: `unknown`,
          ms: 0.41,
          cost: 2e-5,
        },
        route: {
          value: `review`,
          score: 0.52,
          wire: `"review"`,
          ms: 0.3,
          cost: 1e-5,
        },
      },
      action: {
        label: `Human review`,
        via: `Support team`,
        person: !0,
        status: `Waiting for a person`,
      },
    },
  ];
function j() {
  return (0, r.jsx)(`div`, {
    className: `dpp-demo`,
    children: (0, r.jsx)(w, { steps: k, runs: A }),
  });
}
export { j as default };

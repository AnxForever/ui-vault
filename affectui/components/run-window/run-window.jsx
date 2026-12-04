import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t(),
  i = (e) => e !== void 0 && Number.isFinite(e),
  a = (e) => {
    let t = ((Math.round(e) % 1440) + 1440) % 1440;
    return `${String(Math.floor(t / 60)).padStart(2, `0`)}:${String(t % 60).padStart(2, `0`)}`;
  },
  o = (e) => {
    let t = Math.max(0, Math.round(e));
    return t < 60
      ? `${t}m`
      : `${Math.floor(t / 60)}h ${String(t % 60).padStart(2, `0`)}m`;
  },
  s = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  c = (e) => {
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
function l({ id: e, busy: t }) {
  return (0, r.jsx)(`span`, {
    className: `ui-rwn__mark`,
    "data-busy": t ? `` : void 0,
    "aria-hidden": `true`,
    children: c(e).map((e, t) =>
      (0, r.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${s[t]}ms` } },
        t,
      ),
    ),
  });
}
var u = () =>
    (0, r.jsxs)(`svg`, {
      width: `16`,
      height: `16`,
      viewBox: `0 0 16 16`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`rect`, {
          x: `2`,
          y: `3`,
          width: `12`,
          height: `11`,
          rx: `2.5`,
          stroke: `currentColor`,
          strokeWidth: `1.5`,
        }),
        (0, r.jsx)(`path`, {
          d: `M5.25 1.75v2.5M10.75 1.75v2.5M2 6.75h12`,
          stroke: `currentColor`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
        }),
        (0, r.jsx)(`rect`, {
          x: `5`,
          y: `9`,
          width: `6`,
          height: `2.5`,
          rx: `1`,
          fill: `currentColor`,
        }),
      ],
    }),
  d = () =>
    (0, r.jsx)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M20 12L4 12M20 12L15 17M20 12L15 7`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
      }),
    });
function f({
  range: e,
  start: t,
  end: s,
  now: c,
  onChange: f,
  step: m = 5,
  agent: h,
  label: g,
  title: _ = `Run Window`,
  icon: v,
  actionLabel: y = `Open`,
  onAction: b,
  className: x,
}) {
  let S = (0, n.useRef)(null),
    C = (0, n.useRef)(null),
    w = Math.max(1, i(m) ? m : 5),
    T = i(e[0]) ? e[0] : 0,
    E = i(e[1]) && e[1] > T ? e[1] : T + 60,
    D = E - T,
    O = Math.min(w * 2, D),
    k = Math.max(T, Math.min(E - O, i(t) ? t : T)),
    A = Math.max(k + O, Math.min(E, i(s) ? s : k + O)),
    j = (e) => ((e - T) / D) * 100,
    M = i(c) && c >= k && c < A,
    N = i(c) ? (c < k ? `ahead` : c < A ? `running` : `done`) : `planned`,
    P = !!f,
    F = (e, t, n, r) => {
      let i = Math.round(r / w) * w,
        a = t,
        o = n;
      if (e === `move`) {
        let e = n - t;
        ((a = Math.max(T, Math.min(E - e, t + i))), (o = a + e));
      } else
        e === `start`
          ? (a = Math.max(T, Math.min(n - O, t + i)))
          : (o = Math.min(E, Math.max(t + O, n + i)));
      (a !== k || o !== A) && f?.(a, o);
    },
    I = (e) => (t) => {
      P &&
        t.button === 0 &&
        (t.preventDefault(),
        t.stopPropagation(),
        t.currentTarget.setPointerCapture(t.pointerId),
        (C.current = { kind: e, x: t.clientX, s: k, e: A }));
    },
    L = (e) => {
      let t = C.current,
        n = S.current;
      if (!t || !n) return;
      let r = n.getBoundingClientRect().width || 1;
      F(t.kind, t.s, t.e, ((e.clientX - t.x) / r) * D);
    },
    R = () => {
      C.current = null;
    },
    z = (e) => (t) => {
      let n = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: -1, ArrowUp: 1 }[
        t.key
      ];
      n !== void 0 &&
        P &&
        (t.preventDefault(), F(e, k, A, n * (t.shiftKey ? 30 : w)));
    },
    B = D * 0.12,
    V = A - k < D * 0.16,
    H = (e) => (j(e) < 6 ? `start` : j(e) > 94 ? `end` : void 0),
    U = [
      { t: T, text: a(T), edge: `start`, hide: k - T < B },
      ...(V
        ? [
            {
              t: (k + A) / 2,
              text: `${a(k)}–${a(A)}`,
              strong: !0,
              edge:
                j((k + A) / 2) < 14
                  ? `start`
                  : j((k + A) / 2) > 86
                    ? `end`
                    : void 0,
            },
          ]
        : [
            { t: k, text: a(k), strong: !0, edge: H(k) },
            { t: A, text: a(A), strong: !0, edge: H(A) },
          ]),
      {
        t: E,
        text: a(E),
        edge: `end`,
        hide: E - A < B || (V && E - (k + A) / 2 < D * 0.2),
      },
    ],
    W = D <= 360 ? 15 : D <= 1440 ? 60 : 180,
    G = [];
  for (let e = Math.ceil(T / W) * W; e <= E; e += W) G.push(e);
  let K =
    N === `ahead`
      ? `Starts in ${o(k - c)}`
      : N === `running`
        ? `Running · ${o(A - c)} left`
        : N === `done`
          ? `Done`
          : `${a(k)} – ${a(A)}`;
  return (0, r.jsxs)(`div`, {
    className: [`ui-rwn`, x].filter(Boolean).join(` `),
    "data-state": N,
    "data-editable": P ? `` : void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-run-window`,
        precedence: `default`,
        children: p,
      }),
      (0, r.jsxs)(`header`, {
        className: `ui-rwn__head`,
        children: [
          (0, r.jsx)(`span`, {
            className: `ui-rwn__icon`,
            children: v ?? (0, r.jsx)(u, {}),
          }),
          (0, r.jsx)(`span`, {
            className: `ui-rwn__title`,
            title: _,
            children: _,
          }),
          b &&
            (0, r.jsxs)(`button`, {
              type: `button`,
              className: `ui-rwn__btn`,
              onClick: b,
              children: [y, (0, r.jsx)(d, {})],
            }),
        ],
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-rwn__panel`,
        children: [
          (0, r.jsx)(`div`, {
            className: `ui-rwn__times`,
            "aria-hidden": `true`,
            children: U.map((e, t) =>
              e.hide
                ? null
                : (0, r.jsx)(
                    `span`,
                    {
                      className: `ui-rwn__time`,
                      "data-strong": e.strong ? `` : void 0,
                      "data-edge": e.edge,
                      style: { "--x": `${j(e.t)}%` },
                      children: e.text,
                    },
                    t,
                  ),
            ),
          }),
          (0, r.jsxs)(`div`, {
            ref: S,
            className: `ui-rwn__track`,
            onPointerMove: L,
            onPointerUp: R,
            onPointerCancel: R,
            children: [
              G.map((e) =>
                (0, r.jsx)(
                  `span`,
                  {
                    className: `ui-rwn__minor`,
                    "data-hour": e % (W === 15 ? 60 : W * 6) == 0 ? `` : void 0,
                    style: { "--x": `${j(e)}%` },
                    "aria-hidden": `true`,
                  },
                  e,
                ),
              ),
              i(c) &&
                c >= T &&
                c <= E &&
                (0, r.jsx)(`span`, {
                  className: `ui-rwn__now`,
                  style: { "--x": `${j(c)}%` },
                  "aria-hidden": `true`,
                }),
              (0, r.jsxs)(`div`, {
                className: `ui-rwn__block`,
                style: {
                  "--a": `${j(k)}%`,
                  "--b": `${j(A)}%`,
                  "--cut": M
                    ? `${((c - k) / (A - k)) * 100}%`
                    : N === `done`
                      ? `100%`
                      : `0%`,
                },
                role: P ? `slider` : void 0,
                tabIndex: P ? 0 : void 0,
                "aria-label": P
                  ? `Move the window, ${a(k)} to ${a(A)}`
                  : void 0,
                "aria-valuemin": P ? T : void 0,
                "aria-valuemax": P ? E - (A - k) : void 0,
                "aria-valuenow": P ? k : void 0,
                "aria-valuetext": P ? `${a(k)} to ${a(A)}` : void 0,
                onPointerDown: I(`move`),
                onKeyDown: z(`move`),
                children: [
                  (0, r.jsx)(`span`, {
                    className: `ui-rwn__fill`,
                    "aria-hidden": `true`,
                  }),
                  (0, r.jsxs)(`span`, {
                    className: `ui-rwn__who`,
                    children: [
                      (0, r.jsx)(l, { id: h?.id ?? `agent`, busy: M }),
                      h?.name &&
                        (0, r.jsx)(`span`, {
                          className: `ui-rwn__name`,
                          dir: `auto`,
                          children: h.name,
                        }),
                    ],
                  }),
                  P &&
                    (0, r.jsx)(`span`, {
                      className: `ui-rwn__grip`,
                      "data-side": `start`,
                      role: `slider`,
                      tabIndex: 0,
                      "aria-label": `Start`,
                      "aria-valuemin": T,
                      "aria-valuemax": A - O,
                      "aria-valuenow": k,
                      "aria-valuetext": a(k),
                      onPointerDown: I(`start`),
                      onKeyDown: (e) => {
                        (e.stopPropagation(), z(`start`)(e));
                      },
                    }),
                  (0, r.jsx)(`span`, {
                    className: `ui-rwn__grip`,
                    "data-side": `end`,
                    role: P ? `slider` : void 0,
                    tabIndex: P ? 0 : void 0,
                    "aria-label": P ? `End` : void 0,
                    "aria-hidden": !P || void 0,
                    "aria-valuemin": P ? k + O : void 0,
                    "aria-valuemax": P ? E : void 0,
                    "aria-valuenow": P ? A : void 0,
                    "aria-valuetext": P ? a(A) : void 0,
                    onPointerDown: I(`end`),
                    onKeyDown: (e) => {
                      (e.stopPropagation(), z(`end`)(e));
                    },
                  }),
                ],
              }),
            ],
          }),
          (0, r.jsxs)(`div`, {
            className: `ui-rwn__foot`,
            children: [
              (0, r.jsxs)(`span`, {
                className: `ui-rwn__what`,
                dir: `auto`,
                children: [
                  g || `Run`,
                  (0, r.jsx)(`span`, {
                    className: `ui-rwn__sep`,
                    children: ` · `,
                  }),
                  (0, r.jsx)(`span`, {
                    className: `ui-rwn__len`,
                    children: o(A - k),
                  }),
                ],
              }),
              (0, r.jsx)(
                `span`,
                { className: `ui-rwn__status`, children: K },
                N,
              ),
            ],
          }),
        ],
      }),
    ],
  });
}
var p = `/* CSS extracted to .css */`;
export { f as t };

import { t as e } from "./jsx-runtime-CTsRTJUX.js";
var t = e(),
  n = (e) => (Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0),
  r = (e) => {
    if (e === void 0 || !Number.isFinite(e)) return `–`;
    let t = Math.max(0, Math.round(e / 1e3));
    if (t < 60) return `${t}s`;
    let n = Math.floor(t / 60);
    if (n < 60) return `${n}m ${String(t % 60).padStart(2, `0`)}s`;
    let r = Math.floor(n / 60);
    return r < 24
      ? `${r}h ${String(n % 60).padStart(2, `0`)}m`
      : `${Math.floor(r / 24)}d ${r % 24}h`;
  },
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
function o({ id: e, busy: n }) {
  return (0, t.jsx)(`span`, {
    className: `ui-rtr__mark`,
    "data-busy": n ? `` : void 0,
    "aria-hidden": `true`,
    children: a(e).map((e, n) =>
      (0, t.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${i[n]}ms` } },
        n,
      ),
    ),
  });
}
var s = () =>
    (0, t.jsxs)(`svg`, {
      width: `16`,
      height: `16`,
      viewBox: `0 0 16 16`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, t.jsx)(`circle`, {
          cx: `3.5`,
          cy: `12.5`,
          r: `2`,
          fill: `currentColor`,
        }),
        (0, t.jsx)(`circle`, {
          cx: `12.5`,
          cy: `3.5`,
          r: `2`,
          fill: `currentColor`,
        }),
        (0, t.jsx)(`path`, {
          d: `M5.5 12.5H10a2.25 2.25 0 0 0 0-4.5H6a2.25 2.25 0 0 1 0-4.5h4.5`,
          stroke: `currentColor`,
          strokeWidth: `1.4`,
          strokeLinecap: `round`,
          opacity: `0.55`,
        }),
      ],
    }),
  c = () =>
    (0, t.jsx)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: (0, t.jsx)(`path`, {
        d: `M20 12L4 12M20 12L15 17M20 12L15 7`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
      }),
    });
function l({
  from: e,
  to: i,
  progress: a,
  eta: l,
  took: d,
  status: f = `running`,
  agent: p,
  title: m = `Run Transit`,
  icon: h,
  actionLabel: g = `Open`,
  onAction: _,
  className: v,
}) {
  let y = f === `done` ? 1 : n(a),
    b = Math.round(y * 100),
    x =
      f === `done`
        ? { label: `Done`, value: r(d) }
        : f === `failed`
          ? { label: `Failed`, value: `${b}%` }
          : f === `paused`
            ? { label: `Paused`, value: `${b}%` }
            : { label: `ETA`, value: r(l) },
    S = `${p ? `${p.name}: ` : ``}${e.code} to ${i.code}, ${f === `running` ? `${b}%, ${r(l)} left` : f === `done` ? `done in ${r(d)}` : `${f} at ${b}%`}`;
  return (0, t.jsxs)(`div`, {
    className: [`ui-rtr`, v].filter(Boolean).join(` `),
    "data-status": f,
    style: { "--p": y },
    children: [
      (0, t.jsx)(`style`, {
        href: `ui-run-transit`,
        precedence: `default`,
        children: u,
      }),
      (0, t.jsxs)(`header`, {
        className: `ui-rtr__head`,
        children: [
          (0, t.jsx)(`span`, {
            className: `ui-rtr__icon`,
            children: h ?? (0, t.jsx)(s, {}),
          }),
          (0, t.jsx)(`span`, {
            className: `ui-rtr__title`,
            title: m,
            children: m,
          }),
          _ &&
            (0, t.jsxs)(`button`, {
              type: `button`,
              className: `ui-rtr__btn`,
              onClick: _,
              children: [g, (0, t.jsx)(c, {})],
            }),
        ],
      }),
      (0, t.jsxs)(`div`, {
        className: `ui-rtr__panel`,
        children: [
          (0, t.jsxs)(`div`, {
            className: `ui-rtr__ends`,
            children: [
              (0, t.jsxs)(`span`, {
                className: `ui-rtr__end`,
                children: [
                  (0, t.jsx)(`span`, {
                    className: `ui-rtr__code`,
                    dir: `auto`,
                    title: e.code,
                    children: e.code,
                  }),
                  e.label &&
                    (0, t.jsx)(`span`, {
                      className: `ui-rtr__label`,
                      dir: `auto`,
                      title: e.label,
                      children: e.label,
                    }),
                ],
              }),
              (0, t.jsx)(`span`, {
                className: `ui-rtr__way`,
                "aria-hidden": `true`,
                children: (0, t.jsxs)(
                  `span`,
                  {
                    className: `ui-rtr__pill`,
                    children: [
                      x.label,
                      (0, t.jsx)(`span`, {
                        className: `ui-rtr__sep`,
                        children: `·`,
                      }),
                      (0, t.jsx)(`b`, { children: x.value }),
                    ],
                  },
                  f,
                ),
              }),
              (0, t.jsxs)(`span`, {
                className: `ui-rtr__end`,
                "data-to": ``,
                children: [
                  (0, t.jsx)(`span`, {
                    className: `ui-rtr__code`,
                    dir: `auto`,
                    title: i.code,
                    children: i.code,
                  }),
                  i.label &&
                    (0, t.jsx)(`span`, {
                      className: `ui-rtr__label`,
                      dir: `auto`,
                      title: i.label,
                      children: i.label,
                    }),
                ],
              }),
            ],
          }),
          (0, t.jsx)(`div`, {
            className: `ui-rtr__bar`,
            role: `progressbar`,
            "aria-label": S,
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": b,
            children: (0, t.jsx)(`span`, {
              className: `ui-rtr__fill`,
              children: (0, t.jsx)(`span`, {
                className: `ui-rtr__head-mark`,
                children: (0, t.jsx)(o, {
                  id: p?.id ?? `agent`,
                  busy: f === `running`,
                }),
              }),
            }),
          }),
        ],
      }),
    ],
  });
}
var u = `/* CSS extracted to .css */`;
export { l as t };

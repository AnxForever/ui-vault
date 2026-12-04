import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t(),
  i = [`Read 24 sources`, `Pull the numbers`, `Draft the report`],
  a = [4, 11, 9, 6],
  o = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  s = (e) => {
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
function c({ id: e, busy: t }) {
  return (0, r.jsx)(`span`, {
    className: `ui-ppl__mark`,
    "data-busy": t ? `` : void 0,
    children: s(e).map((e, t) =>
      (0, r.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${o[t]}ms` } },
        t,
      ),
    ),
  });
}
function l({
  title: e = `Q3 revenue report`,
  name: t = `Analyst`,
  steps: o = i,
  agent: s = `analyst`,
  playing: l = !0,
  step: d = 1,
  hold: f = 2600,
  className: p,
}) {
  let m = Math.max(1, o.length),
    h = Math.max(0, Math.min(m - 1, d)),
    [g, _] = (0, n.useState)(h),
    [v, y] = (0, n.useState)(!1),
    [b, x] = (0, n.useState)(Math.round(a[h % a.length] * 0.7));
  (0, n.useEffect)(() => {
    if (
      (_(h),
      y(!1),
      x(Math.round(a[h % a.length] * 0.7)),
      !l || window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)
    )
      return;
    let e = 0,
      t = 0,
      n = () => {
        e < m
          ? (y(!1), _(e), x(0), (e += 1), (t = window.setTimeout(n, f)))
          : (y(!0), (e = 0), (t = window.setTimeout(n, f * 0.8)));
      };
    n();
    let r = window.setInterval(() => x((e) => e + 1), 250);
    return () => {
      (window.clearTimeout(t), window.clearInterval(r));
    };
  }, [l, f, m, h]);
  let S = v
      ? 1
      : Math.min(0.97, (g + Math.min(1, b / (a[g % a.length] + 2))) / m),
    C = v ? `Report ready` : (o[g] ?? ``);
  return (0, r.jsxs)(`div`, {
    className: [`ui-ppl`, p].filter(Boolean).join(` `),
    "aria-hidden": `true`,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-progress-pill`,
        precedence: `default`,
        children: u,
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-ppl__stack`,
        children: [
          (0, r.jsx)(`span`, {
            className: `ui-ppl__under`,
            children: (0, r.jsx)(`span`, { className: `ui-ppl__glow` }),
          }),
          (0, r.jsxs)(`div`, {
            className: `ui-ppl__card`,
            "data-done": v ? `` : void 0,
            children: [
              (0, r.jsx)(`span`, {
                className: `ui-ppl__tile`,
                children: (0, r.jsx)(c, { id: s, busy: !v }),
              }),
              (0, r.jsxs)(`span`, {
                className: `ui-ppl__body`,
                children: [
                  (0, r.jsxs)(`span`, {
                    className: `ui-ppl__top`,
                    children: [
                      (0, r.jsx)(`span`, {
                        className: `ui-ppl__title`,
                        children: e,
                      }),
                      (0, r.jsxs)(`span`, {
                        className: `ui-ppl__pct`,
                        children: [Math.round(S * 100), `%`],
                      }),
                    ],
                  }),
                  (0, r.jsxs)(`span`, {
                    className: `ui-ppl__now`,
                    children: [
                      t,
                      ` ·`,
                      ` `,
                      (0, r.jsx)(
                        `span`,
                        { className: `ui-ppl__label`, children: C },
                        C,
                      ),
                    ],
                  }),
                  (0, r.jsx)(`span`, {
                    className: `ui-ppl__track`,
                    children: (0, r.jsx)(`span`, {
                      className: `ui-ppl__bar`,
                      style: { "--ui-ppl-fill-to": S },
                    }),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var u = `/* CSS extracted to .css */`;
function d() {
  return (0, r.jsx)(`div`, {
    className: `progress-pill-demo`,
    children: (0, r.jsx)(l, {}),
  });
}
export { d as default };

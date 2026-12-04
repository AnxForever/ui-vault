import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t();
function i({
  variant: e = `primary`,
  size: t = `md`,
  loading: i = !1,
  icon: l,
  iconRight: u,
  children: p,
  className: m,
  disabled: h,
  onClick: g,
  onPointerEnter: _,
  type: v = `button`,
  ref: y,
  ...b
}) {
  let x = typeof p == `string` ? p : void 0,
    S = p != null && p !== !1 && p !== ``,
    C = !S && !!(l || u),
    w = a.includes(e) ? e : `primary`,
    T = o.includes(t) ? t : `md`,
    E = (0, n.useRef)(null),
    D = (0, n.useRef)(0),
    [O, k] = (0, n.useState)(!1);
  (0, n.useEffect)(() => k(!0), []);
  let A = x ?? `label`,
    j = i && l ? `spinner` : d(l),
    M = d(u),
    N = `${A}|${j}|${M}`,
    P = (0, n.useRef)(N);
  return (
    (0, n.useLayoutEffect)(() => {
      let e = E.current;
      if (!e) return;
      let t = e.getBoundingClientRect().width,
        n = D.current,
        r = P.current !== N;
      ((D.current = t),
        (P.current = N),
        !(!r || !n || Math.abs(n - t) < 0.5) &&
          (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches ||
            e.animate([{ width: `${n}px` }, { width: `${t}px` }], {
              duration: 480,
              easing: `cubic-bezier(0.25, 1, 0.5, 1)`,
            })));
    }),
    (0, r.jsxs)(r.Fragment, {
      children: [
        (0, r.jsx)(`style`, {
          href: `ui-button`,
          precedence: `default`,
          children: f,
        }),
        (0, r.jsxs)(`button`, {
          type: v,
          className: [`ui-button`, m].filter(Boolean).join(` `),
          "data-variant": w,
          "data-size": T,
          "data-loading": i || void 0,
          "data-icon-only": C || void 0,
          "data-ready": O || void 0,
          ref: (e) => {
            ((E.current = e),
              typeof y == `function` ? y(e) : y && (y.current = e));
          },
          disabled: h,
          "aria-busy": i || void 0,
          "aria-disabled": i || void 0,
          onClick: (e) => {
            if (i) {
              e.preventDefault();
              return;
            }
            g?.(e);
          },
          onPointerEnter: (e) => {
            let t = e.currentTarget.querySelector(`.ui-button__label`);
            (t &&
              x &&
              !b.title &&
              (t.title = t.scrollWidth > t.clientWidth + 1 ? x : ``),
              _?.(e));
          },
          ...b,
          children: [
            l &&
              (0, r.jsx)(
                `span`,
                {
                  className: `ui-button__icon`,
                  "aria-hidden": `true`,
                  onErrorCapture: s,
                  children: i ? (0, r.jsx)(c, {}) : l,
                },
                `icon-${j}`,
              ),
            S &&
              (0, r.jsx)(
                `span`,
                {
                  className: `ui-button__label`,
                  "data-text": x,
                  dir: `auto`,
                  children: p,
                },
                `label-${A}`,
              ),
            u &&
              (0, r.jsx)(
                `span`,
                {
                  className: `ui-button__icon`,
                  "aria-hidden": `true`,
                  onErrorCapture: s,
                  children: u,
                },
                `icon-right-${M}`,
              ),
          ],
        }),
      ],
    })
  );
}
var a = [`primary`, `secondary`, `ghost`, `destructive`],
  o = [`sm`, `md`, `lg`],
  s = (e) => {
    e.target instanceof HTMLImageElement &&
      (e.target.style.visibility = `hidden`);
  },
  c = () =>
    (0, r.jsxs)(`svg`, {
      className: `ui-button__spinner`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: 2,
      strokeLinecap: `round`,
      children: [
        (0, r.jsx)(`circle`, { cx: `12`, cy: `12`, r: `8.5`, opacity: 0.2 }),
        (0, r.jsx)(`path`, { d: `M12 3.5a8.5 8.5 0 0 1 8.5 8.5` }),
      ],
    }),
  l = new WeakMap(),
  u = 1;
function d(e) {
  if (!(0, n.isValidElement)(e) || typeof e.type == `string`) return 0;
  let t = e.type;
  return (l.has(t) || l.set(t, u++), l.get(t));
}
var f = `/* CSS extracted to .css */`;
export { i as t };

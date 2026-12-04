import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
var n = e(),
  r = t(),
  i = [
    3, 6, 2, 10, 5, 13, 2, 2, 2, 5, 8, 11, 6, 16, 10, 5, 2, 2, 3, 2, 8, 14, 19,
    13, 8, 18, 11, 5, 2, 2, 2, 6, 10, 6, 13, 8, 3, 2, 2, 2, 2, 5, 11, 16, 21,
    14, 10, 6, 11, 8, 3, 2, 2, 5, 8, 5, 2, 2, 6, 13, 10, 16, 11, 6, 3, 2, 2, 2,
  ],
  a = 2,
  o = 5,
  s = 20,
  c = (e, t) => {
    let n =
      ((e + t * 70) % (640 + ((t * 53) % 5) * 110)) /
      (640 + ((t * 53) % 5) * 110);
    return Math.min(
      1.1,
      Math.max(
        0.3,
        0.66 +
          0.36 * Math.sin(2 * Math.PI * n) +
          0.12 * Math.sin(4 * Math.PI * n + 1),
      ),
    );
  },
  l = (e) => `${Math.floor(e / 60)}:${String(e % 60).padStart(2, `0`)}`;
function u(e) {
  let [t, r] = (0, n.useState)(!1);
  return (
    (0, n.useEffect)(() => {
      let t = () => r(!!e.current?.closest(`.dark, [data-theme="dark"]`));
      t();
      let n = new MutationObserver(t);
      return (
        n.observe(document.documentElement, {
          attributes: !0,
          subtree: !0,
          attributeFilter: [`class`, `data-theme`],
        }),
        () => n.disconnect()
      );
    }, [e]),
    t
  );
}
function d({ moving: e, dark: t }) {
  let l = (0, n.useRef)(null);
  return (
    (0, n.useEffect)(() => {
      let t = l.current,
        n = t?.getContext(`2d`);
      if (!t || !n) return;
      let r = 0,
        u = (l) => {
          let d = t.getBoundingClientRect(),
            f = window.devicePixelRatio || 1,
            p = Math.round(d.width * f),
            m = Math.round(d.height * f);
          (t.width !== p || t.height !== m) && ((t.width = p), (t.height = m));
          let h = t.clientWidth ? p / t.clientWidth : f,
            g = Math.max(1, Math.round(a * h));
          (n.clearRect(0, 0, p, m),
            (n.fillStyle = getComputedStyle(t).color),
            i.forEach((e, t) => {
              let r = e > 3 ? Math.round(e * 1.6 * c(l, t) * h) : g,
                i = Math.max(g, r + ((r - g) % 2)),
                a = Math.round((s + t * o) * h),
                u = Math.round((m - i) / 2);
              (n.beginPath(), n.roundRect(a, u, g, i, g / 2), n.fill());
            }),
            e && (r = requestAnimationFrame(u)));
        };
      r = requestAnimationFrame(u);
      let d = new ResizeObserver(() => !e && requestAnimationFrame(() => u(0)));
      return (
        d.observe(t),
        () => {
          (cancelAnimationFrame(r), d.disconnect());
        }
      );
    }, [e, t]),
    (0, r.jsx)(`canvas`, { ref: l, className: `ui-vcp__voice` })
  );
}
function f({ playing: e = !0, start: t = 7, className: i }) {
  let a = (0, n.useRef)(null),
    o = u(a),
    [s, c] = (0, n.useState)(t),
    [f, m] = (0, n.useState)(!e);
  return (
    (0, n.useEffect)(() => {
      c(t);
      let n = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
      if ((m(!e || n), !e || n)) return;
      let r = window.setInterval(() => c((e) => e + 1), 1e3);
      return () => window.clearInterval(r);
    }, [e, t]),
    (0, r.jsxs)(`div`, {
      ref: a,
      className: [`ui-vcp`, i].filter(Boolean).join(` `),
      "data-still": f ? `` : void 0,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`style`, {
          href: `ui-voice-capture`,
          precedence: `default`,
          children: p,
        }),
        (0, r.jsxs)(`div`, {
          className: `ui-vcp__stack`,
          children: [
            (0, r.jsx)(`span`, {
              className: `ui-vcp__under`,
              children: (0, r.jsx)(`span`, { className: `ui-vcp__glow` }),
            }),
            (0, r.jsxs)(`div`, {
              className: `ui-vcp__panel`,
              children: [
                (0, r.jsx)(`div`, {
                  className: `ui-vcp__well`,
                  children: (0, r.jsx)(d, { moving: !f, dark: o }),
                }),
                (0, r.jsxs)(`div`, {
                  className: `ui-vcp__foot`,
                  children: [
                    (0, r.jsxs)(`span`, {
                      className: `ui-vcp__rec`,
                      children: [
                        (0, r.jsx)(`span`, { className: `ui-vcp__dot` }),
                        l(s),
                      ],
                    }),
                    (0, r.jsx)(`span`, { className: `ui-vcp__sep` }),
                    (0, r.jsxs)(`span`, {
                      className: `ui-vcp__act`,
                      children: [
                        `Done `,
                        (0, r.jsx)(`kbd`, { children: `⌥` }),
                        (0, r.jsx)(`kbd`, { children: `Space` }),
                      ],
                    }),
                    (0, r.jsxs)(`span`, {
                      className: `ui-vcp__act ui-vcp__act--quiet`,
                      children: [
                        `Cancel `,
                        (0, r.jsx)(`kbd`, { children: `Esc` }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
var p = `/* CSS extracted to .css */`;
function m() {
  return (0, r.jsx)(`div`, {
    className: `voice-capture-demo`,
    children: (0, r.jsx)(f, {}),
  });
}
export { m as default };

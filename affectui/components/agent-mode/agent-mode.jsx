import { t as e } from "./jsx-runtime-CTsRTJUX.js";
var t = e(),
  n = () =>
    (0, t.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.6`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: (0, t.jsx)(`path`, {
        d: `M8 11.5v4.5a4 4 0 0 0 8 0V6.5a2.5 2.5 0 0 0-5 0V16a1 1 0 0 0 2 0V7.5`,
      }),
    }),
  r = () =>
    (0, t.jsx)(`svg`, {
      viewBox: `-2.186 -0.256 18.514 22.277`,
      "aria-hidden": `true`,
      children: (0, t.jsx)(`path`, {
        transform: `rotate(21.37)`,
        d: `M13.92 4.07c1.69.66 3.03 1.18 3.94 1.68.46.25.87.53 1.16.86.31.35.51.79.48 1.29-.03.51-.27.92-.62 1.23-.33.3-.77.53-1.25.74-.96.4-2.36.78-4.12 1.26-.56.15-.98.27-1.26.37-.26.1-.38.18-.47.27-.09.09-.17.21-.27.47-.1.28-.22.7-.37 1.26-.48 1.76-.86 3.16-1.26 4.12-.2.49-.44.93-.74 1.25-.32.35-.72.6-1.23.62-.51.03-.94-.17-1.29-.48-.33-.29-.61-.7-.86-1.16-.5-.91-1.02-2.25-1.68-3.94L1.66 7.76C.96 5.99.41 4.59.16 3.51-.09 2.44-.12 1.39.63.63 1.39-.12 2.44-.09 3.51.16c1.08.25 2.48.8 4.25 1.5l6.16 2.41Z`,
      }),
    }),
  i = () =>
    (0, t.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.6`,
      strokeLinecap: `round`,
      "aria-hidden": `true`,
      children: (0, t.jsx)(`path`, { d: `M12 5v14M5 12h14` }),
    }),
  a = () =>
    (0, t.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.6`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: [
        (0, t.jsx)(`rect`, {
          x: `8.5`,
          y: `3`,
          width: `7`,
          height: `12`,
          rx: `3.5`,
        }),
        (0, t.jsx)(`path`, { d: `M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21` }),
      ],
    }),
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
function c({ id: e }) {
  return (0, t.jsx)(`span`, {
    className: `ui-agmd__mark`,
    children: s(e).map((e, n) =>
      (0, t.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${o[n]}ms` } },
        n,
      ),
    ),
  });
}
function l({
  placeholder: e = `Ask anything`,
  agentPlaceholder: o = `Give the agent a task`,
  label: s = `Agent`,
  agent: l = `agent`,
  active: d,
  className: f,
}) {
  return (0, t.jsxs)(`div`, {
    className: [`ui-agmd`, f].filter(Boolean).join(` `),
    "data-active": d === void 0 ? void 0 : String(d),
    "aria-hidden": `true`,
    children: [
      (0, t.jsx)(`style`, {
        href: `ui-agent-mode`,
        precedence: `default`,
        children: u,
      }),
      (0, t.jsx)(`span`, {
        className: `ui-agmd__bg`,
        children: (0, t.jsx)(`i`, {}),
      }),
      (0, t.jsxs)(`div`, {
        className: `ui-agmd__composer`,
        children: [
          (0, t.jsxs)(`div`, {
            className: `ui-agmd__text`,
            children: [
              (0, t.jsx)(`span`, { className: `ui-agmd__caret` }),
              (0, t.jsxs)(`span`, {
                className: `ui-agmd__ph`,
                children: [
                  (0, t.jsx)(`span`, {
                    className: `ui-agmd__ph-off`,
                    children: e,
                  }),
                  (0, t.jsx)(`span`, {
                    className: `ui-agmd__ph-on`,
                    children: o,
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsxs)(`div`, {
            className: `ui-agmd__bar`,
            children: [
              (0, t.jsx)(`span`, {
                className: `ui-agmd__icon`,
                children: (0, t.jsx)(i, {}),
              }),
              (0, t.jsx)(`span`, {
                className: `ui-agmd__icon`,
                children: (0, t.jsx)(n, {}),
              }),
              (0, t.jsxs)(`span`, {
                className: `ui-agmd__pill`,
                children: [
                  (0, t.jsx)(c, { id: l }),
                  s,
                  (0, t.jsx)(`span`, {
                    className: `ui-agmd__cursor`,
                    children: (0, t.jsx)(r, {}),
                  }),
                ],
              }),
              (0, t.jsx)(`span`, {
                className: `ui-agmd__icon`,
                children: (0, t.jsx)(a, {}),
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
  return (0, t.jsx)(`div`, {
    className: `agent-mode-demo`,
    children: (0, t.jsx)(l, {}),
  });
}
export { d as default };

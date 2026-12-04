import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { g as n, h as r, p as i } from "./index-CkutvXn_.js";
import {
  c as a,
  i as o,
  l as s,
  o as c,
  r as l,
  s as u,
  t as d,
} from "./component-CsU2zNUK.js";
var f = e(),
  p = t(),
  m = { friendly: `Friendly`, neutral: `Neutral`, formal: `Formal` },
  h = {
    short: `short replies`,
    balanced: `balanced replies`,
    detailed: `detailed replies`,
  };
function g({
  domains: e = [`northwind.com`],
  brand: t,
  aliases: n = [`Northwind Co.`],
  name: r,
  tone: i = `neutral`,
  length: g = `balanced`,
  handoverTo: v = `support@northwind.com`,
  onFinish: y,
  onEdit: b,
  onBack: x,
  onLogout: S,
  email: C = `alex@northwind.com`,
  product: w = `Lumen`,
  logo: T,
  autoFocus: E,
  layout: D,
  step: O = 4,
  steps: k = 4,
  className: A,
}) {
  let j = t ?? a(e[0]),
    M = r?.trim() || `${j} Assistant`,
    [N, P] = (0, f.useState)(!1);
  (0, f.useEffect)(() => {
    let e = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
      t = window.setTimeout(() => P(!0), e ? 0 : 1300);
    return () => window.clearTimeout(t);
  }, []);
  let F = (e) =>
      (0, p.jsx)(`span`, { className: `ui-obr-text`, title: e, children: e }),
    I = [
      {
        label: `Learns from`,
        step: 1,
        value: e.length
          ? (0, p.jsxs)(`span`, {
              className: `ui-obr-name`,
              title: e.join(`, `),
              children: [
                F(e[0]),
                e.length > 1 &&
                  (0, p.jsxs)(`span`, {
                    className: `ui-obr-more`,
                    children: [`+`, e.length - 1],
                  }),
              ],
            })
          : F(`No sources yet`),
      },
      {
        label: `Name`,
        step: 3,
        value: (0, p.jsxs)(`span`, {
          className: `ui-obr-name`,
          children: [(0, p.jsx)(d, { id: j || `assistant` }), F(M)],
        }),
      },
      { label: `Voice`, step: 3, value: F(`${m[i]}, ${h[g]}`) },
      {
        label: `Hands over to`,
        step: 3,
        value: F(v || `Nobody – it answers itself`),
      },
    ];
  return (0, p.jsxs)(o, {
    className: A,
    email: C,
    product: w,
    logo: T,
    autoFocus: E,
    layout: D,
    onBack: x,
    onLogout: S,
    preview: (0, p.jsx)(c, {
      brand: j,
      aliases: n,
      domains: e,
      agentName: M,
      tone: i,
      length: g,
      handoverTo: v || void 0,
      live: N,
      focus: `top`,
    }),
    children: [
      (0, p.jsx)(`style`, {
        href: `ui-screen-onboarding-ready`,
        precedence: `default`,
        children: _,
      }),
      (0, p.jsx)(u, { step: O, steps: k }),
      (0, p.jsx)(`h1`, {
        className: `ui-obw-title`,
        children: `Your assistant is ready`,
      }),
      (0, p.jsx)(`p`, {
        className: `ui-obw-sub`,
        children: `Here's what it knows. You can change all of it later.`,
      }),
      (0, p.jsxs)(`div`, {
        className: `ui-obw-form ui-obr`,
        children: [
          (0, p.jsx)(`dl`, {
            className: `ui-obr-list`,
            children: I.map((e) =>
              (0, p.jsxs)(
                `div`,
                {
                  className: `ui-obr-row`,
                  children: [
                    (0, p.jsx)(`dt`, { children: e.label }),
                    (0, p.jsx)(`dd`, { children: e.value }),
                    b &&
                      (0, p.jsx)(`button`, {
                        type: `button`,
                        className: `ui-obr-edit`,
                        onClick: () => b(e.step),
                        "aria-label": `Edit ${e.label.toLowerCase()}`,
                        children: `Edit`,
                      }),
                  ],
                },
                e.label,
              ),
            ),
          }),
          (0, p.jsxs)(`button`, {
            type: `button`,
            className: `ui-obr-go`,
            onClick: y,
            "data-autofocus": !0,
            children: [`Open dashboard`, (0, p.jsx)(l, { icon: s, size: 14 })],
          }),
        ],
      }),
    ],
  });
}
var _ = `/* CSS extracted to .css */`,
  v = {
    1: `Onboarding: Website`,
    2: `Onboarding: Brand`,
    3: `Onboarding: Tone`,
  };
function y() {
  let e = (0, f.useContext)(i);
  return (0, p.jsx)(r, {
    children: (0, p.jsx)(g, {
      autoFocus: e,
      onBack: () => n(`Onboarding: Tone`),
      onEdit: (e) => n(v[e]),
    }),
  });
}
export { y as default };

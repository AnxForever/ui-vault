import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { t as n } from "./HugeiconsIcon-C2cDExRS.js";
import { t as r } from "./MoreHorizontalIcon-CBUy2huH.js";
/* empty css             */ var i = e(),
  a = t();
function o({
  as: e = `div`,
  interactive: t,
  selected: n,
  className: r,
  children: o,
  ...s
}) {
  let c = [`div`, `section`, `article`, `li`].includes(e) ? e : `div`,
    d = i.Children.toArray(o),
    f = (e) => (0, i.isValidElement)(e) && e.type === l,
    p = d.filter((e) => !f(e)),
    m = d.filter(f);
  return (0, a.jsxs)(a.Fragment, {
    children: [
      (0, a.jsx)(`style`, {
        href: `ui-card`,
        precedence: `default`,
        children: u,
      }),
      (0, a.jsxs)(c, {
        className: [`ui-crd`, r].filter(Boolean).join(` `),
        "data-interactive": t ? `` : void 0,
        "data-selected": n ? `` : void 0,
        ...s,
        children: [
          p.length > 0 &&
            (0, a.jsx)(`div`, { className: `ui-crd__card`, children: p }),
          m,
        ],
      }),
    ],
  });
}
function s({
  title: e,
  description: t,
  icon: n,
  action: r,
  titleAs: i = `h3`,
  className: o,
  children: s,
  ...c
}) {
  let l = [`h2`, `h3`, `h4`, `p`].includes(i) ? i : `h3`,
    u = (e) => e != null && e !== !1 && e !== ``;
  return (0, a.jsxs)(`div`, {
    className: [`ui-crd__head`, o].filter(Boolean).join(` `),
    ...c,
    children: [
      u(n) && (0, a.jsx)(`span`, { className: `ui-crd__icon`, children: n }),
      (0, a.jsxs)(`div`, {
        className: `ui-crd__titles`,
        children: [
          u(e) && (0, a.jsx)(l, { className: `ui-crd__title`, children: e }),
          u(t) && (0, a.jsx)(`p`, { className: `ui-crd__desc`, children: t }),
          s,
        ],
      }),
      u(r) && (0, a.jsx)(`div`, { className: `ui-crd__action`, children: r }),
    ],
  });
}
function c({ className: e, ...t }) {
  return (0, a.jsx)(`div`, {
    className: [`ui-crd__body`, e].filter(Boolean).join(` `),
    ...t,
  });
}
function l({ className: e, ...t }) {
  return (0, a.jsx)(`div`, {
    className: [`ui-crd__foot`, e].filter(Boolean).join(` `),
    ...t,
  });
}
var u = `/* CSS extracted to .css */`,
  d = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  f = (e) => {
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
function p({ id: e, busy: t, color: n }) {
  return (0, a.jsx)(`span`, {
    className: `crd-demo-mark`,
    "data-busy": t || void 0,
    style: n ? { "--crd-demo-mark": n } : void 0,
    "aria-hidden": !0,
    children: f(e).map((e, t) =>
      (0, a.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${d[t]}ms` } },
        t,
      ),
    ),
  });
}
var m = [
    { id: `draft`, title: `Draft only`, text: `You send every reply` },
    { id: `send`, title: `Send for me`, text: `Asks before refunds` },
  ],
  h = [
    { label: `Tickets`, value: `142` },
    { label: `Resolved`, value: `96%` },
    { label: `Spent today`, value: `$4.20` },
  ];
function g() {
  let [e, t] = (0, i.useState)(`draft`);
  return (0, a.jsxs)(`div`, {
    className: `crd-demo crd-demo--classic`,
    children: [
      (0, a.jsxs)(o, {
        as: `section`,
        "aria-label": `Support triage`,
        children: [
          (0, a.jsx)(s, {
            icon: (0, a.jsx)(`span`, {
              className: `crd-demo__tile`,
              children: (0, a.jsx)(p, { id: `support-triage`, busy: !0 }),
            }),
            title: `Support triage`,
            description: `Sorts new tickets and drafts the first reply`,
            action: (0, a.jsx)(`button`, {
              type: `button`,
              className: `crd-demo__more`,
              "aria-label": `More for Support triage`,
              children: (0, a.jsx)(n, { icon: r, size: 16, strokeWidth: 1.5 }),
            }),
          }),
          (0, a.jsx)(c, {
            children: (0, a.jsx)(`dl`, {
              className: `crd-demo__stats`,
              children: h.map((e) =>
                (0, a.jsxs)(
                  `div`,
                  {
                    children: [
                      (0, a.jsx)(`dt`, { children: e.label }),
                      (0, a.jsx)(`dd`, { children: e.value }),
                    ],
                  },
                  e.label,
                ),
              ),
            }),
          }),
          (0, a.jsxs)(l, {
            children: [
              (0, a.jsx)(`span`, {
                className: `crd-demo__state`,
                children: `Running · started 2 min ago`,
              }),
              (0, a.jsx)(`button`, {
                type: `button`,
                className: `crd-demo__btn`,
                children: `Open`,
              }),
            ],
          }),
        ],
      }),
      (0, a.jsx)(`div`, {
        className: `crd-demo__label`,
        id: `crd-demo-mode`,
        children: `Replies`,
      }),
      (0, a.jsx)(`ul`, {
        className: `crd-demo__modes`,
        "aria-labelledby": `crd-demo-mode`,
        children: m.map((n) =>
          (0, a.jsx)(
            o,
            {
              as: `li`,
              interactive: !0,
              selected: e === n.id,
              children: (0, a.jsx)(s, {
                titleAs: `p`,
                title: (0, a.jsx)(`button`, {
                  type: `button`,
                  "aria-pressed": e === n.id,
                  onClick: () => t(n.id),
                  children: n.title,
                }),
                description: n.text,
              }),
            },
            n.id,
          ),
        ),
      }),
    ],
  });
}
export { g as default };

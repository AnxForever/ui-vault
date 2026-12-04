import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t();
function i({
  name: e,
  src: t,
  size: i = 32,
  shape: a,
  status: l,
  kind: u = `person`,
  seed: d,
  color: f,
  working: p,
  className: m,
  style: g,
  ...b
}) {
  let [x, S] = (0, n.useState)(null),
    [C, w] = (0, n.useState)(null),
    T = u === `agent`,
    E = o.includes(i) ? i : 32,
    D = a === `circle` || a === `square` ? a : T ? `square` : `circle`,
    O = (d ?? e ?? ``).trim(),
    k = !!t && x !== t,
    A = k && C === t,
    j = e?.trim(),
    M = b[`aria-label`] ?? (j ? (l && s[l] ? `${j}, ${s[l]}` : j) : void 0);
  return (0, r.jsxs)(r.Fragment, {
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-avatar`,
        precedence: `default`,
        children: y,
      }),
      (0, r.jsxs)(`span`, {
        className: [`ui-avt`, m].filter(Boolean).join(` `),
        "data-size": E,
        "data-shape": D,
        "data-kind": T ? `agent` : `person`,
        "data-hue": T || !O ? void 0 : c(O),
        "data-ready": A ? `` : void 0,
        "data-working": T && p ? `` : void 0,
        role: M ? `img` : void 0,
        "aria-label": M,
        "aria-hidden": !M || void 0,
        style: T && f ? { "--ui-avt-mark": f, ...g } : g,
        ...b,
        children: [
          (0, r.jsxs)(`span`, {
            className: `ui-avt__face`,
            children: [
              T
                ? (0, r.jsx)(v, { cells: _(O || `agent`) })
                : (0, r.jsx)(h, { name: e ?? `` }),
              k &&
                (0, r.jsx)(`img`, {
                  className: `ui-avt__img`,
                  src: t,
                  alt: ``,
                  loading: `lazy`,
                  decoding: `async`,
                  draggable: !1,
                  onLoad: () => w(t),
                  onError: () => S(t),
                  ref: (e) => {
                    e?.complete && e.naturalWidth > 0 && w(t);
                  },
                }),
            ],
          }),
          l &&
            s[l] &&
            (0, r.jsx)(`span`, {
              className: `ui-avt__status`,
              "data-status": l,
              "aria-hidden": `true`,
            }),
        ],
      }),
    ],
  });
}
function a({
  max: e = 4,
  size: t = 32,
  total: a,
  className: s,
  children: c,
  ...l
}) {
  let u = n.Children.toArray(c).filter(n.isValidElement),
    d = o.includes(t) ? t : 32,
    f = Math.max(1, Math.floor(Number.isFinite(e) ? e : 4)),
    p = Math.max(u.length, Math.floor(Number.isFinite(a) ? a : 0)),
    m = u.slice(0, f),
    h = p - m.length,
    g =
      m[m.length - 1]?.props.shape ??
      (m[m.length - 1]?.props.kind === `agent` ? `square` : `circle`);
  return (0, r.jsxs)(r.Fragment, {
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-avatar`,
        precedence: `default`,
        children: y,
      }),
      (0, r.jsxs)(`div`, {
        role: `group`,
        className: [`ui-avt__group`, s].filter(Boolean).join(` `),
        "data-size": d,
        ...l,
        children: [
          m.map((e) =>
            e.type === i ? (0, n.cloneElement)(e, { size: d }) : e,
          ),
          h > 0 &&
            (0, r.jsx)(`span`, {
              className: `ui-avt__more`,
              "data-shape": g,
              role: `img`,
              "aria-label": `${new Intl.NumberFormat().format(h)} more`,
              children: h > 99 ? `99+` : `+${h}`,
            }),
        ],
      }),
    ],
  });
}
var o = [20, 24, 32, 40],
  s = { online: `online`, away: `away`, busy: `busy` },
  c = (e) => {
    let t = 7;
    for (let n of e) t = (t * 31 + n.codePointAt(0)) >>> 0;
    return String(t % 8);
  },
  l,
  u = (e) => {
    if (l === void 0) {
      let e = Intl.Segmenter;
      l = e ? new e(void 0, { granularity: `grapheme` }) : null;
    }
    return l ? Array.from(l.segment(e), (e) => e.segment) : Array.from(e);
  },
  d = /[\p{L}\p{N}]/u,
  f = /\p{Extended_Pictographic}|\p{Regional_Indicator}/u,
  p = /^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;
function m(e) {
  let t = e.trim().split(/\s+/).filter(Boolean);
  if (!t.length) return ``;
  let n = u(t[0])[0];
  if (n && f.test(n) && !d.test(n)) return n;
  let r = t
    .filter((e, t, n) => !(t > 0 && t === n.length - 1 && p.test(e)))
    .map((e) => u(e).find((e) => d.test(e)))
    .filter((e) => !!e);
  return r.length
    ? (r.length > 1 ? r[0] + r[r.length - 1] : r[0]).toLocaleUpperCase()
    : (n ?? ``);
}
function h({ name: e }) {
  let t = m(e);
  return (0, r.jsx)(`span`, {
    className: `ui-avt__initials`,
    dir: `auto`,
    "aria-hidden": `true`,
    children:
      t ||
      (0, r.jsxs)(`svg`, {
        className: `ui-avt__anon`,
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: 1.8,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        children: [
          (0, r.jsx)(`path`, {
            d: `M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21`,
          }),
          (0, r.jsx)(`circle`, { cx: `12`, cy: `7`, r: `4` }),
        ],
      }),
  });
}
var g = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  _ = (e) => {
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
function v({ cells: e }) {
  return (0, r.jsx)(`span`, {
    className: `ui-avt__mark`,
    "aria-hidden": `true`,
    children: e.map((e, t) =>
      (0, r.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${g[t]}ms` } },
        t,
      ),
    ),
  });
}
var y = `/* CSS extracted to .css */`,
  b = [
    {
      name: `Mara Lindqvist`,
      src: `/avatars/mara.jpg`,
      status: `online`,
      meta: `Design lead`,
    },
    {
      name: `Jonas Weber`,
      src: `/avatars/jonas.jpg`,
      status: `away`,
      meta: `Reviewing PR #482`,
    },
    { name: `Priya Raman`, status: `busy`, meta: `In a call until 15:30` },
    { name: `Christopher Montgomery III`, meta: `Joined yesterday` },
  ];
function x() {
  return (0, r.jsx)(`div`, {
    className: `avt-demo avt-demo--classic`,
    children: (0, r.jsxs)(`div`, {
      className: `avt-demo__card`,
      children: [
        (0, r.jsxs)(`div`, {
          className: `avt-demo__head`,
          children: [
            (0, r.jsx)(`span`, {
              className: `avt-demo__title`,
              children: `Release 4.2`,
            }),
            (0, r.jsxs)(a, {
              size: 24,
              max: 4,
              total: 9,
              "aria-label": `9 people on this release`,
              children: [
                (0, r.jsx)(i, {
                  name: `Mara Lindqvist`,
                  src: `/avatars/mara.jpg`,
                }),
                (0, r.jsx)(i, {
                  name: `Triage agent`,
                  kind: `agent`,
                  seed: `triage`,
                }),
                (0, r.jsx)(i, {
                  name: `Jonas Weber`,
                  src: `/avatars/jonas.jpg`,
                }),
                (0, r.jsx)(i, { name: `Priya Raman` }),
                (0, r.jsx)(i, {
                  name: `Sofia Costa`,
                  src: `/avatars/sofia.jpg`,
                }),
              ],
            }),
          ],
        }),
        (0, r.jsxs)(`ul`, {
          className: `avt-demo__list`,
          children: [
            b.map((e) =>
              (0, r.jsxs)(
                `li`,
                {
                  className: `avt-demo__row`,
                  children: [
                    (0, r.jsx)(i, {
                      name: e.name,
                      src: `src` in e ? e.src : void 0,
                      status: `status` in e ? e.status : void 0,
                      "aria-hidden": !0,
                    }),
                    (0, r.jsxs)(`span`, {
                      className: `avt-demo__text`,
                      children: [
                        (0, r.jsx)(`span`, {
                          className: `avt-demo__name`,
                          children: e.name,
                        }),
                        (0, r.jsx)(`span`, {
                          className: `avt-demo__meta`,
                          children: e.meta,
                        }),
                      ],
                    }),
                  ],
                },
                e.name,
              ),
            ),
            (0, r.jsxs)(`li`, {
              className: `avt-demo__row`,
              children: [
                (0, r.jsx)(i, {
                  name: `Triage agent`,
                  kind: `agent`,
                  seed: `triage`,
                  working: !0,
                  "aria-hidden": !0,
                }),
                (0, r.jsxs)(`span`, {
                  className: `avt-demo__text`,
                  children: [
                    (0, r.jsx)(`span`, {
                      className: `avt-demo__name`,
                      children: `Triage agent`,
                    }),
                    (0, r.jsx)(`span`, {
                      className: `avt-demo__meta`,
                      children: `Writing the summary for 14 tickets`,
                    }),
                  ],
                }),
              ],
            }),
            (0, r.jsxs)(`li`, {
              className: `avt-demo__row`,
              children: [
                (0, r.jsx)(i, {
                  name: `Northwind`,
                  shape: `square`,
                  "aria-hidden": !0,
                }),
                (0, r.jsxs)(`span`, {
                  className: `avt-demo__text`,
                  children: [
                    (0, r.jsx)(`span`, {
                      className: `avt-demo__name`,
                      children: `Northwind`,
                    }),
                    (0, r.jsx)(`span`, {
                      className: `avt-demo__meta`,
                      children: `Workspace · 24 members`,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
export { x as default };

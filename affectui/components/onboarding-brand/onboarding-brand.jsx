import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { t as n } from "./HugeiconsIcon-C2cDExRS.js";
import { t as r } from "./Add01Icon-CdIdvCVr.js";
import { t as i } from "./ArrowLeft02Icon-DeqCY5wv.js";
import { n as a, r as o, t as s } from "./SidebarLeftIcon-Dl5YDMnT.js";
import { t as c } from "./Logout03Icon-7GUJ7inE.js";
import { t as l } from "./Message01Icon-FiGHuXZQ.js";
var u = [
    [
      `path`,
      {
        d: `M18.5 12L4.99997 12`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.5`,
        key: `0`,
      },
    ],
    [
      `path`,
      {
        d: `M13 18C13 18 19 13.5811 19 12C19 10.4188 13 6 13 6`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.5`,
        key: `1`,
      },
    ],
  ],
  d = e(),
  f = t(),
  p = (e) =>
    e
      .trim()
      .toLowerCase()
      .replace(/^[a-z]+:\/\//, ``)
      .replace(/^www\./, ``)
      .replace(/[/?#].*$/, ``)
      .replace(/\.$/, ``),
  m = (e) => /^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(e),
  h = (e) =>
    (e?.split(`.`)[0] ?? ``)
      .split(/[-_]+/)
      .filter(Boolean)
      .map((e) => e[0].toUpperCase() + e.slice(1))
      .join(` `),
  g = ({ icon: e, size: t = 16, stroke: r = 1.6 }) =>
    (0, f.jsx)(n, { icon: e, size: t, strokeWidth: r, "aria-hidden": !0 });
function _({ name: e, size: t = 14 }) {
  return (0, f.jsx)(`span`, {
    className: `ui-obw-mono`,
    style: { width: t, height: t, fontSize: t * 0.62 },
    "aria-hidden": !0,
    children: e.slice(0, 1).toUpperCase(),
  });
}
function v({
  defaultDomains: e = [],
  autoType: t,
  onContinue: n,
  onBack: i,
  onLogout: a,
  email: o = `alex@northwind.com`,
  product: s = `Lumen`,
  logo: c,
  autoFocus: l,
  layout: _,
  step: v = 1,
  steps: S = 4,
  className: C,
}) {
  let [w, T] = (0, d.useState)(e.map(p).filter(m)),
    [E, D] = (0, d.useState)(``),
    [O, k] = (0, d.useState)(!1),
    A = (0, d.useRef)(!1),
    j = (0, d.useRef)(null),
    N = (0, d.useId)();
  (0, d.useEffect)(() => {
    if (!t || w.length) return;
    if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
      T([p(t)]);
      return;
    }
    let e = 0,
      n = window.setTimeout(function r() {
        A.current ||
          (e++,
          D(t.slice(0, e)),
          (n =
            e < t.length
              ? window.setTimeout(r, 70 + Math.random() * 60)
              : window.setTimeout(() => {
                  A.current || (T((e) => (e.length ? e : [p(t)])), D(``));
                }, 700)));
      }, 900);
    return () => window.clearTimeout(n);
  }, [t]);
  let P = p(E),
    F = h(w[0] ?? (m(P) ? P : void 0)),
    I = () =>
      P
        ? m(P)
          ? (T((e) => (e.includes(P) ? e : [...e, P])), D(``), k(!1), !0)
          : (k(!0), !1)
        : !0,
    L = (e) => {
      (T((t) => t.filter((t) => t !== e)), j.current?.focus());
    },
    R = (e) => {
      if ((e.preventDefault(), !I())) return;
      let t = P && m(P) && !w.includes(P) ? [...w, P] : w;
      t.length && n?.(t);
    },
    z = (e) => {
      if (((A.current = !0), e.key === `Enter` && E.trim())) {
        (e.preventDefault(), I());
        return;
      }
      (e.key === `Backspace` && !E && w.length && T((e) => e.slice(0, -1)),
        (e.key === `,` || e.key === ` `) && E && (e.preventDefault(), I()));
    },
    B = w.length > 0 || m(P);
  return (0, f.jsxs)(y, {
    className: C,
    email: o,
    product: s,
    logo: c,
    autoFocus: l,
    layout: _,
    onBack: i,
    onLogout: a,
    preview: (0, f.jsx)(M, {
      brand: F,
      domains: w,
      pending: m(P) ? P : void 0,
      focus: `table`,
    }),
    children: [
      (0, f.jsx)(b, { step: v, steps: S }),
      (0, f.jsx)(`h1`, {
        className: `ui-obw-title`,
        children: `What's your company's website?`,
      }),
      (0, f.jsx)(`p`, {
        className: `ui-obw-sub`,
        children: `Your assistant learns from it. Add your docs or help center, too.`,
      }),
      (0, f.jsx)(`form`, {
        className: `ui-obw-form`,
        onSubmit: R,
        noValidate: !0,
        children: (0, f.jsxs)(x, {
          chips: w,
          onRemove: L,
          brand: F,
          hint: (0, f.jsx)(`p`, {
            id: N,
            className: `ui-obw-hint`,
            "data-error": O || void 0,
            "aria-live": `polite`,
            children: O
              ? `That doesn't look like a domain – try northwind.com`
              : `\xA0`,
          }),
          children: [
            (0, f.jsx)(`input`, {
              ref: j,
              className: `ui-obw-input`,
              value: E,
              onChange: (e) => {
                ((A.current = !0), D(e.target.value), k(!1));
              },
              onKeyDown: z,
              placeholder: w.length ? `Add another domain` : `northwind.com`,
              "aria-label": `Website or docs domain`,
              "aria-invalid": O || void 0,
              "aria-describedby": N,
              inputMode: `url`,
              autoComplete: `url`,
              autoCapitalize: `off`,
              spellCheck: !1,
            }),
            (0, f.jsx)(`button`, {
              type: `button`,
              className: `ui-obw-btn`,
              "aria-label": `Add domain`,
              title: `Add domain`,
              onClick: () => I(),
              disabled: !E.trim(),
              children: (0, f.jsx)(g, { icon: r, size: 14 }),
            }),
            (0, f.jsx)(`button`, {
              type: `submit`,
              className: `ui-obw-btn ui-obw-btn--go`,
              "aria-label": `Continue`,
              title: `Continue`,
              disabled: !B,
              children: (0, f.jsx)(g, { icon: u, size: 14 }),
            }),
          ],
        }),
      }),
    ],
  });
}
function y({
  children: e,
  preview: t,
  email: n,
  product: r,
  onBack: a,
  onLogout: o,
  logo: s,
  autoFocus: l,
  layout: u,
  className: p,
}) {
  let m = (0, d.useRef)(null);
  return (
    (0, d.useEffect)(() => {
      l &&
        m.current
          ?.querySelector(`[data-autofocus], input:not([disabled])`)
          ?.focus({ preventScroll: !0 });
    }, [l]),
    (0, f.jsxs)(`div`, {
      className: `ui-obw${p ? ` ${p}` : ``}`,
      "data-layout": u,
      children: [
        (0, f.jsx)(`style`, {
          href: `ui-screen-onboarding-website`,
          precedence: `default`,
          children: N,
        }),
        (0, f.jsxs)(`header`, {
          className: `ui-obw-top`,
          children: [
            (0, f.jsx)(`span`, {
              className: `ui-obw-logo`,
              "aria-label": r,
              role: `img`,
              children: s ?? (0, f.jsx)(S, {}),
            }),
            a &&
              (0, f.jsxs)(`button`, {
                type: `button`,
                className: `ui-obw-chip-btn`,
                onClick: a,
                children: [(0, f.jsx)(g, { icon: i, size: 14 }), `Back`],
              }),
            (0, f.jsxs)(`span`, {
              className: `ui-obw-account`,
              children: [`Logged in as `, (0, f.jsx)(`b`, { children: n })],
            }),
            (0, f.jsxs)(`button`, {
              type: `button`,
              className: `ui-obw-chip-btn`,
              onClick: o,
              children: [(0, f.jsx)(g, { icon: c, size: 14 }), `Log out`],
            }),
          ],
        }),
        (0, f.jsx)(`div`, {
          className: `ui-obw-preview`,
          "aria-hidden": !0,
          children: t,
        }),
        (0, f.jsx)(`main`, {
          className: `ui-obw-main`,
          children: (0, f.jsx)(`div`, {
            ref: m,
            className: `ui-obw-step`,
            children: e,
          }),
        }),
        (0, f.jsxs)(`footer`, {
          className: `ui-obw-foot`,
          children: [
            (0, f.jsxs)(`span`, { children: [`© 2026 `, r] }),
            (0, f.jsx)(`a`, { href: `#terms`, children: `Terms` }),
            (0, f.jsx)(`a`, { href: `#privacy`, children: `Privacy` }),
          ],
        }),
      ],
    })
  );
}
function b({ step: e, steps: t }) {
  return (0, f.jsx)(`div`, {
    className: `ui-obw-steps`,
    role: `img`,
    "aria-label": `Step ${e} of ${t}`,
    children: Array.from({ length: t }, (t, n) =>
      (0, f.jsx)(`i`, { "data-on": n < e || void 0 }, n),
    ),
  });
}
function x({
  chips: e,
  onRemove: t,
  brand: n,
  hint: r,
  mark: i = !0,
  label: a = `Added domains`,
  children: s,
}) {
  let c = (0, d.useRef)(null),
    l = (0, d.useRef)(new Map());
  return (
    (0, d.useLayoutEffect)(() => {
      let e = c.current;
      if (!e) return;
      let t = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        n = new Map();
      for (let r of Array.from(e.children)) {
        let e = r.dataset.chip,
          i = r.getBoundingClientRect().left;
        n.set(e, i);
        let a = l.current.get(e);
        a === void 0 ||
          t ||
          a === i ||
          r.animate(
            [
              { transform: `translateX(${a - i}px)` },
              { transform: `translateX(0)` },
            ],
            { duration: 420, easing: `cubic-bezier(0.23, 1, 0.32, 1)` },
          );
      }
      l.current = n;
    }, [e]),
    (0, f.jsxs)(`div`, {
      className: `ui-obw-field`,
      children: [
        (0, f.jsxs)(`div`, {
          className: `ui-obw-boxwrap`,
          children: [
            (0, f.jsx)(`span`, { className: `ui-obw-glow`, "aria-hidden": !0 }),
            (0, f.jsx)(`div`, { className: `ui-obw-box`, children: s }),
          ],
        }),
        (0, f.jsx)(`ul`, {
          ref: c,
          className: `ui-obw-chips`,
          "aria-label": a,
          children: e.map((e, r) =>
            (0, f.jsxs)(
              `li`,
              {
                "data-chip": e,
                className: `ui-obw-chip`,
                children: [
                  i && (0, f.jsx)(_, { name: (r === 0 && n) || e }),
                  (0, f.jsx)(`span`, {
                    className: `ui-obw-chip__text`,
                    title: e,
                    children: e,
                  }),
                  (0, f.jsx)(`button`, {
                    type: `button`,
                    className: `ui-obw-chip__x`,
                    "aria-label": `Remove ${e}`,
                    onClick: () => t(e),
                    children: (0, f.jsx)(g, { icon: o, size: 12, stroke: 2 }),
                  }),
                ],
              },
              e,
            ),
          ),
        }),
        r,
      ],
    })
  );
}
function S({ size: e = 20 }) {
  return (0, f.jsx)(`svg`, {
    width: e,
    height: e,
    viewBox: `0 0 107 107`,
    fill: `currentColor`,
    "aria-hidden": !0,
    children: (0, f.jsx)(`path`, {
      d: `M106.447 67.3367C106.447 69.7104 104.523 71.6348 102.149 71.6348H75.928C73.5542 71.6348 71.6299 73.5591 71.6299 75.9329V102.16C71.6299 104.534 69.7056 106.458 67.3318 106.458H35.8198C35.8185 106.458 35.8174 106.459 35.8174 106.46C35.8174 106.462 35.8163 106.463 35.8149 106.463H4.29811C1.92433 106.463 0 104.539 0 102.165V39.1262C0 36.7525 1.92433 34.8281 4.29811 34.8281H30.5193C32.8931 34.8281 34.8174 32.9038 34.8174 30.53V4.29812C34.8174 1.92433 36.7417 0 39.1155 0H102.149C104.523 0 106.447 1.92433 106.447 4.29811V67.3367ZM35.8174 66.3425C35.8174 68.7163 37.7417 70.6406 40.1155 70.6406H66.3318C68.7056 70.6406 70.6299 68.7163 70.6299 66.3425V40.1155C70.6299 37.7417 68.7056 35.8174 66.3318 35.8174H40.1155C37.7417 35.8174 35.8174 37.7417 35.8174 40.1155V66.3425Z`,
    }),
  });
}
var C = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  w = (e) => {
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
function T({ id: e = `agent`, color: t, busy: n, full: r }) {
  let i = r ? [1, 1, 1, 1, 1, 1, 1, 1, 1] : w(e);
  return (0, f.jsx)(`span`, {
    className: `ui-obw-agent-mark`,
    "data-busy": n || void 0,
    "data-full": r || void 0,
    style: t ? { "--obw-mark": t } : void 0,
    "aria-hidden": !0,
    children: i.map((e, t) =>
      (0, f.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${C[t]}ms` } },
        t,
      ),
    ),
  });
}
var E = [
    [56, 48],
    [40, 56],
    [60, 52],
    [36, 44],
    [64, 50, 40],
    [52, 44],
    [60, 36, 48],
  ],
  D = [
    0.32, 0.4, 0.36, 0.48, 0.44, 0.56, 0.5, 0.42, 0.6, 0.66, 0.58, 0.7, 0.64,
    0.52, 0.6, 0.72, 0.78, 0.7, 0.62, 0.74, 0.82, 0.76, 0.68, 0.8, 0.86, 0.78,
    0.9, 0.84,
  ],
  O = (e, t) =>
    ({
      friendly: `Hey! I'm ${e} – what can I help you with today?`,
      neutral: `Hi, I'm ${e} – ask me anything about our products, plans or your account.`,
      formal: `Good day. I am ${e}. How may I assist you?`,
    })[t],
  k = {
    friendly: {
      short: `Sure thing – any time!`,
      balanced: `Sure thing! You can switch any time – we'll prorate the difference for you.`,
      detailed: `Sure thing! You can switch any time under Settings → Plan. We'll prorate the difference, so you only pay for the days you spent on each plan.`,
    },
    neutral: {
      short: `Yes, at any time.`,
      balanced: `Yes. You can change your plan at any time; the difference is prorated.`,
      detailed: `Yes. You can change your plan at any time under Settings → Plan. The difference is prorated, so you pay only for the days on each plan.`,
    },
    formal: {
      short: `Certainly, at any time.`,
      balanced: `Certainly. Your plan may be changed at any time, and the difference will be prorated accordingly.`,
      detailed: `Certainly. Your plan may be changed at any time under Settings → Plan. The difference will be prorated, so that you are charged only for the days on each plan.`,
    },
  },
  A = [`Overview`, `Conversations`, `Knowledge`, `Settings`],
  j = null;
function M({
  brand: e,
  aliases: t = [],
  domains: n = [],
  pending: r,
  tone: i = `neutral`,
  length: o = `balanced`,
  agentName: c,
  handoverTo: u,
  live: p,
  focus: m = `top`,
}) {
  let h = (0, d.useRef)(null),
    [v, y] = (0, d.useState)(!1);
  (0, d.useEffect)(() => {
    y(!0);
    let e = window.setTimeout(() => y(!1), 900);
    return () => window.clearTimeout(e);
  }, [i, o]);
  let b = (0, d.useRef)(null),
    x = c?.trim() || `${e} Assistant`,
    S = [
      ...n.map((e) => ({ d: e, faint: !1 })),
      ...(r && !n.includes(r) ? [{ d: r, faint: !0 }] : []),
    ];
  return (
    (0, d.useLayoutEffect)(() => {
      let e = h.current,
        t = e?.parentElement;
      if (!e || !t) return;
      let n = e.querySelector(`[data-focus="${m}"]`),
        r = 0;
      for (let t = n; t && t !== e; t = t.offsetParent) r += t.offsetTop;
      let i = Math.max(0, e.offsetHeight - (t.clientHeight - 24)),
        a = m === `top` || !n ? 0 : Math.max(0, Math.min(r - 96, i)),
        o = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        s = b.current ?? j ?? 0,
        c = () => {
          ((b.current = a), (j = a));
        };
      if (
        ((e.style.transition = `none`),
        (e.style.transform = `translateY(${-(o ? a : s)}px)`),
        o || s === a)
      )
        return c();
      let l = window.setTimeout(
        () => {
          ((e.style.transition = ``),
            (e.style.transform = `translateY(${-a}px)`),
            c());
        },
        s === 0 && a > 0 ? 700 : 120,
      );
      return () => window.clearTimeout(l);
    }, [m]),
    (0, f.jsxs)(`div`, {
      ref: h,
      className: `ui-obw-win`,
      "data-live": p || void 0,
      children: [
        (0, f.jsxs)(`aside`, {
          className: `ui-obw-side`,
          children: [
            (0, f.jsxs)(
              `div`,
              {
                className: `ui-obw-ws`,
                "data-on": e ? `` : void 0,
                children: [
                  e
                    ? (0, f.jsx)(_, { name: e, size: 16 })
                    : (0, f.jsx)(`span`, {
                        className: `ui-obw-sk ui-obw-sk--sq`,
                        style: { width: 16, height: 16, borderRadius: 4 },
                      }),
                  e
                    ? (0, f.jsx)(`span`, {
                        className: `ui-obw-ws__name`,
                        children: e,
                      })
                    : (0, f.jsx)(`span`, {
                        className: `ui-obw-sk`,
                        style: { width: 64 },
                      }),
                  (0, f.jsx)(`span`, { className: `ui-obw-ws__dot` }),
                ],
              },
              e || `empty`,
            ),
            E.map((e, t) =>
              (0, f.jsxs)(
                `div`,
                {
                  className: `ui-obw-nav`,
                  children: [
                    (0, f.jsx)(`span`, {
                      className: `ui-obw-sk`,
                      style: { width: 30, height: 6 },
                    }),
                    e.map((e, t) =>
                      (0, f.jsxs)(
                        `span`,
                        {
                          className: `ui-obw-nav__row`,
                          children: [
                            (0, f.jsx)(`span`, {
                              className: `ui-obw-sk ui-obw-sk--sq`,
                            }),
                            (0, f.jsx)(`span`, {
                              className: `ui-obw-sk`,
                              style: { width: e + 20 },
                            }),
                          ],
                        },
                        t,
                      ),
                    ),
                  ],
                },
                t,
              ),
            ),
          ],
        }),
        (0, f.jsxs)(`section`, {
          className: `ui-obw-body`,
          children: [
            (0, f.jsxs)(`div`, {
              className: `ui-obw-bar`,
              children: [
                (0, f.jsx)(g, { icon: s, size: 14 }),
                e
                  ? (0, f.jsx)(`span`, {
                      className: `ui-obw-text ui-obw-bar__title`,
                      children: `Overview`,
                    })
                  : (0, f.jsx)(`span`, {
                      className: `ui-obw-sk`,
                      style: { width: 88 },
                    }),
                (0, f.jsxs)(`span`, {
                  className: `ui-obw-bar__tools`,
                  children: [
                    (0, f.jsx)(`span`, {
                      className: `ui-obw-tool`,
                      children: (0, f.jsx)(g, { icon: l, size: 14 }),
                    }),
                    (0, f.jsx)(`span`, {
                      className: `ui-obw-tool`,
                      children: (0, f.jsx)(g, { icon: a, size: 14 }),
                    }),
                  ],
                }),
              ],
            }),
            (0, f.jsx)(`div`, {
              className: `ui-obw-tabs`,
              children: [96, 72, 112, 88].map((e, t) =>
                (0, f.jsxs)(
                  `span`,
                  {
                    className: `ui-obw-tab`,
                    "data-on": p && t === 0 ? `` : void 0,
                    children: [
                      (0, f.jsx)(`span`, {
                        className: `ui-obw-sk ui-obw-sk--sq`,
                      }),
                      p
                        ? (0, f.jsx)(`span`, {
                            className: `ui-obw-text ui-obw-tab__label`,
                            children: A[t],
                          })
                        : (0, f.jsx)(`span`, {
                            className: `ui-obw-sk`,
                            style: { width: e },
                          }),
                    ],
                  },
                  t,
                ),
              ),
            }),
            (0, f.jsxs)(`div`, {
              className: `ui-obw-content`,
              children: [
                (0, f.jsx)(`div`, {
                  className: `ui-obw-kpis`,
                  "data-focus": `top`,
                  children: [64, 52, 72].map((e, t) => {
                    let r = p
                      ? [
                          [
                            `Knowledge`,
                            `${n.length} ${n.length === 1 ? `source` : `sources`}`,
                          ],
                          [`Conversations`, `0`],
                          [`Status`, `Live`],
                        ][t]
                      : null;
                    return (0, f.jsxs)(
                      `div`,
                      {
                        className: `ui-obw-card ui-obw-kpi`,
                        children: [
                          r
                            ? (0, f.jsx)(`span`, {
                                className: `ui-obw-kpi__label`,
                                style: { animationDelay: `${t * 90}ms` },
                                children: r[0],
                              })
                            : (0, f.jsx)(`span`, {
                                className: `ui-obw-sk`,
                                style: { width: e },
                              }),
                          r
                            ? (0, f.jsxs)(`span`, {
                                className: `ui-obw-kpi__value`,
                                style: { animationDelay: `${120 + t * 90}ms` },
                                children: [
                                  t === 2 &&
                                    (0, f.jsx)(`i`, {
                                      className: `ui-obw-live-dot`,
                                    }),
                                  r[1],
                                ],
                              })
                            : (0, f.jsx)(`span`, {
                                className: `ui-obw-sk`,
                                style: {
                                  width: 44,
                                  height: 16,
                                  borderRadius: 5,
                                },
                              }),
                        ],
                      },
                      t,
                    );
                  }),
                }),
                (0, f.jsxs)(`div`, {
                  className: `ui-obw-section`,
                  "data-focus": `agent`,
                  children: [
                    (0, f.jsxs)(`div`, {
                      className: `ui-obw-head`,
                      children: [
                        e
                          ? (0, f.jsx)(`span`, {
                              className: `ui-obw-text ui-obw-head__title`,
                              children: `Your assistant`,
                            })
                          : (0, f.jsx)(`span`, {
                              className: `ui-obw-sk`,
                              style: { width: 68, height: 12 },
                            }),
                        (0, f.jsx)(`span`, {
                          className: `ui-obw-sk`,
                          style: { width: 248 },
                        }),
                      ],
                    }),
                    (0, f.jsxs)(`div`, {
                      className: `ui-obw-card ui-obw-agent`,
                      children: [
                        (0, f.jsxs)(`div`, {
                          className: `ui-obw-agent__who`,
                          children: [
                            (0, f.jsx)(T, { id: e || `assistant` }),
                            e
                              ? (0, f.jsx)(`span`, {
                                  className: `ui-obw-text`,
                                  children: x,
                                })
                              : (0, f.jsx)(`span`, {
                                  className: `ui-obw-sk`,
                                  style: { width: 120 },
                                }),
                            p
                              ? (0, f.jsxs)(
                                  `span`,
                                  {
                                    className: `ui-obw-tag ui-obw-tag--green`,
                                    children: [
                                      (0, f.jsx)(`i`, {
                                        className: `ui-obw-tag__dot`,
                                      }),
                                      `Live`,
                                    ],
                                  },
                                  `live`,
                                )
                              : (0, f.jsx)(
                                  `span`,
                                  {
                                    className: `ui-obw-tag`,
                                    children: `Draft`,
                                  },
                                  `draft`,
                                ),
                          ],
                        }),
                        (0, f.jsx)(`div`, {
                          className: `ui-obw-bubble`,
                          children: e
                            ? (0, f.jsx)(
                                `span`,
                                {
                                  className: `ui-obw-say`,
                                  children: O(
                                    c?.trim() ? c.trim() : `the ${e} assistant`,
                                    i,
                                  ),
                                },
                                i,
                              )
                            : (0, f.jsxs)(f.Fragment, {
                                children: [
                                  (0, f.jsx)(`span`, {
                                    className: `ui-obw-sk`,
                                    style: { width: `80%` },
                                  }),
                                  (0, f.jsx)(`span`, {
                                    className: `ui-obw-sk`,
                                    style: { width: `52%` },
                                  }),
                                ],
                              }),
                        }),
                        (0, f.jsx)(`div`, {
                          className: `ui-obw-agent__aka`,
                          children: t.length
                            ? (0, f.jsxs)(f.Fragment, {
                                children: [
                                  (0, f.jsx)(`span`, {
                                    className: `ui-obw-agent__label`,
                                    children: `Also answers to`,
                                  }),
                                  t
                                    .slice(0, 3)
                                    .map((e) =>
                                      (0, f.jsx)(
                                        `span`,
                                        {
                                          className: `ui-obw-tag ui-obw-tag--blue`,
                                          title: e,
                                          children: e,
                                        },
                                        e,
                                      ),
                                    ),
                                  t.length > 3 &&
                                    (0, f.jsxs)(`span`, {
                                      className: `ui-obw-tag`,
                                      children: [`+`, t.length - 3],
                                    }),
                                ],
                              })
                            : (0, f.jsxs)(f.Fragment, {
                                children: [
                                  (0, f.jsx)(`span`, {
                                    className: `ui-obw-sk`,
                                    style: { width: 88 },
                                  }),
                                  (0, f.jsx)(`span`, {
                                    className: `ui-obw-sk`,
                                    style: {
                                      width: 56,
                                      height: 16,
                                      borderRadius: 5,
                                    },
                                  }),
                                ],
                              }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, f.jsxs)(`div`, {
                  className: `ui-obw-section`,
                  children: [
                    (0, f.jsxs)(`div`, {
                      className: `ui-obw-head`,
                      children: [
                        e
                          ? (0, f.jsx)(`span`, {
                              className: `ui-obw-text ui-obw-head__title`,
                              children: `Conversations`,
                            })
                          : (0, f.jsx)(`span`, {
                              className: `ui-obw-sk`,
                              style: { width: 68, height: 12 },
                            }),
                        (0, f.jsx)(`span`, {
                          className: `ui-obw-sk`,
                          style: { width: 248 },
                        }),
                      ],
                    }),
                    (0, f.jsxs)(`div`, {
                      className: `ui-obw-card ui-obw-chart`,
                      children: [
                        (0, f.jsxs)(`span`, {
                          className: `ui-obw-chart__label`,
                          children: [
                            (0, f.jsx)(`span`, {
                              className: `ui-obw-sk ui-obw-sk--sq`,
                            }),
                            (0, f.jsx)(`span`, {
                              className: `ui-obw-sk`,
                              style: { width: 88 },
                            }),
                          ],
                        }),
                        (0, f.jsxs)(`div`, {
                          className: `ui-obw-chart__plot`,
                          children: [
                            (0, f.jsx)(`span`, {
                              className: `ui-obw-chart__axis`,
                              children: Array.from({ length: 5 }, (e, t) =>
                                (0, f.jsx)(
                                  `span`,
                                  {
                                    className: `ui-obw-sk`,
                                    style: { width: 26 },
                                  },
                                  t,
                                ),
                              ),
                            }),
                            (0, f.jsx)(`div`, {
                              className: `ui-obw-bars`,
                              children: D.map((e, t) =>
                                (0, f.jsx)(
                                  `i`,
                                  {
                                    style: {
                                      height: `${e * 100}%`,
                                      animationDelay: `${300 + t * 24}ms`,
                                    },
                                  },
                                  t,
                                ),
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, f.jsxs)(`div`, {
                  className: `ui-obw-section`,
                  "data-focus": `table`,
                  children: [
                    (0, f.jsxs)(`div`, {
                      className: `ui-obw-head`,
                      children: [
                        S.length
                          ? (0, f.jsx)(`span`, {
                              className: `ui-obw-text ui-obw-head__title`,
                              children: `Knowledge`,
                            })
                          : (0, f.jsx)(`span`, {
                              className: `ui-obw-sk`,
                              style: { width: 68, height: 12 },
                            }),
                        (0, f.jsx)(`span`, {
                          className: `ui-obw-sk`,
                          style: { width: 248 },
                        }),
                      ],
                    }),
                    (0, f.jsxs)(`div`, {
                      className: `ui-obw-card ui-obw-table`,
                      children: [
                        (0, f.jsxs)(`div`, {
                          className: `ui-obw-tr`,
                          "data-head": !0,
                          children: [
                            (0, f.jsx)(`span`, {
                              className: `ui-obw-td ui-obw-td--dot`,
                              children: (0, f.jsx)(`span`, {
                                className: `ui-obw-sk`,
                                style: { width: 12, height: 8 },
                              }),
                            }),
                            (0, f.jsx)(`span`, {
                              className: `ui-obw-td`,
                              children: (0, f.jsx)(`span`, {
                                className: `ui-obw-sk`,
                                style: { width: 56 },
                              }),
                            }),
                            (0, f.jsx)(`span`, {
                              className: `ui-obw-td`,
                              children: (0, f.jsx)(`span`, {
                                className: `ui-obw-sk`,
                                style: { width: 40 },
                              }),
                            }),
                            (0, f.jsx)(`span`, {
                              className: `ui-obw-td`,
                              children: (0, f.jsx)(`span`, {
                                className: `ui-obw-sk`,
                                style: { width: 72 },
                              }),
                            }),
                          ],
                        }),
                        Array.from(
                          { length: Math.max(6, S.length) },
                          (t, n) => {
                            let r = S[n];
                            return (0, f.jsxs)(
                              `div`,
                              {
                                className: `ui-obw-tr`,
                                "data-filled": r ? `` : void 0,
                                "data-faint": r?.faint || void 0,
                                children: [
                                  (0, f.jsx)(`span`, {
                                    className: `ui-obw-td ui-obw-td--dot`,
                                    children: (0, f.jsx)(`span`, {
                                      className: `ui-obw-sk`,
                                      style: { width: 12, height: 8 },
                                    }),
                                  }),
                                  (0, f.jsx)(`span`, {
                                    className: `ui-obw-td`,
                                    children: r
                                      ? (0, f.jsxs)(f.Fragment, {
                                          children: [
                                            (0, f.jsx)(_, {
                                              name: n === 0 && e ? e : r.d,
                                            }),
                                            (0, f.jsx)(`span`, {
                                              className: `ui-obw-text`,
                                              children: r.d,
                                            }),
                                          ],
                                        })
                                      : (0, f.jsxs)(f.Fragment, {
                                          children: [
                                            (0, f.jsx)(`span`, {
                                              className: `ui-obw-sk ui-obw-sk--sq`,
                                            }),
                                            (0, f.jsx)(`span`, {
                                              className: `ui-obw-sk`,
                                              style: { width: 104 },
                                            }),
                                          ],
                                        }),
                                  }),
                                  (0, f.jsx)(`span`, {
                                    className: `ui-obw-td`,
                                    children: r
                                      ? r.faint
                                        ? (0, f.jsx)(`span`, {
                                            className: `ui-obw-tag`,
                                            children: `Queued`,
                                          })
                                        : (0, f.jsxs)(`span`, {
                                            className: `ui-obw-tag ui-obw-tag--blue`,
                                            children: [
                                              (0, f.jsx)(`i`, {
                                                className: `ui-obw-tag__dot`,
                                              }),
                                              `Learning`,
                                            ],
                                          })
                                      : (0, f.jsxs)(f.Fragment, {
                                          children: [
                                            (0, f.jsx)(`span`, {
                                              className: `ui-obw-sk ui-obw-sk--sq`,
                                            }),
                                            (0, f.jsx)(`span`, {
                                              className: `ui-obw-sk`,
                                              style: { width: 52 },
                                            }),
                                          ],
                                        }),
                                  }),
                                  (0, f.jsxs)(`span`, {
                                    className: `ui-obw-td`,
                                    children: [
                                      (0, f.jsx)(`span`, {
                                        className: `ui-obw-sk ui-obw-sk--sq`,
                                      }),
                                      (0, f.jsx)(`span`, {
                                        className: `ui-obw-sk`,
                                        style: { width: 104 },
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              r ? (r.faint ? `pending` : r.d) : `sk${n}`,
                            );
                          },
                        ),
                      ],
                    }),
                  ],
                }),
                (0, f.jsxs)(`div`, {
                  className: `ui-obw-section`,
                  "data-focus": `chat`,
                  children: [
                    (0, f.jsxs)(`div`, {
                      className: `ui-obw-head`,
                      children: [
                        e
                          ? (0, f.jsx)(`span`, {
                              className: `ui-obw-text ui-obw-head__title`,
                              children: `Test chat`,
                            })
                          : (0, f.jsx)(`span`, {
                              className: `ui-obw-sk`,
                              style: { width: 68, height: 12 },
                            }),
                        (0, f.jsx)(`span`, {
                          className: `ui-obw-sk`,
                          style: { width: 248 },
                        }),
                      ],
                    }),
                    (0, f.jsxs)(`div`, {
                      className: `ui-obw-card ui-obw-chat`,
                      children: [
                        (0, f.jsxs)(`div`, {
                          className: `ui-obw-chat__msg`,
                          children: [
                            (0, f.jsx)(T, { full: !0 }),
                            (0, f.jsx)(`span`, {
                              className: `ui-obw-bubble ui-obw-bubble--q`,
                              children: `Can I change my plan mid-month?`,
                            }),
                          ],
                        }),
                        (0, f.jsxs)(`div`, {
                          className: `ui-obw-chat__msg`,
                          children: [
                            (0, f.jsx)(T, { id: e || `assistant`, busy: v }),
                            (0, f.jsxs)(`span`, {
                              className: `ui-obw-chat__reply`,
                              children: [
                                (0, f.jsx)(`span`, {
                                  className: `ui-obw-chat__name`,
                                  children: x,
                                }),
                                (0, f.jsx)(`span`, {
                                  className: `ui-obw-bubble`,
                                  children: (0, f.jsx)(
                                    `span`,
                                    {
                                      className: `ui-obw-say`,
                                      children: k[i][o],
                                    },
                                    i + o,
                                  ),
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, f.jsx)(`div`, {
                          className: `ui-obw-chat__hand`,
                          children: u
                            ? (0, f.jsxs)(
                                `span`,
                                {
                                  className: `ui-obw-say`,
                                  children: [
                                    `Not sure? It hands over to `,
                                    (0, f.jsx)(`span`, {
                                      className: `ui-obw-tag ui-obw-tag--blue`,
                                      children: u,
                                    }),
                                  ],
                                },
                                u,
                              )
                            : (0, f.jsx)(
                                `span`,
                                {
                                  className: `ui-obw-say`,
                                  children: `It answers everything itself`,
                                },
                                `none`,
                              ),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, f.jsx)(`div`, {
                  className: `ui-obw-pair`,
                  children: [0, 1].map((e) =>
                    (0, f.jsxs)(
                      `div`,
                      {
                        className: `ui-obw-card ui-obw-kpi`,
                        style: { height: 180 },
                        children: [
                          (0, f.jsx)(`span`, {
                            className: `ui-obw-sk`,
                            style: { width: 88 },
                          }),
                          (0, f.jsx)(`span`, {
                            className: `ui-obw-sk`,
                            style: { width: 160 },
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                }),
                (0, f.jsxs)(`div`, {
                  className: `ui-obw-section`,
                  children: [
                    (0, f.jsxs)(`div`, {
                      className: `ui-obw-head`,
                      children: [
                        (0, f.jsx)(`span`, {
                          className: `ui-obw-sk`,
                          style: { width: 68, height: 12 },
                        }),
                        (0, f.jsx)(`span`, {
                          className: `ui-obw-sk`,
                          style: { width: 200 },
                        }),
                      ],
                    }),
                    (0, f.jsx)(`div`, {
                      className: `ui-obw-card ui-obw-table`,
                      children: Array.from({ length: 6 }, (e, t) =>
                        (0, f.jsxs)(
                          `div`,
                          {
                            className: `ui-obw-tr`,
                            children: [
                              (0, f.jsx)(`span`, {
                                className: `ui-obw-td ui-obw-td--dot`,
                                children: (0, f.jsx)(`span`, {
                                  className: `ui-obw-sk`,
                                  style: { width: 12, height: 8 },
                                }),
                              }),
                              (0, f.jsxs)(`span`, {
                                className: `ui-obw-td`,
                                children: [
                                  (0, f.jsx)(`span`, {
                                    className: `ui-obw-sk ui-obw-sk--sq`,
                                  }),
                                  (0, f.jsx)(`span`, {
                                    className: `ui-obw-sk`,
                                    style: { width: 120 },
                                  }),
                                ],
                              }),
                              (0, f.jsx)(`span`, {
                                className: `ui-obw-td`,
                                children: (0, f.jsx)(`span`, {
                                  className: `ui-obw-sk`,
                                  style: { width: 48 },
                                }),
                              }),
                              (0, f.jsx)(`span`, {
                                className: `ui-obw-td`,
                                children: (0, f.jsx)(`span`, {
                                  className: `ui-obw-sk`,
                                  style: { width: 88 },
                                }),
                              }),
                            ],
                          },
                          t,
                        ),
                      ),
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
var N = `/* CSS extracted to .css */`;
export {
  v as a,
  h as c,
  y as i,
  u as l,
  x as n,
  M as o,
  g as r,
  b as s,
  T as t,
};

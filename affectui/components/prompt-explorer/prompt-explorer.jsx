import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { n } from "./DemoStage-CUJrsS8f.js";
import { g as r } from "./index-CkutvXn_.js";
import {
  O as i,
  Y as a,
  a as o,
  h as s,
  l as c,
  t as l,
  u,
  w as d,
} from "./component-C7vcCqI6.js";
import { n as ee } from "./SortingAZ01Icon-BDynvc_p.js";
import { t as f } from "./ArrowDown02Icon-BqWdwwK1.js";
import { t as p } from "./ArrowUp02Icon-DdXzxfyQ.js";
import { r as te } from "./SidebarLeftIcon-Dl5YDMnT.js";
import { t as m } from "./ChartIncreaseIcon-B22kqfv9.js";
import { t as h } from "./DashboardSquare01Icon-CG6hFTdg.js";
import { t as g } from "./FlashIcon-CKbXMAGT.js";
import { t as _ } from "./Globe02Icon-jOAiZzRC.js";
import { t as ne } from "./Search01Icon-uevAzKav.js";
import { t as v } from "./Target02Icon-B_T0iwXf.js";
var y = [
    [
      `path`,
      {
        d: `M21 21H10C6.70017 21 5.05025 21 4.02513 19.9749C3 18.9497 3 17.2998 3 14V3`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeWidth: `1.5`,
        key: `0`,
      },
    ],
    [
      `path`,
      {
        d: `M6.99707 5.99902C10.5286 5.999 17.9122 7.46328 17.6979 16.5654M15.4886 14.955L17.3721 16.8519C17.5656 17.0468 17.8798 17.0482 18.0751 16.8552L19.9971 14.955`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.5`,
        key: `1`,
      },
    ],
  ],
  b = e(),
  x = t(),
  re = [
    { label: `Overview`, icon: h },
    { label: `Answer Engine Insights`, icon: g },
    { label: `My Website`, icon: _ },
    { label: `Conversations`, icon: a },
    { label: `Actions`, icon: v },
  ],
  S = (e, t, n) => {
    let r = 0;
    for (let t of e) r = (r * 31 + t.charCodeAt(0)) >>> 0;
    let i = () => (r = (r * 1103515245 + 12345) >>> 0) / 2 ** 32,
      a = Math.max(1, t - n * 6);
    return Array.from({ length: 12 }, (e, n) =>
      Math.max(0, Math.round(a + ((t - a) * n) / 11 + (i() - 0.5) * t * 0.12)),
    );
  },
  C = (e, t, n) => ({
    id: e,
    text: e,
    volume: t,
    change: n,
    trend: S(e, t, n),
  }),
  ie = [
    C(`northwind ai visibility`, 549400, 76200),
    C(`northwind ai`, 35e3, -2700),
    C(`northwind against semrush`, 6400, 1500),
    C(`northwind pricing`, 18900, 2100),
    C(`northwind vs semrush`, 195e3, 2100),
    C(`northwind review`, 12300, 900),
    C(`northwind alternatives`, 9800, -400),
    C(`generative ai tools`, 135e3, 2100),
    C(`generative ai`, 97e3, 1800),
    C(`generative engine optimization`, 41200, 6900),
    C(`geo`, 133e3, -2100),
    C(`geo vs seo`, 28400, 3300),
    C(`aeo`, 12e4, 1400),
    C(`aeo tools`, 22700, 4100),
    C(`answer engine optimization`, 58600, 5200),
    C(`ai search visibility`, 47300, 7800),
    C(`ai content optimization`, 64e3, 6400),
    C(`ai overviews tracking`, 15600, 2600),
    C(`google ai overviews`, 7e4, 2900),
    C(`boost ai visibility`, 72e3, 3400),
    C(`best seo tools 2026`, 88100, -5600),
    C(`seo`, 42e3, 7100),
    C(`seo vs aeo`, 108e3, -2100),
    C(`chatgpt brand mentions`, 19800, 4400),
    C(`chatgpt rank tracking`, 11400, 2300),
    C(`perplexity citations`, 8900, 1900),
  ],
  w = [
    C(`Northwind ai`, 205e3, 2100),
    C(`northwind vs semrush`, 195e3, 2100),
    C(`northwind ai visibility`, 147e3, 2100),
    C(`geo`, 133e3, -2100),
    C(`aeo`, 131e3, 2100),
    C(`seo vs aeo`, 108e3, -2100),
    C(`boost ai visibility`, 114e3, 2100),
  ],
  ae = [
    C(`generative ai tools`, 135e3, 2100),
    C(`aeo`, 12e4, 1400),
    C(`generative ai`, 97e3, 1800),
    C(`boost ai visibility`, 72e3, 3400),
    C(`google ai overviews`, 7e4, 2900),
    C(`ai content optimization`, 64e3, 6400),
    C(`seo`, 42e3, 7100),
  ],
  T = [
    C(`best seo tools 2026`, 88100, -5600),
    C(`geo`, 133e3, -2100),
    C(`seo vs aeo`, 108e3, -2100),
    C(`northwind ai`, 35e3, -2700),
    C(`keyword research tool`, 51200, -1900),
    C(`backlink checker`, 33800, -1400),
    C(`rank tracker`, 27500, -1100),
  ],
  E = (e) => {
    let t = Math.abs(e);
    return Number.isFinite(t)
      ? t >= 99995e4
        ? `${+(t / 1e9).toFixed(1)}B`
        : t >= 999950
          ? `${+(t / 1e6).toFixed(1)}M`
          : t >= 1e3
            ? `${+(t / 1e3).toFixed(t >= 1e5 ? 0 : 1)}k`
            : `${Math.round(t)}`
      : `–`;
  },
  D = (e) => `${e > 0 ? `+` : e < 0 ? `−` : ``}${E(e)}`,
  O = (e) => `${Math.round(Math.min(1, Math.max(0, e)) * 100)}%`,
  oe = (e, t) => {
    let n = t.find((t) => t.text.toLowerCase() === e.toLowerCase()),
      r = 0;
    for (let t of e) r = (r * 33 + t.charCodeAt(0)) >>> 0;
    let i = n?.volume ?? 800 + (r % 64e3),
      a = n?.change ?? Math.round(((r >> 5) % 4e3) - 1400);
    return {
      text: e,
      volume: i,
      change: a,
      trend: n?.trend ?? S(e, i, a),
      share: ((r >> 9) % 70) / 100 + 0.04,
    };
  };
function k({ values: e, width: t = 48, height: n = 16 }) {
  if (e.length < 2) return null;
  let r = Math.min(...e),
    i = Math.max(...e),
    a = (e) => (i === r ? n / 2 : n - 1.5 - ((e - r) / (i - r)) * (n - 3)),
    o = e
      .map(
        (n, r) =>
          `${r ? `L` : `M`}${((r / (e.length - 1)) * (t - 2) + 1).toFixed(1)} ${a(n).toFixed(1)}`,
      )
      .join(``);
  return (0, x.jsx)(`svg`, {
    className: `ui-pex-spark`,
    width: t,
    height: n,
    viewBox: `0 0 ${t} ${n}`,
    "aria-hidden": `true`,
    children: (0, x.jsx)(`path`, { d: o }),
  });
}
var A = ({ value: e, arrow: t = !0 }) =>
    (0, x.jsxs)(`span`, {
      className: `ui-pex-change ui-pex-num`,
      "data-dir": e > 0 ? `up` : e < 0 ? `down` : void 0,
      children: [
        t &&
          e !== 0 &&
          (0, x.jsx)(c, { icon: e > 0 ? p : f, size: 14, stroke: 2 }),
        t ? E(e) : D(e),
      ],
    }),
  j = ({ text: e, typed: t }) => {
    let n = t ? e.toLowerCase().indexOf(t.toLowerCase()) : -1;
    return n < 0
      ? (0, x.jsx)(`span`, { className: `ui-pex-rest`, children: e })
      : (0, x.jsxs)(x.Fragment, {
          children: [
            (0, x.jsx)(`span`, {
              className: `ui-pex-rest`,
              children: e.slice(0, n),
            }),
            (0, x.jsx)(`span`, {
              className: `ui-pex-typed`,
              children: e.slice(n, n + t.length),
            }),
            (0, x.jsx)(`span`, {
              className: `ui-pex-rest`,
              children: e.slice(n + t.length),
            }),
          ],
        });
  };
function M({
  workspace: e = `Northwind`,
  title: t = (0, x.jsxs)(x.Fragment, {
    children: [
      `Explore what people are`,
      ` `,
      (0, x.jsx)(`br`, {}),
      `prompting ChatGPT`,
    ],
  }),
  prompts: n = ie,
  popular: r = w,
  rising: a = ae,
  falling: o = T,
  onAnalyse: u,
  loading: f = !1,
  empty: p = !1,
  ...h
}) {
  let [g, _] = (0, b.useState)(``),
    [v, S] = (0, b.useState)(`keyword`),
    [C, D] = (0, b.useState)(!1),
    [M, P] = (0, b.useState)(!1),
    [ce, F] = (0, b.useState)(0),
    [I, L] = (0, b.useState)(null),
    [R, z] = (0, b.useState)(!1),
    [B, V] = (0, b.useState)(`rising`),
    [H, U] = i(),
    W = (0, b.useRef)(null),
    G = (0, b.useId)().replace(/[^a-zA-Z0-9_-]/g, ``),
    K = (
      C
        ? (g
            .split(
              `
`,
            )
            .pop() ?? ``)
        : g
    ).trim(),
    q = (0, b.useMemo)(() => {
      if (!K || v === `url`) return [];
      let e = K.toLowerCase(),
        t = n.filter((t) => t.text.toLowerCase().startsWith(e)),
        r = n.filter((n) => !t.includes(n) && n.text.toLowerCase().includes(e));
      return [...t, ...r].slice(0, 5);
    }, [K, n, v]),
    J = M && q.length > 0,
    Y = Math.min(ce, q.length - 1),
    X = async (e) => {
      let t = e.map((e) => e.trim()).filter(Boolean);
      if (!t.length)
        return U(
          v === `url` ? `Paste a page's address first` : `Type a prompt first`,
        );
      (P(!1), z(!0));
      let r = u ? await u(t, v) : t.map((e) => oe(e, n));
      (L(r), z(!1));
    },
    Z = () =>
      X(
        C
          ? g.split(`
`)
          : [g],
      ),
    Q = (e) => {
      let t = C
        ? [
            ...g
              .split(
                `
`,
              )
              .slice(0, -1),
            e,
          ].join(`
`)
        : e;
      (_(t),
        P(!1),
        X(
          C
            ? t.split(`
`)
            : [e],
        ),
        W.current?.focus());
    },
    le = (e) => {
      e.key === `ArrowDown` && q.length
        ? (e.preventDefault(), P(!0), F((e) => (M ? (e + 1) % q.length : 0)))
        : e.key === `ArrowUp` && J
          ? (e.preventDefault(), F((e) => (e - 1 + q.length) % q.length))
          : e.key === `Escape` && J
            ? (e.preventDefault(), P(!1))
            : e.key === `Enter` &&
              !e.shiftKey &&
              (J
                ? (e.preventDefault(), Q(q[Y].text))
                : (!C || e.metaKey || e.ctrlKey) && (e.preventDefault(), Z()));
    };
  (0, b.useEffect)(() => {
    let e = W.current;
    e &&
      ((e.style.height = `auto`),
      (e.style.height = `${Math.min(e.scrollHeight, C ? 156 : 64)}px`));
  }, [g, C]);
  let ue = B === `rising` ? a : o,
    $ = C
      ? g
          .split(
            `
`,
          )
          .filter((e) => e.trim()).length
      : 0;
  return (0, x.jsxs)(l, {
    active: `Conversations`,
    nav: re,
    groups: [],
    workspace: e,
    workspaceMeta: `Pro plan`,
    ...h,
    children: [
      (0, x.jsx)(`style`, {
        href: `ui-screen-prompt-explorer`,
        precedence: `default`,
        children: se,
      }),
      (0, x.jsxs)(`div`, {
        className: `ui-pex`,
        children: [
          (0, x.jsx)(`h1`, {
            className: `ui-pex-sr`,
            children: `Prompt explorer`,
          }),
          (0, x.jsxs)(`section`, {
            className: `ui-pex-hero`,
            "aria-labelledby": `${G}-title`,
            children: [
              (0, x.jsx)(`span`, {
                className: `ui-pex-hero__bg`,
                "aria-hidden": `true`,
                children: (0, x.jsx)(`i`, {}),
              }),
              (0, x.jsx)(`h2`, {
                id: `${G}-title`,
                className: `ui-pex-title`,
                children: t,
              }),
              (0, x.jsxs)(`div`, {
                className: `ui-pex-box`,
                "data-open": J || void 0,
                children: [
                  (0, x.jsx)(`label`, {
                    htmlFor: `${G}-field`,
                    className: `ui-pex-sr`,
                    children:
                      v === `url`
                        ? `A page's address`
                        : C
                          ? `Prompts, one per line`
                          : `A prompt or keyword`,
                  }),
                  (0, x.jsx)(`textarea`, {
                    ref: W,
                    id: `${G}-field`,
                    className: `ui-pex-field`,
                    rows: C ? 3 : 2,
                    value: g,
                    placeholder:
                      v === `url`
                        ? `Paste a page – see which prompts it answers`
                        : C
                          ? `One prompt per line…`
                          : `Type a prompt or keyword…`,
                    role: `combobox`,
                    "aria-expanded": J,
                    "aria-controls": `${G}-list`,
                    "aria-autocomplete": `list`,
                    "aria-activedescendant": J ? `${G}-opt-${Y}` : void 0,
                    "aria-keyshortcuts": `Enter ArrowDown ArrowUp Escape`,
                    spellCheck: !1,
                    onChange: (e) => {
                      (_(e.target.value), P(!0), F(0));
                    },
                    onFocus: () => P(!0),
                    onBlur: () => window.setTimeout(() => P(!1), 120),
                    onKeyDown: le,
                  }),
                  (0, x.jsxs)(`div`, {
                    className: `ui-pex-bar`,
                    children: [
                      (0, x.jsx)(`div`, {
                        className: `ui-pex-modes`,
                        role: `radiogroup`,
                        "aria-label": `Analyse`,
                        onKeyDown: (e) => d(e, [`keyword`, `url`], v, S),
                        children: [
                          [`keyword`, `Prompts and keywords`, ne],
                          [`url`, `A page's address`, ee],
                        ].map(([e, t, n]) =>
                          (0, x.jsx)(
                            `button`,
                            {
                              type: `button`,
                              role: `radio`,
                              "aria-checked": v === e,
                              "aria-label": t,
                              "data-tip": t,
                              tabIndex: v === e ? 0 : -1,
                              onClick: () => S(e),
                              children: (0, x.jsx)(c, { icon: n, size: 15 }),
                            },
                            e,
                          ),
                        ),
                      }),
                      (0, x.jsx)(`span`, { className: `ui-pex-bar__gap` }),
                      C &&
                        $ > 0 &&
                        (0, x.jsx)(`span`, {
                          className: `ui-pex-count ui-pex-num`,
                          children: $ === 1 ? `1 prompt` : `${$} prompts`,
                        }),
                      (0, x.jsxs)(`button`, {
                        type: `button`,
                        className: `ui-pex-switch`,
                        role: `switch`,
                        "aria-checked": C,
                        disabled: v === `url`,
                        onClick: () => {
                          (D((e) => !e), W.current?.focus());
                        },
                        children: [
                          (0, x.jsx)(`span`, {
                            className: `ui-pex-switch__track`,
                            "aria-hidden": `true`,
                            children: (0, x.jsx)(`i`, {}),
                          }),
                          `Bulk analysis`,
                        ],
                      }),
                      (0, x.jsx)(`button`, {
                        type: `button`,
                        className: `ui-pex-go`,
                        "aria-busy": R || void 0,
                        onClick: Z,
                        children: R ? `Analysing…` : `Analyse`,
                      }),
                    ],
                  }),
                  (0, x.jsxs)(`div`, {
                    className: `ui-pex-list`,
                    id: `${G}-list`,
                    role: `listbox`,
                    "aria-label": `Relevant searches`,
                    hidden: !J,
                    children: [
                      (0, x.jsx)(`p`, {
                        className: `ui-pex-list__head`,
                        "aria-hidden": `true`,
                        children: `Relevant searches`,
                      }),
                      q.map((e, t) =>
                        (0, x.jsxs)(
                          `div`,
                          {
                            id: `${G}-opt-${t}`,
                            role: `option`,
                            "aria-selected": t === Y,
                            className: `ui-pex-opt`,
                            onPointerMove: () => F(t),
                            onPointerDown: (e) => e.preventDefault(),
                            onClick: () => Q(e.text),
                            children: [
                              (0, x.jsx)(`span`, {
                                className: `ui-pex-opt__text`,
                                dir: `auto`,
                                children: (0, x.jsx)(j, {
                                  text: e.text,
                                  typed: K,
                                }),
                              }),
                              (0, x.jsxs)(`span`, {
                                className: `ui-pex-opt__nums ui-pex-num`,
                                children: [
                                  E(e.volume),
                                  ` `,
                                  (0, x.jsx)(A, { value: e.change, arrow: !1 }),
                                ],
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (I || R) &&
            (0, x.jsxs)(`section`, {
              className: `ui-pex-card ui-pex-results`,
              "aria-label": `Analysis`,
              "aria-busy": R || void 0,
              children: [
                (0, x.jsxs)(`header`, {
                  className: `ui-pex-card__head`,
                  children: [
                    (0, x.jsx)(`h3`, {
                      children: R
                        ? `Analysing…`
                        : I && I.length > 1
                          ? `${I.length} prompts`
                          : `Analysis`,
                    }),
                    I &&
                      !R &&
                      (0, x.jsx)(`button`, {
                        type: `button`,
                        className: `ui-as-icon-btn`,
                        "aria-label": `Clear the analysis`,
                        onClick: () => L(null),
                        children: (0, x.jsx)(c, { icon: te, size: 15 }),
                      }),
                  ],
                }),
                (0, x.jsxs)(`div`, {
                  className: `ui-pex-rows`,
                  children: [
                    (0, x.jsxs)(`div`, {
                      className: `ui-pex-res ui-pex-res--head`,
                      "aria-hidden": `true`,
                      children: [
                        (0, x.jsx)(`span`, { children: `Prompt` }),
                        (0, x.jsx)(`span`, {
                          "data-num": !0,
                          children: `Prompts / mo`,
                        }),
                        (0, x.jsx)(`span`, {
                          "data-num": !0,
                          children: `Change`,
                        }),
                        (0, x.jsx)(`span`, {
                          className: `ui-pex-res__trend`,
                          children: `12 months`,
                        }),
                        (0, x.jsx)(`span`, {
                          className: `ui-pex-res__share`,
                          children: `Mentions you`,
                        }),
                      ],
                    }),
                    R
                      ? [0, 1].map((e) =>
                          (0, x.jsxs)(
                            `div`,
                            {
                              className: `ui-pex-res`,
                              "data-skel": ``,
                              children: [
                                (0, x.jsx)(s, {
                                  width: [220, 160][e],
                                  height: 9,
                                }),
                                (0, x.jsx)(s, { width: 44, height: 9 }),
                                (0, x.jsx)(s, { width: 40, height: 9 }),
                                (0, x.jsx)(`span`, {
                                  className: `ui-pex-res__trend`,
                                  children: (0, x.jsx)(s, {
                                    width: 72,
                                    height: 9,
                                  }),
                                }),
                                (0, x.jsx)(`span`, {
                                  className: `ui-pex-res__share`,
                                  children: (0, x.jsx)(s, {
                                    width: 96,
                                    height: 6,
                                  }),
                                }),
                              ],
                            },
                            e,
                          ),
                        )
                      : I.map((t, n) =>
                          (0, x.jsxs)(
                            `div`,
                            {
                              className: `ui-pex-res`,
                              children: [
                                (0, x.jsx)(`span`, {
                                  className: `ui-pex-res__text`,
                                  dir: `auto`,
                                  title: t.text,
                                  children: t.text,
                                }),
                                (0, x.jsx)(`span`, {
                                  "data-num": !0,
                                  className: `ui-pex-num`,
                                  children: E(t.volume),
                                }),
                                (0, x.jsx)(`span`, {
                                  "data-num": !0,
                                  children: (0, x.jsx)(A, { value: t.change }),
                                }),
                                (0, x.jsx)(`span`, {
                                  className: `ui-pex-res__trend`,
                                  children: (0, x.jsx)(k, {
                                    values: t.trend,
                                    width: 72,
                                    height: 18,
                                  }),
                                }),
                                (0, x.jsxs)(`span`, {
                                  className: `ui-pex-res__share`,
                                  title: `${O(t.share)} of answers to this prompt mention ${e}`,
                                  children: [
                                    (0, x.jsx)(`span`, {
                                      className: `ui-pex-meter`,
                                      "aria-hidden": `true`,
                                      children: (0, x.jsx)(`i`, {
                                        style: { width: O(t.share) },
                                      }),
                                    }),
                                    (0, x.jsx)(`span`, {
                                      className: `ui-pex-num`,
                                      children: O(t.share),
                                    }),
                                  ],
                                }),
                              ],
                            },
                            `${t.text}-${n}`,
                          ),
                        ),
                  ],
                }),
              ],
            }),
          (0, x.jsxs)(`section`, {
            className: `ui-pex-card ui-pex-split`,
            "aria-label": `Keywords`,
            children: [
              (0, x.jsxs)(`div`, {
                className: `ui-pex-col`,
                children: [
                  (0, x.jsx)(`header`, {
                    className: `ui-pex-col__head`,
                    children: (0, x.jsx)(`h3`, {
                      children: `Popular Keywords`,
                    }),
                  }),
                  (0, x.jsx)(N, {
                    items: r,
                    loading: f,
                    empty: p,
                    label: `Popular keywords`,
                    onPick: Q,
                  }),
                ],
              }),
              (0, x.jsxs)(`div`, {
                className: `ui-pex-col`,
                children: [
                  (0, x.jsxs)(`header`, {
                    className: `ui-pex-col__head`,
                    children: [
                      (0, x.jsx)(`h3`, { children: `Trending Keywords` }),
                      (0, x.jsx)(`div`, {
                        className: `ui-pex-modes ui-pex-modes--trend`,
                        role: `radiogroup`,
                        "aria-label": `Trend`,
                        onKeyDown: (e) => d(e, [`rising`, `falling`], B, V),
                        children: [
                          [`rising`, `Rising`, m],
                          [`falling`, `Falling`, y],
                        ].map(([e, t, n]) =>
                          (0, x.jsx)(
                            `button`,
                            {
                              type: `button`,
                              role: `radio`,
                              "aria-checked": B === e,
                              "aria-label": t,
                              "data-tip": t,
                              "data-dir": e,
                              tabIndex: B === e ? 0 : -1,
                              onClick: () => V(e),
                              children: (0, x.jsx)(c, { icon: n, size: 16 }),
                            },
                            e,
                          ),
                        ),
                      }),
                    ],
                  }),
                  (0, x.jsx)(N, {
                    items: ue,
                    loading: f,
                    empty: p,
                    label: `${B === `rising` ? `Rising` : `Falling`} keywords`,
                    spark: !0,
                    none:
                      B === `rising`
                        ? `Nothing rising right now`
                        : `Nothing falling right now`,
                    onPick: Q,
                  }),
                ],
              }),
            ],
          }),
          H,
        ],
      }),
    ],
  });
}
function N({
  items: e,
  loading: t,
  empty: n,
  label: r,
  spark: i,
  none: a,
  onPick: c,
}) {
  return t
    ? (0, x.jsx)(u, {
        label: `Loading ${r.toLowerCase()}`,
        className: `ui-pex-kws`,
        children: [180, 140, 200, 120, 160, 110, 150].map((e, t) =>
          (0, x.jsxs)(
            `div`,
            {
              className: `ui-pex-kw`,
              "data-skel": ``,
              "data-spark": i || void 0,
              children: [
                (0, x.jsx)(s, { width: e, height: 10 }),
                i && (0, x.jsx)(s, { width: 48, height: 8 }),
                (0, x.jsx)(s, { width: 44, height: 10 }),
                (0, x.jsx)(s, { width: 36, height: 10 }),
              ],
            },
            t,
          ),
        ),
      })
    : n || !e.length
      ? n || !a
        ? (0, x.jsx)(o, {
            bare: !0,
            title: `No keywords yet`,
            text: `Once your prompts are tracked for a few days, the keywords people ask most show up here.`,
          })
        : (0, x.jsx)(o, {
            bare: !0,
            title: a,
            text: `Check back in a few days – it updates every morning.`,
          })
      : (0, x.jsx)(`ul`, {
          className: `ui-pex-kws`,
          "aria-label": r,
          children: e.map((e) =>
            (0, x.jsx)(
              `li`,
              {
                children: (0, x.jsxs)(`button`, {
                  type: `button`,
                  className: `ui-pex-kw`,
                  "data-spark": i || void 0,
                  "aria-label": `${e.text}, ${E(e.volume)} prompts a month, ${e.change >= 0 ? `up` : `down`} ${E(e.change)} – analyse`,
                  onClick: () => c(e.text),
                  children: [
                    (0, x.jsx)(`span`, {
                      className: `ui-pex-kw__text`,
                      dir: `auto`,
                      title: e.text,
                      children: e.text,
                    }),
                    i && (0, x.jsx)(k, { values: e.trend ?? [] }),
                    (0, x.jsx)(A, { value: e.change }),
                    (0, x.jsx)(`span`, {
                      className: `ui-pex-kw__vol ui-pex-num`,
                      children: E(e.volume),
                    }),
                  ],
                }),
              },
              e.id,
            ),
          ),
        });
}
var se = `/* CSS extracted to .css */`;
function P() {
  return (0, x.jsx)(n, {
    empty: !0,
    children: (e, t) => (0, x.jsx)(M, { loading: e, empty: t, onNavigate: r }),
  });
}
export { P as default };

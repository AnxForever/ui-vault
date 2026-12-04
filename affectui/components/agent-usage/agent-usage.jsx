import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { n } from "./DemoStage-CUJrsS8f.js";
import { g as r } from "./index-CkutvXn_.js";
import { t as i } from "./Add01Icon-CdIdvCVr.js";
import { t as a } from "./Alert02Icon-Cb_Wz6Pv.js";
import {
  $ as o,
  I as s,
  J as c,
  a as l,
  h as u,
  k as d,
  l as f,
  t as p,
  u as m,
  w as h,
} from "./component-C7vcCqI6.js";
import { t as g } from "./ArrowRight01Icon-CpyfVR64.js";
import { t as _ } from "./Brain02Icon-exdxazs8.js";
import { t as v } from "./Calendar03Icon-DcAo2VXN.js";
import { t as y } from "./CpuIcon-Drtjqxnx.js";
import { t as b } from "./Folder01Icon-CEhnVDRo.js";
import { t as x } from "./InboxIcon-D_iyndaC.js";
import { t as S } from "./Message01Icon-FiGHuXZQ.js";
import { t as C } from "./Shield01Icon-iyirrSiu.js";
import { t as w } from "./Task01Icon--SkBCIpN.js";
var T = [
    [
      `path`,
      {
        d: `M3 17L7 13C7.88256 12.1174 8.32385 11.6762 8.86543 11.6274C8.95496 11.6193 9.04504 11.6193 9.13457 11.6274C9.67615 11.6762 10.1174 12.1174 11 13C11.8826 13.8826 12.3238 14.3238 12.8654 14.3726C12.955 14.3807 13.045 14.3807 13.1346 14.3726C13.6762 14.3238 14.1174 13.8826 15 13L20 8`,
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
        d: `M16 7.27657C16 7.27657 20.101 6.65426 20.7234 7.27661C21.3458 7.89896 20.7234 12 20.7234 12`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.5`,
        key: `1`,
      },
    ],
  ],
  E = e(),
  D = t(),
  ee = [
    { label: `Thread`, icon: S },
    { label: `Inbox`, icon: x, count: 5 },
    { label: `Tasks`, icon: c },
    { label: `Memory`, icon: _ },
  ],
  te = [
    {
      label: `Workspace`,
      items: [
        { label: `Schedules`, icon: v },
        { label: `Activity`, icon: w },
        { label: `Usage`, icon: o },
        { label: `Permissions`, icon: C },
        { label: `Settings`, icon: s },
      ],
    },
  ],
  O = (e, t, n, r) => {
    let i = Array.from(
        { length: t },
        (e, t) =>
          1 +
          0.45 * Math.sin(t * 1.7 + n) +
          0.25 * Math.cos(t * 0.6 + n * 2) +
          (t === r ? 2.4 : 0) -
          (t % 7 == 5 || t % 7 == 6 ? 0.55 : 0),
      ),
      a = i.reduce((e, t) => e + t, 0);
    return i.map((t) => Math.round(((t * e) / a) * 100) / 100);
  },
  k = 19,
  A = [
    {
      id: `northwind`,
      name: `Northwind`,
      amount: 118.4,
      last: 96.2,
      tone: `orange`,
      days: O(118.4, k, 1, 17),
      tasks: [
        { title: `Competitor scan`, runs: 6, cost: 31.2 },
        { title: `Ingest pipeline`, runs: 41, cost: 27.8 },
        { title: `Client dashboard`, runs: 18, cost: 22.6 },
        { title: `Weekly update`, runs: 3, cost: 4.1 },
      ],
    },
    {
      id: `platform`,
      name: `Platform`,
      amount: 82.1,
      last: 88,
      tone: `purple`,
      days: O(82.1, k, 2),
      tasks: [
        { title: `Billing webhooks`, runs: 52, cost: 29.4 },
        { title: `API migration`, runs: 23, cost: 24.9 },
        { title: `Support triage`, runs: 118, cost: 15.3 },
      ],
    },
    {
      id: `evalkit`,
      name: `Evalkit`,
      amount: 46.3,
      last: 22.9,
      tone: `teal`,
      days: O(46.3, k, 3),
      tasks: [
        { title: `Benchmark suite`, runs: 9, cost: 30.7 },
        { title: `Launch post`, runs: 4, cost: 6.2 },
      ],
    },
    {
      id: `internal`,
      name: `Internal`,
      amount: 23.6,
      last: 30.1,
      tone: `gray`,
      days: O(23.6, k, 4),
      tasks: [{ title: `Expense reports`, runs: 12, cost: 9.8 }],
    },
  ],
  j = [
    {
      id: `opus`,
      name: `Claude Opus 5.5`,
      amount: 141.2,
      last: 112.4,
      tone: `purple`,
      days: O(141.2, k, 5, 17),
      tasks: [
        { title: `Competitor scan`, runs: 6, cost: 29.9 },
        { title: `Benchmark suite`, runs: 9, cost: 27.1 },
      ],
    },
    {
      id: `sonnet`,
      name: `Claude Sonnet 5.5`,
      amount: 96.8,
      last: 98.7,
      tone: `blue`,
      days: O(96.8, k, 6),
      tasks: [
        { title: `Ingest pipeline`, runs: 41, cost: 24.3 },
        { title: `Billing webhooks`, runs: 52, cost: 22.8 },
      ],
    },
    {
      id: `haiku`,
      name: `Claude Haiku 5.5`,
      amount: 18.9,
      last: 17.2,
      tone: `teal`,
      days: O(18.9, k, 7),
      tasks: [{ title: `Support triage`, runs: 118, cost: 11.6 }],
    },
    {
      id: `embed`,
      name: `Embeddings`,
      amount: 13.5,
      last: 8.9,
      tone: `amber`,
      days: O(13.5, k, 8),
      tasks: [{ title: `Ingest pipeline`, runs: 41, cost: 8.2 }],
    },
  ],
  M = Array.from(
    { length: k },
    (e, t) =>
      Math.round(A.reduce((e, n) => e + (n.days?.[t] ?? 0), 0) * 100) / 100,
  ),
  ne = [
    {
      id: `scan`,
      kind: `spike`,
      text: `Competitor scan cost €18.40 yesterday`,
      detail: `4× what it usually costs – it read 212 pages instead of 40`,
      badge: `4×`,
    },
    {
      id: `evalkit`,
      kind: `jump`,
      text: `Evalkit is up 102% on October`,
      detail: `Its evals moved to Claude Opus 5.5 on Nov 12`,
      badge: `+102%`,
    },
    {
      id: `northwind`,
      kind: `budget`,
      text: `Northwind has used 85% of its €140`,
      detail: `At this pace it reaches it around Nov 23`,
      badge: `85%`,
    },
  ],
  re = {
    usage: `Usage`,
    month: `November`,
    monthShort: `Nov`,
    spent: `Spent in`,
    of: `of`,
    budget: `budget`,
    onTrack: `On track for {amount} by {date}`,
    over: `Passes the {budget} budget around {date}`,
    overNow: `{amount} over the budget`,
    tasks: `Tasks`,
    runs: `Runs`,
    perTask: `Per task`,
    tokens: `Tokens`,
    whereItWent: `Where it went`,
    projects: `Projects`,
    models: `Models`,
    worthALook: `Worth a look`,
    open: `Open`,
    share: `of {month}`,
    vsLast: `vs last month`,
    dayByDay: `Day by day`,
    biggest: `What cost the most`,
    runsN: `{n} runs`,
    runOne: `1 run`,
    noGroup: `Nothing open`,
    noGroupText: `Pick a project or a model to see its month day by day.`,
    nothing: `Nothing spent yet`,
    nothingText: `What your agent spends shows up here as soon as it runs.`,
    nothingAction: `Start a task`,
    chart: `Spend this month, day by day`,
  },
  ie = {},
  N = {
    purple: `var(--agu-c-purple)`,
    orange: `var(--agu-c-orange)`,
    teal: `var(--agu-c-teal)`,
    blue: `var(--agu-c-blue)`,
    amber: `var(--agu-c-amber)`,
    pink: `var(--agu-c-pink)`,
    green: `var(--agu-c-green)`,
    gray: `var(--agu-c-gray)`,
  },
  P = (e) => (e ? (N[e] ?? e) : N.gray),
  F = (e, t) => e.replace(/\{(\w+)\}/g, (e, n) => t[n] ?? ``),
  I = new Intl.NumberFormat(`en`),
  L = new Intl.NumberFormat(`en`, {
    notation: `compact`,
    maximumFractionDigits: 1,
  }),
  R = new Intl.NumberFormat(`en`, {
    notation: `compact`,
    maximumFractionDigits: 0,
  }),
  z = (e) => e.reduce((e, t) => e + t, 0),
  B = (e, t) => {
    let n = Math.round(((e - t) / t) * 100);
    return Math.abs(n) >= 1e3
      ? `↑${R.format(Math.round(e / t))}×`
      : `${n > 0 ? `↑` : n < 0 ? `↓` : ``}${Math.abs(n)}%`;
  },
  V = [],
  H = [],
  U = [];
function W({
  workspace: e = `Fieldwork`,
  days: t = M,
  daysInMonth: n = 30,
  budget: r = 500,
  currency: a = `EUR`,
  projects: s = A,
  models: c = j,
  notes: u = ne,
  stats: m = { tasks: 186, runs: 1284, tokens: 482e5 },
  latest: h = null,
  defaultView: g = `projects`,
  defaultSelected: _ = `northwind`,
  onOpenNote: v,
  onSelect: x,
  labels: S = ie,
  loading: C,
  empty: w = !1,
  onNavigate: T,
  ...O
}) {
  let k = (0, E.useMemo)(() => ({ ...re, ...S }), [S]),
    N = w && !C,
    P = N ? V : t,
    F = N ? H : s,
    I = N ? H : c,
    L = N ? U : u,
    R = N ? null : h,
    B = (0, E.useMemo)(
      () => new Intl.NumberFormat(`en`, { style: `currency`, currency: a }),
      [a],
    ),
    W = (0, E.useMemo)(
      () =>
        new Intl.NumberFormat(`en`, {
          style: `currency`,
          currency: a,
          maximumFractionDigits: 0,
        }),
      [a],
    ),
    [G, K] = (0, E.useState)(g),
    [q, J] = (0, E.useState)(_),
    Y = G === `projects` ? F : I,
    X = [...F, ...I].find((e) => e.id === q) ?? null,
    Z = z(P),
    Q = d({
      tabs: [
        {
          id: `group`,
          title: X && !C ? X.name : k.whereItWent,
          icon: I.some((e) => e.id === X?.id) ? y : b,
          content:
            C && q
              ? (0, D.jsx)(le, { labels: k })
              : X
                ? (0, D.jsx)(
                    ue,
                    { group: X, total: Z, daysInMonth: n, money: B, labels: k },
                    X.id,
                  )
                : (0, D.jsx)(`div`, {
                    className: `ui-agu-panel ui-agu-panel--empty`,
                    children: (0, D.jsx)(l, {
                      bare: !0,
                      title: k.noGroup,
                      text: k.noGroupText,
                    }),
                  }),
        },
      ],
      defaultTabs: [`group`],
      newTab: !1,
    }),
    $ = (e) => {
      (J(e), Q.show(`group`), x?.(G, e));
    };
  return (0, D.jsxs)(p, {
    active: `Usage`,
    nav: ee,
    groups: te,
    workspace: e,
    workspaceMeta: `Pro · Personal`,
    sideCards: !1,
    workArea: Q,
    panelTitle: `Details`,
    panelWidth: { default: 380, min: 300, max: 520 },
    onNavigate: T,
    ...O,
    children: [
      (0, D.jsx)(`style`, {
        href: `ui-screen-agent-usage`,
        precedence: `default`,
        children: de,
      }),
      (0, D.jsxs)(`div`, {
        className: `ui-agu`,
        children: [
          (0, D.jsxs)(`header`, {
            className: `ui-agu-head`,
            children: [
              (0, D.jsx)(`h1`, {
                className: `ui-agu-title`,
                children: k.usage,
              }),
              (0, D.jsx)(`span`, {
                className: `ui-agu-head__month`,
                children: k.month,
              }),
            ],
          }),
          (0, D.jsx)(`div`, {
            className: `ui-agu-scroll`,
            children: (0, D.jsxs)(`div`, {
              className: `ui-agu-page`,
              children: [
                C
                  ? (0, D.jsx)(ce, { labels: k })
                  : P.length === 0
                    ? (0, D.jsx)(l, {
                        icon: o,
                        title: k.nothing,
                        text: k.nothingText,
                        action: (0, D.jsxs)(`button`, {
                          type: `button`,
                          className: `ui-agu-btn ui-agu-btn--icon`,
                          onClick: () => T?.(`Tasks`),
                          children: [
                            (0, D.jsx)(f, { icon: i, size: 14 }),
                            k.nothingAction,
                          ],
                        }),
                      })
                    : (0, D.jsx)(ae, {
                        days: P,
                        daysInMonth: n,
                        budget: r,
                        stats: m,
                        latest: R,
                        money: B,
                        moneyRound: W,
                        labels: k,
                      }),
                (C || Y.length > 0) &&
                  (0, D.jsx)(oe, {
                    view: G,
                    list: Y,
                    selected: q,
                    money: B,
                    labels: k,
                    loading: C,
                    onView: K,
                    onOpen: $,
                  }),
                (C || L.length > 0) &&
                  (0, D.jsx)(se, {
                    notes: L,
                    labels: k,
                    loading: C,
                    onOpen: (e) => (v ? v(e) : T?.(`Runs`)),
                  }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function G({ c: e, dir: t }) {
  let [n, r] = (0, E.useState)({ now: e, was: null, turn: 0, dir: t });
  return (
    n.now !== e && r({ now: e, was: n.now, turn: n.turn + 1, dir: t }),
    !/\d/.test(e) && !/\d/.test(n.was ?? ``)
      ? (0, D.jsx)(`span`, { className: `ui-agu-roll__sep`, children: e })
      : (0, D.jsxs)(`span`, {
          className: `ui-agu-roll__c`,
          "data-dir": n.dir,
          children: [
            (0, D.jsx)(
              `span`,
              {
                className: `ui-agu-roll__n`,
                "data-in": n.turn > 0 || void 0,
                children: n.now,
              },
              `in${n.turn}`,
            ),
            n.was !== null &&
              (0, D.jsx)(
                `span`,
                {
                  className: `ui-agu-roll__n ui-agu-roll__n--out`,
                  children: n.was,
                },
                `out${n.turn}`,
              ),
          ],
        })
  );
}
function K({ text: e, n: t }) {
  let n = (0, E.useRef)(t),
    r = t >= n.current ? `up` : `down`;
  (0, E.useEffect)(() => {
    n.current = t;
  }, [t]);
  let i = Array.from(e);
  return (0, D.jsxs)(`span`, {
    className: `ui-agu-roll`,
    children: [
      (0, D.jsx)(`span`, { className: `ui-agu-roll__sr`, children: e }),
      (0, D.jsx)(`span`, {
        className: `ui-agu-roll__track`,
        "aria-hidden": `true`,
        children: i.map((e, t) =>
          (0, D.jsx)(G, { c: e, dir: r }, i.length - t),
        ),
      }),
    ],
  });
}
var q = (e, t) =>
  e.split(/(\{\w+\})/).map((e, n) => {
    let r = /^\{(\w+)\}$/.exec(e)?.[1];
    return (0, D.jsx)(E.Fragment, { children: r && r in t ? t[r] : e }, n);
  });
function ae({
  days: e,
  daysInMonth: t,
  budget: n,
  stats: r,
  latest: i,
  money: o,
  moneyRound: s,
  labels: c,
}) {
  let l = z(e),
    u = e.length || 1,
    d = l / u,
    p = l + d * (t - u),
    m = n && p > n ? Math.min(t, Math.ceil(n / d)) : null,
    h = n ? Math.round((l / n) * 100) : null,
    [g, _] = (0, E.useState)(null),
    v = (0, E.useRef)(i?.id);
  (0, E.useEffect)(() => {
    if (!i || i.id === v.current) return;
    ((v.current = i.id), _(i));
    let e = window.setTimeout(() => _(null), 2600);
    return () => window.clearTimeout(e);
  }, [i]);
  let y =
      n && l > n
        ? q(c.overNow, {
            amount: (0, D.jsx)(K, { text: s.format(l - n), n: l - n }),
          })
        : m
          ? q(c.over, {
              budget: s.format(n ?? 0),
              date: `${c.monthShort} ${m}`,
            })
          : q(c.onTrack, {
              amount: (0, D.jsx)(K, { text: s.format(p), n: p }),
              date: `${c.monthShort} ${t}`,
            }),
    b = !!m || (!!n && l > n);
  return (0, D.jsxs)(`section`, {
    className: `ui-agu-card ui-agu-spend`,
    "aria-labelledby": `ui-agu-spent`,
    children: [
      (0, D.jsx)(`div`, {
        className: `ui-agu-spend__top`,
        children: (0, D.jsxs)(`div`, {
          className: `ui-agu-spend__sum`,
          children: [
            (0, D.jsxs)(`h2`, {
              id: `ui-agu-spent`,
              className: `ui-agu-label`,
              children: [c.spent, ` `, c.month],
            }),
            (0, D.jsxs)(`p`, {
              className: `ui-agu-spend__amount`,
              children: [
                (0, D.jsx)(`span`, {
                  className: `ui-agu-num ui-agu-spend__value`,
                  children: (0, D.jsx)(K, { text: o.format(l), n: l }),
                }),
                n
                  ? (0, D.jsxs)(`span`, {
                      className: `ui-agu-spend__budget`,
                      children: [
                        c.of,
                        ` `,
                        s.format(n),
                        ` `,
                        (0, D.jsxs)(`span`, {
                          className: `ui-agu-faint ui-agu-num`,
                          children: [
                            `· `,
                            (0, D.jsx)(K, { text: `${h}%`, n: h ?? 0 }),
                          ],
                        }),
                      ],
                    })
                  : null,
                g &&
                  (0, D.jsxs)(
                    `span`,
                    {
                      className: `ui-agu-flash`,
                      role: `status`,
                      children: [
                        (0, D.jsxs)(`span`, {
                          className: `ui-agu-num`,
                          children: [`+`, o.format(g.cost)],
                        }),
                        (0, D.jsxs)(`span`, {
                          className: `ui-agu-flash__task`,
                          children: [`· `, g.task],
                        }),
                      ],
                    },
                    g.id,
                  ),
              ],
            }),
            (0, D.jsxs)(`p`, {
              className: `ui-agu-spend__line`,
              "data-warn": b || void 0,
              children: [
                b && (0, D.jsx)(f, { icon: a, size: 13 }),
                (0, D.jsx)(`span`, { children: y }),
              ],
            }),
          ],
        }),
      }),
      (0, D.jsx)(J, {
        days: e,
        daysInMonth: t,
        budget: n,
        projected: p,
        money: o,
        moneyRound: s,
        labels: c,
      }),
      (0, D.jsxs)(`dl`, {
        className: `ui-agu-stats`,
        children: [
          r.tasks != null &&
            (0, D.jsxs)(`div`, {
              children: [
                (0, D.jsx)(`dt`, { children: c.tasks }),
                (0, D.jsx)(`dd`, {
                  className: `ui-agu-num`,
                  children: (0, D.jsx)(K, {
                    text: I.format(r.tasks),
                    n: r.tasks,
                  }),
                }),
              ],
            }),
          r.runs != null &&
            (0, D.jsxs)(`div`, {
              children: [
                (0, D.jsx)(`dt`, { children: c.runs }),
                (0, D.jsx)(`dd`, {
                  className: `ui-agu-num`,
                  children: (0, D.jsx)(K, {
                    text: I.format(r.runs),
                    n: r.runs,
                  }),
                }),
              ],
            }),
          r.tasks
            ? (0, D.jsxs)(`div`, {
                children: [
                  (0, D.jsx)(`dt`, { children: c.perTask }),
                  (0, D.jsx)(`dd`, {
                    className: `ui-agu-num`,
                    children: (0, D.jsx)(K, {
                      text: o.format(l / r.tasks),
                      n: l / r.tasks,
                    }),
                  }),
                ],
              })
            : null,
          r.tokens != null &&
            (0, D.jsxs)(`div`, {
              children: [
                (0, D.jsx)(`dt`, { children: c.tokens }),
                (0, D.jsx)(`dd`, {
                  className: `ui-agu-num`,
                  children: (0, D.jsx)(K, {
                    text: L.format(r.tokens),
                    n: r.tokens,
                  }),
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
function J({
  days: e,
  daysInMonth: t,
  budget: n,
  projected: r,
  money: i,
  moneyRound: a,
  labels: o,
}) {
  let s = (0, E.useRef)(null),
    [c, l] = (0, E.useState)(600);
  (0, E.useLayoutEffect)(() => {
    let e = s.current;
    if (!e) return;
    l(e.clientWidth);
    let t = new ResizeObserver(([e]) => l(Math.round(e.contentRect.width)));
    return (t.observe(e), () => t.disconnect());
  }, []);
  let [u, d] = (0, E.useState)(null),
    f = e.reduce((e, t) => [...e, (e[e.length - 1] ?? 0) + t], []),
    p = Math.max(n ?? 0, r, f[f.length - 1] ?? 0) * 1.08 || 1,
    m = (e) => (t <= 1 ? 0 : (e / (t - 1)) * (c - 2) + 1),
    h = (e) => 18 + (1 - e / p) * 128,
    g = f.length - 1,
    _ = f
      .map((e, t) => `${t ? `L` : `M`}${m(t).toFixed(1)},${h(e).toFixed(1)}`)
      .join(``),
    v = `${_}L${m(g).toFixed(1)},${h(0)}L${m(0).toFixed(1)},${h(0)}Z`,
    y = `M${m(g).toFixed(1)},${h(f[g]).toFixed(1)}L${m(t - 1).toFixed(1)},${h(r).toFixed(1)}`,
    b =
      c < 420
        ? [1, Math.round(t / 2), t]
        : [1, Math.round(t / 4), Math.round(t / 2), Math.round((t * 3) / 4), t],
    x = (e) => {
      let n = e.currentTarget.getBoundingClientRect(),
        r = Math.round(((e.clientX - n.left) / n.width) * (t - 1));
      d(Math.max(0, Math.min(g, r)));
    },
    S = (e) => {
      let t = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      t
        ? (e.preventDefault(), d((e) => Math.max(0, Math.min(g, (e ?? g) + t))))
        : e.key === `Home` || e.key === `End`
          ? (e.preventDefault(), d(e.key === `Home` ? 0 : g))
          : e.key === `Escape` && d(null);
    },
    C = u != null && m(u) > c - 170,
    w = u == null ? 0 : m(u) + (C ? -12 : 12),
    T = u == null ? 0 : Math.min(Math.max(h(f[u]), 34), 112);
  return (0, D.jsxs)(`div`, {
    ref: s,
    className: `ui-agu-chart`,
    role: `img`,
    tabIndex: 0,
    "aria-label": `${o.chart}: ${i.format(f[g] ?? 0)} by ${o.monthShort} ${e.length}${n ? `, budget ${a.format(n)}` : ``}, ${a.format(r)} by ${o.monthShort} ${t} at this pace`,
    onKeyDown: S,
    onBlur: () => d(null),
    children: [
      (0, D.jsxs)(`svg`, {
        width: c,
        height: 168,
        viewBox: `0 0 ${c} 168`,
        "aria-hidden": `true`,
        children: [
          (0, D.jsx)(`defs`, {
            children: (0, D.jsxs)(`linearGradient`, {
              id: `ui-agu-fill`,
              x1: `0`,
              x2: `0`,
              y1: `0`,
              y2: `1`,
              children: [
                (0, D.jsx)(`stop`, {
                  offset: `0`,
                  stopColor: `var(--agu-line)`,
                  stopOpacity: `0.16`,
                }),
                (0, D.jsx)(`stop`, {
                  offset: `1`,
                  stopColor: `var(--agu-line)`,
                  stopOpacity: `0`,
                }),
              ],
            }),
          }),
          (0, D.jsx)(`line`, {
            className: `ui-agu-chart__base`,
            x1: `0`,
            x2: c,
            y1: h(0),
            y2: h(0),
          }),
          n
            ? (0, D.jsxs)(`g`, {
                className: `ui-agu-chart__budget`,
                children: [
                  (0, D.jsx)(`line`, { x1: `0`, x2: c, y1: h(n), y2: h(n) }),
                  (0, D.jsxs)(`text`, {
                    x: c - 2,
                    y: h(n) - 6,
                    textAnchor: `end`,
                    children: [
                      o.budget[0].toUpperCase() + o.budget.slice(1),
                      ` `,
                      a.format(n),
                    ],
                  }),
                ],
              })
            : null,
          (0, D.jsx)(`path`, { className: `ui-agu-chart__area`, d: v }),
          (0, D.jsx)(`path`, { className: `ui-agu-chart__forecast`, d: y }),
          (0, D.jsx)(`path`, {
            className: `ui-agu-chart__line`,
            d: _,
            pathLength: 1,
          }),
          (0, D.jsx)(`circle`, {
            className: `ui-agu-chart__pulse`,
            cx: m(g),
            cy: h(f[g]),
            r: `4`,
          }),
          (0, D.jsx)(`circle`, {
            className: `ui-agu-chart__today`,
            cx: m(g),
            cy: h(f[g]),
            r: `3.5`,
          }),
          b.map((e) =>
            (0, D.jsxs)(
              `text`,
              {
                className: `ui-agu-chart__tick`,
                x: m(e - 1),
                y: 164,
                textAnchor: e === 1 ? `start` : e === t ? `end` : `middle`,
                children: [o.monthShort, ` `, e],
              },
              e,
            ),
          ),
          u != null &&
            (0, D.jsxs)(`g`, {
              className: `ui-agu-chart__cursor`,
              children: [
                (0, D.jsx)(`line`, { x1: m(u), x2: m(u), y1: 12, y2: h(0) }),
                (0, D.jsx)(`circle`, { cx: m(u), cy: h(f[u]), r: `3.5` }),
              ],
            }),
          (0, D.jsx)(`rect`, {
            x: `0`,
            y: `0`,
            width: c,
            height: 146,
            fill: `transparent`,
            onPointerMove: x,
            onPointerDown: x,
            onPointerLeave: () => d(null),
          }),
        ],
      }),
      u != null &&
        (0, D.jsxs)(`div`, {
          className: `ui-agu-tip`,
          "data-flip": C || void 0,
          style: { left: w, top: T },
          role: `status`,
          children: [
            (0, D.jsxs)(`b`, { children: [o.monthShort, ` `, u + 1] }),
            (0, D.jsxs)(`span`, {
              className: `ui-agu-num`,
              children: [i.format(e[u]), ` that day`],
            }),
            (0, D.jsxs)(`span`, {
              className: `ui-agu-num ui-agu-faint`,
              children: [i.format(f[u]), ` so far`],
            }),
          ],
        }),
    ],
  });
}
function oe({
  view: e,
  list: t,
  selected: n,
  money: r,
  labels: i,
  loading: a,
  onView: o,
  onOpen: s,
}) {
  let c = z(t.map((e) => e.amount)) || 1,
    l = Math.max(...t.map((e) => e.amount)) || 1,
    d = new Intl.NumberFormat(`en`, {
      style: `currency`,
      currency: r.resolvedOptions().currency,
      notation: `compact`,
      maximumFractionDigits: 2,
    }),
    p = (e) => (e >= 1e5 ? d.format(e) : r.format(e)),
    _ = [`projects`, `models`],
    v = [...t].sort((e, t) => t.amount - e.amount);
  return (0, D.jsxs)(`section`, {
    className: `ui-agu-section`,
    "aria-labelledby": `ui-agu-where`,
    children: [
      (0, D.jsxs)(`div`, {
        className: `ui-agu-section__head`,
        children: [
          (0, D.jsx)(`h2`, {
            id: `ui-agu-where`,
            className: `ui-agu-label`,
            children: i.whereItWent,
          }),
          (0, D.jsx)(`div`, {
            className: `ui-agu-seg`,
            role: `tablist`,
            "aria-label": i.whereItWent,
            onKeyDown: (t) => h(t, _, e, o),
            children: _.map((t) =>
              (0, D.jsx)(
                `button`,
                {
                  type: `button`,
                  role: `tab`,
                  "aria-selected": e === t,
                  tabIndex: e === t ? 0 : -1,
                  onClick: () => o(t),
                  children: t === `projects` ? i.projects : i.models,
                },
                t,
              ),
            ),
          }),
        ],
      }),
      a
        ? (0, D.jsx)(m, {
            label: i.whereItWent,
            children: (0, D.jsx)(`ul`, {
              className: `ui-agu-card ui-agu-groups`,
              children: [96, 72, 84, 64].map((e, t) =>
                (0, D.jsx)(
                  `li`,
                  {
                    children: (0, D.jsxs)(`div`, {
                      className: `ui-agu-group`,
                      "data-skel": ``,
                      children: [
                        (0, D.jsx)(u, { width: 8, height: 8, radius: 2 }),
                        (0, D.jsx)(`span`, {
                          className: `ui-agu-group__name`,
                          children: (0, D.jsx)(u, { width: e, height: 10 }),
                        }),
                        (0, D.jsx)(`span`, { className: `ui-agu-group__bar` }),
                        (0, D.jsx)(`span`, {
                          className: `ui-agu-group__amount ui-agu-skel-end`,
                          children: (0, D.jsx)(u, {
                            width: [60, 52, 56, 48][t],
                            height: 10,
                          }),
                        }),
                        (0, D.jsx)(`span`, {
                          className: `ui-agu-group__share ui-agu-skel-end`,
                          children: (0, D.jsx)(u, { width: 24, height: 8 }),
                        }),
                        (0, D.jsx)(`span`, {
                          className: `ui-agu-group__change ui-agu-skel-end`,
                          children: (0, D.jsx)(u, { width: 32, height: 8 }),
                        }),
                        (0, D.jsx)(`span`, {
                          className: `ui-agu-group__chev`,
                          children: (0, D.jsx)(f, { icon: g, size: 12 }),
                        }),
                      ],
                    }),
                  },
                  t,
                ),
              ),
            }),
          })
        : (0, D.jsx)(`ul`, {
            className: `ui-agu-card ui-agu-groups`,
            role: `tabpanel`,
            children: v.map((e) => {
              let t = e.last
                  ? Math.round(((e.amount - e.last) / e.last) * 100)
                  : null,
                a = Math.round((e.amount / c) * 100);
              return (0, D.jsx)(
                `li`,
                {
                  children: (0, D.jsxs)(`button`, {
                    type: `button`,
                    className: `ui-agu-group`,
                    "aria-current": e.id === n || void 0,
                    "aria-label": `${e.name}: ${r.format(e.amount)}, ${a}%${t == null ? `` : `, ${t >= 0 ? `up` : `down`} ${Math.abs(t)}% ${i.vsLast}`}`,
                    style: { "--agu-tone": P(e.tone) },
                    onClick: () => s(e.id),
                    children: [
                      (0, D.jsx)(`span`, {
                        className: `ui-agu-group__mark`,
                        "aria-hidden": `true`,
                      }),
                      (0, D.jsx)(`span`, {
                        className: `ui-agu-group__name`,
                        dir: `auto`,
                        title: e.name,
                        children: e.name,
                      }),
                      (0, D.jsx)(`span`, {
                        className: `ui-agu-group__bar`,
                        "aria-hidden": `true`,
                        children: (0, D.jsx)(`span`, {
                          style: { width: `${(e.amount / l) * 100}%` },
                        }),
                      }),
                      (0, D.jsx)(`span`, {
                        className: `ui-agu-num ui-agu-group__amount`,
                        title: r.format(e.amount),
                        children: (0, D.jsx)(K, {
                          text: p(e.amount),
                          n: e.amount,
                        }),
                      }),
                      (0, D.jsxs)(`span`, {
                        className: `ui-agu-num ui-agu-group__share`,
                        "aria-hidden": `true`,
                        children: [a, `%`],
                      }),
                      (0, D.jsx)(`span`, {
                        className: `ui-agu-num ui-agu-group__change`,
                        "data-up": t != null && t > 0 ? `` : void 0,
                        "aria-hidden": `true`,
                        children:
                          t == null || !e.last ? `` : B(e.amount, e.last),
                      }),
                      (0, D.jsx)(`span`, {
                        className: `ui-agu-group__chev`,
                        "aria-hidden": `true`,
                        children: (0, D.jsx)(f, { icon: g, size: 12 }),
                      }),
                    ],
                  }),
                },
                e.id,
              );
            }),
          }),
    ],
  });
}
var Y = { spike: a, jump: T, budget: o };
function se({ notes: e, labels: t, loading: n, onOpen: r }) {
  return (0, D.jsxs)(`section`, {
    className: `ui-agu-section`,
    "aria-labelledby": `ui-agu-look`,
    children: [
      (0, D.jsx)(`h2`, {
        id: `ui-agu-look`,
        className: `ui-agu-label`,
        children: t.worthALook,
      }),
      n
        ? (0, D.jsx)(m, {
            label: t.worthALook,
            children: (0, D.jsx)(`ul`, {
              className: `ui-agu-card ui-agu-notes`,
              children: [
                [216, 280],
                [188, 236],
                [232, 220],
              ].map(([e, t], n) =>
                (0, D.jsxs)(
                  `li`,
                  {
                    className: `ui-agu-note`,
                    "data-skel": ``,
                    children: [
                      (0, D.jsx)(u, { width: 28, height: 28, radius: 7 }),
                      (0, D.jsxs)(`span`, {
                        className: `ui-agu-note__text`,
                        children: [
                          (0, D.jsx)(`span`, {
                            className: `ui-agu-skel-line`,
                            children: (0, D.jsx)(u, { width: e, height: 10 }),
                          }),
                          (0, D.jsx)(`span`, {
                            className: `ui-agu-skel-meta`,
                            children: (0, D.jsx)(u, { width: t, height: 8 }),
                          }),
                        ],
                      }),
                      (0, D.jsx)(u, {
                        className: `ui-agu-skel-badge`,
                        width: 32,
                        height: 18,
                        radius: 4,
                      }),
                      (0, D.jsx)(u, {
                        className: `ui-agu-skel-btn`,
                        width: 52,
                        height: 28,
                        radius: 6,
                      }),
                    ],
                  },
                  n,
                ),
              ),
            }),
          })
        : (0, D.jsx)(`ul`, {
            className: `ui-agu-card ui-agu-notes`,
            children: e.map((e) =>
              (0, D.jsxs)(
                `li`,
                {
                  className: `ui-agu-note`,
                  children: [
                    (0, D.jsx)(`span`, {
                      className: `ui-agu-note__icon`,
                      "data-kind": e.kind,
                      "aria-hidden": `true`,
                      children: (0, D.jsx)(f, { icon: Y[e.kind], size: 14 }),
                    }),
                    (0, D.jsxs)(`span`, {
                      className: `ui-agu-note__text`,
                      children: [
                        (0, D.jsx)(`span`, {
                          className: `ui-agu-note__line`,
                          dir: `auto`,
                          title: e.text,
                          children: e.text,
                        }),
                        e.detail &&
                          (0, D.jsx)(`span`, {
                            className: `ui-agu-note__detail`,
                            dir: `auto`,
                            title: e.detail,
                            children: e.detail,
                          }),
                      ],
                    }),
                    e.badge &&
                      (0, D.jsx)(`span`, {
                        className: `ui-agu-badge ui-agu-num`,
                        "data-kind": e.kind,
                        children: e.badge,
                      }),
                    (0, D.jsx)(`button`, {
                      type: `button`,
                      className: `ui-agu-btn`,
                      "aria-label": `${t.open}: ${e.text}`,
                      onClick: () => r(e),
                      children: t.open,
                    }),
                  ],
                },
                e.id,
              ),
            ),
          }),
    ],
  });
}
function ce({ labels: e }) {
  return (0, D.jsxs)(m, {
    label: `${e.spent} ${e.month}`,
    className: `ui-agu-card ui-agu-spend`,
    children: [
      (0, D.jsx)(`div`, {
        className: `ui-agu-spend__top`,
        children: (0, D.jsxs)(`div`, {
          className: `ui-agu-spend__sum`,
          children: [
            (0, D.jsxs)(`h2`, {
              className: `ui-agu-label`,
              children: [e.spent, ` `, e.month],
            }),
            (0, D.jsxs)(`p`, {
              className: `ui-agu-spend__amount ui-agu-skel-amount`,
              "data-skel": ``,
              children: [
                (0, D.jsx)(u, { width: 136, height: 18 }),
                (0, D.jsx)(u, { width: 88, height: 10 }),
              ],
            }),
            (0, D.jsx)(`p`, {
              className: `ui-agu-spend__line`,
              "data-skel": ``,
              children: (0, D.jsx)(u, { width: 196, height: 10 }),
            }),
          ],
        }),
      }),
      (0, D.jsxs)(`div`, {
        className: `ui-agu-chart ui-agu-skel-chart`,
        "data-skel": ``,
        children: [
          (0, D.jsx)(u, { height: 128 }),
          (0, D.jsx)(`span`, {
            className: `ui-agu-skel-ticks`,
            children: [0, 1, 2, 3, 4].map((e) =>
              (0, D.jsx)(u, { width: 34, height: 6 }, e),
            ),
          }),
        ],
      }),
      (0, D.jsx)(`dl`, {
        className: `ui-agu-stats`,
        "data-skel": ``,
        children: [
          [e.tasks, 32],
          [e.runs, 44],
          [e.perTask, 40],
          [e.tokens, 48],
        ].map(([e, t]) =>
          (0, D.jsxs)(
            `div`,
            {
              children: [
                (0, D.jsx)(`dt`, { children: e }),
                (0, D.jsx)(`dd`, {
                  className: `ui-agu-skel-stat`,
                  children: (0, D.jsx)(u, { width: t, height: 12 }),
                }),
              ],
            },
            e,
          ),
        ),
      }),
    ],
  });
}
function le({ labels: e }) {
  return (0, D.jsxs)(m, {
    label: e.whereItWent,
    className: `ui-agu-panel`,
    children: [
      (0, D.jsxs)(`div`, {
        className: `ui-agu-panel__head`,
        "data-skel": ``,
        children: [
          (0, D.jsx)(u, { width: 8, height: 8, radius: 2 }),
          (0, D.jsx)(`span`, {
            className: `ui-agu-skel-title`,
            children: (0, D.jsx)(u, { width: 112, height: 12 }),
          }),
        ],
      }),
      (0, D.jsxs)(`div`, {
        className: `ui-agu-panel__sum ui-agu-skel-sum`,
        "data-skel": ``,
        children: [
          (0, D.jsx)(u, { width: 88, height: 16 }),
          (0, D.jsx)(u, { width: 96, height: 8 }),
        ],
      }),
      (0, D.jsxs)(`section`, {
        className: `ui-agu-section`,
        "aria-label": e.dayByDay,
        children: [
          (0, D.jsx)(`h3`, { className: `ui-agu-label`, children: e.dayByDay }),
          (0, D.jsx)(`div`, {
            className: `ui-agu-bars`,
            "data-skel": ``,
            children: Array.from({ length: 30 }, (e, t) =>
              (0, D.jsx)(
                `span`,
                {
                  className: `ui-agu-bars__day`,
                  children: (0, D.jsx)(u, {
                    width: `100%`,
                    height:
                      t < 19
                        ? `${[42, 58, 36, 64, 50, 28, 24, 46, 70, 54, 38, 60, 30, 26, 48, 66, 40, 92, 56][t]}%`
                        : 3,
                    radius: 2,
                  }),
                },
                t,
              ),
            ),
          }),
          (0, D.jsx)(`p`, {
            className: `ui-agu-bars__read ui-agu-skel-read`,
            "data-skel": ``,
            children: (0, D.jsx)(u, { width: 144, height: 8 }),
          }),
        ],
      }),
      (0, D.jsxs)(`section`, {
        className: `ui-agu-section`,
        "aria-label": e.biggest,
        children: [
          (0, D.jsx)(`h3`, { className: `ui-agu-label`, children: e.biggest }),
          (0, D.jsx)(`ul`, {
            className: `ui-agu-card ui-agu-tasks`,
            children: [
              [112, 44],
              [96, 40],
              [124, 48],
              [84, 36],
            ].map(([e, t], n) =>
              (0, D.jsxs)(
                `li`,
                {
                  "data-skel": ``,
                  children: [
                    (0, D.jsxs)(`span`, {
                      className: `ui-agu-tasks__text`,
                      children: [
                        (0, D.jsx)(`span`, {
                          className: `ui-agu-skel-line`,
                          children: (0, D.jsx)(u, { width: e, height: 10 }),
                        }),
                        (0, D.jsx)(`span`, {
                          className: `ui-agu-skel-meta`,
                          children: (0, D.jsx)(u, { width: t, height: 8 }),
                        }),
                      ],
                    }),
                    (0, D.jsx)(u, { width: 48, height: 10 }),
                  ],
                },
                n,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function ue({ group: e, total: t, daysInMonth: n, money: r, labels: i }) {
  let a = e.last ? Math.round(((e.amount - e.last) / e.last) * 100) : null,
    o = e.days ?? [],
    s = Math.max(...o, 0) || 1,
    c = [...(e.tasks ?? [])].sort((e, t) => t.cost - e.cost).slice(0, 5),
    [l, u] = (0, E.useState)(null);
  return (0, D.jsxs)(`div`, {
    className: `ui-agu-panel`,
    style: { "--agu-tone": P(e.tone) },
    "aria-label": e.name,
    children: [
      (0, D.jsxs)(`div`, {
        className: `ui-agu-panel__head`,
        children: [
          (0, D.jsx)(`span`, {
            className: `ui-agu-group__mark`,
            "aria-hidden": `true`,
          }),
          (0, D.jsx)(`h2`, {
            className: `ui-agu-panel__title`,
            dir: `auto`,
            title: e.name,
            children: e.name,
          }),
        ],
      }),
      (0, D.jsxs)(`div`, {
        className: `ui-agu-panel__sum`,
        children: [
          (0, D.jsx)(`span`, {
            className: `ui-agu-num ui-agu-panel__amount`,
            children: (0, D.jsx)(K, { text: r.format(e.amount), n: e.amount }),
          }),
          (0, D.jsxs)(`span`, {
            className: `ui-agu-faint`,
            children: [
              Math.round((e.amount / (t || 1)) * 100),
              `% `,
              F(i.share, { month: i.month }),
            ],
          }),
          a != null &&
            (0, D.jsxs)(`span`, {
              className: `ui-agu-change ui-agu-num`,
              "data-up": a > 0 ? `` : void 0,
              children: [B(e.amount, e.last ?? 1), ` `, i.vsLast],
            }),
        ],
      }),
      o.length > 0 &&
        (0, D.jsxs)(`section`, {
          className: `ui-agu-section`,
          "aria-label": i.dayByDay,
          children: [
            (0, D.jsx)(`h3`, {
              className: `ui-agu-label`,
              children: i.dayByDay,
            }),
            (0, D.jsx)(`div`, {
              className: `ui-agu-bars`,
              "aria-hidden": `true`,
              onPointerLeave: () => u(null),
              children: Array.from({ length: n }, (e, t) =>
                (0, D.jsx)(
                  `span`,
                  {
                    className: `ui-agu-bars__day`,
                    "data-future": t >= o.length || void 0,
                    "data-at": l === t || void 0,
                    onPointerEnter: () => t < o.length && u(t),
                    children: (0, D.jsx)(`span`, {
                      style: {
                        height:
                          t < o.length
                            ? `${Math.max(3, (o[t] / s) * 100)}%`
                            : `3px`,
                      },
                    }),
                  },
                  t,
                ),
              ),
            }),
            (0, D.jsx)(`p`, {
              className: `ui-agu-bars__read ui-agu-num`,
              children:
                l == null
                  ? `${i.monthShort} 1 – ${i.monthShort} ${o.length} · ${r.format(z(o))}`
                  : `${i.monthShort} ${l + 1} · ${r.format(o[l])}`,
            }),
          ],
        }),
      c.length > 0 &&
        (0, D.jsxs)(`section`, {
          className: `ui-agu-section`,
          "aria-label": i.biggest,
          children: [
            (0, D.jsx)(`h3`, {
              className: `ui-agu-label`,
              children: i.biggest,
            }),
            (0, D.jsx)(`ul`, {
              className: `ui-agu-card ui-agu-tasks`,
              children: c.map((e) =>
                (0, D.jsxs)(
                  `li`,
                  {
                    children: [
                      (0, D.jsxs)(`span`, {
                        className: `ui-agu-tasks__text`,
                        children: [
                          (0, D.jsx)(`span`, {
                            className: `ui-agu-tasks__title`,
                            dir: `auto`,
                            title: e.title,
                            children: e.title,
                          }),
                          (0, D.jsx)(`span`, {
                            className: `ui-agu-tasks__runs`,
                            children:
                              e.runs === 1
                                ? i.runOne
                                : F(i.runsN, { n: I.format(e.runs) }),
                          }),
                        ],
                      }),
                      (0, D.jsx)(`span`, {
                        className: `ui-agu-num ui-agu-tasks__cost`,
                        children: r.format(e.cost),
                      }),
                    ],
                  },
                  e.title,
                ),
              ),
            }),
          ],
        }),
    ],
  });
}
var de = `/* CSS extracted to .css */`,
  X = (e) => r(e === `Inbox` ? `Agent Inbox` : e),
  Z = [
    {
      task: `Ingest pipeline`,
      project: `northwind`,
      model: `sonnet`,
      cost: 0.42,
    },
    { task: `Support triage`, project: `platform`, model: `haiku`, cost: 0.06 },
    { task: `Benchmark suite`, project: `evalkit`, model: `opus`, cost: 1.84 },
    {
      task: `Client dashboard`,
      project: `northwind`,
      model: `sonnet`,
      cost: 0.67,
    },
    {
      task: `Billing webhooks`,
      project: `platform`,
      model: `sonnet`,
      cost: 0.35,
    },
  ],
  Q = (e, t, n) =>
    e.map((e) =>
      e.id === t
        ? {
            ...e,
            amount: Math.round((e.amount + n) * 100) / 100,
            days: e.days?.map((e, t, r) =>
              t === r.length - 1 ? Math.round((e + n) * 100) / 100 : e,
            ),
          }
        : e,
    );
function $() {
  let [e, t] = (0, E.useState)(M),
    [r, i] = (0, E.useState)(A),
    [a, o] = (0, E.useState)(j),
    [s, c] = (0, E.useState)(null),
    [l, u] = (0, E.useState)({ tasks: 186, runs: 1284, tokens: 482e5 });
  return (
    (0, E.useEffect)(() => {
      let e = 0,
        n = window.setInterval(() => {
          let n = Z[e % Z.length];
          (e++,
            t((e) =>
              e.map((t, r) =>
                r === e.length - 1 ? Math.round((t + n.cost) * 100) / 100 : t,
              ),
            ),
            i((e) => Q(e, n.project, n.cost)),
            o((e) => Q(e, n.model, n.cost)),
            c({ id: `run-${e}`, task: n.task, cost: n.cost }),
            u((e) => ({
              ...e,
              runs: e.runs + 1,
              tokens: e.tokens + Math.round(n.cost * 18e4),
            })));
        }, 3400);
      return () => window.clearInterval(n);
    }, []),
    (0, D.jsx)(n, {
      empty: !0,
      children: (t, n) =>
        (0, D.jsx)(W, {
          loading: t,
          empty: n,
          days: e,
          projects: r,
          models: a,
          stats: l,
          latest: s,
          onNavigate: X,
        }),
    })
  );
}
export { $ as default };

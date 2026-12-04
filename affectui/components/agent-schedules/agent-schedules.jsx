import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { n } from "./DemoStage-CUJrsS8f.js";
import { g as r } from "./index-CkutvXn_.js";
import {
  $ as i,
  I as a,
  J as o,
  a as s,
  h as c,
  k as l,
  l as u,
  t as d,
  u as f,
} from "./component-C7vcCqI6.js";
import { t as p } from "./ArrowTurnBackwardIcon-DCwlFOVa.js";
import { t as m } from "./Brain02Icon-exdxazs8.js";
import { t as h } from "./Calendar03Icon-DcAo2VXN.js";
import { t as g } from "./InboxIcon-D_iyndaC.js";
import { t as _ } from "./Message01Icon-FiGHuXZQ.js";
import { t as v } from "./PauseIcon-BAcesne6.js";
import { t as y } from "./PlayIcon-CqJmaCBZ.js";
import { t as b } from "./RepeatIcon-CJJ1C8N9.js";
import { t as x } from "./Shield01Icon-iyirrSiu.js";
import { t as S } from "./Task01Icon--SkBCIpN.js";
var C = e(),
  w = t(),
  T = [
    { label: `Thread`, icon: _ },
    { label: `Inbox`, icon: g, count: 5 },
    { label: `Tasks`, icon: o },
    { label: `Memory`, icon: m },
  ],
  E = [
    {
      label: `Workspace`,
      items: [
        { label: `Schedules`, icon: h },
        { label: `Activity`, icon: S },
        { label: `Usage`, icon: i },
        { label: `Permissions`, icon: x },
        { label: `Settings`, icon: a },
      ],
    },
  ],
  D = 6e4,
  O = 60 * D,
  k = 24 * O,
  A = (e, t, n = 0) => {
    let r = new Date();
    return (r.setDate(r.getDate() + n), r.setHours(e, t, 0, 0), r.getTime());
  },
  j = (e, t, n = () => !0, r = 1, i = 4) => {
    let a = [];
    for (
      let r = -7;
      r <= 14 && a.filter((e) => e > Date.now()).length < i;
      r++
    ) {
      let i = A(e, t, r);
      n(new Date(i).getDay()) && a.push(i);
    }
    return [
      ...a.filter((e) => e <= Date.now()).slice(-r),
      ...a.filter((e) => e > Date.now()),
    ];
  },
  M = (e) => e >= 1 && e <= 5,
  N = new Intl.DateTimeFormat(`en`, {
    hour: `numeric`,
    minute: `2-digit`,
    hour12: !1,
  }),
  P = new Intl.DateTimeFormat(`en`, { weekday: `long` }),
  F = () => {
    let e = Date.now(),
      t = e + 6e3,
      n = [];
    for (let e = 0; e <= 1; e++)
      for (let t = 8; t <= 20; t += 2) n.push(A(t, 0, e));
    let r = (() => {
        let e = new Date();
        return (
          e.setMonth(e.getMonth() + 1, 1),
          e.setHours(9, 0, 0, 0),
          e.getTime()
        );
      })(),
      i = j(16, 0, (e) => e === 5, 1, 2),
      a = (t) => t.filter((t) => t <= e).pop() ?? e - 7 * k,
      o = j(7, 45, M),
      s = j(16, 30, M),
      c = j(2, 0);
    return [
      {
        id: `scan`,
        name: `Competitor scan`,
        project: `Northwind`,
        tone: `orange`,
        prompt: `Check the nine makers' sites and shops for new prices, models and campaigns – and tell me what changed since last week.`,
        cadence: `Every ${P.format(t)} at ${N.format(t)}`,
        runs: [t - 7 * k, t, t + 7 * k],
        duration: 9e3,
        cost: 3.1,
        history: [
          {
            at: t - 7 * k,
            outcome: `done`,
            summary: `2 makers cut prices, 1 new model`,
            cost: 3.42,
          },
          {
            at: t - 14 * k,
            outcome: `done`,
            summary: `Nothing changed`,
            cost: 2.8,
          },
          {
            at: t - 21 * k,
            outcome: `failed`,
            summary: `Three shops blocked the browser`,
            cost: 1.2,
          },
        ],
      },
      {
        id: `triage`,
        name: `Inbox triage`,
        project: `Platform`,
        tone: `purple`,
        prompt: `Sort new support emails: answer the easy ones, label the rest and put anything urgent in my Inbox.`,
        cadence: `Every 2 hours, 8:00 – 20:00`,
        runs: n,
        duration: 2 * D,
        cost: 0.18,
        history: [
          {
            at: a(n),
            outcome: `done`,
            summary: `Answered 6, labeled 11`,
            cost: 0.21,
          },
          {
            at: a(n) - 2 * O,
            outcome: `needs`,
            summary: `1 refund over 50 € waits for you`,
            cost: 0.16,
          },
        ],
      },
      {
        id: `numbers`,
        name: `Northwind numbers`,
        project: `Northwind`,
        tone: `orange`,
        prompt: `Refresh the client dashboard so it's ready before their team opens it at 8:30.`,
        cadence: `Every weekday at 7:45`,
        runs: o,
        duration: 4 * D,
        cost: 0.42,
        history: [
          {
            at: a(o),
            outcome: `done`,
            summary: `Dashboard ready 4 minutes later`,
            cost: 0.4,
          },
        ],
      },
      {
        id: `standup`,
        name: `Standup notes`,
        project: `Platform`,
        tone: `purple`,
        prompt: `Collect what moved since yesterday from GitHub and Slack and post a short note in #platform.`,
        cadence: `Every weekday at 16:30`,
        runs: s,
        duration: 3 * D,
        cost: 0.26,
        history: [
          {
            at: a(s),
            outcome: `done`,
            summary: `Posted in #platform`,
            cost: 0.24,
          },
        ],
      },
      {
        id: `weekly`,
        name: `Weekly update`,
        project: `Northwind`,
        tone: `orange`,
        prompt: `Draft the weekly update for Priya – what shipped, what needs her answer – and ask me before sending it.`,
        cadence: `Every Friday at 16:00`,
        runs: i,
        cost: 0.55,
        history: [
          {
            at: a(i),
            outcome: `needs`,
            summary: `Draft waits for your OK`,
            cost: 0.51,
          },
        ],
      },
      {
        id: `evals`,
        name: `Nightly evals`,
        project: `Evalkit`,
        tone: `teal`,
        prompt: `Run the benchmark suite on the latest build and post the scores.`,
        cadence: `Every night at 2:00`,
        runs: c,
        paused: !0,
        cost: 4.8,
        history: [
          {
            at: a(c),
            outcome: `done`,
            summary: `Scores up 1.2 on average`,
            cost: 5.1,
          },
        ],
      },
      {
        id: `invoices`,
        name: `Invoice reminders`,
        project: `Internal`,
        tone: `gray`,
        prompt: `Remind clients whose invoices are more than 14 days late – politely, once.`,
        cadence: `On the 1st of every month`,
        runs: [r],
        cost: 0.3,
        history: [
          {
            at: r - 31 * k,
            outcome: `failed`,
            summary: `Stripe didn't answer – try again`,
            cost: 0.02,
          },
        ],
      },
    ];
  },
  ee = F(),
  te = {
    schedules: `Schedules`,
    aroundNow: `Around now`,
    now: `Now`,
    runningNow: `Running now`,
    next: `Next`,
    nothingNext: `Nothing else in the next 8 hours`,
    more: `Show all`,
    less: `Show less`,
    activity: `Agent activity`,
    perTen: `actions / 10 min`,
    perTenOne: `action / 10 min`,
    paused: `Paused`,
    pause: `Pause`,
    resume: `Resume`,
    runNow: `Run now`,
    skip: `Skip`,
    skipped: `Skipped`,
    restore: `Restore`,
    nextRuns: `Next runs`,
    lastRuns: `Last runs`,
    perRun: `per run`,
    what: `What it does`,
    done: `Done`,
    needs: `Needs you`,
    failed: `Failed`,
    noRuns: `No runs yet`,
    noSchedule: `Nothing open`,
    noScheduleText: `Pick a schedule to see its next runs and how the last ones went.`,
    empty: `No schedules yet`,
    emptyText: `Ask your agent in the Thread to do something every day, week or month – it shows up here.`,
    emptyAction: `Ask in Thread`,
  },
  ne = {},
  I = {
    purple: `var(--ags-c-purple)`,
    orange: `var(--ags-c-orange)`,
    teal: `var(--ags-c-teal)`,
    blue: `var(--ags-c-blue)`,
    amber: `var(--ags-c-amber)`,
    pink: `var(--ags-c-pink)`,
    green: `var(--ags-c-green)`,
    gray: `var(--ags-c-gray)`,
  },
  L = (e) => (e ? (I[e] ?? e) : I.gray),
  R = new Intl.DateTimeFormat(`en`, {
    hour: `2-digit`,
    minute: `2-digit`,
    hour12: !1,
  }),
  z = new Intl.DateTimeFormat(`en`, { weekday: `short` }),
  B = new Intl.DateTimeFormat(`en`, { month: `short`, day: `numeric` }),
  V = new Intl.NumberFormat(`en`, { style: `currency`, currency: `EUR` }),
  H = new Intl.NumberFormat(`en`, {
    style: `currency`,
    currency: `EUR`,
    notation: `compact`,
    maximumFractionDigits: 1,
  }),
  U = (e) => new Date(e).setHours(0, 0, 0, 0),
  W = (e, t) => {
    let n = Math.round((U(e) - U(t)) / k);
    return `${n === 0 ? `Today` : n === 1 ? `Tomorrow` : n === -1 ? `Yesterday` : Math.abs(n) < 7 ? z.format(e) : B.format(e)} ${R.format(e)}`;
  },
  G = (e, t) => {
    let n = Math.round((e - t) / D),
      r = Math.abs(n),
      i =
        r < 1
          ? `now`
          : r < 60
            ? `${r} min`
            : r < 2880
              ? `${Math.round(r / 60)} h`
              : `${Math.round(r / 1440)} days`;
    return r < 1
      ? e > t
        ? `in a moment`
        : `just now`
      : n > 0
        ? `in ${i}`
        : `${i} ago`;
  },
  re = (e) =>
    !!e &&
    (e instanceof HTMLInputElement ||
      e instanceof HTMLTextAreaElement ||
      e.isContentEditable),
  ie = [];
function K({
  workspace: e = `Fieldwork`,
  schedules: t = ee,
  defaultSelected: n = `scan`,
  onPause: r,
  onRunNow: i,
  onSkip: a,
  onSelect: o,
  labels: c = ne,
  loading: f,
  empty: p = !1,
  onNavigate: m,
  ...g
}) {
  let v = (0, C.useMemo)(() => ({ ...te, ...c }), [c]),
    y = p && !f ? ie : t,
    [x, S] = (0, C.useState)(y);
  (0, C.useEffect)(() => S(y), [y]);
  let [D, O] = (0, C.useState)(n),
    [k, A] = (0, C.useState)([]),
    [j, M] = (0, C.useState)(() => Date.now()),
    [N, P] = (0, C.useState)(``),
    F = (0, C.useRef)(null),
    I = (0, C.useRef)(null),
    L =
      !f &&
      x.some(
        (e) =>
          !e.paused &&
          e.runs.some((t) => t > j - (e.duration ?? 0) && t < j + 3e4),
      );
  (0, C.useEffect)(() => {
    if (f) return;
    if (!L) {
      let e = window.setInterval(() => M(Date.now()), 2e4);
      return () => window.clearInterval(e);
    }
    let e = 0,
      t = 0,
      n = (r) => {
        (r - t > 50 && ((t = r), M(Date.now())),
          (e = window.requestAnimationFrame(n)));
      };
    return (
      (e = window.requestAnimationFrame(n)),
      () => window.cancelAnimationFrame(e)
    );
  }, [L, f]);
  let R = (e) => {
      (P(``), window.setTimeout(() => P(e), 30));
    },
    z = (e, t) => `${e}@${t}`,
    B = (e) =>
      e.paused
        ? void 0
        : e.runs
            .filter((t) => t > j && !k.includes(z(e.id, t)))
            .sort((e, t) => e - t)[0],
    V = [...x].sort((e, t) => (B(e) ?? 1 / 0) - (B(t) ?? 1 / 0)),
    H = x.find((e) => e.id === D) ?? null,
    U = (e, t) => {
      let n = x.find((t) => t.id === e);
      n &&
        (S((n) => n.map((n) => (n.id === e ? { ...n, paused: t } : n))),
        R(`${n.name}: ${t ? v.paused : v.resume}`),
        r?.(e, t));
    },
    W = (e) => {
      let t = x.find((t) => t.id === e);
      if (!t) return;
      let n = Date.now();
      (S((t) =>
        t.map((t) =>
          t.id === e
            ? { ...t, runs: [...t.runs, n], duration: t.duration ?? 8e3 }
            : t,
        ),
      ),
        M(n),
        R(`${t.name}: ${v.runningNow}`),
        i?.(e));
    },
    G = (e, t) => {
      let n = z(e, t),
        r = k.includes(n);
      (A((e) => (r ? e.filter((e) => e !== n) : [...e, n])), a?.(e, t, !r));
    },
    K = l({
      tabs: [
        {
          id: `schedule`,
          title: (!f && H?.name) || v.schedules,
          icon: b,
          content: f
            ? (0, w.jsx)(oe, { labels: v })
            : H
              ? (0, w.jsx)(
                  fe,
                  {
                    schedule: H,
                    now: j,
                    skipped: k,
                    skipKey: z,
                    labels: v,
                    onPause: (e) => U(H.id, e),
                    onRunNow: () => W(H.id),
                    onSkip: (e) => G(H.id, e),
                  },
                  H.id,
                )
              : (0, w.jsx)(`div`, {
                  className: `ui-ags-panel ui-ags-panel--empty`,
                  children: (0, w.jsx)(s, {
                    bare: !0,
                    title: v.noSchedule,
                    text: v.noScheduleText,
                  }),
                }),
        },
      ],
      defaultTabs: [`schedule`],
      newTab: !1,
    }),
    q = (e) => {
      (O(e), K.show(`schedule`), o?.(e));
    },
    J = () => [...(I.current?.querySelectorAll(`.ui-ags-row__main`) ?? [])],
    Y = (e) => {
      let t = J();
      if (!t.length) return;
      let n = t.indexOf(document.activeElement);
      (n < 0
        ? (t.find((e) => e.dataset.id === D) ?? t[0])
        : t[Math.min(t.length - 1, Math.max(0, n + e))]
      )?.focus();
    },
    X = (e) => {
      if (
        e.defaultPrevented ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.isComposing
      )
        return;
      let t = document.activeElement;
      if ((t && t !== document.body && !F.current?.contains(t)) || re(t))
        return;
      let n = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      (n === `j` || n === `k`) && (e.preventDefault(), Y(n === `j` ? 1 : -1));
    },
    Z = (0, C.useRef)(X);
  ((Z.current = X),
    (0, C.useEffect)(() => {
      let e = (e) => Z.current(e);
      return (
        window.addEventListener(`keydown`, e),
        () => window.removeEventListener(`keydown`, e)
      );
    }, []));
  let Q = (e) => {
      (e.key === `ArrowDown` || e.key === `ArrowUp`) &&
        (e.preventDefault(), Y(e.key === `ArrowDown` ? 1 : -1));
    },
    $ = x.filter((e) => !e.paused).length;
  return (0, w.jsxs)(d, {
    active: `Schedules`,
    nav: T,
    groups: E,
    workspace: e,
    workspaceMeta: `Pro · Personal`,
    sideCards: !1,
    workArea: K,
    panelTitle: `Schedule`,
    panelWidth: { default: 380, min: 300, max: 520 },
    onNavigate: m,
    ...g,
    children: [
      (0, w.jsx)(`style`, {
        href: `ui-screen-agent-schedules`,
        precedence: `default`,
        children: me,
      }),
      (0, w.jsxs)(`div`, {
        ref: F,
        className: `ui-ags`,
        children: [
          (0, w.jsxs)(`header`, {
            className: `ui-ags-head`,
            children: [
              (0, w.jsx)(`h1`, {
                className: `ui-ags-title`,
                children: v.schedules,
              }),
              !f &&
                (0, w.jsxs)(`span`, {
                  className: `ui-ags-num ui-ags-faint`,
                  children: [$, ` / `, x.length],
                }),
            ],
          }),
          (0, w.jsx)(`div`, {
            className: `ui-ags-scroll`,
            children: (0, w.jsx)(`div`, {
              className: `ui-ags-page`,
              children: f
                ? (0, w.jsx)(ae, { labels: v })
                : x.length === 0
                  ? (0, w.jsx)(s, {
                      icon: h,
                      title: v.empty,
                      text: v.emptyText,
                      action: (0, w.jsxs)(`button`, {
                        type: `button`,
                        className: `ui-ags-btn`,
                        onClick: () => m?.(`Thread`),
                        children: [
                          (0, w.jsx)(u, { icon: _, size: 14 }),
                          v.emptyAction,
                        ],
                      }),
                    })
                  : (0, w.jsxs)(w.Fragment, {
                      children: [
                        (0, w.jsx)(le, {
                          schedules: x,
                          now: j,
                          skipped: k,
                          skipKey: z,
                          labels: v,
                          onOpen: q,
                        }),
                        (0, w.jsxs)(`section`, {
                          className: `ui-ags-section`,
                          "aria-labelledby": `ui-ags-list-h`,
                          children: [
                            (0, w.jsx)(`h2`, {
                              id: `ui-ags-list-h`,
                              className: `ui-ags-label`,
                              children: v.schedules,
                            }),
                            (0, w.jsx)(`ul`, {
                              ref: I,
                              className: `ui-ags-rows`,
                              onKeyDown: Q,
                              children: V.map((e) =>
                                (0, w.jsx)(
                                  ue,
                                  {
                                    schedule: e,
                                    next: B(e),
                                    now: j,
                                    labels: v,
                                    selected: e.id === D,
                                    onOpen: () => q(e.id),
                                    onPause: (t) => U(e.id, t),
                                  },
                                  e.id,
                                ),
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
            }),
          }),
          (0, w.jsx)(`p`, {
            className: `ui-ags-sr`,
            role: `status`,
            "aria-live": `polite`,
            children: N,
          }),
        ],
      }),
    ],
  });
}
var q = [124, 96, 140, 112, 104, 120, 132],
  J = [132, 176, 148, 160, 120, 104, 188],
  Y = [112, 128, 104, 120, 136, 116, 100];
function X({ h: e, w: t, small: n, className: r }) {
  return (0, w.jsx)(`span`, {
    className: r ? `ui-ags-skel-line ${r}` : `ui-ags-skel-line`,
    style: e ? { height: e } : void 0,
    children: (0, w.jsx)(c, { width: t, height: n ? 8 : 10 }),
  });
}
function ae({ labels: e }) {
  return (0, w.jsxs)(w.Fragment, {
    children: [
      (0, w.jsxs)(`section`, {
        className: `ui-ags-section`,
        "aria-labelledby": `ui-ags-now-h`,
        children: [
          (0, w.jsx)(`h2`, {
            id: `ui-ags-now-h`,
            className: `ui-ags-label`,
            children: e.aroundNow,
          }),
          (0, w.jsxs)(f, {
            label: e.aroundNow,
            className: `ui-ags-card ui-ags-line`,
            children: [
              (0, w.jsxs)(`div`, {
                className: `ui-ags-line__top ui-ags-skel-top`,
                children: [
                  (0, w.jsx)(`span`, { children: e.activity }),
                  (0, w.jsx)(X, {
                    className: `ui-ags-skel-lh`,
                    w: 88,
                    small: !0,
                  }),
                ],
              }),
              (0, w.jsx)(`div`, {
                className: `ui-ags-chart ui-ags-skel-chart`,
                "data-skel": ``,
                children: (0, w.jsx)(c, { width: `100%`, height: `100%` }),
              }),
              (0, w.jsx)(X, { h: 20, w: 220 }),
            ],
          }),
        ],
      }),
      (0, w.jsxs)(`section`, {
        className: `ui-ags-section`,
        "aria-labelledby": `ui-ags-list-h`,
        children: [
          (0, w.jsx)(`h2`, {
            id: `ui-ags-list-h`,
            className: `ui-ags-label`,
            children: e.schedules,
          }),
          (0, w.jsx)(f, {
            label: e.schedules,
            className: `ui-ags-rows`,
            children: q.map((e, t) =>
              (0, w.jsxs)(
                `div`,
                {
                  className: `ui-ags-row`,
                  "data-skel": ``,
                  children: [
                    (0, w.jsxs)(`div`, {
                      className: `ui-ags-row__main`,
                      children: [
                        (0, w.jsx)(c, { width: 8, height: 8, radius: 2 }),
                        (0, w.jsxs)(`span`, {
                          className: `ui-ags-row__text ui-ags-skel-text`,
                          children: [
                            (0, w.jsx)(X, { h: 20, w: e }),
                            (0, w.jsx)(X, {
                              className: `ui-ags-skel-cadence`,
                              w: J[t],
                            }),
                            (0, w.jsx)(`span`, {
                              className: `ui-ags-row__nextline`,
                              children: (0, w.jsx)(X, {
                                h: 16,
                                w: Y[t],
                                small: !0,
                              }),
                            }),
                          ],
                        }),
                        (0, w.jsx)(`span`, {
                          className: `ui-ags-row__next ui-ags-skel-end`,
                          children: (0, w.jsx)(X, { h: 20, w: Y[t] }),
                        }),
                        (0, w.jsx)(`span`, {
                          className: `ui-ags-row__last`,
                          children: (0, w.jsx)(c, {
                            width: 40,
                            height: 18,
                            radius: 4,
                          }),
                        }),
                        (0, w.jsx)(`span`, {
                          className: `ui-ags-row__cost`,
                          children: (0, w.jsx)(X, {
                            className: `ui-ags-skel-end`,
                            h: 20,
                            w: 32,
                            small: !0,
                          }),
                        }),
                      ],
                    }),
                    (0, w.jsx)(c, { width: 30, height: 18, radius: 9 }),
                  ],
                },
                t,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function oe({ labels: e }) {
  return (0, w.jsxs)(f, {
    label: e.schedules,
    className: `ui-ags-panel`,
    children: [
      (0, w.jsxs)(`div`, {
        className: `ui-ags-panel__head`,
        "data-skel": ``,
        children: [
          (0, w.jsx)(c, {
            className: `ui-ags-skel-mark`,
            width: 8,
            height: 8,
            radius: 2,
          }),
          (0, w.jsxs)(`span`, {
            className: `ui-ags-panel__titles`,
            children: [
              (0, w.jsx)(`span`, {
                className: `ui-ags-skel-line`,
                style: { height: 22 },
                children: (0, w.jsx)(c, { width: 136, height: 12 }),
              }),
              (0, w.jsx)(X, { h: 16, w: 184, small: !0 }),
            ],
          }),
        ],
      }),
      (0, w.jsxs)(`div`, {
        className: `ui-ags-panel__acts`,
        "data-skel": ``,
        children: [
          (0, w.jsx)(c, { width: 92, height: 28, radius: 6 }),
          (0, w.jsx)(c, { width: 72, height: 28, radius: 6 }),
        ],
      }),
      (0, w.jsxs)(`section`, {
        className: `ui-ags-section`,
        "data-skel": ``,
        children: [
          (0, w.jsx)(`h3`, { className: `ui-ags-label`, children: e.what }),
          (0, w.jsxs)(`span`, {
            className: `ui-ags-skel-prompt`,
            children: [
              (0, w.jsx)(X, { h: 20, w: `96%` }),
              (0, w.jsx)(X, { h: 20, w: `72%` }),
            ],
          }),
        ],
      }),
      (0, w.jsxs)(`section`, {
        className: `ui-ags-section`,
        "data-skel": ``,
        children: [
          (0, w.jsx)(`h3`, { className: `ui-ags-label`, children: e.nextRuns }),
          (0, w.jsx)(`div`, {
            className: `ui-ags-card ui-ags-list`,
            children: [120, 104].map((e, t) =>
              (0, w.jsxs)(
                `div`,
                {
                  className: `ui-ags-skel-run`,
                  children: [
                    (0, w.jsx)(c, { width: e, height: 10 }),
                    (0, w.jsx)(c, { width: 56, height: 8 }),
                  ],
                },
                t,
              ),
            ),
          }),
        ],
      }),
      (0, w.jsxs)(`section`, {
        className: `ui-ags-section`,
        "data-skel": ``,
        children: [
          (0, w.jsx)(`h3`, { className: `ui-ags-label`, children: e.lastRuns }),
          (0, w.jsx)(`div`, {
            className: `ui-ags-card ui-ags-history`,
            children: [188, 120, 168].map((e, t) =>
              (0, w.jsxs)(
                `div`,
                {
                  className: `ui-ags-skel-run ui-ags-skel-run--last`,
                  children: [
                    (0, w.jsxs)(`span`, {
                      className: `ui-ags-history__text`,
                      children: [
                        (0, w.jsx)(X, { h: 20, w: e }),
                        (0, w.jsx)(X, {
                          h: 16,
                          w: [112, 96, 104][t],
                          small: !0,
                        }),
                      ],
                    }),
                    (0, w.jsx)(c, { width: 40, height: 18, radius: 4 }),
                  ],
                },
                t,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
var Z = 4 * O,
  Q = 8 * O,
  $ = 10 * D,
  se = (e, t) => {
    let n = e / $,
      r =
        1.3 +
        0.45 * Math.sin(n * 0.7) +
        0.25 * Math.sin(n * 1.9 + 1) +
        0.12 * Math.sin(n * 4.3 + 2);
    for (let n of t)
      for (let t of n.runs) {
        let i = Math.max(n.duration ?? 0, 25 * D);
        e >= t &&
          e <= t + i &&
          (r +=
            (3 + Math.min(6, (n.cost ?? 0.3) * 1.6)) *
            Math.sin((Math.PI * (e - t)) / i));
      }
    return Math.max(0.2, r);
  },
  ce = (e) =>
    e
      .map(([t, n], r) => {
        if (r === 0) return `M${t.toFixed(1)},${n.toFixed(1)}`;
        let [i, a] = e[Math.max(0, r - 2)],
          [o, s] = e[r - 1],
          [c, l] = e[Math.min(e.length - 1, r + 1)],
          u = o + (t - i) / 6,
          d = s + (n - a) / 6,
          f = t - (c - o) / 6,
          p = n - (l - s) / 6;
        return `C${u.toFixed(1)},${d.toFixed(1)} ${f.toFixed(1)},${p.toFixed(1)} ${t.toFixed(1)},${n.toFixed(1)}`;
      })
      .join(``);
function le({
  schedules: e,
  now: t,
  skipped: n,
  skipKey: r,
  labels: i,
  onOpen: a,
}) {
  let o = (0, C.useRef)(null),
    [s, c] = (0, C.useState)(600);
  (0, C.useLayoutEffect)(() => {
    let e = o.current;
    if (!e) return;
    c(e.clientWidth);
    let t = new ResizeObserver(([e]) => c(Math.round(e.contentRect.width)));
    return (t.observe(e), () => t.disconnect());
  }, []);
  let l = t - Z,
    u = t + Q,
    d = (e) => ((e - l) / (u - l)) * s,
    f = e
      .flatMap((e) =>
        e.runs
          .filter(
            (i) =>
              i >= l &&
              i <= u &&
              !n.includes(r(e.id, i)) &&
              !(e.paused && i > t),
          )
          .map((n) => {
            let r = e.duration ?? 0,
              i = n > t ? `next` : t - n < r ? `running` : `ran`;
            return {
              s: e,
              t: n,
              state: i,
              failed: e.history?.some(
                (e) => Math.abs(e.at - n) < D && e.outcome === `failed`,
              ),
              progress: i === `running` ? (t - n) / r : +(i === `ran`),
            };
          }),
      )
      .sort((e, t) => e.t - t.t),
    p = f.filter((e) => e.state === `running`),
    m = f.find((e) => e.state === `next`),
    h = [],
    g = s < 520 ? $ * 2 : $;
  for (let e = Math.ceil(l / g) * g; e < t; e += g) h.push(e);
  let _ = p.reduce(
      (e, n) =>
        e +
        5 *
          Math.min(1, (t - n.t) / 1500) *
          (1 - Math.max(0, (n.progress - 0.85) / 0.15)),
      0,
    ),
    v = [...h.map((t) => se(t, e)), se(t, e) + _],
    y = Math.max(8, ...v) * 1.15,
    b = (e) => 114 - (e / y) * 76,
    x = [0.25, 0.5, 0.75].map((e) => 114 - e * 104),
    S = [...h, t].map((e, t) => [d(e), b(v[t])]),
    T = ce(S),
    E = S[S.length - 1],
    k = `${T}L${E[0].toFixed(1)},114L${S[0][0].toFixed(1)},114Z`,
    A = Math.round(v[v.length - 1]),
    j = [],
    M = s < 420 ? 4 : 2,
    N = new Date(l);
  N.setMinutes(0, 0, 0);
  for (let e = N.getTime() + O; e < u; e += O)
    new Date(e).getHours() % M === 0 && j.push(e);
  let P = E[0] + 190 > s && E[0] > s / 2,
    F = Math.max(80, Math.min(220, P ? E[0] - 14 : s - E[0] - 14));
  return (0, w.jsxs)(`section`, {
    className: `ui-ags-section`,
    "aria-labelledby": `ui-ags-now-h`,
    children: [
      (0, w.jsx)(`h2`, {
        id: `ui-ags-now-h`,
        className: `ui-ags-label`,
        children: i.aroundNow,
      }),
      (0, w.jsxs)(`div`, {
        className: `ui-ags-card ui-ags-line`,
        children: [
          (0, w.jsxs)(`div`, {
            className: `ui-ags-line__top`,
            children: [
              (0, w.jsx)(`span`, { children: i.activity }),
              (0, w.jsxs)(`span`, {
                className: `ui-ags-num`,
                children: [
                  (0, w.jsx)(`b`, { children: A }),
                  ` `,
                  A === 1 ? i.perTenOne : i.perTen,
                ],
              }),
            ],
          }),
          (0, w.jsxs)(`div`, {
            ref: o,
            className: `ui-ags-chart`,
            children: [
              (0, w.jsxs)(`svg`, {
                width: s,
                height: 136,
                viewBox: `0 0 ${s} 136`,
                "aria-hidden": `true`,
                children: [
                  (0, w.jsx)(`defs`, {
                    children: (0, w.jsxs)(`linearGradient`, {
                      id: `ui-ags-fade`,
                      x1: `0`,
                      x2: `0`,
                      y1: `0`,
                      y2: `1`,
                      children: [
                        (0, w.jsx)(`stop`, {
                          offset: `0`,
                          stopColor: `var(--ags-blue)`,
                          stopOpacity: `0.14`,
                        }),
                        (0, w.jsx)(`stop`, {
                          offset: `1`,
                          stopColor: `var(--ags-blue)`,
                          stopOpacity: `0`,
                        }),
                      ],
                    }),
                  }),
                  x.map((e) =>
                    (0, w.jsx)(
                      `line`,
                      {
                        className: `ui-ags-chart__grid`,
                        x1: `0`,
                        x2: s,
                        y1: e,
                        y2: e,
                      },
                      e,
                    ),
                  ),
                  (0, w.jsx)(`line`, {
                    className: `ui-ags-chart__base`,
                    x1: `0`,
                    x2: s,
                    y1: 114,
                    y2: 114,
                  }),
                  f.map((e) =>
                    (0, w.jsxs)(
                      `g`,
                      {
                        className: `ui-ags-marker`,
                        "data-state": e.state,
                        "data-failed": e.failed || void 0,
                        style: { "--ags-tone": L(e.s.tone) },
                        children: [
                          (0, w.jsx)(`line`, {
                            x1: d(e.t),
                            x2: d(e.t),
                            y1: 32,
                            y2: 114,
                          }),
                          e.state === `next`
                            ? (0, w.jsx)(`circle`, {
                                cx: d(e.t),
                                cy: 32,
                                r: `3`,
                              })
                            : (0, w.jsx)(`rect`, {
                                x: d(e.t) - 2.5,
                                y: 29.5,
                                width: `5`,
                                height: `5`,
                                rx: `1`,
                              }),
                        ],
                      },
                      `${e.s.id}@${e.t}`,
                    ),
                  ),
                  (0, w.jsx)(`path`, { className: `ui-ags-chart__area`, d: k }),
                  (0, w.jsx)(`path`, { className: `ui-ags-chart__line`, d: T }),
                  (0, w.jsx)(`circle`, {
                    className: `ui-ags-chart__glow`,
                    cx: E[0],
                    cy: E[1],
                    r: `9`,
                  }),
                  (0, w.jsx)(`circle`, {
                    className: `ui-ags-chart__head`,
                    cx: E[0],
                    cy: E[1],
                    r: `3.5`,
                  }),
                  j.map((e) =>
                    (0, w.jsx)(
                      `text`,
                      {
                        className: `ui-ags-tick`,
                        x: d(e),
                        y: 132,
                        textAnchor: `middle`,
                        children: R.format(e),
                      },
                      e,
                    ),
                  ),
                ],
              }),
              f.map((e) =>
                (0, w.jsx)(
                  `button`,
                  {
                    type: `button`,
                    className: `ui-ags-mark`,
                    style: { left: d(e.t), top: 32 },
                    "aria-label": `${e.s.name}, ${R.format(e.t)}, ${e.state === `running` ? `${i.runningNow}, ${Math.round(e.progress * 100)}%` : e.state === `ran` ? (e.failed ? i.failed : i.done) : G(e.t, t)}`,
                    title: `${e.s.name} · ${R.format(e.t)}`,
                    onClick: () => a(e.s.id),
                  },
                  `b${e.s.id}@${e.t}`,
                ),
              ),
              p.length > 0 &&
                (0, w.jsxs)(`span`, {
                  className: `ui-ags-chip`,
                  "data-flip": P || void 0,
                  style: {
                    left: E[0],
                    top: Math.max(4, E[1] - 46),
                    maxWidth: F,
                  },
                  "aria-hidden": `true`,
                  children: [
                    (0, w.jsx)(`span`, { className: `ui-ags-live` }),
                    (0, w.jsx)(`span`, {
                      className: `ui-ags-chip__name`,
                      children: p[0].s.name,
                    }),
                    (0, w.jsxs)(`span`, {
                      className: `ui-ags-num ui-ags-faint`,
                      children: [Math.round(p[0].progress * 100), `%`],
                    }),
                  ],
                }),
            ],
          }),
          (0, w.jsx)(`p`, {
            className: `ui-ags-line__say`,
            role: `status`,
            children: p.length
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(`span`, {
                      className: `ui-ags-live`,
                      "aria-hidden": `true`,
                    }),
                    (0, w.jsxs)(`b`, { children: [i.runningNow, `:`] }),
                    (0, w.jsx)(`span`, {
                      className: `ui-ags-line__name`,
                      children: p.map((e) => e.s.name).join(`, `),
                    }),
                    (0, w.jsxs)(`span`, {
                      className: `ui-ags-num ui-ags-faint`,
                      children: [`· `, Math.round(p[0].progress * 100), `%`],
                    }),
                  ],
                })
              : m
                ? (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsxs)(`b`, { children: [i.next, `:`] }),
                      (0, w.jsx)(`span`, {
                        className: `ui-ags-line__name`,
                        children: m.s.name,
                      }),
                      (0, w.jsxs)(`span`, {
                        className: `ui-ags-num ui-ags-faint`,
                        children: [`· `, R.format(m.t), `, `, G(m.t, t)],
                      }),
                    ],
                  })
                : (0, w.jsx)(`span`, {
                    className: `ui-ags-faint`,
                    children: i.nothingNext,
                  }),
          }),
        ],
      }),
    ],
  });
}
function ue({
  schedule: e,
  next: t,
  now: n,
  labels: r,
  selected: i,
  onOpen: a,
  onPause: o,
}) {
  let s = e.history?.[0],
    c = s
      ? s.outcome === `done`
        ? r.done
        : s.outcome === `needs`
          ? r.needs
          : r.failed
      : null;
  return (0, w.jsxs)(`li`, {
    className: `ui-ags-row`,
    "data-selected": i || void 0,
    "data-paused": e.paused || void 0,
    style: { "--ags-tone": L(e.tone) },
    children: [
      (0, w.jsxs)(`button`, {
        type: `button`,
        className: `ui-ags-row__main`,
        "data-id": e.id,
        "aria-current": i || void 0,
        "aria-label": `${e.name}, ${e.cadence}, ${e.paused ? r.paused : t ? `next ${W(t, n)}` : ``}${c ? `, last run ${c}` : ``}`,
        onClick: a,
        children: [
          (0, w.jsx)(`span`, {
            className: `ui-ags-row__mark`,
            "aria-hidden": `true`,
          }),
          (0, w.jsxs)(`span`, {
            className: `ui-ags-row__text`,
            children: [
              (0, w.jsx)(`span`, {
                className: `ui-ags-row__name`,
                dir: `auto`,
                title: e.name,
                children: e.name,
              }),
              (0, w.jsx)(`span`, {
                className: `ui-ags-row__cadence`,
                dir: `auto`,
                title: e.cadence,
                children: e.cadence,
              }),
              (0, w.jsx)(`span`, {
                className: `ui-ags-row__nextline ui-ags-num`,
                "aria-hidden": `true`,
                children: e.paused
                  ? r.paused
                  : t
                    ? `${W(t, n)} · ${G(t, n)}`
                    : ``,
              }),
            ],
          }),
          (0, w.jsx)(`span`, {
            className: `ui-ags-row__next ui-ags-num`,
            children: e.paused
              ? (0, w.jsx)(`span`, {
                  className: `ui-ags-faint`,
                  children: r.paused,
                })
              : t
                ? (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(`span`, { children: W(t, n) }),
                      (0, w.jsx)(`span`, {
                        className: `ui-ags-faint ui-ags-row__rel`,
                        children: G(t, n),
                      }),
                    ],
                  })
                : null,
          }),
          (0, w.jsx)(`span`, {
            className: `ui-ags-row__last`,
            children:
              c &&
              (0, w.jsx)(`span`, {
                className: `ui-ags-badge`,
                "data-outcome": s.outcome,
                children: c,
              }),
          }),
          (0, w.jsx)(`span`, {
            className: `ui-ags-row__cost ui-ags-num`,
            title: e.cost == null ? void 0 : V.format(e.cost),
            children:
              e.cost == null
                ? ``
                : e.cost >= 1e3
                  ? H.format(e.cost)
                  : V.format(e.cost),
          }),
        ],
      }),
      (0, w.jsx)(de, {
        on: !e.paused,
        label: `${e.name}: ${e.paused ? r.resume : r.pause}`,
        onChange: (e) => o(!e),
      }),
    ],
  });
}
function de({ on: e, label: t, onChange: n }) {
  return (0, w.jsx)(`button`, {
    type: `button`,
    role: `switch`,
    "aria-checked": e,
    "aria-label": t,
    className: `ui-ags-switch`,
    onClick: () => n(!e),
    children: (0, w.jsx)(`span`, {
      className: `ui-ags-switch__knob`,
      "aria-hidden": `true`,
    }),
  });
}
function fe({
  schedule: e,
  now: t,
  skipped: n,
  skipKey: r,
  labels: i,
  onPause: a,
  onRunNow: o,
  onSkip: s,
}) {
  let c = e.runs
      .filter((e) => e > t)
      .sort((e, t) => e - t)
      .slice(0, 5),
    l = (e.history ?? []).slice(0, 5),
    d = e.runs.some((n) => n <= t && t - n < (e.duration ?? 0));
  return (0, w.jsxs)(`div`, {
    className: `ui-ags-panel`,
    style: { "--ags-tone": L(e.tone) },
    "aria-label": e.name,
    children: [
      (0, w.jsxs)(`div`, {
        className: `ui-ags-panel__head`,
        children: [
          (0, w.jsx)(`span`, {
            className: `ui-ags-row__mark`,
            "aria-hidden": `true`,
          }),
          (0, w.jsxs)(`span`, {
            className: `ui-ags-panel__titles`,
            children: [
              (0, w.jsx)(`h2`, {
                className: `ui-ags-panel__title`,
                dir: `auto`,
                children: e.name,
              }),
              (0, w.jsxs)(`span`, {
                className: `ui-ags-panel__sub`,
                dir: `auto`,
                children: [
                  (0, w.jsx)(u, { icon: b, size: 12 }),
                  e.cadence,
                  e.project ? ` · ${e.project}` : ``,
                ],
              }),
            ],
          }),
        ],
      }),
      (0, w.jsxs)(`div`, {
        className: `ui-ags-panel__acts`,
        children: [
          (0, w.jsxs)(`button`, {
            type: `button`,
            className: `ui-ags-btn ui-ags-btn--dark`,
            disabled: d,
            onClick: o,
            children: [
              (0, w.jsx)(u, { icon: y, size: 14 }),
              (0, w.jsx)(`span`, { children: d ? i.runningNow : i.runNow }),
            ],
          }),
          (0, w.jsxs)(`button`, {
            type: `button`,
            className: `ui-ags-btn`,
            onClick: () => a(!e.paused),
            children: [
              (0, w.jsx)(u, { icon: e.paused ? y : v, size: 14 }),
              (0, w.jsx)(`span`, { children: e.paused ? i.resume : i.pause }),
            ],
          }),
          e.cost != null &&
            (0, w.jsxs)(`span`, {
              className: `ui-ags-faint ui-ags-num ui-ags-panel__cost`,
              children: [V.format(e.cost), ` `, i.perRun],
            }),
        ],
      }),
      e.prompt &&
        (0, w.jsxs)(`section`, {
          className: `ui-ags-section`,
          "aria-label": i.what,
          children: [
            (0, w.jsx)(`h3`, { className: `ui-ags-label`, children: i.what }),
            (0, w.jsx)(pe, { text: e.prompt, labels: i }),
          ],
        }),
      (0, w.jsxs)(`section`, {
        className: `ui-ags-section`,
        "aria-label": i.nextRuns,
        children: [
          (0, w.jsx)(`h3`, { className: `ui-ags-label`, children: i.nextRuns }),
          e.paused
            ? (0, w.jsx)(`p`, { className: `ui-ags-note`, children: i.paused })
            : c.length
              ? (0, w.jsx)(`ul`, {
                  className: `ui-ags-card ui-ags-list`,
                  children: c.map((a) => {
                    let o = n.includes(r(e.id, a));
                    return (0, w.jsxs)(
                      `li`,
                      {
                        "data-skipped": o || void 0,
                        children: [
                          (0, w.jsx)(`span`, {
                            className: `ui-ags-list__when ui-ags-num`,
                            children: W(a, t),
                          }),
                          (0, w.jsx)(`span`, {
                            className: `ui-ags-faint ui-ags-num`,
                            children: o ? i.skipped : G(a, t),
                          }),
                          (0, w.jsx)(`button`, {
                            type: `button`,
                            className: `ui-ags-link`,
                            "aria-label": `${o ? i.restore : i.skip}: ${W(a, t)}`,
                            onClick: () => s(a),
                            children: o
                              ? (0, w.jsxs)(w.Fragment, {
                                  children: [
                                    (0, w.jsx)(u, { icon: p, size: 12 }),
                                    i.restore,
                                  ],
                                })
                              : i.skip,
                          }),
                        ],
                      },
                      a,
                    );
                  }),
                })
              : (0, w.jsx)(`p`, {
                  className: `ui-ags-note`,
                  children: i.noRuns,
                }),
        ],
      }),
      (0, w.jsxs)(`section`, {
        className: `ui-ags-section`,
        "aria-label": i.lastRuns,
        children: [
          (0, w.jsx)(`h3`, { className: `ui-ags-label`, children: i.lastRuns }),
          l.length
            ? (0, w.jsx)(`ul`, {
                className: `ui-ags-card ui-ags-history`,
                children: l.map((e) =>
                  (0, w.jsxs)(
                    `li`,
                    {
                      children: [
                        (0, w.jsxs)(`span`, {
                          className: `ui-ags-history__text`,
                          children: [
                            (0, w.jsx)(`span`, {
                              className: `ui-ags-history__summary`,
                              dir: `auto`,
                              title: e.summary,
                              children: e.summary,
                            }),
                            (0, w.jsxs)(`span`, {
                              className: `ui-ags-faint ui-ags-num`,
                              children: [
                                W(e.at, t),
                                e.cost == null ? `` : ` · ${V.format(e.cost)}`,
                              ],
                            }),
                          ],
                        }),
                        (0, w.jsx)(`span`, {
                          className: `ui-ags-badge`,
                          "data-outcome": e.outcome,
                          children:
                            e.outcome === `done`
                              ? i.done
                              : e.outcome === `needs`
                                ? i.needs
                                : i.failed,
                        }),
                      ],
                    },
                    e.at,
                  ),
                ),
              })
            : (0, w.jsx)(`p`, { className: `ui-ags-note`, children: i.noRuns }),
        ],
      }),
    ],
  });
}
function pe({ text: e, labels: t }) {
  let [n, r] = (0, C.useState)(!1),
    [i, a] = (0, C.useState)(!1),
    o = (0, C.useRef)(null);
  return (
    (0, C.useEffect)(() => {
      let e = o.current;
      e && a(e.scrollHeight > e.clientHeight + 1);
    }, [e]),
    (0, w.jsxs)(`div`, {
      className: `ui-ags-prompt-wrap`,
      children: [
        (0, w.jsx)(`blockquote`, {
          ref: o,
          className: `ui-ags-prompt`,
          "data-open": n || void 0,
          dir: `auto`,
          children: e,
        }),
        (i || n) &&
          (0, w.jsx)(`button`, {
            type: `button`,
            className: `ui-ags-link`,
            "aria-expanded": n,
            onClick: () => r((e) => !e),
            children: n ? t.less : t.more,
          }),
      ],
    })
  );
}
var me = `/* CSS extracted to .css */`,
  he = (e) => r(e === `Inbox` ? `Agent Inbox` : e);
function ge() {
  let [e] = (0, C.useState)(F);
  return (0, w.jsx)(n, {
    empty: !0,
    children: (t, n) =>
      (0, w.jsx)(K, { loading: t, empty: n, schedules: e, onNavigate: he }),
  });
}
export { ge as default };

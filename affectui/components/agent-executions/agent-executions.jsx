import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { n } from "./DemoStage-CUJrsS8f.js";
import { g as r } from "./index-CkutvXn_.js";
import {
  O as i,
  Q as a,
  a as o,
  h as s,
  j as c,
  k as l,
  l as u,
  t as d,
  u as f,
} from "./component-C7vcCqI6.js";
import { t as p } from "./ArrowRight01Icon-CpyfVR64.js";
import { r as m } from "./SidebarLeftIcon-Dl5YDMnT.js";
import { t as h } from "./Clock01Icon-Caopc-kj.js";
import { t as g } from "./DashboardSquare01Icon-CG6hFTdg.js";
import { t as _ } from "./Message01Icon-FiGHuXZQ.js";
import { t as ee } from "./PauseIcon-BAcesne6.js";
import { t as v } from "./PlayCircleIcon-rlIzp4Ky.js";
import { t as te } from "./PlayIcon-CqJmaCBZ.js";
import { t as y } from "./Tick02Icon-BZZvPScA.js";
import { t as ne } from "./ToolsIcon-CUM7s7sY.js";
import { t as b } from "./WebhookIcon-p1-Btwcx.js";
import { t as x } from "./WorkflowSquare01Icon-DzV4LUS6.js";
import { t as re } from "./component.clean-DEur69fm.js";
var ie = [
    [
      `circle`,
      {
        cx: `12`,
        cy: `12`,
        r: `10`,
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
        d: `M12 8V12`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.5`,
        key: `1`,
      },
    ],
    [
      `path`,
      {
        d: `M12.125 15.75H12M12.25 15.75C12.25 15.8881 12.1381 16 12 16C11.8619 16 11.75 15.8881 11.75 15.75C11.75 15.6119 11.8619 15.5 12 15.5C12.1381 15.5 12.25 15.6119 12.25 15.75Z`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.5`,
        key: `2`,
      },
    ],
  ],
  S = [
    [
      `path`,
      {
        d: `M20.5 5.5H9.5C5.78672 5.5 3 8.18503 3 12`,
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
        d: `M3.5 18.5H14.5C18.2133 18.5 21 15.815 21 12`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.5`,
        key: `1`,
      },
    ],
    [
      `path`,
      {
        d: `M18.5 3C18.5 3 21 4.84122 21 5.50002C21 6.15882 18.5 8 18.5 8`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.5`,
        key: `2`,
      },
    ],
    [
      `path`,
      {
        d: `M5.49998 16C5.49998 16 3.00001 17.8412 3 18.5C2.99999 19.1588 5.5 21 5.5 21`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.5`,
        key: `3`,
      },
    ],
  ],
  C = [
    [
      `path`,
      {
        d: `M14 2.20004C13.3538 2.06886 12.6849 2 12 2C11.3151 2 10.6462 2.06886 10 2.20004M21.8 10C21.9311 10.6462 22 11.3151 22 12C22 12.6849 21.9311 13.3538 21.8 14M14 21.8C13.3538 21.9311 12.6849 22 12 22C11.3151 22 10.6462 21.9311 10 21.8M2.20004 14C2.06886 13.3538 2 12.6849 2 12C2 11.3151 2.06886 10.6462 2.20004 10M17.5 3.64702C18.6332 4.39469 19.6053 5.36678 20.353 6.5M20.353 17.5C19.6053 18.6332 18.6332 19.6053 17.5 20.353M6.5 20.353C5.36678 19.6053 4.39469 18.6332 3.64702 17.5M3.64702 6.5C4.39469 5.36678 5.36678 4.39469 6.5 3.64702`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.5`,
        key: `0`,
      },
    ],
  ],
  w = e(),
  T = t(),
  ae = [
    { label: `Overview`, icon: g },
    { label: `Agents`, icon: c },
    { label: `Executions`, icon: v },
    { label: `Workflows`, icon: x },
    { label: `Tools`, icon: ne },
  ],
  oe = [
    {
      id: `triage`,
      name: `Triage agent`,
      color: `#0190FE`,
      model: `Claude Haiku`,
    },
    {
      id: `research`,
      name: `Research agent`,
      color: `#A651F0`,
      model: `Claude Sonnet`,
    },
    {
      id: `billing`,
      name: `Billing agent`,
      color: `#13B3A0`,
      model: `GPT-4.1`,
    },
    {
      id: `writer`,
      name: `Writer agent`,
      color: `#F28A2E`,
      model: `Claude Sonnet`,
    },
    { id: `qa`, name: `QA reviewer`, color: `#EE3E9E`, model: `Gemini Flash` },
  ],
  E = {
    webhook: { label: `Webhook`, icon: b },
    schedule: { label: `Schedule`, icon: h },
    manual: { label: `Manual`, icon: te },
    chat: { label: `Chat`, icon: _ },
    handoff: { label: `Handoff`, icon: p },
  },
  D = {
    done: `Done`,
    running: `Running`,
    waiting: `Needs you`,
    failed: `Failed`,
    queued: `Queued`,
    blocked: `Blocked`,
    canceled: `Canceled`,
  },
  O = 60,
  k = 10,
  A = {
    triage: [`Read ticket`, `Classify`, `Route`],
    research: [`Plan search`, `Call tools`, `Summarize`],
    billing: [`Check policy`, `Approve refund`, `Issue refund`],
    writer: [`Gather context`, `Draft reply`, `Tone check`],
    qa: [`Check facts`, `Score reply`, `Send`],
  },
  se = [
    {
      id: `w0`,
      agent: `writer`,
      title: `Weekly support digest`,
      at: -27,
      dur: 9,
      trigger: `schedule`,
      steps: A.writer,
      cost: 0.42,
      tokens: 38200,
    },
    {
      id: `q0`,
      agent: `qa`,
      title: `Review digest`,
      at: -24,
      dur: 4,
      deps: [`w0`],
      trigger: `handoff`,
      steps: A.qa,
      cost: 0.06,
      tokens: 9400,
    },
    {
      id: `t1`,
      agent: `triage`,
      title: `Ticket #4821 · Refund request`,
      at: -22,
      dur: 2,
      trigger: `webhook`,
      steps: A.triage,
      cost: 0.01,
      tokens: 2100,
    },
    {
      id: `r1`,
      agent: `research`,
      title: `Look up order #1043`,
      at: -20,
      dur: 4.5,
      deps: [`t1`],
      trigger: `handoff`,
      steps: A.research,
      cost: 0.09,
      tokens: 11800,
    },
    {
      id: `b1`,
      agent: `billing`,
      title: `Refund $240 · order #1043`,
      at: -15.5,
      dur: 5,
      deps: [`r1`],
      gate: 0.4,
      ask: `The refund is $240 – over the $200 an agent may give on its own.`,
      trigger: `handoff`,
      steps: A.billing,
      cost: 0.05,
      tokens: 4300,
    },
    {
      id: `w1`,
      agent: `writer`,
      title: `Reply · refund #4821`,
      at: -10,
      dur: 5,
      deps: [`b1`],
      trigger: `handoff`,
      steps: A.writer,
      cost: 0.12,
      tokens: 9900,
    },
    {
      id: `q1`,
      agent: `qa`,
      title: `Review reply #4821`,
      at: -5,
      dur: 3,
      deps: [`w1`],
      trigger: `handoff`,
      steps: A.qa,
      cost: 0.04,
      tokens: 5100,
    },
    {
      id: `t2`,
      agent: `triage`,
      title: `Ticket #4822 · Parcel missing`,
      at: -17,
      dur: 2,
      trigger: `webhook`,
      steps: A.triage,
      cost: 0.01,
      tokens: 1900,
    },
    {
      id: `r2`,
      agent: `research`,
      title: `Carrier tracking #4822`,
      at: -14.5,
      dur: 5,
      deps: [`t2`],
      fail: `DHL tracking API answered 504 Gateway Timeout – gave up after 3 tries`,
      trigger: `handoff`,
      steps: A.research,
      cost: 0.07,
      tokens: 8600,
    },
    {
      id: `w2`,
      agent: `writer`,
      title: `Reply · parcel #4822`,
      at: -8,
      dur: 4,
      deps: [`r2`],
      trigger: `handoff`,
      steps: A.writer,
      cost: 0.1,
      tokens: 8200,
    },
    {
      id: `r4`,
      agent: `research`,
      title: `Competitor pricing scan`,
      at: -8,
      dur: 15,
      trigger: `schedule`,
      steps: A.research,
      cost: 0.61,
      tokens: 54e3,
    },
    {
      id: `t3`,
      agent: `triage`,
      title: `Ticket #4825 · Cancel plan`,
      at: -1.6,
      dur: 3,
      trigger: `chat`,
      steps: A.triage,
      cost: 0.01,
      tokens: 2400,
    },
    {
      id: `b2`,
      agent: `billing`,
      title: `Proration · plan #4825`,
      at: 0,
      dur: 3.5,
      deps: [`t3`],
      trigger: `handoff`,
      steps: A.billing,
      cost: 0.03,
      tokens: 3100,
    },
    {
      id: `w3`,
      agent: `writer`,
      title: `Reply · cancel #4825`,
      at: 2,
      dur: 4,
      deps: [`b2`],
      trigger: `handoff`,
      steps: A.writer,
      cost: 0.11,
      tokens: 9100,
    },
    {
      id: `q3`,
      agent: `qa`,
      title: `Review reply #4825`,
      at: 4,
      dur: 2.5,
      deps: [`w3`],
      trigger: `handoff`,
      steps: A.qa,
      cost: 0.03,
      tokens: 4200,
    },
  ],
  j = [
    `Invoice copy`,
    `Change address`,
    `Damaged item`,
    `Where is my parcel?`,
    `Upgrade plan`,
    `Refund request`,
  ],
  ce = (e, t) => {
    let n = 4826 + e,
      r = j[e % j.length];
    return [
      {
        id: `t-${n}`,
        agent: `triage`,
        title: `Ticket #${n} · ${r}`,
        at: t,
        dur: 2,
        trigger: e % 3 == 1 ? `chat` : `webhook`,
        steps: A.triage,
        cost: 0.01,
        tokens: 2e3,
      },
      {
        id: `w-${n}`,
        agent: `writer`,
        title: `Reply · ${r.toLowerCase()} #${n}`,
        at: t + 2,
        dur: 4,
        deps: [`t-${n}`],
        trigger: `handoff`,
        steps: A.writer,
        cost: 0.11,
        tokens: 9e3,
      },
      {
        id: `q-${n}`,
        agent: `qa`,
        title: `Review reply #${n}`,
        at: t + 6,
        dur: 2.5,
        deps: [`w-${n}`],
        trigger: `handoff`,
        steps: A.qa,
        cost: 0.03,
        tokens: 4e3,
      },
    ];
  };
function le(e, t, n, r, i, a) {
  let o = new Map(e.map((e) => [e.id, e])),
    s = (e) => {
      let t = e;
      for (let e = 0; e < 20 && r[t]; e++) t = r[t];
      return t;
    },
    c = new Map(),
    l = (e) => oe.find((t) => t.id === o.get(e)?.agent)?.name ?? `another run`,
    u = (e) => {
      let r = c.get(e);
      if (r) return r;
      let i = o.get(e),
        a = (i.deps ?? []).map(s).filter((e) => o.has(e)),
        d = -1 / 0,
        f;
      for (let e of a) {
        let t = u(e);
        t.status === `blocked`
          ? ((f = `${l(e)} – itself blocked`), (d = Math.max(d, t.end)))
          : t.status === `failed` || t.status === `canceled`
            ? (f = `${l(e)} – ${t.status}`)
            : Number.isFinite(t.end)
              ? (d = Math.max(d, t.end))
              : (f = `${l(e)} – waiting on you`);
      }
      let p;
      if (f) {
        let e = Math.max(i.at, t, Number.isFinite(d) ? d : -1 / 0);
        p = {
          start: e,
          end: e + i.dur,
          status: `blocked`,
          progress: 0,
          deps: a,
          blockedBy: f,
        };
      } else {
        let r = Math.max(i.at, d),
          o = n[e];
        if (i.gate !== void 0) {
          let e = r + i.dur * i.gate;
          if (!o)
            p =
              t < r
                ? {
                    start: r,
                    end: 1 / 0,
                    status: `queued`,
                    progress: 0,
                    deps: a,
                  }
                : t < e
                  ? {
                      start: r,
                      end: 1 / 0,
                      status: `running`,
                      progress: (t - r) / i.dur,
                      deps: a,
                    }
                  : {
                      start: r,
                      end: 1 / 0,
                      status: `waiting`,
                      progress: i.gate,
                      deps: a,
                    };
          else if (o.ok) {
            let n = Math.max(o.at, e),
              s = n + i.dur * (1 - i.gate);
            p =
              t < s
                ? {
                    start: r,
                    end: s,
                    status: `running`,
                    progress: i.gate + ((t - n) / (s - n)) * (1 - i.gate),
                    deps: a,
                  }
                : { start: r, end: s, status: `done`, progress: 1, deps: a };
          } else
            p = {
              start: r,
              end: Math.max(o.at, r),
              status: `canceled`,
              progress: i.gate,
              deps: a,
            };
        } else {
          let e = r + i.dur;
          p =
            t < r
              ? { start: r, end: e, status: `queued`, progress: 0, deps: a }
              : t < e
                ? {
                    start: r,
                    end: e,
                    status: `running`,
                    progress: (t - r) / i.dur,
                    deps: a,
                  }
                : {
                    start: r,
                    end: e,
                    status: i.fail ? `failed` : `done`,
                    progress: 1,
                    deps: a,
                  };
        }
      }
      return (c.set(e, p), p);
    },
    d = (e) => a + e * 1e3;
  return e.map((e) => {
    let t = u(e.id),
      n = e.steps.length,
      r = e.steps.map((e, r) => {
        let i = r / n,
          a = (r + 1) / n;
        return {
          name: e,
          state:
            t.status === `done` || t.progress >= a - 1e-9
              ? t.status === `failed` && r === n - 1
                ? `failed`
                : `done`
              : t.progress >= i
                ? t.status === `waiting`
                  ? `waiting`
                  : t.status === `canceled`
                    ? `skipped`
                    : t.status === `running`
                      ? `running`
                      : `queued`
                : t.status === `canceled` || t.status === `failed`
                  ? `skipped`
                  : `queued`,
        };
      }),
      a = [
        ...(t.status === `queued` || t.status === `blocked`
          ? []
          : [
              {
                text:
                  e.trigger === `handoff`
                    ? `Picked up a handoff`
                    : `Started by ${E[e.trigger].label.toLowerCase()}`,
                at: d(t.start),
              },
            ]),
        ...(t.status === `waiting`
          ? [
              {
                text: `Stopped to ask you`,
                at: d(t.start + e.dur * (e.gate ?? 0)),
              },
            ]
          : []),
        ...(i[e.id] ?? []),
        ...(t.status === `failed`
          ? [{ text: `Failed at “${e.steps[n - 1]}”`, at: d(t.end) }]
          : []),
        ...(t.status === `done` ? [{ text: `Finished`, at: d(t.end) }] : []),
      ].sort((e, t) => e.at - t.at),
      o =
        t.status === `queued` || t.status === `blocked`
          ? 0
          : Math.max(0.15, t.progress);
    return {
      id: e.id,
      title: e.title,
      agent: e.agent,
      trigger: e.trigger,
      start: d(t.start),
      end: Number.isFinite(t.end) ? d(t.end) : void 0,
      status: t.status,
      progress: t.progress,
      dependsOn: t.deps,
      retryOf: e.retryOf,
      cost: e.cost * o,
      tokens: Math.round(e.tokens * o),
      steps: r,
      error: t.status === `failed` ? e.fail : void 0,
      ask: t.status === `waiting` ? e.ask : void 0,
      blockedBy: t.blockedBy,
      activity: a,
    };
  });
}
var ue = new Intl.DateTimeFormat(`en-US`, {
    hour: `2-digit`,
    minute: `2-digit`,
    second: `2-digit`,
    hour12: !1,
  }),
  M = (e) => {
    if (!Number.isFinite(e)) return `–`;
    let t = Math.max(0, Math.round(e / 1e3));
    return t < 60
      ? `${t}s`
      : t < 3600
        ? `${Math.floor(t / 60)}m ${String(t % 60).padStart(2, `0`)}s`
        : t < 86400
          ? `${Math.floor(t / 3600)}h ${String(Math.floor((t % 3600) / 60)).padStart(2, `0`)}m`
          : `${Math.floor(t / 86400)}d ${Math.floor((t % 86400) / 3600)}h`;
  },
  N = (e) =>
    e < 60
      ? `${e}s`
      : e < 3600
        ? `${Math.round(e / 60)}m`
        : e < 86400
          ? `${Math.round(e / 3600)}h`
          : `${Math.round(e / 86400)}d`,
  P = (e, t) => {
    let n = Math.round((e - t) / 1e3),
      r = N(Math.abs(n));
    return n === 0 ? `now` : n > 0 ? `in ${r}` : `${r} ago`;
  },
  de = new Intl.NumberFormat(`en-US`, {
    style: `currency`,
    currency: `USD`,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
  fe = new Intl.NumberFormat(`en-US`, {
    notation: `compact`,
    maximumFractionDigits: 1,
  }),
  F = (e) =>
    e === void 0 || !Number.isFinite(e)
      ? `–`
      : e === 0
        ? `$0`
        : e < 0.01
          ? `<$0.01`
          : de.format(e),
  I = (e) =>
    e === void 0 || !Number.isFinite(e) ? `–` : fe.format(e).replace(`K`, `k`),
  L = (e) => `${Math.min(99, Math.floor(R(e, 0, 1) * 100))}%`,
  R = (e, t, n) => Math.max(t, Math.min(n, e)),
  pe = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  me = (e) => {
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
function z({ id: e, color: t, busy: n }) {
  return (0, T.jsx)(`span`, {
    className: `ui-aex-mark`,
    "data-busy": n || void 0,
    style: t ? { "--m": t } : void 0,
    "aria-hidden": `true`,
    children: me(e).map((e, t) =>
      (0, T.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${pe[t]}ms` } },
        t,
      ),
    ),
  });
}
var B = ({ value: e }) => {
  let t = R(e, 0.06, 1),
    n = 2 * Math.PI * 2.5;
  return (0, T.jsxs)(`svg`, {
    className: `ui-aex-progress`,
    viewBox: `0 0 10 10`,
    "aria-hidden": `true`,
    children: [
      (0, T.jsx)(`circle`, {
        cx: `5`,
        cy: `5`,
        r: `4.25`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.2`,
      }),
      (0, T.jsx)(`circle`, {
        cx: `5`,
        cy: `5`,
        r: `2.5`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `5`,
        strokeDasharray: `${t * n} ${n}`,
        transform: `rotate(-90 5 5)`,
      }),
    ],
  });
};
function V({ run: e }) {
  return (0, T.jsx)(`span`, {
    className: `ui-aex-st`,
    "data-state": e.status,
    "aria-hidden": `true`,
    children:
      e.status === `running`
        ? (0, T.jsx)(B, { value: e.progress })
        : e.status === `done`
          ? (0, T.jsx)(u, { icon: y, size: 13 })
          : e.status === `failed`
            ? (0, T.jsx)(u, { icon: ie, size: 13 })
            : e.status === `waiting`
              ? (0, T.jsx)(u, { icon: h, size: 13 })
              : e.status === `canceled`
                ? (0, T.jsx)(u, { icon: m, size: 13 })
                : (0, T.jsx)(u, { icon: C, size: 13 }),
  });
}
var H = 32,
  he = 120,
  ge = -20,
  _e = 3,
  ve = 8;
function U({
  workspace: e = `Northwind`,
  title: t = `Support Ops`,
  agents: n = oe,
  runs: r,
  now: a,
  defaultOpen: c = `b1`,
  onRetry: p,
  onApprove: m,
  onReject: h,
  onRunNow: g,
  loading: _ = !1,
  empty: y = !1,
  ...ne
}) {
  let b = !r,
    [x] = (0, w.useState)(() => a ?? Date.now()),
    [ie, S] = i(),
    [C, E] = (0, w.useState)(ge),
    [D, A] = (0, w.useState)(!0);
  (0, w.useEffect)(() => {
    if (!b || !D || _ || y) return;
    let e = performance.now(),
      t = 0,
      n = (r) => {
        (E((t) => t + ((r - e) / 1e3) * _e),
          (e = r),
          (t = requestAnimationFrame(n)));
      };
    return ((t = requestAnimationFrame(n)), () => cancelAnimationFrame(t));
  }, [b, D, _, y]);
  let [j, M] = (0, w.useState)(se),
    [N, P] = (0, w.useState)({}),
    [de, fe] = (0, w.useState)({}),
    [F, I] = (0, w.useState)({}),
    L = (0, w.useRef)(0),
    [pe, me] = (0, w.useState)(x);
  (0, w.useEffect)(() => {
    if (b || a !== void 0 || _ || y) return;
    let e = window.setInterval(() => me(Date.now()), 1e3);
    return () => window.clearInterval(e);
  }, [b, a, _, y]);
  let z = a ?? (b ? x + C * 1e3 : pe),
    B = (0, w.useRef)(-14);
  (0, w.useEffect)(() => {
    if (!b || C - B.current < 4 || L.current >= 8) return;
    B.current = C;
    let e = L.current++;
    M((t) => [...t, ...ce(e, C)]);
  }, [b, C]);
  let V = (0, w.useMemo)(
      () =>
        y
          ? []
          : (r ??
            le(
              j.filter((e) => e.at <= C),
              C,
              N,
              de,
              F,
              x,
            )),
      [y, r, j, C, N, de, F, x],
    ),
    U = (0, w.useMemo)(() => new Map(V.map((e) => [e.id, e])), [V]);
  (0, w.useEffect)(() => {
    if (b)
      for (let e of V) {
        if (e.status !== `waiting` || N[e.id]) continue;
        let t = j.find((t) => t.id === e.id);
        t &&
          t.gate !== void 0 &&
          (C - ((e.start - x) / 1e3 + t.dur * t.gate) < ve ||
            (P((t) => ({ ...t, [e.id]: { ok: !0, at: C } })),
            I((t) => ({
              ...t,
              [e.id]: [
                ...(t[e.id] ?? []),
                { text: `Approved by the refund policy`, at: z },
              ],
            }))));
      }
  }, [b, V, N, j, C, x, z]);
  let [W, Ce] = (0, w.useState)(c),
    we = (e) =>
      n.find((t) => t.id === e) ?? { id: e, name: e, color: `#8e8e93` },
    G = V.sort((e, t) => e.start - t.start || e.id.localeCompare(t.id)).map(
      (e) => ({ run: e, agent: we(e.agent) }),
    ),
    Te = (e) => V.filter((t) => t.status === e).length,
    K = z - O * 0.66 * 1e3,
    Ee = K + O * 1e3,
    De = (0, w.useRef)(null),
    [Oe, ke] = (0, w.useState)(0);
  (0, w.useLayoutEffect)(() => {
    let e = De.current;
    if (!e) return;
    let t = new ResizeObserver(() => ke(e.clientWidth));
    return (t.observe(e), ke(e.clientWidth), () => t.disconnect());
  }, [_]);
  let Ae = (e) => ((e - K) / (Ee - K)) * Oe,
    je = [];
  for (let e = Math.ceil(K / (k * 1e3)) * k * 1e3; e <= Ee; e += k * 1e3)
    je.push(e);
  let Me = Math.max(1, Math.ceil(64 / Math.max(1, (k / O) * Oe))),
    Ne = [...V]
      .filter((e) => e.status !== `queued` && e.status !== `blocked`)
      .sort((e, t) => t.start - e.start),
    q = _
      ? void 0
      : ((W ? U.get(W) : void 0) ??
        (b && W === c
          ? (Ne.find((e) => e.status === `waiting`) ?? Ne[0])
          : void 0)),
    Pe = l({
      tabs: [
        {
          id: `run`,
          title: _ ? `Loading` : q ? q.title : `Run`,
          icon: v,
          content: _
            ? (0, T.jsx)(xe, {})
            : q
              ? (0, T.jsx)(
                  be,
                  {
                    run: q,
                    agent: we(q.agent),
                    nowMs: z,
                    byId: U,
                    runs: V,
                    agentOf: we,
                    onPick: (e) => J(e),
                    onDecide: (e) => Re(q, e),
                    onRetry: () => ze(q),
                  },
                  q.id,
                )
              : (0, T.jsx)(`div`, {
                  className: `ui-aex-panel ui-aex-panel--empty`,
                  children: (0, T.jsx)(o, {
                    bare: !0,
                    title: `Nothing open`,
                    text: `Pick a run to see its steps, handoffs and what it cost.`,
                  }),
                }),
        },
      ],
      defaultTabs: [`run`],
      newTab: !1,
    }),
    Fe = (0, w.useRef)(null);
  function Ie(e) {
    if (
      Fe.current?.closest(`.ui-as-app`)?.dataset.panel === `open` &&
      q?.id === e
    ) {
      let e = document.activeElement;
      (Pe.state.close(`p:run`),
        Ce(null),
        e?.matches(`[data-row]`) &&
          window.setTimeout(
            () => e.isConnected && e.focus({ preventScroll: !0 }),
            50,
          ));
    } else J(e);
  }
  function J(e) {
    (Ce(e), Pe.show(`run`));
  }
  let Le = () => {
    if ((g?.(), b)) {
      let e = ce(L.current++, C);
      ((e[0] = { ...e[0], trigger: `manual` }),
        M((t) => [...t, ...e]),
        J(e[0].id));
    }
    S(`Started a run with the last test ticket`);
  };
  function Re(e, t) {
    ((t ? m : h)?.(e),
      b &&
        (P((n) => ({ ...n, [e.id]: { ok: t, at: C } })),
        I((n) => ({
          ...n,
          [e.id]: [
            ...(n[e.id] ?? []),
            { text: t ? `You approved it` : `You rejected it`, at: z },
          ],
        }))),
      S(
        t
          ? `Approved – the runs after it start`
          : `Rejected – the runs after it won't start`,
      ));
  }
  function ze(e) {
    p?.(e);
    let t = b ? j.find((t) => t.id === e.id) : void 0;
    if (t) {
      let e = `${t.id}-r${L.current++}`;
      (M((n) => [
        ...n,
        {
          ...t,
          id: e,
          title: `Retry · ${t.title.replace(/^Retry · /, ``)}`,
          at: C,
          deps: [],
          fail: void 0,
          trigger: `manual`,
          retryOf: t.id,
        },
      ]),
        fe((n) => ({ ...n, [t.id]: e })),
        J(e));
    }
    S(`Retrying – the runs after it will follow`);
  }
  let Be = (0, w.useRef)(null),
    Y = (0, w.useRef)(null),
    X = G.length > he,
    [Ve, He] = (0, w.useState)([0, 60]);
  (0, w.useEffect)(() => {
    let e = Be.current;
    if (!X || !e) return;
    let t = 0,
      n = () => {
        t = 0;
        let n = Y.current;
        if (!n) return;
        let r = n.getBoundingClientRect().top - e.getBoundingClientRect().top,
          i = Math.max(0, Math.floor(-r / H) - 12),
          a = Math.ceil((-r + e.clientHeight) / H) + 12;
        He((e) => (e[0] === i && e[1] === a ? e : [i, a]));
      },
      r = () => {
        t ||= requestAnimationFrame(n);
      };
    (n(), e.addEventListener(`scroll`, r, { passive: !0 }));
    let i = new ResizeObserver(r);
    return (
      i.observe(e),
      () => {
        (e.removeEventListener(`scroll`, r),
          i.disconnect(),
          cancelAnimationFrame(t));
      }
    );
  }, [X, _]);
  let [Z, Ue] = X ? [Ve[0], Math.min(G.length, Ve[1])] : [0, G.length],
    [We, Ge] = (0, w.useState)(null),
    Q = Math.max(
      0,
      G.findIndex((e) => e.run.id === (We ?? q?.id)),
    ),
    Ke = Q >= Z && Q < Ue ? Q : Z,
    qe = (e) => {
      let t = Y.current,
        n = Be.current;
      if (!t || !n) return;
      let r = t.querySelector(`[data-index="${e}"] [data-row]`);
      if (r) return r.focus();
      n.scrollTop +=
        t.getBoundingClientRect().top -
        n.getBoundingClientRect().top +
        e * H -
        n.clientHeight / 2;
      let i = Math.ceil(n.clientHeight / H);
      ((Je.current = e), He([Math.max(0, e - i - 12), e + i + 12]));
    },
    Je = (0, w.useRef)(null);
  (0, w.useEffect)(() => {
    let e = Je.current;
    e !== null &&
      ((Je.current = null),
      Y.current
        ?.querySelector(`[data-index="${e}"] [data-row]`)
        ?.focus({ preventScroll: !0 }));
  });
  let Ye = (e) => {
      let t = Number(
          document.activeElement?.closest(`[data-index]`)?.dataset.index ?? -1,
        ),
        n =
          e.key === `ArrowDown`
            ? t + 1
            : e.key === `ArrowUp`
              ? t - 1
              : e.key === `Home`
                ? 0
                : e.key === `End`
                  ? G.length - 1
                  : null;
      n === null || t < 0 || (e.preventDefault(), qe(R(n, 0, G.length - 1)));
    },
    $ = Te(`waiting`),
    Xe = (0, w.useRef)(Ie);
  Xe.current = Ie;
  let [Ze] = (0, w.useState)(() => (e) => Xe.current(e));
  return (0, T.jsxs)(d, {
    active: `Executions`,
    nav: ae,
    groups: [],
    workspace: e,
    workspaceMeta: `Pro plan`,
    sideCards: !1,
    workArea: Pe,
    panelTitle: `Run`,
    panelWidth: { default: 360, min: 300, max: 520 },
    ...ne,
    children: [
      (0, T.jsx)(`style`, {
        href: `ui-screen-agent-executions`,
        precedence: `default`,
        children: Se,
      }),
      (0, T.jsxs)(`div`, {
        className: `ui-aex`,
        ref: Fe,
        "data-paused": (b && !D) || void 0,
        children: [
          (0, T.jsxs)(`header`, {
            className: `ui-aex-head`,
            children: [
              (0, T.jsx)(`span`, {
                className: `ui-aex-head__titles`,
                children: (0, T.jsx)(`h1`, {
                  className: `ui-aex-head__title`,
                  dir: `auto`,
                  title: t,
                  children: t,
                }),
              }),
              (0, T.jsxs)(`span`, {
                className: `ui-aex-head__acts`,
                children: [
                  b &&
                    (0, T.jsxs)(`button`, {
                      type: `button`,
                      className: `ui-aex-live`,
                      "aria-pressed": D,
                      onClick: () => A((e) => !e),
                      disabled: _ || y,
                      children: [
                        D
                          ? (0, T.jsx)(`i`, {
                              className: `ui-aex-live__dot`,
                              "aria-hidden": `true`,
                            })
                          : (0, T.jsx)(u, { icon: ee, size: 12 }),
                        D ? `Live` : `Paused`,
                      ],
                    }),
                  (0, T.jsx)(re, {
                    size: `md`,
                    variant: `secondary`,
                    icon: (0, T.jsx)(u, { icon: te, size: 14 }),
                    onClick: Le,
                    disabled: _,
                    children: `Run now`,
                  }),
                ],
              }),
            ],
          }),
          (0, T.jsx)(`div`, {
            className: `ui-aex__scroll`,
            ref: Be,
            children: (0, T.jsx)(`div`, {
              className: `ui-aex__in`,
              children: (0, T.jsxs)(`section`, {
                className: `ui-aex-grid`,
                "aria-label": `Runs`,
                children: [
                  (0, T.jsxs)(`div`, {
                    className: `ui-aex-axis`,
                    "aria-hidden": `true`,
                    children: [
                      (0, T.jsx)(`span`, {}),
                      (0, T.jsx)(`span`, {
                        className: `ui-aex-axis__track`,
                        ref: De,
                        children:
                          !_ &&
                          je.map((e, t) =>
                            t % Me === 0
                              ? (0, T.jsx)(
                                  `span`,
                                  {
                                    className: `ui-aex-axis__tick ui-aex-num`,
                                    style: { left: Ae(e) },
                                    children: ue.format(e),
                                  },
                                  e,
                                )
                              : null,
                          ),
                      }),
                    ],
                  }),
                  _
                    ? (0, T.jsx)(f, {
                        label: `Loading the runs`,
                        className: `ui-aex-rows`,
                        children: [0, 1, 2, 3, 4, 5, 6, 7].map((e) =>
                          (0, T.jsxs)(
                            `div`,
                            {
                              className: `ui-aex-row ui-aex-row__main`,
                              "data-skel": ``,
                              children: [
                                (0, T.jsxs)(`span`, {
                                  className: `ui-aex-row__label`,
                                  children: [
                                    (0, T.jsx)(s, {
                                      width: 18,
                                      height: 18,
                                      radius: 5,
                                    }),
                                    (0, T.jsx)(s, {
                                      width: [
                                        90, 140, 110, 100, 130, 80, 120, 96,
                                      ][e],
                                      height: 9,
                                    }),
                                  ],
                                }),
                                (0, T.jsx)(`span`, {
                                  className: `ui-aex-row__track`,
                                  children: (0, T.jsx)(`span`, {
                                    className: `ui-aex-skelbar`,
                                    style: {
                                      left: `${4 + e * 8}%`,
                                      width: `${8 + ((e * 11) % 16)}%`,
                                    },
                                  }),
                                }),
                              ],
                            },
                            e,
                          ),
                        ),
                      })
                    : V.length
                      ? (0, T.jsxs)(`ul`, {
                          className: `ui-aex-rows`,
                          ref: Y,
                          "data-many": X || void 0,
                          onKeyDown: Ye,
                          style: { height: G.length * H },
                          children: [
                            (0, T.jsxs)(`li`, {
                              className: `ui-aex-lines`,
                              "aria-hidden": `true`,
                              children: [
                                (0, T.jsx)(`span`, {}),
                                (0, T.jsxs)(`span`, {
                                  className: `ui-aex-lines__track`,
                                  children: [
                                    je.map((e) =>
                                      (0, T.jsx)(
                                        `i`,
                                        { style: { left: Ae(e) } },
                                        e,
                                      ),
                                    ),
                                    (0, T.jsx)(`b`, {
                                      className: `ui-aex-now`,
                                      style: { left: Ae(z) },
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            G.slice(Z, Ue).map(({ run: e, agent: t }, n) =>
                              (0, T.jsx)(
                                ye,
                                {
                                  index: Z + n,
                                  run: e,
                                  agent: t,
                                  open: q?.id === e.id,
                                  tab: Z + n === Ke,
                                  from: K,
                                  to: Ee,
                                  W: Oe,
                                  nowMs: z,
                                  onPick: Ze,
                                  onFocusRow: Ge,
                                },
                                e.id,
                              ),
                            ),
                          ],
                        })
                      : (0, T.jsx)(`div`, {
                          className: `ui-aex-none`,
                          children: (0, T.jsx)(o, {
                            bare: !0,
                            icon: v,
                            title: `Nothing has run yet`,
                            text: `Once your agents run – by a trigger, a handoff or Run now – each run shows up here in the order it started.`,
                          }),
                        }),
                ],
              }),
            }),
          }),
          (0, T.jsx)(`span`, {
            className: `ui-aex-sr`,
            role: `status`,
            children: $ > 0 ? `${$} run${$ > 1 ? `s` : ``} waiting on you` : ``,
          }),
        ],
      }),
      ie,
    ],
  });
}
var ye = (0, w.memo)(function ({
  index: e,
  run: t,
  agent: n,
  open: r,
  tab: i,
  from: a,
  to: o,
  W: s,
  nowMs: c,
  onPick: l,
  onFocusRow: u,
}) {
  let d = (e) => ((e - a) / (o - a)) * s,
    f = (e) => e.end ?? Math.max(c, e.start + 500),
    p = d(t.start),
    m = Math.max(d(f(t)), p + 4),
    h = Math.max(0, p),
    g = Math.min(s, m),
    _ = g - h > 0,
    ee =
      t.status === `running`
        ? L(t.progress)
        : t.status === `done`
          ? M(f(t) - t.start)
          : t.status === `queued`
            ? P(t.start, c)
            : D[t.status].toLowerCase(),
    v = g > s * 0.84;
  return (0, T.jsx)(`li`, {
    className: `ui-aex-row`,
    "data-open": r || void 0,
    "data-index": e,
    style: { top: e * H },
    children: (0, T.jsxs)(`button`, {
      type: `button`,
      className: `ui-aex-row__main`,
      "data-row": ``,
      tabIndex: i ? 0 : -1,
      "aria-current": r || void 0,
      "aria-expanded": r,
      "aria-label": `${t.title} – ${n.name}, ${D[t.status]}${t.status === `running` ? ` ${L(t.progress)}` : ``}, ${t.status === `queued` || t.status === `blocked` ? `starts` : `started`} ${ue.format(t.start)}`,
      onClick: () => l(t.id),
      onFocus: () => u(t.id),
      children: [
        (0, T.jsxs)(`span`, {
          className: `ui-aex-row__label`,
          children: [
            (0, T.jsx)(`span`, {
              className: `ui-aex-tile`,
              title: n.name,
              children: (0, T.jsx)(z, {
                id: n.id,
                color: n.color,
                busy: t.status === `running`,
              }),
            }),
            (0, T.jsx)(`span`, {
              className: `ui-aex-row__name`,
              dir: `auto`,
              title: t.title,
              children: t.title,
            }),
          ],
        }),
        (0, T.jsxs)(`span`, {
          className: `ui-aex-row__track`,
          children: [
            _ &&
              (0, T.jsxs)(T.Fragment, {
                children: [
                  (0, T.jsx)(`span`, {
                    className: `ui-aex-gbar`,
                    "data-state": t.status,
                    style: { left: h, width: g - h, "--a": n.color },
                    children:
                      (t.status === `running` || t.status === `waiting`) &&
                      (0, T.jsx)(`i`, {
                        style: { width: `${t.progress * 100}%` },
                      }),
                  }),
                  (0, T.jsx)(`span`, {
                    className: `ui-aex-tag ui-aex-num`,
                    "data-state": t.status,
                    style: v ? { right: s - h + 4 } : { left: g + 4 },
                    children: ee,
                  }),
                ],
              }),
            !_ &&
              s > 0 &&
              (0, T.jsx)(`span`, {
                className: `ui-aex-tag ui-aex-num`,
                "data-state": t.status,
                "data-edge": ``,
                style: p >= s ? { right: 0 } : { left: 0 },
                children:
                  p >= s
                    ? P(t.start, c)
                    : t.status === `done`
                      ? `${P(f(t), c)} · ${M(f(t) - t.start)}`
                      : ee,
              }),
          ],
        }),
      ],
    }),
  });
});
function be({
  run: e,
  agent: t,
  nowMs: n,
  byId: r,
  runs: i,
  agentOf: o,
  onPick: s,
  onDecide: c,
  onRetry: l,
}) {
  let d = (e.dependsOn ?? []).map((e) => r.get(e)).filter((e) => !!e),
    f = i.filter((t) => t.dependsOn?.includes(e.id)),
    m = e.status !== `queued` && e.status !== `blocked`,
    h = (e.end ?? n) - e.start,
    g = e.steps?.filter((e) => e.state === `done`).length ?? 0,
    _ = ({ r: e, dir: t }) => {
      let n = o(e.agent);
      return (0, T.jsxs)(`button`, {
        type: `button`,
        className: `ui-aex-hand`,
        onClick: () => s(e.id),
        children: [
          (0, T.jsx)(u, { icon: t === `from` ? a : p, size: 13 }),
          n && (0, T.jsx)(z, { id: n.id, color: n.color }),
          (0, T.jsx)(`span`, { dir: `auto`, children: e.title }),
          (0, T.jsx)(V, { run: e }),
        ],
      });
    };
  return (0, T.jsxs)(`div`, {
    className: `ui-aex-panel`,
    "aria-label": e.title,
    children: [
      (0, T.jsxs)(`div`, {
        className: `ui-aex-panel__head`,
        children: [
          (0, T.jsx)(`span`, {
            className: `ui-aex-tile ui-aex-tile--lg`,
            children:
              t &&
              (0, T.jsx)(z, {
                id: t.id,
                color: t.color,
                busy: e.status === `running`,
              }),
          }),
          (0, T.jsxs)(`span`, {
            className: `ui-aex-panel__titles`,
            children: [
              (0, T.jsx)(`h2`, {
                className: `ui-aex-panel__name`,
                dir: `auto`,
                title: e.title,
                children: e.title,
              }),
              (0, T.jsxs)(`span`, {
                className: `ui-aex-panel__sub`,
                children: [t?.name ?? e.agent, t?.model ? ` · ${t.model}` : ``],
              }),
            ],
          }),
          (0, T.jsx)(`span`, {
            className: `ui-aex-status`,
            "data-state": e.status,
            children: D[e.status],
          }),
        ],
      }),
      (0, T.jsxs)(`dl`, {
        className: `ui-aex-props`,
        children: [
          (0, T.jsx)(`dt`, { children: m ? `Started` : `Starts` }),
          (0, T.jsxs)(`dd`, {
            className: `ui-aex-num`,
            children: [
              ue.format(e.start),
              ` `,
              (0, T.jsx)(`small`, { children: P(e.start, n) }),
            ],
          }),
          (0, T.jsx)(`dt`, { children: `Took` }),
          (0, T.jsx)(`dd`, {
            className: `ui-aex-num`,
            children: m
              ? e.status === `running` || e.status === `waiting`
                ? `${M(h)} so far`
                : M(h)
              : `–`,
          }),
          (0, T.jsx)(`dt`, { children: `Trigger` }),
          (0, T.jsxs)(`dd`, {
            children: [E[e.trigger].label, e.retryOf ? ` · retry` : ``],
          }),
          (0, T.jsx)(`dt`, { children: `Cost` }),
          (0, T.jsxs)(`dd`, {
            className: `ui-aex-num`,
            children: [
              F(e.cost),
              e.tokens !== void 0 &&
                (0, T.jsxs)(`small`, { children: [I(e.tokens), ` tokens`] }),
            ],
          }),
        ],
      }),
      e.status === `waiting` &&
        (0, T.jsxs)(`section`, {
          className: `ui-aex-call`,
          "data-tone": `warn`,
          "aria-label": `Needs you`,
          children: [
            (0, T.jsx)(`p`, {
              dir: `auto`,
              children: e.ask ?? `This run waits for your decision.`,
            }),
            (0, T.jsxs)(`span`, {
              className: `ui-aex-acts`,
              children: [
                (0, T.jsx)(`button`, {
                  type: `button`,
                  className: `ui-aex-btn`,
                  onClick: () => c(!1),
                  children: `Reject`,
                }),
                (0, T.jsxs)(`button`, {
                  type: `button`,
                  className: `ui-aex-btn ui-aex-btn--dark`,
                  onClick: () => c(!0),
                  children: [(0, T.jsx)(u, { icon: y, size: 14 }), `Approve`],
                }),
              ],
            }),
          ],
        }),
      e.status === `failed` &&
        (0, T.jsxs)(`section`, {
          className: `ui-aex-call`,
          "data-tone": `bad`,
          "aria-label": `Error`,
          children: [
            (0, T.jsx)(`p`, {
              dir: `auto`,
              children: e.error ?? `This run failed.`,
            }),
            (0, T.jsx)(`span`, {
              className: `ui-aex-acts`,
              children: (0, T.jsxs)(`button`, {
                type: `button`,
                className: `ui-aex-btn`,
                onClick: l,
                children: [(0, T.jsx)(u, { icon: S, size: 14 }), `Retry`],
              }),
            }),
          ],
        }),
      e.status === `blocked` &&
        e.blockedBy &&
        (0, T.jsxs)(`p`, {
          className: `ui-aex-note`,
          children: [`Waits for `, e.blockedBy, `.`],
        }),
      e.steps &&
        e.steps.length > 0 &&
        (0, T.jsxs)(`section`, {
          className: `ui-aex-panel__section`,
          "aria-label": `Steps`,
          children: [
            (0, T.jsxs)(`h3`, {
              className: `ui-aex-panel__label`,
              children: [
                `Steps `,
                (0, T.jsxs)(`span`, {
                  className: `ui-aex-num`,
                  children: [g, `/`, e.steps.length],
                }),
              ],
            }),
            (0, T.jsx)(`ol`, {
              className: `ui-aex-steps`,
              children: e.steps.map((e, t) =>
                (0, T.jsxs)(
                  `li`,
                  {
                    "data-state": e.state,
                    children: [
                      (0, T.jsx)(`i`, { "aria-hidden": `true` }),
                      (0, T.jsx)(`span`, { dir: `auto`, children: e.name }),
                      (e.state === `running` ||
                        e.state === `failed` ||
                        e.state === `waiting`) &&
                        (0, T.jsx)(`small`, {
                          children:
                            e.state === `waiting`
                              ? `Needs you`
                              : e.state === `failed`
                                ? `Failed`
                                : `Running`,
                        }),
                    ],
                  },
                  t,
                ),
              ),
            }),
          ],
        }),
      d.length + f.length > 0 &&
        (0, T.jsxs)(`section`, {
          className: `ui-aex-panel__section`,
          "aria-label": `Handoffs`,
          children: [
            (0, T.jsx)(`h3`, {
              className: `ui-aex-panel__label`,
              children: `Handoffs`,
            }),
            (0, T.jsxs)(`div`, {
              className: `ui-aex-hands`,
              children: [
                d.map((e) => (0, T.jsx)(_, { r: e, dir: `from` }, e.id)),
                f.map((e) => (0, T.jsx)(_, { r: e, dir: `to` }, e.id)),
              ],
            }),
          ],
        }),
    ],
  });
}
function xe() {
  return (0, T.jsxs)(f, {
    label: `Loading the run`,
    className: `ui-aex-panel`,
    children: [
      (0, T.jsxs)(`div`, {
        className: `ui-aex-panel__head`,
        children: [
          (0, T.jsx)(s, { width: 22, height: 22, radius: 6 }),
          (0, T.jsxs)(`span`, {
            className: `ui-aex-panel__titles`,
            children: [
              (0, T.jsx)(s, { width: 140, height: 10 }),
              (0, T.jsx)(s, { width: 90, height: 8 }),
            ],
          }),
        ],
      }),
      (0, T.jsx)(`div`, {
        className: `ui-aex-props`,
        children: [56, 64, 72, 80].map((e, t) =>
          (0, T.jsxs)(
            `span`,
            {
              style: { display: `contents` },
              children: [
                (0, T.jsx)(s, { width: 44, height: 9 }),
                (0, T.jsx)(s, { width: e, height: 9 }),
              ],
            },
            t,
          ),
        ),
      }),
      (0, T.jsxs)(`div`, {
        className: `ui-aex-panel__section`,
        children: [
          (0, T.jsx)(s, { width: 40, height: 8 }),
          (0, T.jsx)(s, { width: `80%`, height: 9 }),
          (0, T.jsx)(s, { width: `60%`, height: 9 }),
        ],
      }),
    ],
  });
}
var Se = `/* CSS extracted to .css */`;
function W() {
  return (0, T.jsx)(n, {
    empty: !0,
    children: (e, t) => (0, T.jsx)(U, { loading: e, empty: t, onNavigate: r }),
  });
}
export { W as default };

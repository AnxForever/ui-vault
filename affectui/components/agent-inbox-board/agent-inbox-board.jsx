import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { n } from "./DemoStage-CUJrsS8f.js";
import { $t as r, g as i } from "./index-CkutvXn_.js";
import { t as a } from "./AiMagicIcon-C6OZ4wYh.js";
import {
  $ as o,
  H as s,
  I as c,
  J as l,
  O as ee,
  a as u,
  h as d,
  i as te,
  k as ne,
  l as f,
  t as re,
  u as p,
} from "./component-C7vcCqI6.js";
import { t as ie } from "./Brain02Icon-exdxazs8.js";
import { t as m } from "./Calendar03Icon-DcAo2VXN.js";
import { r as ae } from "./SidebarLeftIcon-Dl5YDMnT.js";
import { t as h } from "./InboxIcon-D_iyndaC.js";
import { r as oe } from "./TextItalicIcon-Bf8QbmXo.js";
import { t as se } from "./Message01Icon-FiGHuXZQ.js";
import { t as ce } from "./PlusSignIcon-CwG3nxfu.js";
import { t as le } from "./Search01Icon-uevAzKav.js";
import { t as g } from "./Shield01Icon-iyirrSiu.js";
import { t as _ } from "./Task01Icon--SkBCIpN.js";
import { t as v } from "./Wrench01Icon-C4OgAR_7.js";
var ue = [
    [
      `path`,
      {
        d: `M20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124Z`,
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
        d: `M8.5 2.5V21.5`,
        stroke: `currentColor`,
        strokeWidth: `1.5`,
        key: `1`,
      },
    ],
    [
      `path`,
      {
        d: `M15.5 2.5V21.5`,
        stroke: `currentColor`,
        strokeWidth: `1.5`,
        key: `2`,
      },
    ],
  ],
  de = r(),
  y = e(),
  b = t(),
  fe = [
    { label: `Thread`, icon: se },
    { label: `Inbox`, icon: h, count: 2 },
    { label: `Tasks`, icon: l },
    { label: `Memory`, icon: ie },
    { label: `Skills`, icon: a },
  ],
  pe = [
    {
      label: `Workspace`,
      items: [
        { label: `Schedules`, icon: m },
        { label: `Activity`, icon: _ },
        { label: `Usage`, icon: o },
        { label: `Permissions`, icon: g },
        { label: `Settings`, icon: c },
      ],
    },
  ],
  me = [
    { id: `builder`, name: `Builder`, color: `#0190fe` },
    { id: `reviewer`, name: `Reviewer`, color: `#a651f0` },
    { id: `ops`, name: `Ops`, color: `#13b3a0` },
    { id: `writer`, name: `Writer`, color: `#ee3e9e` },
  ],
  x = 6e4,
  he = (e = Date.now()) => [
    {
      id: `migrate`,
      title: `Migrate users table`,
      description: `Split users into accounts and profiles on Postgres 17. The dry run on staging passed.`,
      agent: `builder`,
      status: `waiting`,
      startedAt: e - 6 * x - 12e3,
      sources: 9,
      tools: 14,
      steps: [
        { label: `Read the schema and 14 migrations`, time: `6m ago` },
        { label: `Wrote migration 0042_split_users`, time: `4m ago` },
        { label: `Dry run on staging – no errors`, time: `2m ago` },
        { label: `Wants to run it on production`, time: `1m ago` },
      ],
    },
    {
      id: `crm`,
      title: `Clean up CRM contacts`,
      description: `Matched 1,312 likely duplicates, then the merge hit the API rate limit.`,
      agent: `ops`,
      status: `failed`,
      elapsed: 161e3,
      sources: 2,
      tools: 6,
      steps: [
        { label: `Loaded 18,240 contacts`, time: `9m ago` },
        { label: `Matched 1,312 likely duplicates`, time: `8m ago` },
        { label: `Merge stopped – API rate limit (429)`, time: `7m ago` },
      ],
    },
    {
      id: `review`,
      title: `Review PR #482`,
      description: `Billing webhooks: reading the diff and the test run, writing comments.`,
      agent: `reviewer`,
      status: `running`,
      startedAt: e - 3 * x - 4e4,
      sources: 12,
      tools: 21,
      steps: [
        { label: `Read 12 changed files`, time: `2m ago` },
        { label: `Ran the test suite – 214 passed`, time: `1m ago` },
        { label: `Writing review comments`, time: `now` },
      ],
    },
    {
      id: `notes`,
      title: `Release notes v2.4`,
      description: `Grouping 23 merged pull requests into features and fixes.`,
      agent: `writer`,
      status: `running`,
      startedAt: e - 1 * x - 18e3,
      sources: 23,
      tools: 5,
      steps: [
        { label: `Collected 23 merged pull requests`, time: `1m ago` },
        { label: `Drafting the highlights`, time: `now` },
      ],
    },
    {
      id: `scan`,
      title: `Dependency audit`,
      description: `Checking 214 packages for known vulnerabilities and outdated majors.`,
      agent: `ops`,
      status: `running`,
      startedAt: e - 42e3,
      sources: 3,
      tools: 4,
      steps: [{ label: `Reading the lockfile`, time: `now` }],
    },
    {
      id: `digest`,
      title: `Weekly metrics digest`,
      description: `Pulled numbers from three dashboards and posted the summary to #metrics.`,
      agent: `writer`,
      status: `done`,
      elapsed: 252e3,
      sources: 3,
      tools: 8,
      steps: [
        { label: `Pulled numbers from 3 dashboards`, time: `22m ago` },
        { label: `Posted to #metrics`, time: `18m ago` },
      ],
    },
    {
      id: `onboarding`,
      title: `Onboarding emails`,
      description: `Rewrote the three welcome emails in the brand voice and scheduled them.`,
      agent: `writer`,
      status: `done`,
      elapsed: 423e3,
      sources: 5,
      tools: 11,
      steps: [
        { label: `Rewrote 3 emails in the brand voice`, time: `1h ago` },
        { label: `Scheduled them in the CRM`, time: `58m ago` },
      ],
    },
  ],
  ge = [
    { id: `needs`, label: `Needs you` },
    { id: `running`, label: `Running` },
    { id: `done`, label: `Done` },
  ],
  S = (e) =>
    e === `waiting` || e === `failed`
      ? `needs`
      : e === `running`
        ? `running`
        : `done`,
  C = {
    waiting: `Waiting for you`,
    failed: `Failed`,
    running: `Running`,
    done: `Done in`,
    stopped: `Stopped`,
  },
  w = (e) => e === `running` || e === `waiting`,
  T = (e) => String(e).padStart(2, `0`),
  E = (e) => {
    let t = Math.max(0, Math.floor(e / 1e3));
    if (t < 60) return `${t}s`;
    let n = Math.floor(t / 60);
    if (n < 60) return `${n}m ${T(t % 60)}s`;
    let r = Math.floor(n / 60);
    return r < 24 ? `${r}h ${T(n % 60)}m` : `${Math.floor(r / 24)}d ${r % 24}h`;
  },
  _e = new Intl.NumberFormat(`en`, {
    notation: `compact`,
    maximumFractionDigits: 1,
  }),
  D = new Intl.NumberFormat(`en`),
  ve = () =>
    typeof window < `u` &&
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  O = `cubic-bezier(0.32, 0.72, 0.24, 1)`,
  ye = (e) =>
    !!e &&
    (e instanceof HTMLInputElement ||
      e instanceof HTMLTextAreaElement ||
      e.isContentEditable),
  k = { subs: new Set(), id: 0 };
function A(e) {
  let [t, n] = (0, y.useState)(() => Date.now());
  return (
    (0, y.useEffect)(() => {
      if (!e) return;
      let t = () => n(Date.now());
      return (
        t(),
        k.subs.add(t),
        (k.id ||= window.setInterval(() => k.subs.forEach((e) => e()), 1e3)),
        () => {
          (k.subs.delete(t),
            k.subs.size || (window.clearInterval(k.id), (k.id = 0)));
        }
      );
    }, [e]),
    t
  );
}
function j({ since: e, fixed: t }) {
  let n = A(e !== void 0);
  return (0, b.jsx)(b.Fragment, { children: E(e === void 0 ? t : n - e) });
}
var M = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  N = (e) => {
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
function P({ id: e, color: t, busy: n }) {
  return (0, b.jsx)(`span`, {
    className: `ui-aib-agent`,
    "data-busy": n || void 0,
    style: t ? { "--aib-mark": t } : void 0,
    "aria-hidden": `true`,
    children: N(e).map((e, t) =>
      (0, b.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${M[t]}ms` } },
        t,
      ),
    ),
  });
}
function F({ status: e }) {
  return (0, b.jsxs)(`svg`, {
    className: `ui-aib-state`,
    "data-status": e,
    viewBox: `0 0 14 14`,
    "aria-hidden": `true`,
    children: [
      e === `running` &&
        (0, b.jsxs)(b.Fragment, {
          children: [
            (0, b.jsx)(`circle`, {
              cx: `7`,
              cy: `7`,
              r: `5`,
              fill: `none`,
              stroke: `currentColor`,
              strokeOpacity: `0.25`,
              strokeWidth: `1.6`,
            }),
            (0, b.jsx)(`path`, {
              d: `M7 2a5 5 0 0 1 5 5`,
              fill: `none`,
              stroke: `currentColor`,
              strokeWidth: `1.6`,
              strokeLinecap: `round`,
            }),
          ],
        }),
      e === `waiting` &&
        (0, b.jsx)(`path`, {
          d: `M7 2.2 12.4 11.4H1.6Z`,
          fill: `currentColor`,
          stroke: `currentColor`,
          strokeWidth: `1.2`,
          strokeLinejoin: `round`,
        }),
      e === `done` &&
        (0, b.jsxs)(b.Fragment, {
          children: [
            (0, b.jsx)(`circle`, {
              cx: `7`,
              cy: `7`,
              r: `5`,
              fill: `none`,
              stroke: `currentColor`,
              strokeWidth: `1.6`,
            }),
            (0, b.jsx)(`circle`, {
              cx: `7`,
              cy: `7`,
              r: `2.6`,
              fill: `currentColor`,
            }),
          ],
        }),
      e === `failed` &&
        (0, b.jsxs)(b.Fragment, {
          children: [
            (0, b.jsx)(`circle`, {
              cx: `7`,
              cy: `7`,
              r: `5.4`,
              fill: `currentColor`,
            }),
            (0, b.jsx)(`path`, {
              d: `M7 4.3v3.1M7 9.6v.1`,
              stroke: `var(--card)`,
              strokeWidth: `1.5`,
              strokeLinecap: `round`,
            }),
          ],
        }),
      e === `stopped` &&
        (0, b.jsxs)(b.Fragment, {
          children: [
            (0, b.jsx)(`circle`, {
              cx: `7`,
              cy: `7`,
              r: `5`,
              fill: `none`,
              stroke: `currentColor`,
              strokeWidth: `1.6`,
            }),
            (0, b.jsx)(`path`, {
              d: `M4.8 7h4.4`,
              stroke: `currentColor`,
              strokeWidth: `1.6`,
              strokeLinecap: `round`,
            }),
          ],
        }),
    ],
  });
}
var I = ({ lane: e }) =>
  (0, b.jsx)(F, {
    status: e === `needs` ? `waiting` : e === `running` ? `running` : `done`,
  });
function be({
  workspace: e = `Fieldwork`,
  tasks: t,
  agents: n = me,
  defaultView: r = `board`,
  defaultOpen: i = `migrate`,
  onApprove: a,
  onReject: o,
  onRetry: c,
  onOpen: l,
  onCreate: ie,
  loading: m,
  empty: ae,
  onNavigate: se,
  ...g
}) {
  let _ = !!ae && !m,
    [x] = (0, y.useState)(() => he()),
    T = t ?? x,
    [E, k] = (0, y.useState)(() => (_ ? [] : T));
  (0, y.useEffect)(() => k(_ ? [] : T), [T, _]);
  let [A, M] = (0, y.useState)(r),
    [N, be] = (0, y.useState)(i),
    [L, R] = (0, y.useState)(`all`),
    [z, Te] = (0, y.useState)([]),
    [Ee, B] = (0, y.useState)(!1),
    [De, V] = ee(),
    H = (0, y.useRef)(null),
    U = (e) => n.find((t) => t.id === e) ?? { id: e, name: e },
    W = E.filter((e) => !z.includes(e.agent)),
    [G, Oe] = (0, y.useState)(() =>
      Object.fromEntries(E.map((e) => [e.id, S(e.status)])),
    ),
    ke = E.map((e) => `${e.id}:${S(e.status)}`).join(`|`);
  (0, y.useEffect)(() => {
    if (!E.some((e) => G[e.id] !== S(e.status))) return;
    let e = window.setTimeout(
      () => Oe(Object.fromEntries(E.map((e) => [e.id, S(e.status)]))),
      ve() || !Object.keys(G).length ? 0 : 900,
    );
    return () => window.clearTimeout(e);
  }, [ke]);
  let Ae = (e) => G[e.id] ?? S(e.status),
    K = (0, y.useRef)(new Map()),
    je = (0, y.useRef)(new Map()),
    q = JSON.stringify(G) + A + L + z.join(),
    J = (0, y.useRef)(q);
  (H.current &&
    J.current !== q &&
    (je.current = new Map(
      [...K.current].map(([e, t]) => [e, t.getBoundingClientRect()]),
    )),
    (0, y.useLayoutEffect)(() => {
      if (J.current !== q && ((J.current = q), !ve()))
        for (let [e, t] of K.current) {
          let n = je.current.get(e);
          if (!n) {
            t.animate(
              [
                { opacity: 0, transform: `translateY(6px)` },
                { opacity: 1, transform: `none` },
              ],
              { duration: 380, easing: O },
            );
            continue;
          }
          let r = t.getBoundingClientRect(),
            i = n.left - r.left,
            a = n.top - r.top;
          (Math.abs(i) < 1 && Math.abs(a) < 1) ||
            t.animate(
              [
                { transform: `translate(${i}px, ${a}px)`, zIndex: 2 },
                { transform: `none`, zIndex: 2 },
              ],
              { duration: 560, easing: O },
            );
        }
    }, [q]));
  let Y = (e, t, n) =>
      k((r) =>
        r.map((r) =>
          r.id === e.id
            ? {
                ...r,
                ...t,
                steps: [...(r.steps ?? []), { label: n, time: `now` }],
              }
            : r,
        ),
      ),
    Me = (e) => {
      (Y(
        e,
        { status: `running`, startedAt: Date.now() },
        `You approved – continuing`,
      ),
        V(`Approved “${e.title}”`),
        a?.(e));
    },
    Ne = (e) => {
      (Y(
        e,
        {
          status: `stopped`,
          elapsed: e.startedAt ? Date.now() - e.startedAt : e.elapsed,
        },
        `You rejected it – stopped`,
      ),
        V(`Stopped “${e.title}”`),
        o?.(e));
    },
    Pe = (e) => {
      (Y(
        e,
        { status: `running`, startedAt: Date.now(), elapsed: void 0 },
        `Retrying`,
      ),
        c?.(e));
    },
    Fe = (e, t) => {
      let n = {
        id: `t${Date.now()}`,
        title: e,
        agent: t,
        status: `running`,
        startedAt: Date.now(),
        sources: 0,
        tools: 0,
        steps: [{ label: `Planning the work`, time: `now` }],
        description: `Just started – reading what it needs.`,
      };
      (k((e) => [n, ...e]),
        B(!1),
        R(`all`),
        V(`${U(t).name} started “${e}”`),
        ie?.(n));
    },
    Ie = () => [...(H.current?.querySelectorAll(`[data-task]`) ?? [])],
    Le = (e) => {
      let t = Ie();
      if (!t.length) return;
      let n = t.indexOf(document.activeElement);
      (n < 0 ? t[0] : t[Math.min(t.length - 1, Math.max(0, n + e))])?.focus();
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
      if (
        (t && t !== document.body && !H.current?.contains(t)) ||
        ye(t) ||
        document.querySelector(`.ui-aib-modal, .ui-as-popover`)
      )
        return;
      let n = e.key.toLowerCase();
      (n === `j` || n === `k`) && (e.preventDefault(), Le(n === `j` ? 1 : -1));
    },
    Re = (0, y.useRef)(X);
  ((Re.current = X),
    (0, y.useEffect)(() => {
      let e = (e) => Re.current(e);
      return (
        window.addEventListener(`keydown`, e),
        () => window.removeEventListener(`keydown`, e)
      );
    }, []));
  let ze = (e) => {
      if (e.key !== `ArrowLeft` && e.key !== `ArrowRight`) return;
      let t = [...e.currentTarget.querySelectorAll(`button`)],
        n =
          t[
            (t.indexOf(document.activeElement) +
              (e.key === `ArrowRight` ? 1 : t.length - 1)) %
              t.length
          ];
      (e.preventDefault(), n?.focus(), n?.click());
    },
    Be = (e) => (t) => {
      t ? K.current.set(e, t) : K.current.delete(e);
    },
    Ve = (e) => {
      let t = w(e.status) ? (e.startedAt ?? Date.now()) : void 0,
        n =
          e.status !== `failed` &&
          (e.status !== `done` || e.elapsed !== void 0);
      return (0, b.jsxs)(`span`, {
        className: `ui-aib-foot`,
        children: [
          (0, b.jsxs)(`span`, {
            className: `ui-aib-foot__state`,
            children: [
              (0, b.jsx)(F, { status: e.status }),
              (0, b.jsx)(`span`, {
                className: `ui-aib-foot__word`,
                children:
                  e.status === `done` && !n
                    ? `Done`
                    : e.status === `waiting`
                      ? `Waiting`
                      : C[e.status],
              }),
              n &&
                (0, b.jsxs)(`span`, {
                  className: `ui-aib-num ui-aib-foot__time`,
                  children: [
                    w(e.status) &&
                      (0, b.jsx)(`span`, {
                        className: `ui-aib-foot__dot`,
                        children: `· `,
                      }),
                    (0, b.jsx)(j, { since: t, fixed: e.elapsed ?? 0 }),
                  ],
                }),
            ],
          }),
          (0, b.jsxs)(`span`, {
            className: `ui-aib-counts`,
            children: [
              e.sources !== void 0 &&
                (0, b.jsxs)(`span`, {
                  title: `Sources read: ${D.format(e.sources)}`,
                  children: [
                    (0, b.jsx)(f, { icon: le, size: 12 }),
                    _e.format(e.sources),
                  ],
                }),
              e.tools !== void 0 &&
                (0, b.jsxs)(`span`, {
                  title: `Tool calls: ${D.format(e.tools)}`,
                  children: [
                    (0, b.jsx)(f, { icon: v, size: 12 }),
                    _e.format(e.tools),
                  ],
                }),
            ],
          }),
        ],
      });
    },
    He = (e) => {
      (be(e), Ge.show(`task`));
    },
    Ue = (e, t) => {
      let n = U(e.agent),
        r = N === e.id;
      return (0, b.jsx)(
        `li`,
        {
          ref: Be(e.id),
          className: `ui-aib-card ui-as-rise`,
          style: { "--i": t },
          "data-status": e.status,
          children: (0, b.jsxs)(`button`, {
            type: `button`,
            className: `ui-aib-card__main`,
            "data-task": e.id,
            "aria-current": r || void 0,
            "aria-label": `${e.title} – ${e.status === `done` ? `Done` : C[e.status]}, ${n.name}`,
            onClick: () => He(e.id),
            children: [
              (0, b.jsxs)(`b`, {
                className: `ui-aib-card__title`,
                children: [
                  (0, b.jsx)(P, {
                    id: n.id,
                    color: n.color,
                    busy: e.status === `running`,
                  }),
                  (0, b.jsx)(`span`, {
                    dir: `auto`,
                    title: e.title,
                    children: e.title,
                  }),
                ],
              }),
              (0, b.jsx)(`span`, {
                className: `ui-aib-card__text`,
                dir: `auto`,
                "data-empty": !e.description || void 0,
                children: e.description || `No description`,
              }),
              Ve(e),
            ],
          }),
        },
        e.id,
      );
    },
    We = (e, t) => {
      let n = U(e.agent),
        r = N === e.id;
      return (0, b.jsx)(
        `li`,
        {
          ref: Be(e.id),
          className: `ui-aib-row ui-as-rise`,
          style: { "--i": t },
          "data-status": e.status,
          children: (0, b.jsxs)(`button`, {
            type: `button`,
            className: `ui-aib-row__main`,
            "data-task": e.id,
            "aria-current": r || void 0,
            "aria-label": `${e.title} – ${e.status === `done` ? `Done` : C[e.status]}, ${n.name}`,
            onClick: () => He(e.id),
            children: [
              (0, b.jsx)(P, {
                id: n.id,
                color: n.color,
                busy: e.status === `running`,
              }),
              (0, b.jsx)(`b`, {
                className: `ui-aib-row__title`,
                dir: `auto`,
                title: e.title,
                children: e.title,
              }),
              (0, b.jsx)(`span`, {
                className: `ui-aib-row__text`,
                dir: `auto`,
                children: e.description,
              }),
              (0, b.jsx)(`span`, {
                className: `ui-aib-row__end`,
                children: Ve(e),
              }),
            ],
          }),
        },
        e.id,
      );
    },
    Z = m ? void 0 : E.find((e) => e.id === N),
    Ge = ne({
      tabs: [
        {
          id: `task`,
          title: m ? `Loading` : Z ? Z.title : `Task`,
          icon: h,
          content: m
            ? (0, b.jsx)(Se, {})
            : Z
              ? (0, b.jsx)(
                  xe,
                  {
                    task: Z,
                    agent: U(Z.agent),
                    onApprove: () => Me(Z),
                    onReject: () => Ne(Z),
                    onRetry: () => Pe(Z),
                    onOpen: l && (() => l(Z)),
                  },
                  Z.id,
                )
              : (0, b.jsx)(`div`, {
                  className: `ui-aib-panel ui-aib-panel--empty`,
                  children: (0, b.jsx)(u, {
                    bare: !0,
                    title: `Nothing open`,
                    text: `Pick a task to see what the agent did and what it needs from you.`,
                  }),
                }),
        },
      ],
      defaultTabs: [`task`],
      newTab: !1,
    }),
    Ke = ge.filter((e) => L === `all` || L === e.id),
    qe = (e) => W.filter((t) => Ae(t) === e),
    Q = (e) => W.filter((t) => S(t.status) === e).length,
    $ = Q(`needs`);
  return (0, b.jsxs)(re, {
    active: `Inbox`,
    nav: fe.map((e) =>
      e.label === `Inbox` ? { ...e, count: m ? void 0 : $ || void 0 } : e,
    ),
    groups: pe,
    workspace: e,
    workspaceMeta: `Pro · Personal`,
    sideCards: !1,
    workArea: Ge,
    panelTitle: `Task`,
    panelWidth: { default: 360, min: 300, max: 520 },
    onNavigate: se,
    ...g,
    children: [
      (0, b.jsx)(`style`, {
        href: `ui-screen-agent-inbox-board`,
        precedence: `default`,
        children: we,
      }),
      (0, b.jsxs)(`div`, {
        ref: H,
        className: `ui-aib`,
        "data-view": A,
        children: [
          (0, b.jsxs)(`div`, {
            className: `ui-aib__toolbar`,
            children: [
              (0, b.jsx)(`span`, {
                className: `ui-aib__scopes`,
                role: `tablist`,
                "aria-label": `Tasks`,
                onKeyDown: ze,
                children: [`all`, `needs`, `running`, `done`].map((e) =>
                  (0, b.jsxs)(
                    `button`,
                    {
                      type: `button`,
                      role: `tab`,
                      "aria-selected": L === e,
                      tabIndex: L === e ? 0 : -1,
                      onClick: () => R(e),
                      children: [
                        e === `all`
                          ? `All tasks`
                          : ge.find((t) => t.id === e).label,
                        !m &&
                          (0, b.jsx)(`span`, {
                            className: `ui-aib-num`,
                            children: e === `all` ? W.length : Q(e),
                          }),
                      ],
                    },
                    e,
                  ),
                ),
              }),
              (0, b.jsxs)(`span`, {
                className: `ui-aib__tools`,
                children: [
                  (0, b.jsx)(te, {
                    align: `end`,
                    title: `Show agents`,
                    className: `ui-aib__menu`,
                    items: n.map((e) => ({
                      label: e.name,
                      logo: (0, b.jsx)(P, { id: e.id, color: e.color }),
                      checked: !z.includes(e.id),
                      onSelect: () =>
                        Te((t) =>
                          t.includes(e.id)
                            ? t.filter((t) => t !== e.id)
                            : [...t, e.id],
                        ),
                    })),
                    trigger: ({ open: e, toggle: t }) =>
                      (0, b.jsxs)(`button`, {
                        type: `button`,
                        className: `ui-aib__tool`,
                        "aria-expanded": e,
                        "data-active": z.length > 0 || void 0,
                        onClick: t,
                        children: [
                          (0, b.jsx)(f, { icon: s, size: 15 }),
                          (0, b.jsx)(`span`, {
                            className: `ui-aib__tool-label`,
                            children: `Agents`,
                          }),
                          z.length > 0 &&
                            (0, b.jsx)(`span`, {
                              className: `ui-aib__badge`,
                              children: n.length - z.length,
                            }),
                        ],
                      }),
                  }),
                  (0, b.jsx)(`span`, {
                    className: `ui-aib__views`,
                    role: `radiogroup`,
                    "aria-label": `View`,
                    onKeyDown: ze,
                    children: [`board`, `list`].map((e) =>
                      (0, b.jsx)(
                        `button`,
                        {
                          type: `button`,
                          role: `radio`,
                          "aria-checked": A === e,
                          "aria-label": e === `board` ? `Board` : `List`,
                          "data-tip": e === `board` ? `Board` : `List`,
                          tabIndex: A === e ? 0 : -1,
                          onClick: () => M(e),
                          children: (0, b.jsx)(f, {
                            icon: e === `board` ? ue : oe,
                            size: 15,
                          }),
                        },
                        e,
                      ),
                    ),
                  }),
                  (0, b.jsxs)(`button`, {
                    type: `button`,
                    className: `ui-aib__new`,
                    onClick: () => B(!0),
                    children: [
                      (0, b.jsx)(f, { icon: ce, size: 14 }),
                      (0, b.jsx)(`span`, { children: `New task` }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          !m && E.length === 0
            ? (0, b.jsx)(`div`, {
                className: `ui-aib__none`,
                children: (0, b.jsx)(u, {
                  icon: h,
                  title: `No tasks yet`,
                  text: `When your agents work in the background, their tasks show up here – and what needs you comes first.`,
                  action: (0, b.jsxs)(`button`, {
                    type: `button`,
                    className: `ui-aib-btn`,
                    onClick: () => B(!0),
                    children: [
                      (0, b.jsx)(f, { icon: ce, size: 14 }),
                      `New task`,
                    ],
                  }),
                }),
              })
            : A === `board`
              ? (0, b.jsx)(
                  `div`,
                  {
                    className: `ui-aib__board`,
                    children: Ke.map((e, t) => {
                      let n = qe(e.id);
                      return (0, b.jsxs)(
                        `section`,
                        {
                          className: `ui-aib-col ui-as-rise`,
                          style: { "--i": t },
                          "aria-label": e.label,
                          children: [
                            (0, b.jsxs)(`header`, {
                              className: `ui-aib-col__head`,
                              children: [
                                (0, b.jsx)(I, { lane: e.id }),
                                (0, b.jsx)(`span`, {
                                  className: `ui-aib-col__label`,
                                  children: e.label,
                                }),
                                !m &&
                                  (0, b.jsx)(`span`, {
                                    className: `ui-aib-col__count ui-aib-num`,
                                    children:
                                      n.length > 999 ? `999+` : n.length,
                                  }),
                              ],
                            }),
                            m
                              ? (0, b.jsx)(p, {
                                  label: `Loading ${e.label}`,
                                  className: `ui-aib-col__cards`,
                                  children: [0, 1, 2]
                                    .slice(0, 3 - t)
                                    .map((e) =>
                                      (0, b.jsx)(
                                        `div`,
                                        {
                                          className: `ui-aib-card ui-aib-card--skel`,
                                          "data-skel": ``,
                                          children: (0, b.jsxs)(`div`, {
                                            className: `ui-aib-card__main`,
                                            children: [
                                              (0, b.jsxs)(`span`, {
                                                className: `ui-aib-card__title`,
                                                children: [
                                                  (0, b.jsx)(d, {
                                                    width: 16,
                                                    height: 16,
                                                    radius: 4,
                                                  }),
                                                  (0, b.jsx)(d, {
                                                    width: [140, 110, 160][e],
                                                    height: 10,
                                                  }),
                                                ],
                                              }),
                                              (0, b.jsxs)(`span`, {
                                                className: `ui-aib-card__text`,
                                                children: [
                                                  (0, b.jsx)(d, {
                                                    width: `92%`,
                                                    height: 9,
                                                  }),
                                                  (0, b.jsx)(d, {
                                                    width: `64%`,
                                                    height: 9,
                                                  }),
                                                ],
                                              }),
                                              (0, b.jsxs)(`span`, {
                                                className: `ui-aib-foot`,
                                                children: [
                                                  (0, b.jsx)(d, {
                                                    width: 96,
                                                    height: 8,
                                                  }),
                                                  (0, b.jsx)(d, {
                                                    width: 48,
                                                    height: 8,
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        },
                                        e,
                                      ),
                                    ),
                                })
                              : (0, b.jsxs)(`ul`, {
                                  className: `ui-aib-col__cards`,
                                  children: [
                                    n.length === 0 &&
                                      (0, b.jsx)(`li`, {
                                        className: `ui-aib-col__empty`,
                                        children:
                                          e.id === `needs`
                                            ? `Nothing needs you`
                                            : `Nothing here`,
                                      }),
                                    n.map(Ue),
                                  ],
                                }),
                          ],
                        },
                        e.id,
                      );
                    }),
                  },
                  `board`,
                )
              : (0, b.jsx)(
                  `div`,
                  {
                    className: `ui-aib__list`,
                    children: Ke.map((e) => {
                      let t = qe(e.id);
                      return (0, b.jsxs)(
                        `section`,
                        {
                          className: `ui-aib-group`,
                          "aria-label": e.label,
                          children: [
                            (0, b.jsxs)(`header`, {
                              className: `ui-aib-group__head`,
                              children: [
                                (0, b.jsx)(I, { lane: e.id }),
                                (0, b.jsx)(`span`, { children: e.label }),
                                !m &&
                                  (0, b.jsx)(`span`, {
                                    className: `ui-aib-col__count ui-aib-num`,
                                    children: t.length,
                                  }),
                              ],
                            }),
                            m
                              ? (0, b.jsx)(p, {
                                  label: `Loading ${e.label}`,
                                  className: `ui-aib-rows`,
                                  children: [0, 1].map((e) =>
                                    (0, b.jsx)(
                                      `div`,
                                      {
                                        className: `ui-aib-row`,
                                        "data-skel": ``,
                                        children: (0, b.jsxs)(`div`, {
                                          className: `ui-aib-row__main`,
                                          children: [
                                            (0, b.jsx)(d, {
                                              width: 16,
                                              height: 16,
                                              radius: 4,
                                            }),
                                            (0, b.jsx)(d, {
                                              width: [160, 120][e],
                                              height: 10,
                                            }),
                                            (0, b.jsx)(`span`, {
                                              className: `ui-aib-row__text`,
                                              children: (0, b.jsx)(d, {
                                                width: `70%`,
                                                height: 9,
                                              }),
                                            }),
                                          ],
                                        }),
                                      },
                                      e,
                                    ),
                                  ),
                                })
                              : (0, b.jsxs)(`ul`, {
                                  className: `ui-aib-rows`,
                                  children: [
                                    t.length === 0 &&
                                      (0, b.jsx)(`li`, {
                                        className: `ui-aib-col__empty`,
                                        children:
                                          e.id === `needs`
                                            ? `Nothing needs you`
                                            : `Nothing here`,
                                      }),
                                    t.map(We),
                                  ],
                                }),
                          ],
                        },
                        e.id,
                      );
                    }),
                  },
                  `list`,
                ),
          (0, b.jsx)(`span`, {
            className: `ui-aib-sr`,
            "aria-live": `polite`,
            children: m
              ? ``
              : `${$} ${$ === 1 ? `needs` : `need`} you, ${Q(`running`)} running`,
          }),
        ],
      }),
      Ee &&
        H.current?.closest(`.ui-as-app`) &&
        (0, de.createPortal)(
          (0, b.jsx)(Ce, { agents: n, onCreate: Fe, onClose: () => B(!1) }),
          H.current.closest(`.ui-as-app`),
        ),
      De,
    ],
  });
}
function xe({
  task: e,
  agent: t,
  onApprove: n,
  onReject: r,
  onRetry: i,
  onOpen: a,
}) {
  let o = e.steps ?? [],
    s = w(e.status) ? (e.startedAt ?? Date.now()) : void 0,
    c = e.status !== `failed` && (e.status !== `done` || e.elapsed !== void 0),
    l =
      e.status === `waiting`
        ? (0, b.jsxs)(b.Fragment, {
            children: [
              (0, b.jsx)(`button`, {
                type: `button`,
                className: `ui-aib-btn ui-aib-btn--primary`,
                onClick: n,
                children: `Approve`,
              }),
              (0, b.jsx)(`button`, {
                type: `button`,
                className: `ui-aib-btn`,
                onClick: r,
                children: `Reject`,
              }),
            ],
          })
        : e.status === `failed`
          ? (0, b.jsx)(`button`, {
              type: `button`,
              className: `ui-aib-btn ui-aib-btn--primary`,
              onClick: i,
              children: `Retry`,
            })
          : (e.status === `running` || e.status === `done`) && a
            ? (0, b.jsx)(`button`, {
                type: `button`,
                className: `ui-aib-btn`,
                onClick: a,
                children: `Open`,
              })
            : null;
  return (0, b.jsxs)(`div`, {
    className: `ui-aib-panel`,
    "aria-label": e.title,
    children: [
      (0, b.jsxs)(`div`, {
        className: `ui-aib-panel__head`,
        children: [
          (0, b.jsx)(`h2`, {
            className: `ui-aib-panel__title`,
            dir: `auto`,
            children: e.title,
          }),
          e.description &&
            (0, b.jsx)(`p`, {
              className: `ui-aib-panel__desc`,
              dir: `auto`,
              children: e.description,
            }),
          l &&
            (0, b.jsx)(`div`, { className: `ui-aib-panel__acts`, children: l }),
        ],
      }),
      (0, b.jsxs)(`dl`, {
        className: `ui-aib-props`,
        children: [
          (0, b.jsx)(`dt`, { children: `Status` }),
          (0, b.jsxs)(`dd`, {
            children: [
              (0, b.jsx)(F, { status: e.status }),
              (0, b.jsx)(`span`, {
                children: e.status === `done` && !c ? `Done` : C[e.status],
              }),
              c &&
                (0, b.jsx)(`span`, {
                  className: `ui-aib-num ui-aib-faint`,
                  children: (0, b.jsx)(j, { since: s, fixed: e.elapsed ?? 0 }),
                }),
            ],
          }),
          (0, b.jsx)(`dt`, { children: `Agent` }),
          (0, b.jsxs)(`dd`, {
            children: [
              (0, b.jsx)(P, {
                id: t.id,
                color: t.color,
                busy: e.status === `running`,
              }),
              (0, b.jsx)(`span`, { dir: `auto`, children: t.name }),
            ],
          }),
          e.sources !== void 0 &&
            (0, b.jsxs)(b.Fragment, {
              children: [
                (0, b.jsx)(`dt`, { children: `Sources` }),
                (0, b.jsxs)(`dd`, {
                  className: `ui-aib-num`,
                  children: [
                    (0, b.jsx)(f, { icon: le, size: 13 }),
                    D.format(e.sources),
                    ` read`,
                  ],
                }),
              ],
            }),
          e.tools !== void 0 &&
            (0, b.jsxs)(b.Fragment, {
              children: [
                (0, b.jsx)(`dt`, { children: `Tools` }),
                (0, b.jsxs)(`dd`, {
                  className: `ui-aib-num`,
                  children: [
                    (0, b.jsx)(f, { icon: v, size: 13 }),
                    D.format(e.tools),
                    ` `,
                    e.tools === 1 ? `call` : `calls`,
                  ],
                }),
              ],
            }),
        ],
      }),
      (0, b.jsxs)(`section`, {
        className: `ui-aib-panel__section`,
        "aria-label": `What it did`,
        children: [
          (0, b.jsxs)(`h3`, {
            className: `ui-aib-panel__label`,
            children: [
              `What it did `,
              (0, b.jsx)(`span`, {
                className: `ui-aib-num`,
                children: o.length,
              }),
            ],
          }),
          o.length
            ? (0, b.jsx)(`ol`, {
                className: `ui-aib-steps`,
                children: o.map((e, t) =>
                  (0, b.jsxs)(
                    `li`,
                    {
                      "data-last": t === o.length - 1 || void 0,
                      children: [
                        (0, b.jsx)(`span`, { dir: `auto`, children: e.label }),
                        e.time && (0, b.jsx)(`time`, { children: e.time }),
                      ],
                    },
                    t,
                  ),
                ),
              })
            : (0, b.jsx)(`p`, {
                className: `ui-aib-faint`,
                children: `No steps yet`,
              }),
        ],
      }),
    ],
  });
}
function Se() {
  return (0, b.jsxs)(p, {
    label: `Loading the task`,
    className: `ui-aib-panel ui-aib-panel--skel`,
    children: [
      (0, b.jsxs)(`div`, {
        className: `ui-aib-panel__head`,
        children: [
          (0, b.jsx)(`span`, {
            className: `ui-aib-skel`,
            style: { height: 22 },
            children: (0, b.jsx)(d, { width: `62%`, height: 12 }),
          }),
          (0, b.jsx)(`span`, {
            className: `ui-aib-skel`,
            children: (0, b.jsx)(d, { width: `94%`, height: 9 }),
          }),
          (0, b.jsx)(`span`, {
            className: `ui-aib-skel`,
            children: (0, b.jsx)(d, { width: `58%`, height: 9 }),
          }),
          (0, b.jsxs)(`div`, {
            className: `ui-aib-panel__acts`,
            children: [
              (0, b.jsx)(d, { width: 84, height: 28, radius: 8 }),
              (0, b.jsx)(d, { width: 70, height: 28, radius: 8 }),
            ],
          }),
        ],
      }),
      (0, b.jsx)(`dl`, {
        className: `ui-aib-props`,
        children: [96, 80, 56, 64].map((e, t) =>
          (0, b.jsxs)(
            `div`,
            {
              className: `ui-aib-props__skel`,
              children: [
                (0, b.jsx)(d, { width: 44, height: 9 }),
                (0, b.jsx)(d, { width: e, height: 9 }),
              ],
            },
            t,
          ),
        ),
      }),
      (0, b.jsxs)(`section`, {
        className: `ui-aib-panel__section`,
        children: [
          (0, b.jsx)(`span`, {
            className: `ui-aib-skel`,
            style: { height: 16 },
            children: (0, b.jsx)(d, { width: 72, height: 8 }),
          }),
          (0, b.jsx)(`div`, {
            className: `ui-aib-steps ui-aib-steps--skel`,
            children: [78, 64, 70, 52].map((e, t) =>
              (0, b.jsx)(
                `span`,
                {
                  className: `ui-aib-skel`,
                  children: (0, b.jsx)(d, { width: `${e}%`, height: 9 }),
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
function Ce({ agents: e, onCreate: t, onClose: n }) {
  let [r, i] = (0, y.useState)(``),
    [a, o] = (0, y.useState)(e[0]?.id ?? ``),
    s = (0, y.useRef)(document.activeElement),
    c = () => {
      (n(), s.current?.focus());
    },
    l = () => r.trim() && a && t(r.trim(), a);
  return (0, b.jsx)(`div`, {
    className: `ui-aib-modal`,
    onPointerDown: (e) => e.target === e.currentTarget && c(),
    children: (0, b.jsxs)(`div`, {
      className: `ui-aib-modal__box`,
      role: `dialog`,
      "aria-modal": `true`,
      "aria-labelledby": `ui-aib-new-title`,
      onKeyDown: (e) => {
        if (e.key === `Escape`)
          return (e.preventDefault(), e.stopPropagation(), c());
        if (e.key === `Enter` && (e.metaKey || e.ctrlKey))
          return (e.preventDefault(), l());
        if (e.key !== `Tab`) return;
        let t = [
          ...e.currentTarget.querySelectorAll(
            `button:not(:disabled), textarea`,
          ),
        ];
        e.shiftKey && document.activeElement === t[0]
          ? (e.preventDefault(), t[t.length - 1]?.focus())
          : !e.shiftKey &&
            document.activeElement === t[t.length - 1] &&
            (e.preventDefault(), t[0]?.focus());
      },
      children: [
        (0, b.jsxs)(`header`, {
          className: `ui-aib-modal__head`,
          children: [
            (0, b.jsxs)(`span`, {
              className: `ui-aib-modal__heading`,
              children: [
                (0, b.jsx)(`b`, {
                  id: `ui-aib-new-title`,
                  children: `New task`,
                }),
                (0, b.jsx)(`small`, {
                  children: `It runs in the background and shows up in Running`,
                }),
              ],
            }),
            (0, b.jsx)(`button`, {
              type: `button`,
              className: `ui-as-icon-btn`,
              "aria-label": `Close`,
              onClick: c,
              children: (0, b.jsx)(f, { icon: ae, size: 15 }),
            }),
          ],
        }),
        (0, b.jsxs)(`div`, {
          className: `ui-aib-modal__body`,
          children: [
            (0, b.jsxs)(`label`, {
              className: `ui-aib-field`,
              children: [
                (0, b.jsx)(`span`, { children: `What should it do?` }),
                (0, b.jsx)(`textarea`, {
                  autoFocus: !0,
                  rows: 3,
                  value: r,
                  placeholder: `e.g. Find every customer who hasn't logged in for 30 days`,
                  dir: `auto`,
                  onChange: (e) => i(e.target.value),
                }),
              ],
            }),
            (0, b.jsxs)(`div`, {
              className: `ui-aib-field`,
              children: [
                (0, b.jsx)(`span`, {
                  id: `ui-aib-new-agent`,
                  children: `Agent`,
                }),
                (0, b.jsx)(`div`, {
                  className: `ui-aib-pick`,
                  role: `radiogroup`,
                  "aria-labelledby": `ui-aib-new-agent`,
                  children: e.map((e) =>
                    (0, b.jsxs)(
                      `button`,
                      {
                        type: `button`,
                        role: `radio`,
                        "aria-checked": a === e.id,
                        onClick: () => o(e.id),
                        children: [
                          (0, b.jsx)(P, { id: e.id, color: e.color }),
                          e.name,
                        ],
                      },
                      e.id,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
        (0, b.jsxs)(`footer`, {
          className: `ui-aib-modal__foot`,
          children: [
            (0, b.jsx)(`button`, {
              type: `button`,
              className: `ui-aib-modal__cancel`,
              onClick: c,
              children: `Cancel`,
            }),
            (0, b.jsx)(`button`, {
              type: `button`,
              className: `ui-aib__new`,
              disabled: !r.trim(),
              onClick: l,
              children: `Start task`,
            }),
          ],
        }),
      ],
    }),
  });
}
var we = `/* CSS extracted to .css */`,
  L = (e) => e !== `Inbox` && i(e),
  R = [
    {
      id: `invoice`,
      title: `Pay October invoices`,
      description: `Matched 14 invoices to purchase orders – wants to send € 18,420 to 9 vendors.`,
      agent: `ops`,
      status: `waiting`,
      sources: 14,
      tools: 9,
      steps: [
        { label: `Matched 14 invoices to orders`, time: `1m ago` },
        { label: `Wants to send the payments`, time: `now` },
      ],
    },
    {
      id: `post`,
      title: `Launch post for LinkedIn`,
      description: `Drafted three versions in the brand voice – wants you to pick one before it posts.`,
      agent: `writer`,
      status: `waiting`,
      sources: 4,
      tools: 3,
      steps: [{ label: `Drafted three versions`, time: `now` }],
    },
  ];
function z() {
  let [e, t] = (0, y.useState)(() => he()),
    r = (0, y.useRef)([]),
    a = (e, t) => r.current.push(window.setTimeout(e, t)),
    o = (e, n, r) =>
      t((t) =>
        t.map((t) =>
          t.id === e
            ? {
                ...t,
                ...n,
                steps: r
                  ? [...(t.steps ?? []), { label: r, time: `now` }]
                  : t.steps,
              }
            : t,
        ),
      ),
    s = (e, n) =>
      t((t) =>
        t.map((t) =>
          t.id === e && t.status === `running`
            ? {
                ...t,
                status: `done`,
                elapsed: Date.now() - (t.startedAt ?? Date.now()),
                tools: (t.tools ?? 0) + 3,
                steps: [...(t.steps ?? []), { label: n, time: `now` }],
              }
            : t,
        ),
      );
  return (
    (0, y.useEffect)(() => {
      let e = 0,
        n = window.setInterval(() => {
          if (
            (e++,
            e === 1 && s(`scan`, `No critical issues – 3 majors to update`),
            e === 2)
          ) {
            let e = R[0];
            t((t) =>
              t.some((t) => t.id === e.id)
                ? t
                : [{ ...e, startedAt: Date.now() - 7e4 }, ...t],
            );
          }
          if (
            (e === 3 && s(`notes`, `Posted the draft to #releases`), e === 4)
          ) {
            let e = R[1];
            t((t) =>
              t.some((t) => t.id === e.id)
                ? t
                : [{ ...e, startedAt: Date.now() - 4e4 }, ...t],
            );
          }
          e === 5 && s(`review`, `Left 6 comments – 2 blocking`);
        }, 9e3);
      return () => {
        (window.clearInterval(n),
          r.current.forEach((e) => window.clearTimeout(e)));
      };
    }, []),
    (0, b.jsx)(n, {
      empty: !0,
      children: (n, r) =>
        (0, b.jsx)(be, {
          loading: n,
          empty: r,
          tasks: e,
          onNavigate: L,
          onApprove: (e) => {
            (o(
              e.id,
              { status: `running`, startedAt: Date.now() },
              `You approved – continuing`,
            ),
              a(() => s(e.id, `Finished – all checks passed`), 5e3));
          },
          onReject: (e) =>
            o(
              e.id,
              {
                status: `stopped`,
                elapsed: e.startedAt ? Date.now() - e.startedAt : e.elapsed,
              },
              `You rejected it – stopped`,
            ),
          onRetry: (e) => {
            (o(
              e.id,
              { status: `running`, startedAt: Date.now(), elapsed: void 0 },
              `Retrying`,
            ),
              a(
                () => s(e.id, `Merged 1,312 duplicates at a slower pace`),
                5e3,
              ));
          },
          onCreate: (e) => {
            (t((t) => [e, ...t]),
              a(() => s(e.id, `Done – summary posted to the thread`), 8e3));
          },
          onOpen: () => i(`Thread`),
        }),
    })
  );
}
export { z as default };

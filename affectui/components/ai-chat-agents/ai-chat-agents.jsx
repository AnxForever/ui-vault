import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { n } from "./DemoStage-CUJrsS8f.js";
import { g as r, n as i } from "./index-CkutvXn_.js";
import { t as a } from "./Alert02Icon-Cb_Wz6Pv.js";
import {
  R as o,
  _ as s,
  h as c,
  l,
  t as u,
  u as ee,
} from "./component-C7vcCqI6.js";
import { t as te } from "./ArrowRight01Icon-CpyfVR64.js";
import { r as ne } from "./SidebarLeftIcon-Dl5YDMnT.js";
import { t as re } from "./Clock01Icon-Caopc-kj.js";
import { r as ie } from "./FolderOpenIcon-gBHxtNPt.js";
import { t as ae } from "./FitToScreenIcon-F9Uv7QnL.js";
import { t as d } from "./MinusSignIcon-DGIm2EHe.js";
import { t as oe } from "./PencilEdit02Icon-DOK5yPzb.js";
import { t as se } from "./PlusSignIcon-CwG3nxfu.js";
import { t as ce } from "./PresentationBarChart01Icon-D4qsYDQ0.js";
import { t as le } from "./RepeatIcon-CJJ1C8N9.js";
import { t as f } from "./SentIcon-Ce9Ea6RU.js";
import { r as ue } from "./component-B-TLDOeM.js";
import { t as p } from "./Tick02Icon-BZZvPScA.js";
import { t as m } from "./ViewIcon-Oqp8zA5Y.js";
var h = e(),
  g = t(),
  de = [
    {
      id: `orch`,
      name: `Orchestrator`,
      role: `Plans and hands out`,
      model: `Opus 5.5`,
    },
    {
      id: `research`,
      name: `Research`,
      role: `Pulls the numbers`,
      model: `Sonnet 5.5`,
      parent: `orch`,
      color: `#0190fe`,
    },
    {
      id: `analyst`,
      name: `Analyst`,
      role: `Builds the charts`,
      model: `Sonnet 5.5`,
      parent: `orch`,
      color: `#8b5cf6`,
    },
    {
      id: `writer`,
      name: `Writer`,
      role: `Drafts the slides`,
      model: `Sonnet 5.5`,
      parent: `orch`,
      color: `#10a37f`,
    },
    {
      id: `publisher`,
      name: `Publisher`,
      role: `Checks and sends`,
      model: `Haiku 5.5`,
      parent: `orch`,
      color: `#e8458b`,
    },
  ],
  _ = `Prepare the Q4 board report and send it to the board`,
  fe = {
    id: `b-hubspot`,
    title: `HubSpot isn't connected`,
    text: `Needed for the forecast slide`,
    actions: [
      {
        id: `connect`,
        label: `Connect HubSpot`,
        short: `Connect`,
        icon: o,
        primary: !0,
      },
      { id: `skip`, label: `Skip the pipeline`, short: `Skip` },
    ],
  },
  v = {
    id: `b-rate`,
    tone: `error`,
    title: `Stripe rate-limited the export`,
    text: `429 – too many requests, try in 20s`,
    actions: [
      {
        id: `retry`,
        label: `Retry now`,
        short: `Retry`,
        icon: le,
        primary: !0,
      },
      { id: `skip`, label: `Skip the monthly chart`, short: `Skip` },
    ],
  },
  y = {
    id: `b-send`,
    title: `Send to 6 board members?`,
    text: `Board deck Q4.pdf · 12 slides`,
    actions: [
      {
        id: `send`,
        label: `Approve & send`,
        short: `Send`,
        icon: f,
        primary: !0,
      },
      { id: `review`, label: `Review first`, short: `Review`, icon: m },
    ],
  },
  pe = [
    { at: 300, agent: `orch`, status: `running` },
    { at: 300, agent: `orch`, step: `o1`, text: `Reading the request` },
    { at: 1100, agent: `orch`, done: `o1` },
    {
      at: 1100,
      agent: `orch`,
      step: `o2`,
      text: `Planning – 4 agents, 1 hand-off`,
    },
    { at: 1900, agent: `orch`, done: `o2` },
    {
      at: 1900,
      say: `On it. Research pulls the numbers, Analyst builds the charts, Writer drafts the slides and Publisher checks and sends – I'll tell you when something needs you.`,
    },
    { at: 1900, agent: `orch`, step: `o3`, text: `Watching the agents` },
    { at: 2100, agent: `research`, status: `running` },
    {
      at: 2100,
      agent: `research`,
      step: `r1`,
      text: `Pulling Q4 revenue from Stripe`,
    },
    { at: 2100, agent: `analyst`, status: `queued` },
    { at: 2100, agent: `writer`, status: `queued` },
    { at: 2100, agent: `publisher`, status: `queued` },
    { at: 3300, agent: `research`, done: `r1` },
    {
      at: 3300,
      agent: `research`,
      step: `r2`,
      text: `Pulling the pipeline from HubSpot`,
    },
    {
      at: 4100,
      agent: `research`,
      block: fe,
      say: `Research is stuck: HubSpot isn't connected, and the forecast slide needs the Q4 pipeline.`,
    },
  ],
  me = (e) => [
    ...(e
      ? [
          { at: 900, agent: `research`, done: `r2` },
          {
            at: 900,
            agent: `research`,
            step: `r3`,
            text: `Matching 41 deals to accounts`,
          },
          { at: 1900, agent: `research`, done: `r3` },
        ]
      : []),
    { at: e ? 1900 : 300, agent: `research`, status: `done` },
    { at: e ? 2100 : 500, agent: `analyst`, status: `running` },
    {
      at: e ? 2100 : 500,
      agent: `analyst`,
      step: `a1`,
      text: `Revenue by month, against plan`,
    },
    {
      at: e ? 3300 : 1700,
      agent: `analyst`,
      block: v,
      say: `Analyst hit a limit: Stripe rate-limited the revenue export. Retry, or build the deck without the monthly chart?`,
    },
  ],
  he = (e, t) => {
    let n = t ? 1100 : 200,
      r = e ? n + 1e3 : n,
      i = r + 900;
    return [
      ...(t ? [{ at: n, agent: `analyst`, done: `a1` }] : []),
      ...(e
        ? [
            {
              at: n,
              agent: `analyst`,
              step: `a2`,
              text: `Pipeline forecast for Q1`,
            },
            { at: n + 1e3, agent: `analyst`, done: `a2` },
          ]
        : []),
      { at: r, agent: `analyst`, step: `a3`, text: `The 3 headline numbers` },
      { at: r + 800, agent: `analyst`, done: `a3` },
      { at: r + 800, agent: `analyst`, status: `done` },
      { at: i, agent: `writer`, status: `running` },
      { at: i, agent: `writer`, step: `w1`, text: `Drafting 12 slides` },
      { at: i + 1500, agent: `writer`, done: `w1` },
      {
        at: i + 1500,
        agent: `writer`,
        step: `w2`,
        text: `Speaker notes for each slide`,
      },
      { at: i + 2400, agent: `writer`, done: `w2` },
      { at: i + 2400, agent: `writer`, status: `done` },
      { at: i + 2500, agent: `publisher`, status: `running` },
      {
        at: i + 2500,
        agent: `publisher`,
        step: `p1`,
        text: `Checking every number against Stripe`,
      },
      { at: i + 3700, agent: `publisher`, done: `p1` },
      {
        at: i + 3700,
        agent: `publisher`,
        step: `p2`,
        text: `Emailing the deck to the board`,
      },
      {
        at: i + 4300,
        agent: `publisher`,
        block: y,
        say: `The deck is ready – 12 slides, every number checked against Stripe. Publisher wants to email it to the 6 board members.`,
      },
    ];
  },
  ge = (e) => [
    { at: 700, agent: `publisher`, done: `p2` },
    { at: 700, agent: `publisher`, status: `done` },
    { at: 900, agent: `orch`, done: `o3` },
    { at: 900, agent: `orch`, status: `done` },
    {
      at: 1e3,
      say: e
        ? `Done – the deck went to all 6 board members. It's also in your drive.`
        : `Here's the draft – nothing was sent. Tell me what to change, or approve it when you're happy.`,
      file: `Board deck Q4.pdf`,
      suggestions: e
        ? [`Summarize what the board will ask`, `Schedule a follow-up`]
        : [`Shorten it to 8 slides`, `Send it now`],
    },
  ],
  b = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  x = (e) => {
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
function S({ id: e, busy: t, full: n, color: r }) {
  return (0, g.jsx)(`span`, {
    className: `ui-cag-agent-mark`,
    "data-busy": t || void 0,
    "data-full": n || void 0,
    style: r ? { "--cag-mark": r } : void 0,
    "aria-hidden": `true`,
    children: (n ? [1, 1, 1, 1, 1, 1, 1, 1, 1] : x(e)).map((e, t) =>
      (0, g.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${b[t]}ms` } },
        t,
      ),
    ),
  });
}
var C = 44,
  w = 8;
function _e({ d: e, seed: t }) {
  let n = (0, h.useRef)([]);
  return (
    (0, h.useEffect)(() => {
      let e = n.current.filter(Boolean);
      if (
        !e.length ||
        window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches
      )
        return;
      let r = e[0].getTotalLength(),
        i = Math.max(900, Math.min(1800, r * 4)),
        a = e.map((e, n) => {
          let a = (C * (w - n)) / w;
          e.style.strokeDasharray = `${a} ${r + 88}`;
          let o = (e) => -(e - a / 2);
          return e.animate(
            [
              { strokeDashoffset: o(-22), opacity: 1 },
              { strokeDashoffset: o(r + C / 2), opacity: 0, offset: 0.72 },
              { strokeDashoffset: o(r + C / 2), opacity: 0 },
            ],
            {
              duration: i / 0.72,
              delay: (t * 173) % 600,
              iterations: 1 / 0,
              easing: `cubic-bezier(0.45, 0, 0.3, 1)`,
              fill: `both`,
            },
          );
        });
      return () => a.forEach((e) => e.cancel());
    }, [e, t]),
    (0, g.jsx)(`g`, {
      className: `ui-cag-light`,
      children: Array.from({ length: w }, (t, r) =>
        (0, g.jsx)(
          `path`,
          {
            ref: (e) => {
              n.current[r] = e;
            },
            d: e,
          },
          r,
        ),
      ),
    })
  );
}
var T = 248,
  E = 152,
  D = 28,
  ve = (e, t = !1) => {
    let n = e.filter((e) => e.parent);
    if (t) {
      let t = new Map(),
        r = e.find((e) => !e.parent);
      r && t.set(r.id, { x: 0, y: 0 });
      let i = 192;
      return {
        pos: t,
        lines: n.map((e) => {
          t.set(e.id, { x: 28, y: i });
          let n = i + 24,
            r = `M18 ${E}V${n - 10}Q18 ${n} 28 ${n}H28`,
            a = [28, n];
          return (
            (i += 176 + (e.block ? 118 : 0)),
            { id: e.id, d: r, start: [18, E], end: a }
          );
        }),
        w: 276,
        h: i - 24,
      };
    }
    let r = Math.max(T, n.length * T + (n.length - 1) * D),
      i = new Map(),
      a = e.find((e) => !e.parent);
    (a && i.set(a.id, { x: (r - T) / 2, y: 0 }),
      n.forEach((e, t) => i.set(e.id, { x: t * 276, y: 240 })));
    let o = r / 2,
      s = E;
    return {
      pos: i,
      lines: n.map((e) => {
        let t = i.get(e.id),
          n = t.x + T / 2,
          r = Math.min(10, Math.abs(n - o) / 2),
          a = Math.sign(n - o),
          c =
            Math.abs(n - o) < 1
              ? `M${o} ${s}V${t.y}`
              : `M${o} ${s}V${196 - r}Q${o} 196 ${o + a * r} 196H${n - a * r}Q${n} 196 ${n} ${196 + r}V${t.y}`;
        return { id: e.id, d: c, start: [o, s], end: [n, t.y] };
      }),
      w: r,
      h: 392,
    };
  },
  O = {
    idle: `Idle`,
    queued: `Queued`,
    running: `Working`,
    blocked: `Needs you`,
    failed: `Failed`,
    done: `Done`,
    stopped: `Stopped`,
  },
  k = `Board report`;
function A({
  workspace: e = `Northwind`,
  prompt: t = _,
  onPrompt: n,
  onResolve: r,
  chats: o,
  loading: f = !1,
  empty: m = !1,
  ...fe
}) {
  let v = () => de.map((e) => ({ ...e, status: `idle`, steps: [] })),
    [y, b] = (0, h.useState)(v),
    [x, C] = (0, h.useState)([]),
    [w, E] = (0, h.useState)(null),
    [D, A] = (0, h.useState)(null),
    [j, M] = (0, h.useState)({ x: 0, y: 0, k: 1 }),
    [xe, N] = (0, h.useState)(!1),
    [P, Se] = (0, h.useState)(`chat`),
    [F, I] = (0, h.useState)(null),
    L = (0, h.useRef)(null),
    Ce = (0, h.useRef)(null),
    R = (0, h.useRef)([]),
    z = (0, h.useRef)(null),
    B = (0, h.useRef)(0),
    V = (0, h.useRef)(!0),
    we = (0, h.useRef)({ x: 0, y: 0, k: 1 }),
    [Te, Ee] = (0, h.useState)(null),
    [De, Oe] = (0, h.useState)(!1),
    { pos: H, lines: U, w: W, h: G } = (0, h.useMemo)(() => ve(y, De), [y, De]);
  we.current = j;
  let ke = (0, h.useRef)(H);
  ke.current = H;
  let Ae = (e) => {
      (Ee(e), window.setTimeout(() => Ee((t) => (t === e ? null : t)), 1400));
      let t = L.current,
        n = ke.current.get(e);
      if (!t || !n) return;
      let r = we.current,
        i = t.clientWidth - (t.querySelector(`.ui-cag-detail`) ? 372 : 0),
        a = n.x * r.k + r.x,
        o = n.y * r.k + r.y,
        s = a + T * r.k,
        c = o + 282 * r.k,
        l = 0,
        u = 0;
      (a < 24 ? (l = 24 - a) : s > i - 24 && (l = i - 24 - s),
        o < 52
          ? (u = 52 - o)
          : c > t.clientHeight - 64 && (u = t.clientHeight - 64 - c),
        (l || u) &&
          (N(!0),
          M({ ...r, x: r.x + l, y: r.y + u }),
          window.setTimeout(() => N(!1), 620)));
    },
    K = (0, h.useMemo)(() => new Map(y.map((e) => [e.id, e])), [y]),
    je = y.some((e) => e.status === `running`),
    q = y.find((e) => e.block),
    J = () => {
      (R.current.forEach((e) => window.clearTimeout(e)), (R.current = []));
    },
    Me = (e, t = {}) => {
      let n = `a${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
      (C((r) => [...r, { id: n, role: `assistant`, text: e, ...t }]),
        I({ id: n, shown: 0 }));
    },
    Y = (e) => {
      let t = B.current;
      for (let n of e)
        R.current.push(
          window.setTimeout(() => {
            if (t !== B.current) return;
            if (`say` in n && !(`agent` in n))
              return Me(n.say, { file: n.file, suggestions: n.suggestions });
            let e = n.agent;
            (b((t) =>
              t.map((t) =>
                t.id === e
                  ? `step` in n
                    ? {
                        ...t,
                        status:
                          t.status === `queued` || t.status === `idle`
                            ? `running`
                            : t.status,
                        steps: [
                          ...t.steps,
                          { id: n.step, text: n.text, state: `running` },
                        ],
                      }
                    : `done` in n
                      ? {
                          ...t,
                          steps: t.steps.map((e) =>
                            e.id === n.done ? { ...e, state: `done` } : e,
                          ),
                        }
                      : `block` in n
                        ? {
                            ...t,
                            status:
                              n.block.tone === `error` ? `failed` : `blocked`,
                            block: n.block,
                          }
                        : { ...t, status: n.status }
                  : t,
              ),
            ),
              `block` in n &&
                (Me(n.say, { block: `${e}:${n.block.id}` }), Ae(e)));
          }, n.at),
        );
    },
    X = (e) => {
      (J(),
        (B.current += 1),
        b(v()),
        E(null),
        C([{ id: `u${Date.now()}`, role: `user`, text: e }]),
        n?.(e),
        Y(pe));
    };
  (0, h.useEffect)(
    () => (
      !f && !m && t
        ? X(t)
        : (J(),
          b(v()),
          C(
            m
              ? [
                  {
                    id: `e0`,
                    role: `assistant`,
                    text: `Your agents are ready. Tell me what you need – I'll split it up, and you'll see each of them work on the right.`,
                    suggestions: [_, `Summarize this week's churn`],
                  },
                ]
              : [],
          )),
      J
    ),
    [f, m],
  );
  let Ne = (e, t) => {
    let n = K.get(e);
    if (!n?.block) return;
    let i = n.block,
      a = i.actions.find((e) => e.id === t)?.label ?? t;
    (r?.(e, i.id, t),
      b((n) =>
        n.map((n) =>
          n.id === e
            ? {
                ...n,
                status: `running`,
                block: void 0,
                steps:
                  t === `skip`
                    ? n.steps.map((e) =>
                        e.state === `running` ? { ...e, state: `skipped` } : e,
                      )
                    : t === `review`
                      ? n.steps.map((e) =>
                          e.state === `running`
                            ? {
                                ...e,
                                text: `Saved as a draft – not sent`,
                                state: `skipped`,
                              }
                            : e,
                        )
                      : n.steps,
              }
            : n,
        ),
      ),
      C((t) =>
        t.map((t) => (t.block === `${e}:${i.id}` ? { ...t, resolved: a } : t)),
      ),
      i.id === `b-hubspot`
        ? ((V.current = t === `connect`), Y(me(V.current)))
        : i.id === `b-rate`
          ? Y(he(V.current, t === `retry`))
          : Y(ge(t === `send`)));
  };
  ((0, h.useEffect)(() => {
    let e = Ce.current;
    e && (e.scrollTop = e.scrollHeight);
  }, [x, F]),
    (0, h.useEffect)(() => {
      if (!F) return;
      let e = x.find((e) => e.id === F.id);
      if (!e || F.shown >= e.text.split(` `).length) return I(null);
      let t = window.setTimeout(
        () => I((e) => e && { ...e, shown: e.shown + 3 }),
        55,
      );
      return () => window.clearTimeout(t);
    }, [F, x]));
  let Z = (e = !0) => {
      let t = L.current;
      if (!t || !t.clientWidth) return;
      let n = t.clientWidth - 0,
        r = t.clientHeight - 70,
        i = G > W,
        a = i
          ? Math.min(1, (n - 32) / W)
          : Math.max(0.4, Math.min(1, (n - 96) / W, (r - 96 - 90) / G));
      (N(e),
        M({
          x: (n - W * a) / 2,
          y: i ? 58 : 24 + (r - (G + 90) * a) / 2,
          k: a,
        }),
        e && window.setTimeout(() => N(!1), 620));
    },
    Pe = (0, h.useRef)(!1);
  ((0, h.useLayoutEffect)(() => {
    Pe.current || f || !L.current?.clientWidth || ((Pe.current = !0), Z(!1));
  }),
    (0, h.useEffect)(() => {
      let e = L.current;
      if (!e) return;
      let t = new ResizeObserver(() => {
        (Oe(e.clientWidth < 640), Z(!1));
      });
      t.observe(e);
      let n = (t) => {
        t.preventDefault();
        let n = e.getBoundingClientRect();
        if (t.ctrlKey || t.metaKey) {
          let e = t.clientX - n.left,
            r = t.clientY - n.top;
          M((n) => {
            let i = Math.max(
              0.35,
              Math.min(2, n.k * Math.exp(-t.deltaY * 0.01)),
            );
            return {
              k: i,
              x: e - (e - n.x) * (i / n.k),
              y: r - (r - n.y) * (i / n.k),
            };
          });
        } else M((e) => ({ ...e, x: e.x - t.deltaX, y: e.y - t.deltaY }));
      };
      return (
        e.addEventListener(`wheel`, n, { passive: !1 }),
        () => {
          (t.disconnect(), e.removeEventListener(`wheel`, n));
        }
      );
    }, [f, W, G]),
    (0, h.useEffect)(() => {
      P === `run` && requestAnimationFrame(() => Z(!1));
    }, [P]));
  let Fe = (e) => {
      let t = L.current;
      if (!t) return;
      let n = t.clientWidth / 2,
        r = t.clientHeight / 2;
      (N(!0),
        M((t) => {
          let i = Math.max(0.35, Math.min(2, t.k * e));
          return {
            k: i,
            x: n - (n - t.x) * (i / t.k),
            y: r - (r - t.y) * (i / t.k),
          };
        }),
        window.setTimeout(() => N(!1), 320));
    },
    Ie = (e) => {
      e.target.closest(`button, .ui-cag-card, .ui-cag-detail, .ui-cag-tb`) ||
        ((z.current = { x: e.clientX, y: e.clientY, v: j, moved: !1 }),
        e.currentTarget.setPointerCapture(e.pointerId));
    },
    Le = (e) => {
      let t = z.current;
      t &&
        ((!t.moved && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 4) ||
          ((t.moved = !0),
          M({
            ...t.v,
            x: t.v.x + e.clientX - t.x,
            y: t.v.y + e.clientY - t.y,
          })));
    },
    Re = () => {
      let e = z.current;
      ((z.current = null), e && !e.moved && E(null));
    },
    Q = y.map((e) => e.id),
    ze = D && K.has(D) ? D : Q[0],
    Be = (e, t) => {
      if (e.target !== e.currentTarget) return;
      let n,
        r = y.filter((e) => e.parent).map((e) => e.id);
      if (e.key === `Enter` || e.key === ` `)
        return (e.preventDefault(), E((e) => (e === t ? null : t)));
      if (e.key === `Escape`) return E(null);
      (e.key === `ArrowDown` && t === Q[0]
        ? (n = r[0])
        : e.key === `ArrowUp` && t !== Q[0]
          ? (n = Q[0])
          : (e.key === `ArrowRight` || e.key === `ArrowLeft`) &&
            (n = r[r.indexOf(t) + (e.key === `ArrowRight` ? 1 : -1)]),
        n &&
          (e.preventDefault(),
          A(n),
          L.current?.querySelector(`[data-agent="${n}"]`)?.focus()));
    },
    $ = w ? K.get(w) : void 0,
    Ve = !!F || je,
    He = x[x.length - 1],
    Ue = (e, t, n) =>
      (0, g.jsx)(`span`, {
        className: `ui-cag-actions`,
        role: `group`,
        "aria-label": `${e.name}: ${t.title}`,
        children: t.actions.map((t) =>
          (0, g.jsxs)(
            `button`,
            {
              type: `button`,
              className: `ui-cag-btn`,
              "data-primary": t.primary || void 0,
              onClick: () => Ne(e.id, t.id),
              "data-where": n,
              children: [
                t.icon &&
                  (0, g.jsx)(l, { icon: t.icon, size: n === `card` ? 13 : 14 }),
                n === `card` && t.short ? t.short : t.label,
              ],
            },
            t.id,
          ),
        ),
      });
  return (0, g.jsxs)(u, {
    active: k,
    chats: o ?? [{ id: `c-board`, title: k, folder: `Q3 Campaign` }, ...ue],
    sideCards: !1,
    defaultCollapsed: !0,
    workspace: e,
    ...fe,
    children: [
      (0, g.jsx)(`style`, {
        href: `ui-screen-ai-chat-agents`,
        precedence: `default`,
        children: be,
      }),
      (0, g.jsxs)(`div`, {
        className: `ui-cag`,
        "data-pane": P,
        children: [
          (0, g.jsx)(`h1`, { className: `ui-cag-sr`, children: k }),
          (0, g.jsx)(`div`, {
            className: `ui-cag-switch`,
            role: `tablist`,
            "aria-label": `View`,
            children: [`chat`, `run`].map((e) =>
              (0, g.jsxs)(
                `button`,
                {
                  type: `button`,
                  role: `tab`,
                  "aria-selected": P === e,
                  onClick: () => Se(e),
                  children: [
                    e === `chat` ? `Chat` : `Agents`,
                    e === `run` &&
                      q &&
                      (0, g.jsx)(`i`, {
                        className: `ui-cag-switch__dot`,
                        "aria-label": `Needs you`,
                      }),
                  ],
                },
                e,
              ),
            ),
          }),
          (0, g.jsxs)(`section`, {
            className: `ui-cag-chat`,
            "aria-label": `Chat`,
            children: [
              (0, g.jsxs)(`header`, {
                className: `ui-cag-chat__head`,
                children: [
                  (0, g.jsx)(`span`, {
                    className: `ui-cag-mark`,
                    children: (0, g.jsx)(S, { id: `orch`, busy: Ve }),
                  }),
                  (0, g.jsx)(`b`, { children: `Assistant` }),
                  (0, g.jsxs)(`span`, {
                    className: `ui-cag-chat__actions`,
                    children: [
                      (0, g.jsx)(`button`, {
                        type: `button`,
                        className: `ui-cag-icon`,
                        "aria-label": `History`,
                        "data-tip": `History`,
                        children: (0, g.jsx)(l, { icon: re, size: 15 }),
                      }),
                      (0, g.jsx)(`button`, {
                        type: `button`,
                        className: `ui-cag-icon`,
                        "aria-label": `New chat`,
                        "data-tip": `New chat`,
                        onClick: () => X(t || _),
                        children: (0, g.jsx)(l, { icon: oe, size: 15 }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, g.jsx)(`div`, {
                ref: Ce,
                className: `ui-cag-thread`,
                "aria-live": `polite`,
                "aria-busy": Ve || f || void 0,
                children: f
                  ? (0, g.jsxs)(ee, {
                      label: `Loading the chat`,
                      className: `ui-cag-skel`,
                      children: [
                        (0, g.jsx)(c, { width: 220, height: 30, radius: 12 }),
                        [290, 250, 270, 160].map((e, t) =>
                          (0, g.jsx)(c, { width: e, height: 9 }, t),
                        ),
                      ],
                    })
                  : x.map((e) => {
                      if (e.role === `user`)
                        return (0, g.jsx)(
                          `div`,
                          {
                            className: `ui-cag-msg ui-cag-msg--user`,
                            dir: `auto`,
                            children: e.text,
                          },
                          e.id,
                        );
                      let t = F?.id === e.id,
                        n = t
                          ? e.text.split(` `).slice(0, F.shown).join(` `)
                          : e.text,
                        [r] = (e.block ?? ``).split(`:`),
                        i = e.block ? K.get(r) : void 0,
                        a =
                          i?.block && `${i.id}:${i.block.id}` === e.block
                            ? i.block
                            : void 0;
                      return (0, g.jsxs)(
                        `div`,
                        {
                          className: `ui-cag-msg`,
                          children: [
                            (0, g.jsxs)(`p`, {
                              dir: `auto`,
                              children: [
                                n,
                                t &&
                                  (0, g.jsx)(`span`, {
                                    className: `ui-cag-caret`,
                                    "aria-hidden": `true`,
                                  }),
                              ],
                            }),
                            e.block &&
                              !t &&
                              (0, g.jsxs)(`div`, {
                                className: `ui-cag-block`,
                                "data-done": e.resolved ? `` : void 0,
                                "data-tone": a?.tone,
                                children: [
                                  (0, g.jsxs)(`button`, {
                                    type: `button`,
                                    className: `ui-cag-block__who`,
                                    onClick: () => (E(r), Se(`run`)),
                                    children: [
                                      (0, g.jsx)(S, {
                                        id: r,
                                        color: K.get(r)?.color,
                                      }),
                                      K.get(r)?.name,
                                      (0, g.jsx)(l, { icon: te, size: 12 }),
                                    ],
                                  }),
                                  a
                                    ? (0, g.jsxs)(g.Fragment, {
                                        children: [
                                          (0, g.jsx)(`b`, {
                                            children: a.title,
                                          }),
                                          i && Ue(i, a, `chat`),
                                        ],
                                      })
                                    : (0, g.jsxs)(`span`, {
                                        className: `ui-cag-block__done`,
                                        children: [
                                          (0, g.jsx)(l, { icon: p, size: 13 }),
                                          e.resolved ?? `Answered`,
                                        ],
                                      }),
                                ],
                              }),
                            e.file &&
                              !t &&
                              (0, g.jsxs)(`button`, {
                                type: `button`,
                                className: `ui-cag-file`,
                                children: [
                                  (0, g.jsx)(`span`, {
                                    children: (0, g.jsx)(l, {
                                      icon: ie,
                                      size: 16,
                                    }),
                                  }),
                                  (0, g.jsx)(`b`, { children: e.file }),
                                  (0, g.jsx)(`small`, {
                                    children: `12 slides`,
                                  }),
                                ],
                              }),
                            e.suggestions &&
                              !t &&
                              e === He &&
                              (0, g.jsx)(`ul`, {
                                className: `ui-cag-next`,
                                children: e.suggestions.map((e) =>
                                  (0, g.jsx)(
                                    `li`,
                                    {
                                      children: (0, g.jsxs)(`button`, {
                                        type: `button`,
                                        onClick: () => X(e),
                                        children: [
                                          (0, g.jsx)(l, { icon: te, size: 14 }),
                                          e,
                                        ],
                                      }),
                                    },
                                    e,
                                  ),
                                ),
                              }),
                          ],
                        },
                        e.id,
                      );
                    }),
              }),
              (0, g.jsx)(`div`, {
                className: `ui-cag-composer`,
                children: (0, g.jsx)(i, {
                  placeholder: `Ask anything or use / for commands…`,
                  tray: !1,
                  onSend: (e) => e.trim() && X(e.trim()),
                }),
              }),
            ],
          }),
          (0, g.jsxs)(`section`, {
            className: $ ? `ui-cag-work ui-cag-detail-open` : `ui-cag-work`,
            "aria-label": `Agents`,
            children: [
              (0, g.jsxs)(`header`, {
                className: `ui-cag-work__head`,
                "aria-label": `This run`,
                hidden: f,
                children: [
                  (0, g.jsxs)(`span`, {
                    className: `ui-cag-run`,
                    children: [
                      (0, g.jsx)(l, { icon: ce, size: 15 }),
                      (0, g.jsx)(`b`, {
                        dir: `auto`,
                        children:
                          x.find((e) => e.role === `user`)?.text ??
                          `No run yet`,
                      }),
                    ],
                  }),
                  (0, g.jsx)(`span`, { className: `ui-cag-work__gap` }),
                  (0, g.jsxs)(`span`, {
                    className: `ui-cag-progress ui-cag-num`,
                    children: [
                      y.filter((e) => e.parent && e.status === `done`).length,
                      `/`,
                      y.filter((e) => e.parent).length,
                      ` done`,
                    ],
                  }),
                  q &&
                    (0, g.jsxs)(`span`, {
                      className: `ui-cag-chip`,
                      "data-status": q.status,
                      children: [
                        (0, g.jsx)(l, { icon: a, size: 12 }),
                        q.status === `failed` ? `Failed` : `Needs you`,
                      ],
                    }),
                ],
              }),
              (0, g.jsxs)(`div`, {
                ref: L,
                className: `ui-cag-stage`,
                "data-glide": xe || void 0,
                onPointerDown: Ie,
                onPointerMove: Le,
                onPointerUp: Re,
                onPointerCancel: Re,
                style: {
                  backgroundPosition: `${j.x}px ${j.y}px`,
                  backgroundSize: `${ye(j.k)}px ${ye(j.k)}px`,
                },
                children: [
                  (0, g.jsxs)(`div`, {
                    className: `ui-cag-world`,
                    style: {
                      transform: `translate(${j.x}px, ${j.y}px) scale(${j.k})`,
                    },
                    children: [
                      (0, g.jsx)(`svg`, {
                        className: `ui-cag-lines`,
                        "aria-hidden": `true`,
                        children: U.map((e) => {
                          let t = K.get(e.id)?.status;
                          return (0, g.jsxs)(
                            `g`,
                            {
                              "data-status": f ? `idle` : t,
                              style: { "--cag-lc": K.get(e.id)?.color },
                              children: [
                                (0, g.jsx)(`path`, {
                                  className: `ui-cag-line`,
                                  d: e.d,
                                }),
                                t === `running` &&
                                  !f &&
                                  (0, g.jsx)(_e, { d: e.d, seed: e.id.length }),
                              ],
                            },
                            e.id,
                          );
                        }),
                      }),
                      (0, g.jsx)(`div`, {
                        role: `list`,
                        "aria-label": `Agents in this run`,
                        children: y.map((e) => {
                          let t = H.get(e.id);
                          if (f)
                            return (0, g.jsxs)(
                              `div`,
                              {
                                className: `ui-cag-card`,
                                "data-skel": ``,
                                style: { left: t.x, top: t.y },
                                children: [
                                  (0, g.jsxs)(`span`, {
                                    className: `ui-cag-card__head`,
                                    children: [
                                      (0, g.jsx)(c, {
                                        width: 24,
                                        height: 24,
                                        radius: 7,
                                      }),
                                      (0, g.jsx)(c, { width: 90, height: 10 }),
                                    ],
                                  }),
                                  (0, g.jsx)(c, { width: 120, height: 8 }),
                                  (0, g.jsx)(`span`, {
                                    className: `ui-cag-steps`,
                                    children: [150, 120, 170].map((e, t) =>
                                      (0, g.jsx)(c, { width: e, height: 8 }, t),
                                    ),
                                  }),
                                ],
                              },
                              e.id,
                            );
                          let n = e.steps.slice(-3),
                            r = e.steps.filter(
                              (e) => e.state === `done`,
                            ).length;
                          return (0, g.jsxs)(
                            `div`,
                            {
                              role: `listitem`,
                              tabIndex: ze === e.id ? 0 : -1,
                              className: `ui-cag-card`,
                              "data-agent": e.id,
                              "data-status": e.status,
                              "data-flash": Te === e.id || void 0,
                              "data-open": w === e.id || void 0,
                              style: { left: t.x, top: t.y },
                              "aria-label": `${e.name}, ${e.role}, ${O[e.status]}${e.block ? `: ${e.block.title}` : ``}`,
                              "aria-keyshortcuts": `Enter ArrowLeft ArrowRight ArrowUp ArrowDown Escape`,
                              onClick: (t) =>
                                !t.target.closest(`button`) &&
                                E((t) => (t === e.id ? null : e.id)),
                              onFocus: () => A(e.id),
                              onKeyDown: (t) => Be(t, e.id),
                              children: [
                                (0, g.jsxs)(`span`, {
                                  className: `ui-cag-card__head`,
                                  children: [
                                    (0, g.jsx)(`span`, {
                                      className: `ui-cag-mark`,
                                      children: (0, g.jsx)(S, {
                                        id: e.id,
                                        busy: e.status === `running`,
                                        color: e.color,
                                      }),
                                    }),
                                    (0, g.jsx)(`b`, { children: e.name }),
                                    (0, g.jsxs)(`span`, {
                                      className: `ui-cag-chip`,
                                      "data-status": e.status,
                                      children: [
                                        e.status === `running`
                                          ? (0, g.jsx)(s, {
                                              className: `ui-cag-spin`,
                                            })
                                          : e.status === `done`
                                            ? (0, g.jsx)(l, {
                                                icon: p,
                                                size: 11,
                                                stroke: 2.4,
                                              })
                                            : e.status === `blocked` ||
                                                e.status === `failed`
                                              ? (0, g.jsx)(l, {
                                                  icon: a,
                                                  size: 11,
                                                })
                                              : null,
                                        O[e.status],
                                      ],
                                    }),
                                  ],
                                }),
                                (0, g.jsxs)(`span`, {
                                  className: `ui-cag-card__role`,
                                  children: [
                                    e.role,
                                    ` · `,
                                    e.model,
                                    e.steps.length > 0 &&
                                      (0, g.jsxs)(`span`, {
                                        className: `ui-cag-num`,
                                        children: [
                                          ` · `,
                                          r,
                                          `/`,
                                          e.steps.length,
                                        ],
                                      }),
                                  ],
                                }),
                                (0, g.jsx)(`ol`, {
                                  className: `ui-cag-steps`,
                                  children: n.length
                                    ? n.map((t) =>
                                        (0, g.jsxs)(
                                          `li`,
                                          {
                                            "data-state": t.state,
                                            children: [
                                              (0, g.jsx)(`i`, {
                                                "aria-hidden": `true`,
                                                children:
                                                  t.state === `running`
                                                    ? e.status === `blocked` ||
                                                      e.status === `failed`
                                                      ? (0, g.jsx)(l, {
                                                          icon: a,
                                                          size: 11,
                                                        })
                                                      : (0, g.jsx)(s, {
                                                          className: `ui-cag-spin`,
                                                        })
                                                    : t.state === `done`
                                                      ? (0, g.jsx)(l, {
                                                          icon: p,
                                                          size: 10,
                                                          stroke: 2.6,
                                                        })
                                                      : (0, g.jsx)(l, {
                                                          icon: d,
                                                          size: 10,
                                                        }),
                                              }),
                                              (0, g.jsx)(`span`, {
                                                title: t.text,
                                                children: t.text,
                                              }),
                                            ],
                                          },
                                          t.id,
                                        ),
                                      )
                                    : (0, g.jsx)(`li`, {
                                        "data-state": `idle`,
                                        children: (0, g.jsx)(`span`, {
                                          children:
                                            e.status === `queued`
                                              ? `Waits for its turn`
                                              : `Nothing yet`,
                                        }),
                                      }),
                                }),
                                e.block &&
                                  (0, g.jsxs)(`div`, {
                                    className: `ui-cag-card__block`,
                                    "data-tone": e.block.tone,
                                    role: `group`,
                                    "aria-label": e.block.title,
                                    children: [
                                      (0, g.jsxs)(`b`, {
                                        children: [
                                          (0, g.jsx)(l, { icon: a, size: 13 }),
                                          e.block.title,
                                        ],
                                      }),
                                      (0, g.jsx)(`span`, {
                                        children: e.block.text,
                                      }),
                                      Ue(e, e.block, `card`),
                                    ],
                                  }),
                              ],
                            },
                            e.id,
                          );
                        }),
                      }),
                      (0, g.jsxs)(`svg`, {
                        className: `ui-cag-lines ui-cag-dots`,
                        "aria-hidden": `true`,
                        children: [
                          U.length > 0 &&
                            (0, g.jsx)(`circle`, {
                              className: `ui-cag-dot`,
                              cx: U[0].start[0],
                              cy: U[0].start[1],
                              r: 3.5,
                              "data-status": f
                                ? `idle`
                                : je || q
                                  ? `running`
                                  : `idle`,
                            }),
                          U.map((e) =>
                            (0, g.jsx)(
                              `circle`,
                              {
                                className: `ui-cag-dot`,
                                cx: e.end[0],
                                cy: e.end[1],
                                r: 3.5,
                                "data-status": f ? `idle` : K.get(e.id)?.status,
                                style: { "--cag-lc": K.get(e.id)?.color },
                              },
                              e.id,
                            ),
                          ),
                        ],
                      }),
                    ],
                  }),
                  $ &&
                    (0, g.jsxs)(`aside`, {
                      className: `ui-cag-detail`,
                      "aria-label": `${$.name} steps`,
                      children: [
                        (0, g.jsxs)(`header`, {
                          className: `ui-cag-detail__head`,
                          children: [
                            (0, g.jsxs)(`span`, {
                              className: `ui-cag-detail__title`,
                              children: [
                                (0, g.jsx)(S, {
                                  id: $.id,
                                  busy: $.status === `running`,
                                  color: $.color,
                                }),
                                $.name,
                              ],
                            }),
                            (0, g.jsx)(`button`, {
                              type: `button`,
                              className: `ui-cag-icon`,
                              "aria-label": `Close`,
                              onClick: () => E(null),
                              children: (0, g.jsx)(l, { icon: ne, size: 15 }),
                            }),
                          ],
                        }),
                        (0, g.jsxs)(`div`, {
                          className: `ui-cag-detail__body`,
                          children: [
                            (0, g.jsxs)(`p`, {
                              className: `ui-cag-detail__sub`,
                              children: [
                                $.role,
                                ` · `,
                                $.model,
                                ` · `,
                                (0, g.jsx)(`span`, {
                                  className: `ui-cag-chip`,
                                  "data-status": $.status,
                                  children: O[$.status],
                                }),
                              ],
                            }),
                            (0, g.jsxs)(`h3`, {
                              children: [
                                `Steps `,
                                (0, g.jsxs)(`span`, {
                                  className: `ui-cag-num`,
                                  children: [
                                    $.steps.filter((e) => e.state === `done`)
                                      .length,
                                    `/`,
                                    $.steps.length,
                                  ],
                                }),
                              ],
                            }),
                            $.steps.length
                              ? (0, g.jsx)(`ol`, {
                                  className: `ui-cag-steps ui-cag-steps--all`,
                                  children: $.steps.map((e) =>
                                    (0, g.jsxs)(
                                      `li`,
                                      {
                                        "data-state": e.state,
                                        children: [
                                          (0, g.jsx)(`i`, {
                                            "aria-hidden": `true`,
                                            children:
                                              e.state === `running`
                                                ? $.status === `blocked` ||
                                                  $.status === `failed`
                                                  ? (0, g.jsx)(l, {
                                                      icon: a,
                                                      size: 11,
                                                    })
                                                  : (0, g.jsx)(s, {
                                                      className: `ui-cag-spin`,
                                                    })
                                                : e.state === `done`
                                                  ? (0, g.jsx)(l, {
                                                      icon: p,
                                                      size: 10,
                                                      stroke: 2.6,
                                                    })
                                                  : (0, g.jsx)(l, {
                                                      icon: d,
                                                      size: 10,
                                                    }),
                                          }),
                                          (0, g.jsx)(`span`, {
                                            children: e.text,
                                          }),
                                          (0, g.jsx)(`small`, {
                                            children:
                                              e.state === `done`
                                                ? `Done`
                                                : e.state === `skipped`
                                                  ? `Skipped`
                                                  : $.status === `failed`
                                                    ? `Failed`
                                                    : $.status === `blocked`
                                                      ? `Waiting`
                                                      : `Now`,
                                          }),
                                        ],
                                      },
                                      e.id,
                                    ),
                                  ),
                                })
                              : (0, g.jsx)(`p`, {
                                  className: `ui-cag-detail__none`,
                                  children:
                                    $.status === `queued`
                                      ? `Starts when the agent before it is done.`
                                      : `No steps yet.`,
                                }),
                            $.block &&
                              (0, g.jsxs)(`div`, {
                                className: `ui-cag-card__block ui-cag-card__block--panel`,
                                "data-tone": $.block.tone,
                                children: [
                                  (0, g.jsxs)(`b`, {
                                    children: [
                                      (0, g.jsx)(l, { icon: a, size: 13 }),
                                      $.block.title,
                                    ],
                                  }),
                                  (0, g.jsx)(`span`, {
                                    children: $.block.text,
                                  }),
                                  Ue($, $.block, `chat`),
                                ],
                              }),
                          ],
                        }),
                      ],
                    }),
                  (0, g.jsxs)(`div`, {
                    className: `ui-cag-tb`,
                    role: `toolbar`,
                    "aria-label": `Canvas`,
                    children: [
                      (0, g.jsx)(`button`, {
                        type: `button`,
                        "aria-label": `Zoom out`,
                        "data-tip": `Zoom out`,
                        onClick: () => Fe(1 / 1.2),
                        children: (0, g.jsx)(l, { icon: d, size: 15 }),
                      }),
                      (0, g.jsx)(`button`, {
                        type: `button`,
                        "aria-label": `Zoom in`,
                        "data-tip": `Zoom in`,
                        onClick: () => Fe(1.2),
                        children: (0, g.jsx)(l, { icon: se, size: 15 }),
                      }),
                      (0, g.jsx)(`span`, { "aria-hidden": `true` }),
                      (0, g.jsx)(`button`, {
                        type: `button`,
                        "aria-label": `Fit to view`,
                        "data-tip": `Fit to view`,
                        onClick: () => Z(),
                        children: (0, g.jsx)(l, { icon: ae, size: 15 }),
                      }),
                      (0, g.jsx)(`button`, {
                        type: `button`,
                        "aria-label": `Run again`,
                        "data-tip": `Run again`,
                        onClick: () =>
                          X(x.find((e) => e.role === `user`)?.text ?? _),
                        children: (0, g.jsx)(l, { icon: le, size: 15 }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function ye(e) {
  let t = 20 * e;
  for (; t < 16;) t *= 2;
  return t;
}
var be = `/* CSS extracted to .css */`;
function j() {
  return (0, g.jsx)(n, {
    empty: !0,
    children: (e, t) => (0, g.jsx)(A, { loading: e, empty: t, onNavigate: r }),
  });
}
export { j as default };

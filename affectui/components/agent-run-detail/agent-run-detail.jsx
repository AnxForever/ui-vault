import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { n } from "./DemoStage-CUJrsS8f.js";
import { g as r } from "./index-CkutvXn_.js";
import { t as i } from "./AiMagicIcon-C6OZ4wYh.js";
import {
  $ as a,
  I as o,
  J as s,
  O as ee,
  a as c,
  h as l,
  j as u,
  k as d,
  l as f,
  t as te,
  u as p,
} from "./component-C7vcCqI6.js";
import { t as m } from "./Brain02Icon-exdxazs8.js";
import { t as h } from "./Calendar03Icon-DcAo2VXN.js";
import { t as g } from "./Copy01Icon-DrPxamgF.js";
import { t as _ } from "./Database01Icon-DrAaO4oe.js";
import { t as v } from "./InboxIcon-D_iyndaC.js";
import { t as y } from "./Message01Icon-FiGHuXZQ.js";
import { t as ne } from "./RepeatIcon-CJJ1C8N9.js";
import { t as b } from "./Shield01Icon-iyirrSiu.js";
import { t as re } from "./StopIcon-BomNXjcy.js";
import { t as x } from "./Task01Icon--SkBCIpN.js";
import { t as S } from "./Wrench01Icon-C4OgAR_7.js";
var C = [
    [
      `path`,
      {
        d: `M12 4.49988C12 3.11917 10.8807 1.99988 9.5 1.99988C8.11929 1.99988 7 3.11917 7 4.49988C5.34315 4.49988 4 5.84303 4 7.49988C4 8.06854 4.15822 8.60025 4.43304 9.05338C3.04727 9.31843 2 10.5369 2 11.9999C2 13.4629 3.04727 14.6813 4.43304 14.9464C4.15822 15.3995 4 15.9312 4 16.4999C4 18.1568 5.34315 19.4999 7 19.4999C7 20.8806 8.11929 21.9999 9.5 21.9999C10.8807 21.9999 12 20.8806 12 19.4999`,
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
        d: `M12 19.4999C12 20.8806 13.1193 21.9999 14.5 21.9999C15.8807 21.9999 17 20.8806 17 19.4999C18.6569 19.4999 20 18.1568 20 16.4999C20 15.9312 19.8418 15.3995 19.567 14.9464C20.9527 14.6813 22 13.4629 22 11.9999C22 10.5369 20.9527 9.31843 19.567 9.05338C19.8418 8.60025 20 8.06854 20 7.49988C20 5.84303 18.6569 4.49988 17 4.49988C17 3.11917 15.8807 1.99988 14.5 1.99988C13.1193 1.99988 12 3.11917 12 4.49988`,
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
        d: `M10.487 7.00085V8.97987M7 10.5012H9.05198M15.0231 10.5012H17.075M15.0231 13.4745H17.075M7 13.4745H9.05198M10.487 15.0201V16.9991M13.5125 15.0201V16.9991M13.5017 7.00085V8.97987M10.052 14.9684H14.0231C14.5753 14.9684 15.0231 14.5207 15.0231 13.9684V9.97987C15.0231 9.42759 14.5753 8.97987 14.0231 8.97987H10.052C9.49969 8.97987 9.05198 9.42759 9.05198 9.97987V13.9684C9.05198 14.5207 9.49969 14.9684 10.052 14.9684Z`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeWidth: `1.5`,
        key: `2`,
      },
    ],
  ],
  w = e(),
  T = t(),
  ie = [
    { label: `Thread`, icon: y },
    { label: `Inbox`, icon: v, count: 2 },
    { label: `Agents`, icon: u },
    { label: `Tasks`, icon: s },
    { label: `Memory`, icon: m },
    { label: `Skills`, icon: i },
  ],
  ae = [
    {
      label: `Workspace`,
      items: [
        { label: `Schedules`, icon: h },
        { label: `Activity`, icon: x },
        { label: `Usage`, icon: a },
        { label: `Permissions`, icon: b },
        { label: `Settings`, icon: o },
      ],
    },
  ],
  E = (e = Date.now()) => ({
    id: `run_8f2c`,
    title: `Migrate users table`,
    agent: { id: `builder`, name: `Builder`, color: `#0190fe` },
    model: `Opus 5.5`,
    startedAt: e,
    total: 59.6,
    steps: [
      {
        id: `plan`,
        label: `Plan the migration`,
        kind: `llm`,
        start: 0,
        duration: 3.2,
        tokens: { in: 4210, out: 612 },
        cost: 0.09,
        input: `Split the users table into accounts and profiles on Postgres 17. Nothing may be lost, and the app has to keep working during the move.`,
        output: `1. Read the schema and the last migrations
2. Write migration 0042_split_users
3. Open a pull request and let Reviewer check it
4. Dry run on staging, post the result`,
      },
      {
        id: `schema`,
        label: `Read the schema`,
        kind: `tool`,
        app: `GitHub`,
        start: 3.2,
        duration: 1.4,
        cost: 0,
        input: `GET db/schema.sql`,
        output: `users: 31 columns · 48,210 rows · 6 indexes`,
      },
      {
        id: `migrations`,
        label: `Read 14 migrations`,
        kind: `tool`,
        app: `GitHub`,
        start: 4.6,
        duration: 3.2,
        cost: 0,
        input: `GET db/migrations/0028…0041`,
        output: `14 files · last one added users.timezone (0041)`,
      },
      {
        id: `write`,
        label: `Write migration 0042`,
        kind: `llm`,
        start: 7.8,
        duration: 6.3,
        tokens: { in: 18640, out: 2104 },
        cost: 0.41,
        input: `Write 0042_split_users with an up and a down step. Copy in batches of 5,000 and keep a view named users for old reads.`,
        output: `CREATE TABLE accounts (…);
CREATE TABLE profiles (…);
INSERT INTO accounts SELECT … LIMIT 5000;
CREATE VIEW users AS SELECT … ;`,
      },
      {
        id: `pr`,
        label: `Open pull request #491`,
        kind: `tool`,
        app: `GitHub`,
        start: 14.1,
        duration: 0.9,
        cost: 0,
        input: `POST /pulls · base main · head builder/split-users`,
        output: `#491 opened · 3 files changed`,
      },
      {
        id: `review`,
        label: `Reviewer checks the diff`,
        kind: `agent`,
        agent: { id: `reviewer`, color: `#a651f0` },
        start: 15,
        duration: 7.4,
        tokens: { in: 9820, out: 940 },
        cost: 0.12,
        input: `Review #491 – bugs and data loss first.`,
        output: `Approved with one note: add an index on profiles.account_id.`,
      },
      {
        id: `tests`,
        label: `Run the test suite`,
        kind: `tool`,
        app: `GitHub`,
        depth: 1,
        start: 15.6,
        duration: 5.2,
        cost: 0,
        input: `Actions · ci.yml`,
        output: `214 passed · 0 failed`,
      },
      {
        id: `comment`,
        label: `Write the review`,
        kind: `llm`,
        depth: 1,
        start: 20.8,
        duration: 1.6,
        tokens: { in: 3400, out: 380 },
        cost: 0.03,
        input: `Summarise the review for #491.`,
        output: `Looks good. Add an index on profiles.account_id before this runs on production.`,
      },
      {
        id: `dry1`,
        label: `Dry run on staging`,
        kind: `tool`,
        app: `Postgres`,
        start: 22.4,
        duration: 1.6,
        failed: !0,
        error: `Lock timeout – another job held users for 30s`,
        input: `BEGIN; RUN 0042 ON staging; ROLLBACK;`,
        output: ``,
      },
      {
        id: `dry2`,
        label: `Dry run on staging · retry`,
        kind: `tool`,
        app: `Postgres`,
        start: 24,
        duration: 9.6,
        cost: 0,
        input: `BEGIN; RUN 0042 ON staging; ROLLBACK;`,
        output: `48,210 rows copied · 0 lost · 9.4s · rolled back`,
      },
      {
        id: `index`,
        label: `Add the missing index`,
        kind: `llm`,
        start: 33.6,
        duration: 2.5,
        tokens: { in: 6120, out: 410 },
        cost: 0.11,
        input: `Reviewer asked for an index on profiles.account_id – add it to 0042.`,
        output: `CREATE INDEX profiles_account_id_idx ON profiles (account_id);`,
      },
      {
        id: `update`,
        label: `Update pull request #491`,
        kind: `tool`,
        app: `GitHub`,
        start: 36.1,
        duration: 0.9,
        cost: 0,
        input: `PUSH builder/split-users · 1 file`,
        output: `#491 updated · 4 files changed`,
      },
      {
        id: `retest`,
        label: `Run the test suite again`,
        kind: `tool`,
        app: `GitHub`,
        start: 37,
        duration: 5.4,
        cost: 0,
        input: `Actions · ci.yml`,
        output: `216 passed · 0 failed`,
      },
      {
        id: `guard`,
        label: `Guard checks the data rules`,
        kind: `agent`,
        agent: { id: `guard`, color: `#13b3a0` },
        start: 37.4,
        duration: 7.4,
        tokens: { in: 7310, out: 520 },
        cost: 0.08,
        input: `Check 0042 for personal data leaving the database and for access rules that change.`,
        output: `No personal data leaves the database · access rules unchanged`,
      },
      {
        id: `pii`,
        label: `Scan the logs for personal data`,
        kind: `tool`,
        app: `Postgres`,
        depth: 1,
        start: 37.8,
        duration: 3.4,
        cost: 0,
        input: `SELECT … FROM pg_stat_statements WHERE query ILIKE '%email%'`,
        output: `0 matches`,
      },
      {
        id: `rules`,
        label: `Check the access rules`,
        kind: `llm`,
        depth: 1,
        start: 41.2,
        duration: 3.2,
        tokens: { in: 2940, out: 260 },
        cost: 0.02,
        input: `Compare the grants before and after 0042.`,
        output: `The view users keeps the same grants – nothing changes for the app.`,
      },
      {
        id: `dry3`,
        label: `Dry run on staging · final`,
        kind: `tool`,
        app: `Postgres`,
        start: 44.8,
        duration: 8.4,
        cost: 0,
        input: `BEGIN; RUN 0042 ON staging; ROLLBACK;`,
        output: `48,210 rows copied · 0 lost · 8.2s · index built · rolled back`,
      },
      {
        id: `count`,
        label: `Compare row counts`,
        kind: `tool`,
        app: `Postgres`,
        start: 53.2,
        duration: 1.4,
        cost: 0,
        input: `SELECT count(*) FROM users_before, accounts, profiles`,
        output: `48,210 = 48,210 = 48,210`,
      },
      {
        id: `summary`,
        label: `Write the summary`,
        kind: `llm`,
        start: 54.6,
        duration: 3.3,
        tokens: { in: 8450, out: 690 },
        cost: 0.14,
        input: `Summarise the run for Alex: what changed, what was checked, what's left.`,
        output: `0042 is ready. Dry run on staging copied all 48,210 rows in 8.2s with nothing lost; tests pass; Guard found no issues. It needs your approval to run on production.`,
      },
      {
        id: `post`,
        label: `Post the result`,
        kind: `tool`,
        app: `Slack`,
        start: 57.9,
        duration: 0.9,
        cost: 0,
        input: `#platform · the summary`,
        output: `Posted to #platform`,
      },
      {
        id: `ask`,
        label: `Ask Alex to approve`,
        kind: `tool`,
        app: `Slack`,
        start: 58.8,
        duration: 0.8,
        cost: 0,
        input: `DM @alex · approve the production run?`,
        output: `Sent · waiting in Alex's Inbox`,
      },
    ],
  }),
  D = { llm: `Thinking`, tool: `Tool call`, agent: `Sub-agent` },
  O = new Intl.NumberFormat(`en`),
  oe = new Intl.NumberFormat(`en`, {
    notation: `compact`,
    maximumFractionDigits: 1,
  }),
  k = new Intl.NumberFormat(`en-IE`, {
    style: `currency`,
    currency: `EUR`,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
  A = (e) => String(e).padStart(2, `0`),
  j = (e) => {
    if (e < 0.1 && e > 0) return `<0.1s`;
    if (e < 10) return `${e.toFixed(1)}s`;
    let t = Math.round(e);
    return t < 60
      ? `${t}s`
      : t < 3600
        ? `${Math.floor(t / 60)}m ${A(t % 60)}s`
        : `${Math.floor(t / 3600)}h ${A(Math.floor((t % 3600) / 60))}m`;
  },
  M = (e) =>
    e < 60
      ? `${+e.toFixed(1)}s`
      : e < 3600
        ? e % 60
          ? `${Math.floor(e / 60)}m ${Math.round(e % 60)}s`
          : `${e / 60}m`
        : e % 3600
          ? `${Math.floor(e / 3600)}h ${Math.round((e % 3600) / 60)}m`
          : `${e / 3600}h`,
  N = (e) =>
    new Date(e).toLocaleTimeString(`en-GB`, {
      hour: `2-digit`,
      minute: `2-digit`,
    }),
  P = (e) =>
    !!e &&
    (e instanceof HTMLInputElement ||
      e instanceof HTMLTextAreaElement ||
      e.isContentEditable),
  F = [
    0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 900, 1800, 3600, 7200, 10800,
    21600, 43200, 86400,
  ],
  se = (e) => F.find((t) => t >= e / 6) ?? Math.ceil(e / 6 / 86400) * 86400,
  I = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  L = (e) => {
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
function R({ id: e, color: t, busy: n }) {
  return (0, T.jsx)(`span`, {
    className: `ui-ard-mark`,
    "data-busy": n || void 0,
    style: t ? { "--ard-mark": t } : void 0,
    "aria-hidden": `true`,
    children: L(e).map((e, t) =>
      (0, T.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${I[t]}ms` } },
        t,
      ),
    ),
  });
}
var z = {
  GitHub: () =>
    (0, T.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      children: (0, T.jsx)(`path`, {
        d: `M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12`,
      }),
    }),
  Slack: () =>
    (0, T.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      "aria-hidden": `true`,
      children: [
        (0, T.jsx)(`path`, {
          fill: `#E01E5A`,
          d: `M5.04 15.17a2.53 2.53 0 0 1-2.52 2.52A2.53 2.53 0 0 1 0 15.17a2.53 2.53 0 0 1 2.52-2.53h2.52zm1.27 0a2.53 2.53 0 0 1 2.53-2.53 2.53 2.53 0 0 1 2.52 2.53v6.31A2.53 2.53 0 0 1 8.84 24a2.53 2.53 0 0 1-2.53-2.52z`,
        }),
        (0, T.jsx)(`path`, {
          fill: `#36C5F0`,
          d: `M8.84 5.04a2.53 2.53 0 0 1-2.53-2.52A2.53 2.53 0 0 1 8.84 0a2.53 2.53 0 0 1 2.52 2.52v2.52zm0 1.27a2.53 2.53 0 0 1 2.52 2.53 2.53 2.53 0 0 1-2.52 2.52H2.52A2.53 2.53 0 0 1 0 8.84a2.53 2.53 0 0 1 2.52-2.53z`,
        }),
        (0, T.jsx)(`path`, {
          fill: `#2EB67D`,
          d: `M18.96 8.84a2.53 2.53 0 0 1 2.52-2.53A2.53 2.53 0 0 1 24 8.84a2.53 2.53 0 0 1-2.52 2.52h-2.52zm-1.27 0a2.53 2.53 0 0 1-2.53 2.52 2.53 2.53 0 0 1-2.52-2.52V2.52A2.53 2.53 0 0 1 15.16 0a2.53 2.53 0 0 1 2.53 2.52z`,
        }),
        (0, T.jsx)(`path`, {
          fill: `#ECB22E`,
          d: `M15.16 18.96a2.53 2.53 0 0 1 2.53 2.52A2.53 2.53 0 0 1 15.16 24a2.53 2.53 0 0 1-2.52-2.52v-2.52zm0-1.27a2.53 2.53 0 0 1-2.52-2.53 2.53 2.53 0 0 1 2.52-2.52h6.32A2.53 2.53 0 0 1 24 15.16a2.53 2.53 0 0 1-2.52 2.53z`,
        }),
      ],
    }),
  Postgres: () =>
    (0, T.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      "aria-hidden": `true`,
      children: [
        (0, T.jsx)(`rect`, {
          width: `24`,
          height: `24`,
          rx: `6`,
          fill: `#336791`,
        }),
        (0, T.jsx)(`path`, {
          fill: `#fff`,
          d: `M7.2 6.5h5.1c2.3 0 3.9 1.4 3.9 3.5s-1.6 3.6-3.9 3.6H9.6v3.9H7.2zm2.4 2.1v2.9h2.5c1 0 1.7-.6 1.7-1.5s-.7-1.4-1.7-1.4z`,
        }),
      ],
    }),
};
function B({ step: e, running: t }) {
  if (e.kind === `agent` && e.agent)
    return (0, T.jsx)(`span`, {
      className: `ui-ard-tile`,
      children: (0, T.jsx)(R, {
        id: e.agent.id,
        color: e.agent.color,
        busy: t,
      }),
    });
  let n = e.app ? z[e.app] : void 0;
  return (0, T.jsx)(`span`, {
    className: `ui-ard-tile`,
    "data-kind": e.kind,
    children: n
      ? (0, T.jsx)(n, {})
      : (0, T.jsx)(f, { icon: e.kind === `llm` ? C : e.app ? _ : S, size: 12 }),
  });
}
function V({
  workspace: e = `Fieldwork`,
  run: t,
  elapsed: n,
  defaultOpen: r = `write`,
  onRerun: i,
  onStop: a,
  loading: o,
  empty: s,
  onNavigate: u,
  ...m
}) {
  let [h] = (0, w.useState)(() => E()),
    g = t ?? h,
    _ = !!s && !o,
    [v, y] = (0, w.useState)(r),
    [b, S] = ee(),
    C = (0, w.useRef)(null),
    O = n !== void 0 && (g.total === void 0 || n < g.total),
    A = O
      ? n
      : (g.total ??
        Math.max(0, ...g.steps.map((e) => e.start + (e.duration ?? 0)))),
    F = _ ? [] : g.steps.filter((e) => e.start <= A),
    I = (e) => O && (e.duration === void 0 || e.start + e.duration > A),
    L = (e) =>
      I(e)
        ? Math.max(0.05, A - e.start)
        : (e.duration ?? Math.max(0.05, A - e.start)),
    z = F.filter((e) => !I(e)),
    V = z.reduce((e, t) => e + (t.cost ?? 0), 0),
    H = z.reduce((e, t) => e + (t.tokens ? t.tokens.in + t.tokens.out : 0), 0),
    U = F.filter((e) => e.failed).length,
    W = Math.max(1, g.total ?? 0, A),
    G = se(W),
    K = Math.ceil((W * 1.08) / G) * G,
    q = Array.from(
      { length: Math.floor(K / G) + 1 },
      (e, t) => +(t * G).toFixed(2),
    ),
    J = o
      ? void 0
      : O
        ? `running`
        : F[F.length - 1]?.failed
          ? `failed`
          : `done`,
    Y = o ? void 0 : F.find((e) => e.id === v),
    X = d({
      tabs: [
        {
          id: `step`,
          title: o ? `Loading` : Y ? Y.label : `Step`,
          icon: x,
          content: o
            ? (0, T.jsx)(le, {})
            : Y
              ? (0, T.jsx)(
                  ce,
                  {
                    step: Y,
                    running: I(Y),
                    length: L(Y),
                    onCopy: (e) => (
                      navigator.clipboard?.writeText(e).catch(() => {}),
                      S(`Copied`)
                    ),
                  },
                  Y.id,
                )
              : (0, T.jsx)(`div`, {
                  className: `ui-ard-panel ui-ard-panel--empty`,
                  children: (0, T.jsx)(c, {
                    bare: !0,
                    title: `Nothing open`,
                    text: `Pick a step to see what went in, what came out and what it cost.`,
                  }),
                }),
        },
      ],
      defaultTabs: [`step`],
      newTab: !1,
    }),
    de = (e) => {
      (y(e), X.show(`step`));
    },
    fe = () => [...(C.current?.querySelectorAll(`[data-step]`) ?? [])],
    Z = (e) => {
      let t = fe();
      if (!t.length) return;
      let n = t.indexOf(document.activeElement);
      (n < 0 ? t[0] : t[Math.min(t.length - 1, Math.max(0, n + e))])?.focus();
    },
    Q = (0, w.useRef)(() => {});
  ((Q.current = (e) => {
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
      (t && t !== document.body && !C.current?.contains(t)) ||
      P(t) ||
      document.querySelector(`.ui-as-popover`)
    )
      return;
    let n = e.key.toLowerCase();
    (n === `j` || n === `k`) && (e.preventDefault(), Z(n === `j` ? 1 : -1));
  }),
    (0, w.useEffect)(() => {
      let e = (e) => Q.current(e);
      return (
        window.addEventListener(`keydown`, e),
        () => window.removeEventListener(`keydown`, e)
      );
    }, []));
  let pe = (e) => {
      (e.key === `ArrowDown` || e.key === `ArrowUp`) &&
        (e.preventDefault(), Z(e.key === `ArrowDown` ? 1 : -1));
    },
    $ = (e) => `${(e / K) * 100}%`;
  return (0, T.jsxs)(te, {
    active: `Agents`,
    nav: ie,
    groups: ae,
    workspace: e,
    workspaceMeta: `Pro · Personal`,
    sideCards: !1,
    workArea: X,
    panelTitle: `Step`,
    panelWidth: { default: 360, min: 300, max: 520 },
    onNavigate: u,
    ...m,
    children: [
      (0, T.jsx)(`style`, {
        href: `ui-screen-agent-run-detail`,
        precedence: `default`,
        children: ue,
      }),
      (0, T.jsxs)(`div`, {
        ref: C,
        className: `ui-ard`,
        children: [
          (0, T.jsx)(`div`, {
            className: `ui-ard__scroll`,
            children: (0, T.jsxs)(`div`, {
              className: `ui-ard__in`,
              children: [
                (0, T.jsxs)(`header`, {
                  className: `ui-ard-head`,
                  children: [
                    o
                      ? (0, T.jsxs)(p, {
                          label: `Loading the run`,
                          className: `ui-ard-head__who`,
                          children: [
                            (0, T.jsx)(l, { width: 22, height: 22, radius: 6 }),
                            (0, T.jsxs)(`span`, {
                              className: `ui-ard-head__titles`,
                              children: [
                                (0, T.jsx)(`span`, {
                                  className: `ui-ard-skel`,
                                  children: (0, T.jsx)(l, {
                                    width: 180,
                                    height: 11,
                                  }),
                                }),
                                (0, T.jsx)(`span`, {
                                  className: `ui-ard-skel ui-ard-skel--sm`,
                                  children: (0, T.jsx)(l, {
                                    width: 140,
                                    height: 8,
                                  }),
                                }),
                              ],
                            }),
                          ],
                        })
                      : (0, T.jsxs)(`span`, {
                          className: `ui-ard-head__who`,
                          children: [
                            (0, T.jsx)(`span`, {
                              className: `ui-ard-tile ui-ard-tile--agent`,
                              children: (0, T.jsx)(R, {
                                id: g.agent.id,
                                color: g.agent.color,
                                busy: O,
                              }),
                            }),
                            (0, T.jsxs)(`span`, {
                              className: `ui-ard-head__titles`,
                              children: [
                                (0, T.jsx)(`span`, {
                                  className: `ui-ard-head__title-row`,
                                  children: (0, T.jsx)(`h1`, {
                                    className: `ui-ard-head__title`,
                                    dir: `auto`,
                                    title: g.title,
                                    children: g.title,
                                  }),
                                }),
                                (0, T.jsxs)(`span`, {
                                  className: `ui-ard-head__sub`,
                                  dir: `auto`,
                                  children: [
                                    g.agent.name,
                                    ` · `,
                                    g.model,
                                    ` · started `,
                                    N(g.startedAt),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                    (0, T.jsxs)(`span`, {
                      className: `ui-ard-head__acts`,
                      children: [
                        J &&
                          (0, T.jsx)(`span`, {
                            className: `ui-ard-status`,
                            "data-status": J,
                            children:
                              J === `running`
                                ? `Running`
                                : J === `failed`
                                  ? `Failed`
                                  : `Done`,
                          }),
                        O
                          ? (0, T.jsxs)(`button`, {
                              type: `button`,
                              className: `ui-ard-btn`,
                              onClick: () => (a?.(), S(`Stopping the run`)),
                              children: [
                                (0, T.jsx)(f, { icon: re, size: 14 }),
                                `Stop`,
                              ],
                            })
                          : (0, T.jsxs)(`button`, {
                              type: `button`,
                              className: `ui-ard-btn`,
                              disabled: o,
                              onClick: () => (i?.(), S(`Run started again`)),
                              children: [
                                (0, T.jsx)(f, { icon: ne, size: 14 }),
                                `Rerun`,
                              ],
                            }),
                      ],
                    }),
                  ],
                }),
                (0, T.jsx)(`dl`, {
                  className: `ui-ard-stats`,
                  children: [
                    [`Time`, o ? null : j(A)],
                    [`Cost`, o ? null : k.format(V)],
                    [`Tokens`, o ? null : oe.format(H)],
                    [
                      `Steps`,
                      o ? null : `${F.length}${U ? ` · ${U} failed` : ``}`,
                    ],
                  ].map(([e, t]) =>
                    (0, T.jsxs)(
                      `div`,
                      {
                        className: `ui-ard-stat`,
                        "data-failed": e === `Steps` && U ? `` : void 0,
                        children: [
                          (0, T.jsx)(`dt`, { children: e }),
                          (0, T.jsx)(`dd`, {
                            className: `ui-ard-num`,
                            children:
                              t ?? (0, T.jsx)(l, { width: 56, height: 12 }),
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                }),
                (0, T.jsxs)(`section`, {
                  className: `ui-ard-trace`,
                  "aria-label": `Steps`,
                  children: [
                    (0, T.jsx)(`div`, {
                      className: `ui-ard-trace__top`,
                      children: (0, T.jsxs)(`span`, {
                        className: `ui-ard-legend`,
                        "aria-hidden": `true`,
                        children: [
                          (0, T.jsx)(`span`, {
                            "data-kind": `llm`,
                            children: `Thinking`,
                          }),
                          (0, T.jsx)(`span`, {
                            "data-kind": `tool`,
                            children: `Tool call`,
                          }),
                          (0, T.jsx)(`span`, {
                            "data-kind": `agent`,
                            children: `Sub-agent`,
                          }),
                          (0, T.jsx)(`span`, {
                            "data-kind": `error`,
                            children: `Failed`,
                          }),
                        ],
                      }),
                    }),
                    (0, T.jsxs)(`div`, {
                      className: `ui-ard-grid`,
                      children: [
                        (0, T.jsxs)(`div`, {
                          className: `ui-ard-axis`,
                          "aria-hidden": `true`,
                          children: [
                            (0, T.jsx)(`span`, {}),
                            (0, T.jsx)(`span`, {
                              className: `ui-ard-axis__track`,
                              children: q.map((e, t) =>
                                (0, T.jsx)(
                                  `span`,
                                  {
                                    className: `ui-ard-axis__tick ui-ard-num`,
                                    "data-odd": t % 2 == 1 || void 0,
                                    style: { left: $(e) },
                                    "data-first": e === 0 || void 0,
                                    "data-last":
                                      e === q[q.length - 1] || void 0,
                                    children: M(e),
                                  },
                                  e,
                                ),
                              ),
                            }),
                          ],
                        }),
                        o
                          ? (0, T.jsx)(p, {
                              label: `Loading the steps`,
                              className: `ui-ard-rows`,
                              children: [
                                [0, 18],
                                [10, 8],
                                [22, 14],
                                [40, 30],
                                [74, 6],
                                [82, 12],
                              ].map(([e, t], n) =>
                                (0, T.jsxs)(
                                  `div`,
                                  {
                                    className: `ui-ard-row`,
                                    "data-skel": ``,
                                    children: [
                                      (0, T.jsxs)(`span`, {
                                        className: `ui-ard-row__label`,
                                        children: [
                                          (0, T.jsx)(l, {
                                            width: 18,
                                            height: 18,
                                            radius: 5,
                                          }),
                                          (0, T.jsx)(l, {
                                            width: [120, 90, 110, 140, 80, 100][
                                              n
                                            ],
                                            height: 9,
                                          }),
                                        ],
                                      }),
                                      (0, T.jsx)(`span`, {
                                        className: `ui-ard-row__track`,
                                        children: (0, T.jsx)(`span`, {
                                          className: `ui-ard-skelbar`,
                                          style: {
                                            left: `${e}%`,
                                            width: `${t}%`,
                                          },
                                        }),
                                      }),
                                    ],
                                  },
                                  n,
                                ),
                              ),
                            })
                          : F.length === 0
                            ? (0, T.jsx)(`div`, {
                                className: `ui-ard-none`,
                                children: (0, T.jsx)(c, {
                                  bare: !0,
                                  icon: x,
                                  title: `No steps yet`,
                                  text: `The agent hasn't started – its steps show up here as it works.`,
                                }),
                              })
                            : (0, T.jsxs)(`ul`, {
                                className: `ui-ard-rows`,
                                onKeyDown: pe,
                                children: [
                                  (0, T.jsxs)(`li`, {
                                    className: `ui-ard-lines`,
                                    "aria-hidden": `true`,
                                    children: [
                                      (0, T.jsx)(`span`, {}),
                                      (0, T.jsxs)(`span`, {
                                        className: `ui-ard-lines__track`,
                                        children: [
                                          q.map((e) =>
                                            (0, T.jsx)(
                                              `i`,
                                              { style: { left: $(e) } },
                                              e,
                                            ),
                                          ),
                                          O &&
                                            (0, T.jsx)(`b`, {
                                              className: `ui-ard-now`,
                                              style: { left: $(A) },
                                            }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  F.map((e) => {
                                    let t = I(e),
                                      n = L(e),
                                      r = e.start + n,
                                      i = r / K > 0.84 ? `before` : `after`;
                                    return (0, T.jsx)(
                                      `li`,
                                      {
                                        className: `ui-ard-row ui-ard-row--step`,
                                        "data-open": v === e.id || void 0,
                                        "data-depth": e.depth || void 0,
                                        children: (0, T.jsxs)(`button`, {
                                          type: `button`,
                                          className: `ui-ard-row__main`,
                                          "data-step": e.id,
                                          "aria-current": v === e.id || void 0,
                                          "aria-label": `${e.label} – ${D[e.kind]}${e.app ? `, ${e.app}` : ``}, ${t ? `running` : e.failed ? `failed` : j(n)}`,
                                          onClick: () => de(e.id),
                                          children: [
                                            (0, T.jsxs)(`span`, {
                                              className: `ui-ard-row__label`,
                                              children: [
                                                (0, T.jsx)(B, {
                                                  step: e,
                                                  running: t,
                                                }),
                                                (0, T.jsx)(`span`, {
                                                  className: `ui-ard-row__name`,
                                                  dir: `auto`,
                                                  title: e.label,
                                                  children: e.label,
                                                }),
                                              ],
                                            }),
                                            (0, T.jsxs)(`span`, {
                                              className: `ui-ard-row__track`,
                                              children: [
                                                (0, T.jsx)(`span`, {
                                                  className: `ui-ard-bar`,
                                                  "data-kind": e.failed
                                                    ? `error`
                                                    : e.kind,
                                                  "data-running": t || void 0,
                                                  style: {
                                                    left: $(e.start),
                                                    width: `max(3px, ${$(n)})`,
                                                  },
                                                }),
                                                (0, T.jsx)(`span`, {
                                                  className: `ui-ard-tag ui-ard-num`,
                                                  "data-side": i,
                                                  "data-kind": e.failed
                                                    ? `error`
                                                    : e.kind,
                                                  style:
                                                    i === `after`
                                                      ? {
                                                          left: `calc(${$(r)} + 4px)`,
                                                        }
                                                      : {
                                                          right: `calc(${100 - (e.start / K) * 100}% + 4px)`,
                                                        },
                                                  children: e.failed
                                                    ? `failed`
                                                    : j(n),
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      },
                                      e.id,
                                    );
                                  }),
                                ],
                              }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
          (0, T.jsx)(`span`, {
            className: `ui-ard-sr`,
            "aria-live": `polite`,
            children: o
              ? ``
              : O
                ? `Running · ${F.length} steps so far`
                : `Done in ${j(A)} · ${F.length} steps`,
          }),
        ],
      }),
      b,
    ],
  });
}
function ce({ step: e, running: t, length: n, onCopy: r }) {
  return (0, T.jsxs)(`div`, {
    className: `ui-ard-panel`,
    "aria-label": e.label,
    children: [
      (0, T.jsxs)(`div`, {
        className: `ui-ard-panel__head`,
        children: [
          (0, T.jsx)(B, { step: e, running: t }),
          (0, T.jsxs)(`span`, {
            className: `ui-ard-panel__titles`,
            children: [
              (0, T.jsx)(`h2`, {
                className: `ui-ard-panel__name`,
                dir: `auto`,
                title: e.label,
                children: e.label,
              }),
              (0, T.jsxs)(`span`, {
                className: `ui-ard-panel__sub`,
                children: [D[e.kind], e.app ? ` · ${e.app}` : ``],
              }),
            ],
          }),
          (0, T.jsx)(`span`, {
            className: `ui-ard-status`,
            "data-status": t ? `running` : e.failed ? `failed` : `done`,
            children: t ? `Running` : e.failed ? `Failed` : `Done`,
          }),
        ],
      }),
      (0, T.jsxs)(`dl`, {
        className: `ui-ard-props`,
        children: [
          (0, T.jsx)(`dt`, { children: `Started` }),
          (0, T.jsxs)(`dd`, {
            className: `ui-ard-num`,
            children: [`+`, j(e.start)],
          }),
          (0, T.jsx)(`dt`, { children: `Took` }),
          (0, T.jsx)(`dd`, {
            className: `ui-ard-num`,
            children: t ? `${j(n)} so far` : j(n),
          }),
          e.tokens &&
            (0, T.jsxs)(T.Fragment, {
              children: [
                (0, T.jsx)(`dt`, { children: `Tokens` }),
                (0, T.jsxs)(`dd`, {
                  className: `ui-ard-num`,
                  children: [
                    O.format(e.tokens.in),
                    ` in · `,
                    O.format(e.tokens.out),
                    ` out`,
                  ],
                }),
              ],
            }),
          e.cost !== void 0 &&
            (0, T.jsxs)(T.Fragment, {
              children: [
                (0, T.jsx)(`dt`, { children: `Cost` }),
                (0, T.jsx)(`dd`, {
                  className: `ui-ard-num`,
                  children: k.format(e.cost),
                }),
              ],
            }),
        ],
      }),
      e.failed &&
        e.error &&
        (0, T.jsxs)(`section`, {
          className: `ui-ard-panel__section`,
          "aria-label": `Error`,
          children: [
            (0, T.jsx)(`h3`, {
              className: `ui-ard-panel__label`,
              children: `Error`,
            }),
            (0, T.jsx)(`p`, {
              className: `ui-ard-error`,
              dir: `auto`,
              children: e.error,
            }),
          ],
        }),
      e.input && (0, T.jsx)(H, { label: `Input`, text: e.input, onCopy: r }),
      t
        ? (0, T.jsxs)(`section`, {
            className: `ui-ard-panel__section`,
            "aria-label": `Output`,
            children: [
              (0, T.jsx)(`h3`, {
                className: `ui-ard-panel__label`,
                children: `Output`,
              }),
              (0, T.jsxs)(`p`, {
                className: `ui-ard-waiting`,
                children: [
                  (0, T.jsx)(R, { id: `writing`, busy: !0 }),
                  `Still working…`,
                ],
              }),
            ],
          })
        : e.output &&
          (0, T.jsx)(H, { label: `Output`, text: e.output, onCopy: r }),
    ],
  });
}
function H({ label: e, text: t, onCopy: n }) {
  return (0, T.jsxs)(`section`, {
    className: `ui-ard-panel__section`,
    "aria-label": e,
    children: [
      (0, T.jsxs)(`h3`, {
        className: `ui-ard-panel__label ui-ard-panel__label--split`,
        children: [
          e,
          (0, T.jsxs)(`button`, {
            type: `button`,
            className: `ui-ard-link`,
            "aria-label": `Copy ${e.toLowerCase()}`,
            onClick: () => n(t),
            children: [(0, T.jsx)(f, { icon: g, size: 12 }), `Copy`],
          }),
        ],
      }),
      (0, T.jsx)(`pre`, { className: `ui-ard-code`, dir: `auto`, children: t }),
    ],
  });
}
function le() {
  return (0, T.jsxs)(p, {
    label: `Loading the step`,
    className: `ui-ard-panel ui-ard-panel--skel`,
    children: [
      (0, T.jsxs)(`div`, {
        className: `ui-ard-panel__head`,
        children: [
          (0, T.jsx)(l, { width: 22, height: 22, radius: 6 }),
          (0, T.jsxs)(`span`, {
            className: `ui-ard-panel__titles`,
            children: [
              (0, T.jsx)(`span`, {
                className: `ui-ard-skel`,
                children: (0, T.jsx)(l, { width: 120, height: 10 }),
              }),
              (0, T.jsx)(`span`, {
                className: `ui-ard-skel ui-ard-skel--sm`,
                children: (0, T.jsx)(l, { width: 80, height: 8 }),
              }),
            ],
          }),
        ],
      }),
      (0, T.jsx)(`div`, {
        className: `ui-ard-props ui-ard-props--skel`,
        children: [60, 48, 120, 52].map((e, t) =>
          (0, T.jsxs)(
            `span`,
            {
              className: `ui-ard-props__skel`,
              children: [
                (0, T.jsx)(l, { width: 48, height: 9 }),
                (0, T.jsx)(l, { width: e, height: 9 }),
              ],
            },
            t,
          ),
        ),
      }),
      (0, T.jsxs)(`div`, {
        className: `ui-ard-panel__section`,
        children: [
          (0, T.jsx)(l, { width: 40, height: 8 }),
          (0, T.jsx)(l, { width: `100%`, height: 72, radius: 8 }),
        ],
      }),
      (0, T.jsxs)(`div`, {
        className: `ui-ard-panel__section`,
        children: [
          (0, T.jsx)(l, { width: 48, height: 8 }),
          (0, T.jsx)(l, { width: `100%`, height: 96, radius: 8 }),
        ],
      }),
    ],
  });
}
var ue = `/* CSS extracted to .css */`,
  U = (e) => r(e === `Inbox` ? `Agent Inbox` : e);
function W() {
  let [e, t] = (0, w.useState)(() => E(Date.now() - 41e3)),
    [r, i] = (0, w.useState)(41);
  return (
    (0, w.useEffect)(() => {
      let n = window.setInterval(() => {
        i((n) =>
          n >= (e.total ?? 0) + 6
            ? (t(E(Date.now())), 0)
            : +(n + 0.5).toFixed(1),
        );
      }, 500);
      return () => window.clearInterval(n);
    }, [e]),
    (0, T.jsx)(n, {
      empty: !0,
      children: (n, a) =>
        (0, T.jsx)(V, {
          loading: n,
          empty: a,
          run: e,
          elapsed: r,
          onNavigate: U,
          onRerun: () => {
            (t(E(Date.now())), i(0));
          },
          onStop: () => i(e.total ?? 0),
        }),
    })
  );
}
export { W as default };

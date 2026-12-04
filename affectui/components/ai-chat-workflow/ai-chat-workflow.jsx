import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { n } from "./DemoStage-CUJrsS8f.js";
import { g as r, n as i } from "./index-CkutvXn_.js";
import { t as a } from "./Alert02Icon-Cb_Wz6Pv.js";
import { _ as o, h as s, l as c, t as l, u } from "./component-C7vcCqI6.js";
import { t as d } from "./ArrowDown01Icon-DDfnNeUj.js";
import { t as ee } from "./ArrowRight01Icon-CpyfVR64.js";
import { r as te } from "./SidebarLeftIcon-Dl5YDMnT.js";
import { t as ne } from "./Clock01Icon-Caopc-kj.js";
import { t as f } from "./CodeIcon-D_1ATyfx.js";
import { t as re } from "./Copy01Icon-DrPxamgF.js";
import { t as ie } from "./FitToScreenIcon-F9Uv7QnL.js";
import { t as ae } from "./MinusSignIcon-DGIm2EHe.js";
import { t as oe } from "./PencilEdit02Icon-DOK5yPzb.js";
import { t as se } from "./PlayIcon-CqJmaCBZ.js";
import { t as ce } from "./PlusSignIcon-CwG3nxfu.js";
import { r as le } from "./component-B-TLDOeM.js";
import { t as p } from "./Tick02Icon-BZZvPScA.js";
import { t as ue } from "./WorkflowSquare01Icon-DzV4LUS6.js";
var m = [
    [
      `path`,
      {
        d: `M11.0991 3.00012C7.45013 3.00669 5.53932 3.09629 4.31817 4.31764C3.00034 5.63568 3.00034 7.75704 3.00034 11.9997C3.00034 16.2424 3.00034 18.3638 4.31817 19.6818C5.63599 20.9999 7.75701 20.9999 11.9991 20.9999C16.241 20.9999 18.3621 20.9999 19.6799 19.6818C20.901 18.4605 20.9906 16.5493 20.9972 12.8998`,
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
        d: `M20.556 3.49612L11.0487 13.0586M20.556 3.49612C20.062 3.00151 16.7343 3.04761 16.0308 3.05762M20.556 3.49612C21.05 3.99074 21.0039 7.32273 20.9939 8.02714`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.5`,
        key: `1`,
      },
    ],
  ],
  de = [
    [
      `path`,
      {
        d: `M11.922 4.79004C16.6963 3.16245 19.0834 2.34866 20.3674 3.63261C21.6513 4.91656 20.8375 7.30371 19.21 12.078L18.1016 15.3292C16.8517 18.9958 16.2267 20.8291 15.1964 20.9808C14.9195 21.0216 14.6328 20.9971 14.3587 20.9091C13.3395 20.5819 12.8007 18.6489 11.7231 14.783C11.4841 13.9255 11.3646 13.4967 11.0924 13.1692C11.0134 13.0742 10.9258 12.9866 10.8308 12.9076C10.5033 12.6354 10.0745 12.5159 9.21705 12.2769C5.35111 11.1993 3.41814 10.6605 3.0909 9.64127C3.00292 9.36724 2.97837 9.08053 3.01916 8.80355C3.17088 7.77332 5.00419 7.14834 8.6708 5.89838L11.922 4.79004Z`,
        stroke: `currentColor`,
        strokeWidth: `1.5`,
        key: `0`,
      },
    ],
  ],
  h = e(),
  g = t(),
  fe = [
    { id: `ingest`, label: `Ingest`, tone: `blue` },
    { id: `followup`, label: `Follow-up`, tone: `pink` },
    { id: `generate`, label: `Generate`, tone: `violet` },
    { id: `schedule`, label: `Schedule`, tone: `green` },
    { id: `review`, label: `Review`, tone: `amber` },
  ],
  _ = [
    {
      id: `trigger`,
      group: `ingest`,
      title: `Every Monday 9:00`,
      sub: `Schedule`,
      task: `Starts the run each week`,
      mark: `clock`,
    },
    {
      id: `read`,
      group: `ingest`,
      title: `Read content ideas`,
      sub: `Google Sheets`,
      task: `Reads the rows marked Idea`,
      mark: `sheets`,
    },
    {
      id: `write`,
      group: `generate`,
      title: `Write post`,
      sub: `Sonnet 5.5`,
      task: `An Instagram post per idea`,
      mark: `agent`,
    },
    {
      id: `check`,
      group: `generate`,
      title: `Check post`,
      sub: `Code`,
      task: `Length, hashtags, no placeholder`,
      mark: `code`,
    },
    {
      id: `save`,
      group: `schedule`,
      title: `Write back + schedule`,
      sub: `Google Sheets`,
      task: `Sets the post, date and status`,
      mark: `sheets`,
    },
    {
      id: `review`,
      group: `review`,
      title: `Flag for review`,
      sub: `Slack`,
      task: `Sends failed posts to #content`,
      mark: `slack`,
    },
    {
      id: `ask`,
      group: `followup`,
      title: `Ask for a brief`,
      sub: `Gmail`,
      task: `Emails the idea's owner`,
      mark: `gmail`,
    },
  ],
  v = _.map((e) => e.id),
  y = {
    trigger: { col: 0, row: 0 },
    read: { col: 1, row: 0 },
    write: { col: 2, row: 0 },
    check: { col: 3, row: 0 },
    save: { col: 4, row: 0 },
    review: { col: 4, row: 1 },
    ask: { col: 2, row: 1 },
  },
  pe = [`trigger`, `read`, `write`, `check`, `save`, `review`, `ask`],
  b = { "check-review": 0, "read-ask": 1 },
  me = [
    { id: `trigger-read`, from: `trigger`, to: `read` },
    { id: `read-write`, from: `read`, to: `write`, branch: `with brief` },
    { id: `read-ask`, from: `read`, to: `ask`, branch: `no brief` },
    { id: `write-check`, from: `write`, to: `check` },
    { id: `check-save`, from: `check`, to: `save`, branch: `passed` },
    { id: `check-review`, from: `check`, to: `review`, branch: `failed` },
  ],
  he = Object.fromEntries(me.map((e) => [e.to, e.from])),
  ge = `Every Monday, turn the ideas in my Content calendar sheet into Instagram posts and schedule them across the week`,
  _e = `Weekly content posts`,
  ve = {
    trigger: 400,
    read: 900,
    write: 1900,
    check: 600,
    save: 900,
    review: 700,
    ask: 800,
  },
  ye = {
    trigger: `8ms`,
    read: `412ms`,
    write: `2.1s`,
    check: `6ms`,
    save: `384ms`,
    review: `236ms`,
    ask: `190ms`,
  },
  be = (e) => ({
    "trigger-read": `1 item`,
    "read-write": `2 with brief`,
    "read-ask": `1 without`,
    "write-check": `2 items`,
    ...(e ? { "check-save": `2 passed` } : { "check-review": `2 failed` }),
  }),
  x = [
    {
      row: `2`,
      topic: `Brewing at home: 3 mistakes`,
      brief: `3 mistakes people make with a French press – friendly, end with a question`,
    },
    {
      row: `3`,
      topic: `Meet the roaster`,
      brief: `Introduce Mara, our head roaster – 12 years, her favourite bean, one tip`,
    },
  ],
  S = { row: `6`, topic: `Holiday gift guide` },
  C = [
    `Your French press deserves better. 3 mistakes we see every week: water too hot, grind too fine, pressing too soon. Which one are you guilty of? #HomeBrewing #CoffeeTips`,
    `Meet Mara – 12 years at the roaster and still excited about every batch. Her favourite right now: Ethiopia Guji. Her tip: rest your beans 5 days. #MeetTheRoaster #SpecialtyCoffee`,
  ],
  xe = `Please provide the idea, platform and notes you'd like this post to cover, and I'll write it for you.`;
function Se(e, t) {
  switch (e) {
    case `trigger`:
      return {
        cols: [`timestamp`, `day`, `timezone`],
        rows: [[`2026-12-07T09:00:00`, `Monday`, `Europe/Vienna`]],
      };
    case `read`:
      return {
        cols: [`row_number`, `topic`, `platform`, `content`, `status`],
        rows: [
          ...x.map((e) => [e.row, e.topic, `Instagram`, e.brief, `Idea`]),
          [S.row, S.topic, `Instagram`, ``, `Idea`],
        ],
      };
    case `write`:
      return {
        cols: [`row_number`, `topic`, `post`],
        rows: x.map((e, n) => [e.row, e.topic, t ? C[n] : xe]),
      };
    case `check`:
      return {
        cols: [`row_number`, `chars`, `hashtags`, `result`],
        rows: x.map((e, n) => [
          e.row,
          t ? String(C[n].length) : `101`,
          t ? `2` : `0`,
          t ? `Ready` : `Placeholder`,
        ]),
      };
    case `save`:
      return {
        cols: [`row_number`, `content`, `status`, `scheduled_date`],
        rows: x.map((e, t) => [
          e.row,
          C[t],
          `Scheduled`,
          t ? `2026-12-09 09:00` : `2026-12-07 09:00`,
        ]),
      };
    case `ask`:
      return {
        cols: [`row_number`, `topic`, `sent_to`, `subject`],
        rows: [[S.row, S.topic, `Mara (owner)`, `Brief needed: ${S.topic}`]],
      };
    case `review`:
      return {
        cols: [`row_number`, `topic`, `reason`, `sent_to`],
        rows: x.map((e) => [e.row, e.topic, `Placeholder post`, `#content`]),
      };
  }
  return null;
}
function Ce(e, t, n) {
  let r = Se(t, n);
  if (!r || t !== `read`) return r;
  let i = r.cols.indexOf(`content`);
  return { ...r, rows: r.rows.filter((t) => (e === `ask` ? !t[i] : !!t[i])) };
}
var we = {
    id: `live`,
    title: `Run a live test on Content calendar?`,
    text: `Overwrites Content on 2 rows and sets their date and status`,
    actions: [
      { id: `live`, label: `Run live test`, icon: se, primary: !0 },
      { id: `later`, label: `Not yet` },
    ],
  },
  w = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  T = (e) => {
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
function Te({ id: e, busy: t }) {
  return (0, g.jsx)(`span`, {
    className: `ui-caw-agent-mark`,
    "data-busy": t || void 0,
    "aria-hidden": `true`,
    children: T(e).map((e, t) =>
      (0, g.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${w[t]}ms` } },
        t,
      ),
    ),
  });
}
var Ee = () =>
    (0, g.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      "aria-hidden": `true`,
      children: [
        (0, g.jsx)(`path`, {
          d: `M14.5 2H6.2A2.2 2.2 0 0 0 4 4.2v15.6A2.2 2.2 0 0 0 6.2 22h11.6a2.2 2.2 0 0 0 2.2-2.2V7.5z`,
          fill: `#0F9D58`,
        }),
        (0, g.jsx)(`path`, {
          d: `M14.5 2v3.8a1.7 1.7 0 0 0 1.7 1.7H20z`,
          fill: `#87CEAC`,
        }),
        (0, g.jsx)(`path`, { d: `M7.5 10.5h9v8h-9z`, fill: `#fff` }),
        (0, g.jsx)(`path`, {
          d: `M11.4 10.5h1.2v8h-1.2zM7.5 13.1h9v1.1h-9zM7.5 15.8h9v1.1h-9z`,
          fill: `#0F9D58`,
        }),
      ],
    }),
  De = () =>
    (0, g.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      "aria-hidden": `true`,
      children: [
        (0, g.jsx)(`path`, {
          fill: `#E01E5A`,
          d: `M5.04 15.17a2.53 2.53 0 0 1-2.52 2.52A2.53 2.53 0 0 1 0 15.17a2.53 2.53 0 0 1 2.52-2.53h2.52zm1.27 0a2.53 2.53 0 0 1 2.53-2.53 2.53 2.53 0 0 1 2.52 2.53v6.31A2.53 2.53 0 0 1 8.84 24a2.53 2.53 0 0 1-2.53-2.52z`,
        }),
        (0, g.jsx)(`path`, {
          fill: `#36C5F0`,
          d: `M8.84 5.04a2.53 2.53 0 0 1-2.53-2.52A2.53 2.53 0 0 1 8.84 0a2.53 2.53 0 0 1 2.52 2.52v2.52zm0 1.27a2.53 2.53 0 0 1 2.52 2.53 2.53 2.53 0 0 1-2.52 2.52H2.52A2.53 2.53 0 0 1 0 8.84a2.53 2.53 0 0 1 2.52-2.53z`,
        }),
        (0, g.jsx)(`path`, {
          fill: `#2EB67D`,
          d: `M18.96 8.84a2.53 2.53 0 0 1 2.52-2.53A2.53 2.53 0 0 1 24 8.84a2.53 2.53 0 0 1-2.52 2.52h-2.52zm-1.27 0a2.53 2.53 0 0 1-2.53 2.52 2.53 2.53 0 0 1-2.52-2.52V2.52A2.53 2.53 0 0 1 15.16 0a2.53 2.53 0 0 1 2.53 2.52z`,
        }),
        (0, g.jsx)(`path`, {
          fill: `#ECB22E`,
          d: `M15.16 18.96a2.53 2.53 0 0 1 2.53 2.52A2.53 2.53 0 0 1 15.16 24a2.53 2.53 0 0 1-2.52-2.52v-2.52zm0-1.27a2.53 2.53 0 0 1-2.52-2.53 2.53 2.53 0 0 1 2.52-2.52h6.32A2.53 2.53 0 0 1 24 15.16a2.53 2.53 0 0 1-2.52 2.53z`,
        }),
      ],
    }),
  Oe = () =>
    (0, g.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      "aria-hidden": `true`,
      children: [
        (0, g.jsx)(`path`, {
          fill: `#4285F4`,
          d: `M2 6.5v11.8C2 19.2 2.8 20 3.7 20H7v-8.5z`,
        }),
        (0, g.jsx)(`path`, {
          fill: `#34A853`,
          d: `M17 20h3.3c.9 0 1.7-.8 1.7-1.7V6.5l-5 5z`,
        }),
        (0, g.jsx)(`path`, {
          fill: `#EA4335`,
          d: `M2 6.5 12 14l10-7.5V5.6C22 4 20.1 3 18.8 4L12 9 5.2 4C3.9 3 2 4 2 5.6z`,
        }),
        (0, g.jsx)(`path`, {
          fill: `#FBBC04`,
          d: `M17 11.5 22 7.7V5.6c0-1.6-1.9-2.6-3.2-1.6L17 5.3z`,
        }),
      ],
    });
function ke({ step: e, busy: t }) {
  return (0, g.jsx)(`span`, {
    className: `ui-caw-tile`,
    children:
      e.mark === `sheets`
        ? (0, g.jsx)(Ee, {})
        : e.mark === `slack`
          ? (0, g.jsx)(De, {})
          : e.mark === `gmail`
            ? (0, g.jsx)(Oe, {})
            : e.mark === `agent`
              ? (0, g.jsx)(Te, { id: e.id, busy: t })
              : (0, g.jsx)(c, { icon: e.mark === `clock` ? ne : f, size: 13 }),
  });
}
var Ae = 44,
  E = 8;
function je({ d: e }) {
  let t = (0, h.useRef)([]);
  return (
    (0, h.useEffect)(() => {
      let e = t.current.filter(Boolean);
      if (
        !e.length ||
        window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches
      )
        return;
      let n = e[0].getTotalLength(),
        r = Math.max(700, Math.min(1400, n * 6)),
        i = e.map((e, t) => {
          let i = (Ae * (E - t)) / E;
          e.style.strokeDasharray = `${i} ${n + 88}`;
          let a = (e) => -(e - i / 2);
          return e.animate(
            [
              { strokeDashoffset: a(-22), opacity: 1 },
              { strokeDashoffset: a(n + Ae / 2), opacity: 0, offset: 0.72 },
              { strokeDashoffset: a(n + Ae / 2), opacity: 0 },
            ],
            {
              duration: r / 0.72,
              iterations: 1 / 0,
              easing: `cubic-bezier(0.45, 0, 0.3, 1)`,
              fill: `both`,
            },
          );
        });
      return () => i.forEach((e) => e.cancel());
    }, [e]),
    (0, g.jsx)(`g`, {
      className: `ui-caw-light`,
      children: Array.from({ length: E }, (n, r) =>
        (0, g.jsx)(
          `path`,
          {
            ref: (e) => {
              t.current[r] = e;
            },
            d: e,
          },
          r,
        ),
      ),
    })
  );
}
var D = 224,
  O = 88,
  Me = 26,
  k = 72,
  A = 96,
  j = 30,
  Ne = (e) => {
    let t = new Map(),
      n = [],
      r = (e) => _.find((t) => t.id === e).group;
    if (e) {
      let e = 0,
        r = ``;
      for (let i of pe.map((e) => _.find((t) => t.id === e)))
        (i.group !== r &&
          (r && (e += 16),
          n.push({
            id: i.group,
            label: fe.find((e) => e.id === i.group).label,
            x: j,
            y: e,
            w: D,
          }),
          (e += Me),
          (r = i.group)),
          t.set(i.id, { x: j, y: e }),
          (e += 144));
    } else {
      let e = Math.max(...Object.values(y).map((e) => e.col)) + 1,
        i = [];
      for (let t = 0; t < e; t++) {
        let e = r(Object.keys(y).find((e) => y[e].col === t && y[e].row === 0)),
          n = t
            ? r(
                Object.keys(y).find(
                  (e) => y[e].col === t - 1 && y[e].row === 0,
                ),
              )
            : e;
        i.push(t ? i[t - 1] + D + (e === n ? k : A) : 0);
      }
      let a = (e) => Me + e * 154;
      for (let e of _) t.set(e.id, { x: i[y[e.id].col], y: a(y[e.id].row) });
      for (let e of fe) {
        let r = _.filter((t) => t.group === e.id)
          .map((e) => t.get(e.id))
          .sort((e, t) => e.y - t.y || e.x - t.x)[0];
        r && n.push({ id: e.id, label: e.label, x: r.x, y: r.y - Me, w: D });
      }
    }
    return {
      pos: t,
      frames: n,
      edges: me.map((n) => {
        let r = t.get(n.from),
          i = t.get(n.to);
        if (e) {
          let e = r.x + D / 2;
          if (pe.indexOf(n.to) === pe.indexOf(n.from) + 1)
            return {
              ...n,
              d: `M${e} ${r.y + O}V${i.y}`,
              mid: [e, (r.y + O + i.y) / 2],
              ends: [
                [e, r.y + O],
                [e, i.y],
              ],
            };
          let t = r.y + O / 2,
            a = i.y + O / 2,
            o = 18 - (b[n.id] ?? 0) * 9;
          return {
            ...n,
            d: `M${r.x} ${t}H${o + 8}Q${o} ${t} ${o} ${t + 8}V${a - 8}Q${o} ${a} ${o + 8} ${a}H${i.x}`,
            mid: null,
            ends: [
              [r.x, t],
              [i.x, a],
            ],
          };
        }
        let a = r.x + D,
          o = r.y + O / 2,
          s = i.y + O / 2;
        if (Math.abs(o - s) < 1)
          return {
            ...n,
            d: `M${a} ${o}H${i.x}`,
            mid: [(a + i.x) / 2, o],
            ends: [
              [a, o],
              [i.x, s],
            ],
          };
        let c = a + 22,
          l = Math.sign(s - o);
        return {
          ...n,
          d: `M${a} ${o}H${c - 8}Q${c} ${o} ${c} ${o + l * 8}V${s - l * 8}Q${c} ${s} ${c + 8} ${s}H${i.x}`,
          mid: [(c + i.x) / 2 + 4, s],
          ends: [
            [a, o],
            [i.x, s],
          ],
        };
      }),
      w: Math.max(...[...t.values()].map((e) => e.x + D)),
      h: Math.max(...[...t.values()].map((e) => e.y + O)),
    };
  };
function Pe(e) {
  return e
    .split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
    .map((e, t) =>
      e.startsWith(`**`) && e.endsWith(`**`) && e.length > 4
        ? (0, g.jsx)(`b`, { children: e.slice(2, -2) }, t)
        : e.startsWith("`") && e.endsWith("`") && e.length > 2
          ? (0, g.jsx)(`code`, { children: e.slice(1, -1) }, t)
          : e.replace(/\*\*|`/g, ``),
    );
}
function Fe({ text: e, caret: t }) {
  let n = e.split(`
`),
    r = [],
    i = [],
    a = () => {
      (i.length && r.push((0, g.jsx)(`ol`, { children: i }, `l${r.length}`)),
        (i = []));
    };
  return (
    n.forEach((e, o) => {
      let s =
          o === n.length - 1 && t
            ? (0, g.jsx)(`span`, {
                className: `ui-caw-caret`,
                "aria-hidden": `true`,
              })
            : null,
        c = e.match(/^\d+\.\s+(.*)$/);
      if (c) {
        i.push((0, g.jsxs)(`li`, { dir: `auto`, children: [Pe(c[1]), s] }, o));
        return;
      }
      (a(), r.push((0, g.jsxs)(`p`, { dir: `auto`, children: [Pe(e), s] }, o)));
    }),
    a(),
    (0, g.jsx)(g.Fragment, { children: r })
  );
}
var M = [
    { key: `date`, label: `Scheduled date` },
    { key: `platform`, label: `Platform` },
    { key: `topic`, label: `Topic` },
    { key: `content`, label: `Content` },
    { key: `status`, label: `Status` },
  ],
  N = (e) => [
    ...x.map((t, n) => ({
      n: t.row,
      date: e ? (n ? `2026-12-09 09:00` : `2026-12-07 09:00`) : ``,
      platform: `Instagram`,
      topic: t.topic,
      content: e ? C[n] : t.brief,
      status: e ? `Scheduled` : `Idea`,
      changed: e,
    })),
    {
      n: `4`,
      date: `2026-11-30 09:00`,
      platform: `Instagram`,
      topic: `Cold brew in December?`,
      content: `Cold brew in December? Hear us out: it's smoother, sweeter and pairs with every cookie on the table. #ColdBrew #WinterCoffee`,
      status: `Posted`,
    },
    {
      n: `5`,
      date: ``,
      platform: `LinkedIn`,
      topic: `We're hiring a barista`,
      content: `Warm, 3 lines – mornings, latte art, a team that cares`,
      status: `Draft`,
    },
    {
      n: S.row,
      date: ``,
      platform: `Instagram`,
      topic: S.topic,
      content: ``,
      status: `Idea`,
    },
  ];
function Ie({ written: e, onClose: t }) {
  let n = (0, h.useRef)(null),
    [r, i] = (0, h.useState)(!1);
  (0, h.useEffect)(() => n.current?.focus(), []);
  let a = N(e);
  return (0, g.jsxs)(`div`, {
    className: `ui-caw-sheet`,
    role: `dialog`,
    "aria-label": `Content calendar`,
    onKeyDown: (e) => e.key === `Escape` && (e.stopPropagation(), t()),
    children: [
      (0, g.jsxs)(`header`, {
        className: `ui-caw-sheet__head`,
        children: [
          (0, g.jsx)(`span`, {
            className: `ui-caw-tile`,
            children: (0, g.jsx)(Ee, {}),
          }),
          (0, g.jsxs)(`span`, {
            className: `ui-caw-sheet__title`,
            children: [
              (0, g.jsx)(`b`, { children: `Content calendar` }),
              (0, g.jsx)(`small`, {
                children: e
                  ? `Google Sheets · 2 rows updated just now`
                  : `Google Sheets · read by Weekly content posts`,
              }),
            ],
          }),
          (0, g.jsxs)(`span`, {
            className: `ui-caw-sheet__actions`,
            children: [
              (0, g.jsx)(`button`, {
                type: `button`,
                className: `ui-caw-icon`,
                "aria-label": r ? `Link copied` : `Copy link`,
                "data-tip": r ? `Copied` : `Copy link`,
                onClick: () => (i(!0), window.setTimeout(() => i(!1), 1400)),
                children: (0, g.jsx)(c, { icon: r ? p : re, size: 15 }),
              }),
              (0, g.jsx)(`button`, {
                type: `button`,
                className: `ui-caw-icon`,
                "aria-label": `Open in Google Sheets`,
                "data-tip": `Open in Sheets`,
                children: (0, g.jsx)(c, { icon: m, size: 15 }),
              }),
              (0, g.jsx)(`button`, {
                ref: n,
                type: `button`,
                className: `ui-caw-icon`,
                "aria-label": `Close`,
                "data-tip": `Close`,
                onClick: t,
                children: (0, g.jsx)(c, { icon: te, size: 15 }),
              }),
            ],
          }),
        ],
      }),
      (0, g.jsx)(`div`, {
        className: `ui-caw-sheet__body`,
        children: (0, g.jsxs)(`table`, {
          className: `ui-caw-sheet__table`,
          children: [
            (0, g.jsx)(`thead`, {
              children: (0, g.jsxs)(`tr`, {
                children: [
                  (0, g.jsx)(`th`, { scope: `col`, "aria-label": `Row` }),
                  M.map((e) =>
                    (0, g.jsx)(
                      `th`,
                      { scope: `col`, "data-col": e.key, children: e.label },
                      e.key,
                    ),
                  ),
                ],
              }),
            }),
            (0, g.jsx)(`tbody`, {
              children: a.map((e) =>
                (0, g.jsxs)(
                  `tr`,
                  {
                    "data-changed": e.changed || void 0,
                    children: [
                      (0, g.jsx)(`th`, {
                        scope: `row`,
                        className: `ui-caw-num`,
                        children: e.n,
                      }),
                      M.map((t) => {
                        let n = e[t.key],
                          r =
                            e.changed &&
                            t.key !== `platform` &&
                            t.key !== `topic`;
                        return (0, g.jsx)(
                          `td`,
                          {
                            "data-col": t.key,
                            "data-changed": r || void 0,
                            children:
                              t.key === `status`
                                ? (0, g.jsx)(`span`, {
                                    className: `ui-caw-chip`,
                                    "data-status":
                                      n === `Scheduled` || n === `Posted`
                                        ? `done`
                                        : n === `Idea`
                                          ? `live`
                                          : void 0,
                                    children: n,
                                  })
                                : n
                                  ? (0, g.jsx)(`span`, {
                                      className: `ui-caw-sheet__cell`,
                                      title: n,
                                      dir: `auto`,
                                      children: n,
                                    })
                                  : (0, g.jsx)(`span`, {
                                      className: `ui-caw-sheet__empty`,
                                      children: `–`,
                                    }),
                          },
                          t.key,
                        );
                      }),
                    ],
                  },
                  e.n,
                ),
              ),
            }),
          ],
        }),
      }),
      (0, g.jsx)(`footer`, {
        className: `ui-caw-sheet__foot`,
        children: e
          ? (0, g.jsxs)(g.Fragment, {
              children: [
                (0, g.jsx)(`i`, { "aria-hidden": `true` }),
                `Changed by Weekly content posts – Mon 7 Dec, 09:00`,
              ],
            })
          : `Rows marked Idea are read every Monday at 9:00`,
      }),
    ],
  });
}
var P = (e, t, n) => Math.max(t, Math.min(n, e));
function Le({
  axis: e,
  label: t,
  value: n,
  sign: r = 1,
  limits: i,
  onChange: a,
  onDrag: o,
  className: s,
}) {
  let c = (0, h.useRef)(null),
    [l, u] = (0, h.useState)(!1),
    [d, ee] = l && c.current ? [c.current.lo, c.current.hi] : i(),
    te = (t) => {
      if (t.button !== 0) return;
      let r = t.currentTarget,
        a = r.getBoundingClientRect(),
        s =
          e === `x`
            ? a.height / (r.offsetHeight || 1)
            : a.width / (r.offsetWidth || 1),
        [l, d] = i();
      ((c.current = {
        p: e === `x` ? t.clientX : t.clientY,
        v: n,
        scale: s || 1,
        lo: l,
        hi: d,
      }),
        r.setPointerCapture(t.pointerId),
        t.preventDefault(),
        u(!0),
        o(!0));
    },
    ne = (t) => {
      let n = c.current;
      if (!n) return;
      let i = ((e === `x` ? t.clientX : t.clientY) - n.p) / n.scale;
      a(P(Math.round(n.v + i * r), n.lo, n.hi));
    },
    f = () => {
      c.current && ((c.current = null), u(!1), o(!1));
    };
  return (0, g.jsx)(`div`, {
    className: `ui-caw-split ${s}`,
    "data-axis": e,
    role: `separator`,
    "aria-orientation": e === `x` ? `vertical` : `horizontal`,
    "aria-label": t,
    "aria-valuenow": Math.round(n),
    "aria-valuemin": Math.round(d),
    "aria-valuemax": Math.round(ee),
    "aria-keyshortcuts":
      e === `x`
        ? `ArrowLeft ArrowRight Home End`
        : `ArrowUp ArrowDown Home End`,
    tabIndex: 0,
    "data-dragging": l || void 0,
    onPointerDown: te,
    onPointerMove: ne,
    onPointerUp: f,
    onPointerCancel: f,
    onLostPointerCapture: f,
    onDoubleClick: () => a(null),
    onKeyDown: (t) => {
      let i = t.shiftKey ? 48 : 16,
        o = e === `x` ? `ArrowRight` : `ArrowDown`,
        s = e === `x` ? `ArrowLeft` : `ArrowUp`;
      t.key === o || t.key === s
        ? (t.preventDefault(), a(P(n + (t.key === o ? i : -i) * r, d, ee)))
        : (t.key === `Home` || t.key === `End`) &&
          (t.preventDefault(), a(t.key === `Home` ? d : ee));
    },
  });
}
var F = { min: 300, max: 560, keep: 360 },
  I = { min: 120, keep: 180 },
  L = { min: 180, max: 360, keep: 280 },
  Re = {
    hidden: ``,
    idle: `Ready`,
    running: `Running`,
    done: `Done`,
    warn: `Needs fix`,
    skipped: `Skipped`,
  },
  ze = () => Object.fromEntries(v.map((e) => [e, `hidden`]));
function Be({
  workspace: e = `Northwind`,
  prompt: t = ge,
  onPrompt: n,
  onRun: r,
  onResolve: te,
  onPublish: f,
  chats: re,
  loading: m = !1,
  empty: y = !1,
  ...pe
}) {
  let [b, x] = (0, h.useState)(ze),
    S = (0, h.useRef)(b);
  S.current = b;
  let [C, w] = (0, h.useState)({}),
    [T, De] = (0, h.useState)(null),
    [Oe, Ae] = (0, h.useState)(!1),
    [E, Me] = (0, h.useState)(!1),
    [k, A] = (0, h.useState)([]),
    [j, Pe] = (0, h.useState)(null),
    [M, N] = (0, h.useState)(`trigger`),
    [P, Be] = (0, h.useState)(`output`),
    [R, Ue] = (0, h.useState)(!0),
    [We, Ge] = (0, h.useState)(!1),
    [Ke, qe] = (0, h.useState)(!1),
    [Je, Ye] = (0, h.useState)(!1),
    Xe = (0, h.useRef)(null),
    Ze = (e) => {
      ((Xe.current = e.currentTarget), qe(!0));
    },
    Qe = () => {
      (qe(!1), Xe.current?.focus());
    },
    [$e, et] = (0, h.useState)([]),
    [tt, nt] = (0, h.useState)(null),
    [z, B] = (0, h.useState)({ x: 0, y: 0, k: 1 }),
    [rt, it] = (0, h.useState)(!1),
    [at, ot] = (0, h.useState)(`chat`),
    [st, ct] = (0, h.useState)(!1),
    [lt, ut] = (0, h.useState)(null),
    [dt, ft] = (0, h.useState)(null),
    [pt, mt] = (0, h.useState)(null),
    [ht, gt] = (0, h.useState)(null),
    _t = (0, h.useRef)(null),
    vt = (0, h.useRef)(null),
    yt = (0, h.useRef)(null),
    V = (0, h.useRef)(null),
    bt = (0, h.useRef)(null),
    xt = (0, h.useRef)([]),
    H = (0, h.useRef)(0),
    St = (0, h.useRef)(null),
    {
      pos: U,
      frames: Ct,
      edges: wt,
      w: Tt,
      h: Et,
    } = (0, h.useMemo)(() => Ne(st), [st]),
    Dt = (0, h.useMemo)(() => new Map(_.map((e) => [e.id, e])), []),
    W = v.some((e) => b[e] !== `hidden`),
    Ot = T?.status === `running`,
    kt = k.find((e) => e.block && !e.resolved),
    At = () => {
      (xt.current.forEach((e) => window.clearTimeout(e)), (xt.current = []));
    },
    jt = (e) => {
      let t = H.current;
      for (let n of e)
        xt.current.push(
          window.setTimeout(() => {
            t === H.current && n.run();
          }, n.at),
        );
    },
    G = (e, t = {}) => {
      let n = `a${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
      (A((r) => [...r, { id: n, role: `assistant`, text: e, ...t }]),
        Pe({ id: n, shown: 0 }));
    },
    Mt = (0, h.useRef)(z);
  Mt.current = z;
  let Nt = (0, h.useRef)(U);
  Nt.current = U;
  let Pt = (0, h.useRef)({ w: Tt, h: Et });
  Pt.current = { w: Tt, h: Et };
  let K = (0, h.useRef)(`trigger`),
    q = (0, h.useRef)(!1),
    [Ft, It] = (0, h.useState)(!0),
    J = (0, h.useRef)(Ft);
  J.current = Ft;
  let Y = { l: 24, r: 24, t: 56, b: 64 },
    Lt = (e, t) => {
      let { w: n, h: r } = Pt.current;
      if (r > n) return Math.min(1, (e - 48) / n);
      let i = Math.min((e - Y.l - Y.r) / n, (t - Y.t - Y.b) / r),
        a = (e - Y.l - Y.r) / 816;
      return Math.min(1, Math.max(i, a, 0.8));
    },
    Rt = (e, t, n, r, i) => {
      let a = e - t - n;
      return r <= a
        ? t + (a - r) / 2
        : Math.min(t, Math.max(t + a - r, t + a / 2 - i));
    },
    X = (e = K.current, t = !0, n = !1) => {
      K.current = e;
      let r = V.current,
        i = Nt.current.get(e);
      if (!r || !i || !r.clientWidth) return;
      let a = r.clientWidth,
        o = r.clientHeight,
        { w: s, h: c } = Pt.current,
        l = n
          ? Math.min(1, (a - Y.l - Y.r) / s, c > s ? 1 : (o - Y.t - Y.b) / c)
          : q.current
            ? Mt.current.k
            : Lt(a, o),
        u = {
          k: l,
          x: Rt(a, Y.l, Y.r, s * l, (i.x + D / 2) * l),
          y: Rt(o, Y.t, Y.b, c * l, (i.y + O / 2) * l),
        },
        d = Mt.current;
      (Math.abs(u.x - d.x) < 1 &&
        Math.abs(u.y - d.y) < 1 &&
        Math.abs(u.k - d.k) < 0.001) ||
        (it(t), B(u), t && window.setTimeout(() => it(!1), 620));
    },
    Z = (e, t) => {
      (x((n) => ({ ...n, [e]: t })),
        (t === `running` ||
          t === `warn` ||
          (t === `idle` && S.current[e] === `hidden`)) &&
          (J.current ? X(e) : (K.current = e)));
    },
    zt = (e) => {
      (et(e), window.setTimeout(() => et((t) => (t === e ? [] : t)), 1600));
    },
    Bt = (e, t, n) => {
      let i = be(n),
        a = n ? `save` : `review`,
        o = [
          {
            at: e,
            run: () => {
              (r?.(t),
                De({ mode: t, status: `running` }),
                Me(n),
                w({}),
                x(Object.fromEntries(v.map((e) => [e, `idle`]))),
                N(`trigger`),
                Ue(!0));
            },
          },
        ],
        s = e + 250;
      for (let e of [`trigger`, `read`, `write`, `check`, a])
        (e === `write` &&
          (o.push({ at: s, run: () => Z(`ask`, `running`) }),
          o.push({ at: s + ve.ask, run: () => Z(`ask`, `done`) })),
          o.push({ at: s, run: () => Z(e, `running`) }),
          (s += ve[e]),
          o.push({
            at: s,
            run: () => {
              Z(e, e === `check` && !n ? `warn` : `done`);
              let t = me.filter((t) => t.from === e && i[t.id]);
              (t.length &&
                w((e) => ({
                  ...e,
                  ...Object.fromEntries(t.map((e) => [e.id, i[e.id]])),
                })),
                e === `check` && Z(n ? `review` : `save`, `skipped`),
                N(e));
            },
          }),
          (s += 120));
      return (
        o.push({
          at: s,
          run: () => De({ mode: t, status: n ? `success` : `stopped` }),
        }),
        { beats: o, end: s, ok: n }
      );
    },
    Vt = (e) => {
      (At(),
        (q.current = !1),
        (K.current = `trigger`),
        It(!0),
        (J.current = !0),
        (H.current += 1),
        x(ze()),
        w({}),
        De(null),
        Ae(!1),
        Me(!1),
        Ge(!1),
        Ye(!1),
        qe(!1),
        N(`trigger`),
        A([{ id: `u${Date.now()}`, role: `user`, text: e }]),
        n?.(e));
      let t = [
        {
          at: 400,
          run: () =>
            G(
              `On it – **Ingest** reads the ideas from your sheet every Monday; an idea without a brief goes to **Follow-up**, which asks its owner for one. **Generate** writes a post for each of the others and checks it. Posts that pass go to **Schedule** and back into the sheet with a date; any that fail go to **Review** in Slack.`,
            ),
        },
      ];
      (v.forEach((e, n) =>
        t.push({ at: 1500 + n * 480, run: () => Z(e, `idle`) }),
      ),
        t.push({
          at: 1500 + v.length * 480 + 300,
          run: () =>
            G(
              `Built – 7 steps. I'll test it with **sample rows** first, so nothing in your sheet changes.`,
            ),
        }));
      let r = Bt(1500 + v.length * 480 + 1500, `sample`, !1);
      t.push(...r.beats);
      let i = r.end + 500;
      (t.push({
        at: i,
        run: () =>
          G(
            "Check post sent both posts to Slack for review. Found the problem:\n1. **Write post got empty input.** The prompt was reading `Idea` / `Platform` / `Notes` – columns that aren't in your sheet – so it wrote placeholders. It now reads the brief from your **Content** column.\n2. **Write back** now sets **Scheduled date** (spread Mon–Fri) and **Status = Scheduled**, matching rows on `row_number`.\nTesting again.",
          ),
      }),
        t.push({
          at: i + 2600,
          run: () => {
            (Ae(!0), zt([`write`, `save`]));
          },
        }));
      let a = Bt(i + 3600, `sample`, !0);
      (t.push(...a.beats),
        t.push({
          at: a.end + 500,
          run: () =>
            G(
              `Test passed – both posts took the **passed** branch: they fit Instagram and carry two hashtags. This used **sample data**: nothing was read or written.`,
              { block: we },
            ),
        }),
        jt(t));
    },
    Ht = () => {
      (At(), (H.current += 1));
      let e = Bt(200, `live`, !0);
      jt([
        ...e.beats,
        { at: e.end, run: () => Ye(!0) },
        {
          at: e.end + 500,
          run: () =>
            G(
              `Done – 2 posts are scheduled: **Mon 7 Dec** and **Wed 9 Dec** at 09:00. From now on it runs every Monday at 9.`,
              {
                file: { name: `Content calendar`, meta: `2 rows updated` },
                suggestions: [
                  `Add LinkedIn as a second platform`,
                  `Send me a Slack note after each run`,
                ],
              },
            ),
        },
      ]);
    },
    Ut = (e, t) => {
      if (!e.block) return;
      let n = e.block.actions.find((e) => e.id === t)?.label ?? t;
      (te?.(e.block.id, t),
        A((t) => t.map((t) => (t.id === e.id ? { ...t, resolved: n } : t))),
        t === `live`
          ? Ht()
          : jt([
              {
                at: 300,
                run: () =>
                  G(
                    `Okay – nothing was written. Publish it whenever you're ready, or run the live test from here.`,
                    {
                      suggestions: [
                        `Run the live test`,
                        `Add LinkedIn as a second platform`,
                      ],
                    },
                  ),
              },
            ]));
    },
    Wt = (e) => {
      e === `Run the live test`
        ? (A((t) => [...t, { id: `u${Date.now()}`, role: `user`, text: e }]),
          Ht())
        : Vt(e);
    },
    Gt = () => {
      W && !Ot && (At(), (H.current += 1), jt(Bt(0, `sample`, Oe).beats));
    };
  ((0, h.useEffect)(
    () => (
      !m && !y && t
        ? Vt(t)
        : (At(),
          (H.current += 1),
          x(ze()),
          De(null),
          w({}),
          A(
            y
              ? [
                  {
                    id: `e0`,
                    role: `assistant`,
                    text: `Tell me what should happen on its own – I'll build the workflow on the right, test it with sample data and only touch your real data when you say so.`,
                    suggestions: [
                      ge,
                      `When a deal closes in HubSpot, post it to #wins in Slack`,
                    ],
                  },
                ]
              : [],
          )),
      At
    ),
    [m, y],
  ),
    (0, h.useEffect)(() => {
      let e = bt.current;
      e && (e.scrollTop = e.scrollHeight);
    }, [k, j]),
    (0, h.useEffect)(() => {
      if (!j) return;
      let e = k.find((e) => e.id === j.id);
      if (!e || j.shown >= e.text.split(` `).length) return Pe(null);
      let t = window.setTimeout(
        () => Pe((e) => e && { ...e, shown: e.shown + 3 }),
        55,
      );
      return () => window.clearTimeout(t);
    }, [j, k]));
  let Kt = (e = !0) => {
      ((q.current = !0), X(K.current, e, !0));
    },
    qt = () => {
      let e = !J.current;
      (It(e), (J.current = e), e && ((q.current = !1), X(K.current)));
    },
    Jt = (0, h.useRef)(!1);
  ((0, h.useLayoutEffect)(() => {
    Jt.current ||
      m ||
      !V.current?.clientWidth ||
      ((Jt.current = !0), X(K.current, !1));
  }),
    (0, h.useEffect)(() => {
      let e = V.current;
      if (!e) return;
      let t = null,
        n = new ResizeObserver(() => {
          let n = e.clientWidth < 560;
          (ct(n), (J.current || n !== t) && X(K.current, !1), (t = n));
        });
      n.observe(e);
      let r = (t) => {
        t.preventDefault();
        let n = e.getBoundingClientRect();
        if (t.ctrlKey || t.metaKey) {
          let e = t.clientX - n.left,
            r = t.clientY - n.top;
          ((q.current = !0),
            B((n) => {
              let i = Math.max(
                0.35,
                Math.min(2, n.k * Math.exp(-t.deltaY * 0.01)),
              );
              return {
                k: i,
                x: e - (e - n.x) * (i / n.k),
                y: r - (r - n.y) * (i / n.k),
              };
            }));
        } else B((e) => ({ ...e, x: e.x - t.deltaX, y: e.y - t.deltaY }));
      };
      return (
        e.addEventListener(`wheel`, r, { passive: !1 }),
        () => {
          (n.disconnect(), e.removeEventListener(`wheel`, r));
        }
      );
    }, [m, Tt, Et]),
    (0, h.useEffect)(() => {
      at === `run` && requestAnimationFrame(() => X(K.current, !1));
    }, [at, R]));
  let Yt = (e) => {
      let t = V.current;
      if (!t) return;
      let n = t.clientWidth / 2,
        r = t.clientHeight / 2;
      ((q.current = !0),
        it(!0),
        B((t) => {
          let i = Math.max(0.35, Math.min(2, t.k * e));
          return {
            k: i,
            x: n - (n - t.x) * (i / t.k),
            y: r - (r - t.y) * (i / t.k),
          };
        }),
        window.setTimeout(() => it(!1), 320));
    },
    Xt = (e) => {
      e.target.closest(`button, .ui-caw-node, .ui-caw-tb`) ||
        (e.preventDefault(),
        (St.current = { x: e.clientX, y: e.clientY, v: z, moved: !1 }),
        e.currentTarget.setPointerCapture(e.pointerId));
    },
    Zt = (e) => {
      let t = St.current;
      t &&
        ((!t.moved && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 4) ||
          (!t.moved && J.current && It(!1),
          (t.moved = !0),
          B({
            ...t.v,
            x: t.v.x + e.clientX - t.x,
            y: t.v.y + e.clientY - t.y,
          })));
    },
    Qt = () => {
      St.current = null;
    },
    $t = v.filter((e) => b[e] !== `hidden`),
    en = tt && $t.includes(tt) ? tt : $t[0],
    tn = (e) => {
      (N(e), Ue(!0));
    },
    nn = (e, t) => {
      if (e.key === `Enter` || e.key === ` `)
        return (e.preventDefault(), tn(t));
      let n,
        r = [...$t].sort(
          (e, t) => U.get(e).x - U.get(t).x || U.get(e).y - U.get(t).y,
        );
      if (e.key === `Home`) n = r[0];
      else if (e.key === `End`) n = r[r.length - 1];
      else {
        let r = {
          ArrowRight: [1, 0],
          ArrowLeft: [-1, 0],
          ArrowDown: [0, 1],
          ArrowUp: [0, -1],
        }[e.key];
        if (!r) return;
        let i = U.get(t),
          a = 1 / 0;
        for (let e of $t) {
          if (e === t) continue;
          let o = U.get(e),
            s = (o.x - i.x) * r[0] + (o.y - i.y) * r[1];
          if (s <= 0) continue;
          let c =
            s +
            (Math.abs((o.x - i.x) * r[1]) + Math.abs((o.y - i.y) * r[0])) * 2;
          c < a && ((a = c), (n = e));
        }
      }
      n &&
        (e.preventDefault(),
        nt(n),
        V.current?.querySelector(`[data-step="${n}"]`)?.focus());
    },
    rn = (e, t) => {
      nt(t);
      let n = V.current;
      if (!n || !e.currentTarget.matches(`:focus-visible`)) return;
      let r = e.currentTarget.getBoundingClientRect(),
        i = n.getBoundingClientRect();
      (r.left < i.left + 8 ||
        r.right > i.right - 8 ||
        r.top < i.top + 48 ||
        r.bottom > i.bottom - 56) &&
        X(t);
    },
    an = v.filter(
      (e) => b[e] !== `hidden` && b[e] !== `idle` && b[e] !== `skipped`,
    ),
    on = Dt.get(M),
    Q = b[M],
    sn = he[M],
    $ =
      !T || Q === `idle` || Q === `hidden` || Q === `running` || Q === `skipped`
        ? null
        : P === `output`
          ? Se(M, E)
          : sn
            ? Ce(M, sn, E)
            : null,
    cn =
      T?.status === `success` ? `3.0s` : T?.status === `stopped` ? `2.9s` : ``,
    ln = !!j || Ot,
    un = k[k.length - 1],
    dn = (0, h.useRef)(null);
  return (
    (0, h.useEffect)(() => {
      let e = dn.current?.querySelector(`[aria-pressed="true"]`),
        t = dn.current;
      e &&
        t &&
        (t.scrollWidth > t.clientWidth + 1
          ? t.scrollTo({ left: e.offsetLeft - 6, behavior: `smooth` })
          : (e.offsetTop < t.scrollTop ||
              e.offsetTop + e.offsetHeight > t.scrollTop + t.clientHeight) &&
            t.scrollTo({
              top:
                e.offsetTop < t.scrollTop
                  ? e.offsetTop - 8
                  : e.offsetTop + e.offsetHeight - t.clientHeight + 8,
              behavior: `smooth`,
            }));
    }, [M, T]),
    (0, g.jsxs)(l, {
      active: _e,
      chats: re ?? [{ id: `c-wf`, title: _e, folder: `Q3 Campaign` }, ...le],
      sideCards: !1,
      defaultCollapsed: !0,
      workspace: e,
      ...pe,
      children: [
        (0, g.jsx)(`style`, {
          href: `ui-screen-ai-chat-workflow`,
          precedence: `default`,
          children: He,
        }),
        (0, g.jsxs)(`div`, {
          ref: _t,
          className: `ui-caw`,
          "data-pane": at,
          "data-resizing": ht || void 0,
          style: {
            ...(lt !== null && { "--caw-chat-w": `${lt}px` }),
            ...(dt !== null && { "--caw-logs-h": `${dt}px` }),
            ...(pt !== null && { "--caw-list-w": `${pt}px` }),
          },
          children: [
            (0, g.jsx)(Le, {
              axis: `x`,
              className: `ui-caw-split--chat`,
              label: `Resize the chat`,
              value:
                lt ??
                _t.current?.querySelector(`.ui-caw-chat`)?.offsetWidth ??
                380,
              limits: () => [
                F.min,
                Math.max(
                  F.min,
                  Math.min(F.max, (_t.current?.offsetWidth ?? 1200) - F.keep),
                ),
              ],
              onChange: ut,
              onDrag: (e) => gt(e ? `x` : null),
            }),
            (0, g.jsx)(`h1`, { className: `ui-caw-sr`, children: _e }),
            (0, g.jsx)(`div`, {
              className: `ui-caw-switch`,
              role: `tablist`,
              "aria-label": `View`,
              children: [`chat`, `run`].map((e) =>
                (0, g.jsxs)(
                  `button`,
                  {
                    type: `button`,
                    role: `tab`,
                    "aria-selected": at === e,
                    onClick: () => ot(e),
                    children: [
                      e === `chat` ? `Chat` : `Workflow`,
                      e === `chat` &&
                        kt &&
                        at === `run` &&
                        (0, g.jsx)(`i`, {
                          className: `ui-caw-switch__dot`,
                          "aria-label": `Needs you`,
                        }),
                    ],
                  },
                  e,
                ),
              ),
            }),
            (0, g.jsxs)(`section`, {
              className: `ui-caw-chat`,
              "aria-label": `Chat`,
              children: [
                (0, g.jsxs)(`header`, {
                  className: `ui-caw-chat__head`,
                  children: [
                    (0, g.jsx)(`span`, {
                      className: `ui-caw-mark`,
                      children: (0, g.jsx)(Te, { id: `assistant`, busy: ln }),
                    }),
                    (0, g.jsx)(`b`, { children: `Assistant` }),
                    (0, g.jsxs)(`span`, {
                      className: `ui-caw-chat__actions`,
                      children: [
                        (0, g.jsx)(`button`, {
                          type: `button`,
                          className: `ui-caw-icon`,
                          "aria-label": `History`,
                          "data-tip": `History`,
                          children: (0, g.jsx)(c, { icon: ne, size: 15 }),
                        }),
                        (0, g.jsx)(`button`, {
                          type: `button`,
                          className: `ui-caw-icon`,
                          "aria-label": `New chat`,
                          "data-tip": `New chat`,
                          onClick: () => Vt(t || ge),
                          children: (0, g.jsx)(c, { icon: oe, size: 15 }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, g.jsx)(`div`, {
                  ref: bt,
                  className: `ui-caw-thread`,
                  "aria-live": `polite`,
                  "aria-busy": ln || m || void 0,
                  children: m
                    ? (0, g.jsxs)(u, {
                        label: `Loading the chat`,
                        className: `ui-caw-skel`,
                        children: [
                          (0, g.jsx)(s, { width: 220, height: 30, radius: 12 }),
                          [290, 250, 270, 160].map((e, t) =>
                            (0, g.jsx)(s, { width: e, height: 9 }, t),
                          ),
                        ],
                      })
                    : k.map((e) => {
                        if (e.role === `user`)
                          return (0, g.jsx)(
                            `div`,
                            {
                              className: `ui-caw-msg ui-caw-msg--user`,
                              dir: `auto`,
                              children: e.text,
                            },
                            e.id,
                          );
                        let t = j?.id === e.id,
                          n = t
                            ? e.text.split(` `).slice(0, j.shown).join(` `)
                            : e.text;
                        return (0, g.jsxs)(
                          `div`,
                          {
                            className: `ui-caw-msg`,
                            children: [
                              (0, g.jsx)(`div`, {
                                className: `ui-caw-rich`,
                                children: (0, g.jsx)(Fe, { text: n, caret: t }),
                              }),
                              e.block &&
                                !t &&
                                (0, g.jsx)(`div`, {
                                  className: `ui-caw-block`,
                                  "data-done": e.resolved ? `` : void 0,
                                  children: e.resolved
                                    ? (0, g.jsxs)(`span`, {
                                        className: `ui-caw-block__done`,
                                        children: [
                                          (0, g.jsx)(c, { icon: p, size: 13 }),
                                          e.resolved,
                                        ],
                                      })
                                    : (0, g.jsxs)(g.Fragment, {
                                        children: [
                                          (0, g.jsx)(`b`, {
                                            children: e.block.title,
                                          }),
                                          (0, g.jsx)(`span`, {
                                            children: e.block.text,
                                          }),
                                          (0, g.jsx)(`span`, {
                                            className: `ui-caw-actions`,
                                            role: `group`,
                                            "aria-label": e.block.title,
                                            children: e.block.actions.map((t) =>
                                              (0, g.jsxs)(
                                                `button`,
                                                {
                                                  type: `button`,
                                                  className: `ui-caw-btn`,
                                                  "data-primary":
                                                    t.primary || void 0,
                                                  onClick: () => Ut(e, t.id),
                                                  children: [
                                                    t.icon &&
                                                      (0, g.jsx)(c, {
                                                        icon: t.icon,
                                                        size: 14,
                                                      }),
                                                    t.label,
                                                  ],
                                                },
                                                t.id,
                                              ),
                                            ),
                                          }),
                                        ],
                                      }),
                                }),
                              e.file &&
                                !t &&
                                (0, g.jsxs)(`button`, {
                                  type: `button`,
                                  className: `ui-caw-file`,
                                  "aria-haspopup": `dialog`,
                                  "aria-expanded": Ke,
                                  onClick: Ze,
                                  children: [
                                    (0, g.jsx)(`span`, {
                                      children: (0, g.jsx)(Ee, {}),
                                    }),
                                    (0, g.jsx)(`b`, { children: e.file.name }),
                                    (0, g.jsx)(`small`, {
                                      children: e.file.meta,
                                    }),
                                  ],
                                }),
                              e.suggestions &&
                                !t &&
                                e === un &&
                                (0, g.jsx)(`ul`, {
                                  className: `ui-caw-next`,
                                  children: e.suggestions.map((e) =>
                                    (0, g.jsx)(
                                      `li`,
                                      {
                                        children: (0, g.jsxs)(`button`, {
                                          type: `button`,
                                          onClick: () => Wt(e),
                                          children: [
                                            (0, g.jsx)(c, {
                                              icon: ee,
                                              size: 14,
                                            }),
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
                  className: `ui-caw-composer`,
                  children: (0, g.jsx)(i, {
                    placeholder: `Ask anything or use / for commands…`,
                    tray: !1,
                    onSend: (e) => e.trim() && Vt(e.trim()),
                  }),
                }),
              ],
            }),
            (0, g.jsxs)(`section`, {
              ref: vt,
              className: `ui-caw-work`,
              "aria-label": `Workflow`,
              "data-logs": R ? `open` : `closed`,
              children: [
                R &&
                  !m &&
                  (0, g.jsx)(Le, {
                    axis: `y`,
                    sign: -1,
                    className: `ui-caw-split--logs`,
                    label: `Resize the logs`,
                    value: dt ?? yt.current?.offsetHeight ?? 252,
                    limits: () => [
                      I.min,
                      Math.max(
                        I.min,
                        (vt.current?.offsetHeight ?? 600) - I.keep,
                      ),
                    ],
                    onChange: ft,
                    onDrag: (e) => gt(e ? `y` : null),
                  }),
                (0, g.jsxs)(`div`, {
                  ref: V,
                  className: `ui-caw-stage`,
                  "data-glide": rt || void 0,
                  onPointerDown: Xt,
                  onPointerMove: Zt,
                  onPointerUp: Qt,
                  onPointerCancel: Qt,
                  style: {
                    backgroundPosition: `${z.x}px ${z.y}px`,
                    backgroundSize: `${Ve(z.k)}px ${Ve(z.k)}px`,
                  },
                  children: [
                    (0, g.jsxs)(`header`, {
                      className: `ui-caw-bar`,
                      hidden: m,
                      children: [
                        (0, g.jsxs)(`span`, {
                          className: `ui-caw-path`,
                          children: [
                            (0, g.jsx)(c, { icon: ue, size: 14 }),
                            (0, g.jsx)(`span`, { children: `Personal` }),
                            (0, g.jsx)(`i`, {
                              "aria-hidden": `true`,
                              children: `/`,
                            }),
                            (0, g.jsx)(`b`, {
                              dir: `auto`,
                              title: W ? _e : void 0,
                              children: W ? _e : `New workflow`,
                            }),
                          ],
                        }),
                        (0, g.jsx)(`span`, { className: `ui-caw-bar__gap` }),
                        kt &&
                          (0, g.jsxs)(`span`, {
                            className: `ui-caw-chip ui-caw-chip--bar`,
                            "data-status": `warn`,
                            children: [
                              (0, g.jsx)(c, { icon: a, size: 12 }),
                              `Needs you`,
                            ],
                          }),
                        (0, g.jsxs)(`button`, {
                          type: `button`,
                          className: `ui-caw-publish`,
                          "data-done": We || void 0,
                          disabled: !W,
                          onClick: () => (Ge(!0), f?.()),
                          children: [
                            We && (0, g.jsx)(c, { icon: p, size: 14 }),
                            We ? `Published` : `Publish`,
                          ],
                        }),
                      ],
                    }),
                    !m &&
                      !W &&
                      (0, g.jsxs)(`div`, {
                        className: `ui-caw-ghost`,
                        children: [
                          (0, g.jsx)(`span`, {
                            className: `ui-caw-sr`,
                            children: `No steps yet`,
                          }),
                          [0, 1, 2].map((e) =>
                            (0, g.jsxs)(
                              h.Fragment,
                              {
                                children: [
                                  e > 0 &&
                                    (0, g.jsx)(`span`, {
                                      className: `ui-caw-ghost__link`,
                                      "aria-hidden": `true`,
                                    }),
                                  (0, g.jsxs)(`span`, {
                                    className: `ui-caw-node ui-caw-ghost__card`,
                                    "data-skel": ``,
                                    "aria-hidden": `true`,
                                    children: [
                                      (0, g.jsxs)(`span`, {
                                        className: `ui-caw-node__top`,
                                        children: [
                                          (0, g.jsx)(s, {
                                            width: 22,
                                            height: 22,
                                            radius: 6,
                                          }),
                                          (0, g.jsxs)(`span`, {
                                            className: `ui-caw-node__who`,
                                            children: [
                                              (0, g.jsx)(s, {
                                                width: [96, 110, 84][e],
                                                height: 8,
                                              }),
                                              (0, g.jsx)(s, {
                                                width: [56, 64, 48][e],
                                                height: 6,
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      (0, g.jsx)(s, {
                                        width: [140, 124, 150][e],
                                        height: 7,
                                      }),
                                      (0, g.jsx)(s, { width: 64, height: 7 }),
                                    ],
                                  }),
                                ],
                              },
                              e,
                            ),
                          ),
                        ],
                      }),
                    (0, g.jsxs)(`div`, {
                      className: `ui-caw-world`,
                      style: {
                        transform: `translate(${z.x}px, ${z.y}px) scale(${z.k})`,
                      },
                      children: [
                        Ct.map((e) =>
                          m ||
                          _.some(
                            (t) => t.group === e.id && b[t.id] !== `hidden`,
                          )
                            ? (0, g.jsx)(
                                `span`,
                                {
                                  className: `ui-caw-group`,
                                  style: { left: e.x, top: e.y, width: e.w },
                                  children: m
                                    ? (0, g.jsx)(s, { width: 56, height: 8 })
                                    : (0, g.jsx)(`span`, {
                                        className: `ui-caw-tag`,
                                        "data-tone": fe.find(
                                          (t) => t.id === e.id,
                                        )?.tone,
                                        dir: `auto`,
                                        title: e.label,
                                        children: e.label,
                                      }),
                                },
                                e.id,
                              )
                            : null,
                        ),
                        (0, g.jsx)(`svg`, {
                          className: `ui-caw-lines`,
                          "aria-hidden": `true`,
                          children: wt.map((e) => {
                            if (!m && b[e.to] === `hidden`) return null;
                            let t = m
                              ? `idle`
                              : C[e.id]
                                ? `done`
                                : b[e.to] === `skipped`
                                  ? `skipped`
                                  : `idle`;
                            return (0, g.jsxs)(
                              `g`,
                              {
                                "data-state": t,
                                children: [
                                  (0, g.jsx)(`path`, {
                                    className: `ui-caw-line`,
                                    d: e.d,
                                    pathLength: t === `skipped` ? void 0 : 1,
                                  }),
                                  !m &&
                                    b[e.to] === `running` &&
                                    (0, g.jsx)(je, { d: e.d }),
                                ],
                              },
                              e.id,
                            );
                          }),
                        }),
                        !m &&
                          wt.map((e) =>
                            e.mid &&
                            b[e.to] !== `hidden` &&
                            (C[e.id] || e.branch)
                              ? (0, g.jsx)(
                                  `span`,
                                  {
                                    className: `ui-caw-count`,
                                    "data-branch": !C[e.id] || void 0,
                                    style: { left: e.mid[0], top: e.mid[1] },
                                    children: C[e.id] ?? e.branch,
                                  },
                                  e.id,
                                )
                              : null,
                          ),
                        (0, g.jsx)(`div`, {
                          role: `list`,
                          "aria-label": `Steps of the workflow`,
                          children: _.map((e) => {
                            let t = U.get(e.id);
                            if (m)
                              return (0, g.jsxs)(
                                `div`,
                                {
                                  className: `ui-caw-node`,
                                  "data-skel": ``,
                                  style: { left: t.x, top: t.y },
                                  children: [
                                    (0, g.jsxs)(`span`, {
                                      className: `ui-caw-node__top`,
                                      children: [
                                        (0, g.jsx)(s, {
                                          width: 22,
                                          height: 22,
                                          radius: 6,
                                        }),
                                        (0, g.jsxs)(`span`, {
                                          className: `ui-caw-node__who`,
                                          children: [
                                            (0, g.jsx)(s, {
                                              width: 100,
                                              height: 8,
                                            }),
                                            (0, g.jsx)(s, {
                                              width: 60,
                                              height: 6,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, g.jsx)(s, { width: 150, height: 7 }),
                                    (0, g.jsx)(s, { width: 70, height: 7 }),
                                  ],
                                },
                                e.id,
                              );
                            let n = b[e.id];
                            return n === `hidden`
                              ? null
                              : (0, g.jsxs)(
                                  `div`,
                                  {
                                    role: `listitem`,
                                    tabIndex: en === e.id ? 0 : -1,
                                    className: `ui-caw-node`,
                                    "data-step": e.id,
                                    "data-state": n,
                                    "data-selected":
                                      T && M === e.id ? `` : void 0,
                                    "data-flash": $e.includes(e.id) || void 0,
                                    style: { left: t.x, top: t.y },
                                    "aria-label": `${e.title}, ${n === `running` ? `running` : n === `done` ? `done in ${ye[e.id]}` : n === `warn` ? `posts failed the check` : n === `skipped` ? `skipped` : `not run yet`}`,
                                    "aria-keyshortcuts": `Enter ArrowLeft ArrowRight ArrowUp ArrowDown Home End`,
                                    onClick: () => tn(e.id),
                                    onFocus: (t) => rn(t, e.id),
                                    onKeyDown: (t) => nn(t, e.id),
                                    children: [
                                      (0, g.jsxs)(`span`, {
                                        className: `ui-caw-node__top`,
                                        children: [
                                          (0, g.jsx)(ke, {
                                            step: e,
                                            busy: n === `running`,
                                          }),
                                          (0, g.jsxs)(`span`, {
                                            className: `ui-caw-node__who`,
                                            children: [
                                              (0, g.jsx)(`b`, {
                                                dir: `auto`,
                                                title: e.title,
                                                children: e.title,
                                              }),
                                              e.sub &&
                                                (0, g.jsx)(`small`, {
                                                  dir: `auto`,
                                                  title: e.sub,
                                                  children: e.sub,
                                                }),
                                            ],
                                          }),
                                          n !== `idle` &&
                                            n !== `skipped` &&
                                            (0, g.jsx)(`span`, {
                                              className: `ui-caw-status`,
                                              "data-status": n,
                                              "data-icon": ``,
                                              title: Re[n],
                                              "aria-hidden": `true`,
                                              children:
                                                n === `running`
                                                  ? (0, g.jsx)(o, {
                                                      className: `ui-caw-spin`,
                                                    })
                                                  : n === `done`
                                                    ? (0, g.jsx)(c, {
                                                        icon: p,
                                                        size: 11,
                                                        stroke: 2.4,
                                                      })
                                                    : (0, g.jsx)(c, {
                                                        icon: a,
                                                        size: 11,
                                                      }),
                                            }),
                                        ],
                                      }),
                                      (0, g.jsx)(`p`, {
                                        className: `ui-caw-node__task`,
                                        dir: `auto`,
                                        "data-live": n === `running` || void 0,
                                        title: e.task,
                                        children: e.task,
                                      }),
                                      (0, g.jsx)(`p`, {
                                        className: `ui-caw-node__meta`,
                                        children:
                                          n === `done`
                                            ? (0, g.jsxs)(g.Fragment, {
                                                children: [
                                                  ((e) =>
                                                    `${e} ${e === 1 ? `item` : `items`}`)(
                                                    Se(e.id, E)?.rows.length ??
                                                      0,
                                                  ),
                                                  (0, g.jsxs)(`span`, {
                                                    children: [` · `, ye[e.id]],
                                                  }),
                                                ],
                                              })
                                            : n === `warn`
                                              ? (0, g.jsxs)(`span`, {
                                                  children: [
                                                    `2 failed · `,
                                                    ye[e.id],
                                                  ],
                                                })
                                              : n === `skipped`
                                                ? (0, g.jsx)(`span`, {
                                                    children: `Skipped – no items on this branch`,
                                                  })
                                                : n === `running`
                                                  ? (0, g.jsx)(`span`, {
                                                      children: `Running…`,
                                                    })
                                                  : (0, g.jsx)(`span`, {
                                                      children: `Not run yet`,
                                                    }),
                                      }),
                                    ],
                                  },
                                  e.id,
                                );
                          }),
                        }),
                        (0, g.jsx)(`svg`, {
                          className: `ui-caw-lines ui-caw-ports`,
                          "aria-hidden": `true`,
                          children: wt.flatMap((e) =>
                            !m && b[e.to] === `hidden`
                              ? []
                              : e.ends.map(([t, n], r) =>
                                  (0, g.jsx)(
                                    `circle`,
                                    {
                                      className: `ui-caw-port`,
                                      cx: t,
                                      cy: n,
                                      r: 3.5,
                                      "data-state":
                                        !m && C[e.id] ? `done` : `idle`,
                                    },
                                    `${e.id}${r}`,
                                  ),
                                ),
                          ),
                        }),
                      ],
                    }),
                    (0, g.jsxs)(`div`, {
                      className: `ui-caw-tb`,
                      role: `toolbar`,
                      "aria-label": `Canvas`,
                      children: [
                        (0, g.jsx)(`button`, {
                          type: `button`,
                          "aria-label": `Zoom out`,
                          "data-tip": `Zoom out`,
                          onClick: () => Yt(1 / 1.2),
                          children: (0, g.jsx)(c, { icon: ae, size: 14 }),
                        }),
                        (0, g.jsx)(`button`, {
                          type: `button`,
                          "aria-label": `Zoom in`,
                          "data-tip": `Zoom in`,
                          onClick: () => Yt(1.2),
                          children: (0, g.jsx)(c, { icon: ce, size: 14 }),
                        }),
                        (0, g.jsx)(`span`, { "aria-hidden": `true` }),
                        (0, g.jsx)(`button`, {
                          type: `button`,
                          "aria-label": `Fit to view`,
                          "data-tip": `Fit to view`,
                          onClick: () => Kt(),
                          children: (0, g.jsx)(c, { icon: ie, size: 14 }),
                        }),
                        (0, g.jsx)(`span`, { "aria-hidden": `true` }),
                        (0, g.jsx)(`button`, {
                          type: `button`,
                          className: `ui-caw-follow`,
                          "aria-label": `Follow the run`,
                          "aria-pressed": Ft,
                          "data-tip": Ft
                            ? `Following the run – click to move freely`
                            : `Follow the run`,
                          onClick: qt,
                          children: (0, g.jsx)(c, { icon: de, size: 14 }),
                        }),
                      ],
                    }),
                    (0, g.jsxs)(`button`, {
                      type: `button`,
                      className: `ui-caw-test`,
                      disabled: !W || Ot || m,
                      onClick: Gt,
                      children: [
                        Ot
                          ? (0, g.jsx)(o, { className: `ui-caw-spin` })
                          : (0, g.jsx)(c, { icon: se, size: 13 }),
                        Ot ? `Running…` : `Test workflow`,
                      ],
                    }),
                  ],
                }),
                (0, g.jsxs)(`div`, {
                  ref: yt,
                  className: `ui-caw-logs`,
                  "aria-label": `Logs`,
                  role: `region`,
                  children: [
                    R &&
                      !m &&
                      (0, g.jsx)(Le, {
                        axis: `x`,
                        className: `ui-caw-split--list`,
                        label: `Resize the steps list`,
                        value:
                          pt ??
                          yt.current?.querySelector(`.ui-caw-logs__list`)
                            ?.offsetWidth ??
                          232,
                        limits: () => [
                          L.min,
                          Math.max(
                            L.min,
                            Math.min(
                              L.max,
                              (yt.current?.offsetWidth ?? 800) - L.keep,
                            ),
                          ),
                        ],
                        onChange: mt,
                        onDrag: (e) => gt(e ? `x` : null),
                      }),
                    (0, g.jsxs)(`aside`, {
                      className: `ui-caw-logs__list`,
                      children: [
                        (0, g.jsxs)(`header`, {
                          className: `ui-caw-logs__head`,
                          children: [
                            (0, g.jsxs)(`button`, {
                              type: `button`,
                              className: `ui-caw-logs__toggle`,
                              "aria-expanded": R,
                              onClick: () => Ue((e) => !e),
                              children: [
                                (0, g.jsx)(c, { icon: d, size: 14 }),
                                `Logs`,
                              ],
                            }),
                            T &&
                              (0, g.jsx)(`span`, {
                                className: `ui-caw-chip`,
                                "data-status":
                                  T.mode === `live` ? `live` : void 0,
                                children:
                                  T.mode === `live` ? `Live` : `Sample data`,
                              }),
                          ],
                        }),
                        m
                          ? (0, g.jsx)(u, {
                              label: `Loading the logs`,
                              className: `ui-caw-logs__skel`,
                              children: [120, 90, 140].map((e, t) =>
                                (0, g.jsx)(s, { width: e, height: 8 }, t),
                              ),
                            })
                          : T
                            ? (0, g.jsxs)(g.Fragment, {
                                children: [
                                  (0, g.jsxs)(`p`, {
                                    className: `ui-caw-logs__status`,
                                    "data-status": T.status,
                                    children: [
                                      T.status === `running`
                                        ? (0, g.jsx)(o, {
                                            className: `ui-caw-spin`,
                                          })
                                        : T.status === `success`
                                          ? (0, g.jsx)(c, {
                                              icon: p,
                                              size: 12,
                                              stroke: 2.4,
                                            })
                                          : (0, g.jsx)(c, {
                                              icon: a,
                                              size: 12,
                                            }),
                                      T.status === `running`
                                        ? `Running…`
                                        : T.status === `success`
                                          ? `Success in ${cn}`
                                          : `2 posts flagged for review · ${cn}`,
                                    ],
                                  }),
                                  (0, g.jsx)(`ul`, {
                                    ref: dn,
                                    className: `ui-caw-logs__steps`,
                                    children: fe.map((e) => {
                                      let t = v.filter(
                                        (t) =>
                                          Dt.get(t).group === e.id &&
                                          an.includes(t),
                                      );
                                      return t.length
                                        ? (0, g.jsxs)(
                                            h.Fragment,
                                            {
                                              children: [
                                                (0, g.jsx)(`li`, {
                                                  className: `ui-caw-logs__group`,
                                                  "aria-hidden": `true`,
                                                  children: (0, g.jsx)(`span`, {
                                                    className: `ui-caw-tag`,
                                                    "data-tone": e.tone,
                                                    dir: `auto`,
                                                    title: e.label,
                                                    children: e.label,
                                                  }),
                                                }),
                                                t.map((e) => {
                                                  let t = Dt.get(e);
                                                  return (0, g.jsx)(
                                                    `li`,
                                                    {
                                                      children: (0, g.jsxs)(
                                                        `button`,
                                                        {
                                                          type: `button`,
                                                          "aria-pressed":
                                                            M === e,
                                                          onClick: () => N(e),
                                                          "data-state": b[e],
                                                          children: [
                                                            (0, g.jsx)(ke, {
                                                              step: t,
                                                              busy:
                                                                b[e] ===
                                                                `running`,
                                                            }),
                                                            (0, g.jsx)(`span`, {
                                                              dir: `auto`,
                                                              title: t.title,
                                                              children: t.title,
                                                            }),
                                                            (0, g.jsx)(
                                                              `small`,
                                                              {
                                                                className: `ui-caw-num`,
                                                                children:
                                                                  b[e] ===
                                                                  `running`
                                                                    ? (0,
                                                                      g.jsx)(
                                                                        o,
                                                                        {
                                                                          className: `ui-caw-spin`,
                                                                        },
                                                                      )
                                                                    : b[e] ===
                                                                        `warn`
                                                                      ? (0,
                                                                        g.jsx)(
                                                                          c,
                                                                          {
                                                                            icon: a,
                                                                            size: 12,
                                                                          },
                                                                        )
                                                                      : ye[e],
                                                              },
                                                            ),
                                                          ],
                                                        },
                                                      ),
                                                    },
                                                    e,
                                                  );
                                                }),
                                              ],
                                            },
                                            e.id,
                                          )
                                        : null;
                                    }),
                                  }),
                                ],
                              })
                            : (0, g.jsx)(`p`, {
                                className: `ui-caw-logs__none`,
                                children: `No runs yet. Test workflow runs it with sample rows.`,
                              }),
                      ],
                    }),
                    (0, g.jsxs)(`div`, {
                      className: `ui-caw-data`,
                      children: [
                        (0, g.jsxs)(`header`, {
                          className: `ui-caw-data__head`,
                          children: [
                            (0, g.jsx)(`b`, {
                              dir: `auto`,
                              title: T && !m ? on.title : void 0,
                              children: T && !m ? on.title : `Output`,
                            }),
                            T &&
                              !m &&
                              on.mark === `sheets` &&
                              (0, g.jsxs)(`button`, {
                                type: `button`,
                                className: `ui-caw-sheetlink`,
                                "aria-haspopup": `dialog`,
                                "aria-expanded": Ke,
                                onClick: Ze,
                                children: [
                                  (0, g.jsx)(Ee, {}),
                                  `Content calendar`,
                                ],
                              }),
                            (0, g.jsx)(`span`, {
                              className: `ui-caw-seg`,
                              role: `tablist`,
                              "aria-label": `Data`,
                              children: [`input`, `output`].map((e) =>
                                (0, g.jsx)(
                                  `button`,
                                  {
                                    type: `button`,
                                    role: `tab`,
                                    "aria-selected": P === e,
                                    onClick: () => Be(e),
                                    children:
                                      e === `input` ? `Input` : `Output`,
                                  },
                                  e,
                                ),
                              ),
                            }),
                            (0, g.jsx)(`span`, {
                              className: `ui-caw-num ui-caw-data__count`,
                              children: $
                                ? `${$.rows.length} ${$.rows.length === 1 ? `item` : `items`}`
                                : ``,
                            }),
                          ],
                        }),
                        (0, g.jsx)(`div`, {
                          className: `ui-caw-data__body`,
                          tabIndex: 0,
                          role: `region`,
                          "aria-label":
                            T && !m ? `${on.title} – ${P}` : `Step data`,
                          children: m
                            ? (0, g.jsx)(u, {
                                label: `Loading the data`,
                                className: `ui-caw-logs__skel`,
                                children: [260, 220, 240].map((e, t) =>
                                  (0, g.jsx)(s, { width: e, height: 8 }, t),
                                ),
                              })
                            : $
                              ? (0, g.jsxs)(`table`, {
                                  className: `ui-caw-table`,
                                  children: [
                                    (0, g.jsx)(`thead`, {
                                      children: (0, g.jsx)(`tr`, {
                                        children: $.cols.map((e) =>
                                          (0, g.jsx)(
                                            `th`,
                                            {
                                              scope: `col`,
                                              "data-col": e,
                                              children: e,
                                            },
                                            e,
                                          ),
                                        ),
                                      }),
                                    }),
                                    (0, g.jsx)(`tbody`, {
                                      children: $.rows.map((e, t) =>
                                        (0, g.jsx)(
                                          `tr`,
                                          {
                                            children: e.map((e, t) => {
                                              let n = $.cols[t];
                                              return (0, g.jsx)(
                                                `td`,
                                                {
                                                  "data-col": n,
                                                  title: e,
                                                  dir: `auto`,
                                                  children:
                                                    n === `result` ||
                                                    n === `status`
                                                      ? (0, g.jsx)(`span`, {
                                                          className: `ui-caw-chip`,
                                                          "data-status":
                                                            e === `Placeholder`
                                                              ? `warn`
                                                              : e === `Ready` ||
                                                                  e ===
                                                                    `Scheduled`
                                                                ? `done`
                                                                : void 0,
                                                          children: e,
                                                        })
                                                      : e === xe
                                                        ? (0, g.jsx)(`span`, {
                                                            className: `ui-caw-placeholder`,
                                                            children: e,
                                                          })
                                                        : e,
                                                },
                                                t,
                                              );
                                            }),
                                          },
                                          t,
                                        ),
                                      ),
                                    }),
                                  ],
                                })
                              : (0, g.jsx)(`p`, {
                                  className: `ui-caw-logs__none`,
                                  children: T
                                    ? Q === `running`
                                      ? `Running…`
                                      : P === `input` && !sn
                                        ? `The trigger has no input – it starts the run.`
                                        : `This step didn't run.`
                                    : `Run the workflow to see what each step gets and gives.`,
                                }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            Ke && (0, g.jsx)(Ie, { written: Je, onClose: Qe }),
          ],
        }),
      ],
    })
  );
}
function Ve(e) {
  let t = 20 * e;
  for (; t < 16;) t *= 2;
  return t;
}
var He = `/* CSS extracted to .css */`;
function R() {
  return (0, g.jsx)(n, {
    empty: !0,
    children: (e, t) => (0, g.jsx)(Be, { loading: e, empty: t, onNavigate: r }),
  });
}
export { R as default };

import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t(),
  i = 1e3,
  a = 28,
  o = [
    10, 15, 20, 30, 45, 60, 90, 120, 150, 180, 240, 300, 450, 600, 900, 1200,
    1800, 2700, 3600, 5400, 7200, 10800, 21600, 43200, 86400,
  ].map((e) => e * i),
  s = [
    1, 2, 5, 10, 15, 20, 30, 60, 120, 300, 600, 900, 1800, 3600, 7200, 10800,
    21600, 43200,
  ].map((e) => e * i),
  c = 36 * i,
  l = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  u = [
    `rgba(166, 81, 240, 0.85)`,
    `rgba(20, 160, 120, 0.85)`,
    `rgba(242, 138, 46, 0.9)`,
    `rgba(238, 62, 158, 0.8)`,
    `rgba(20, 179, 240, 0.85)`,
  ],
  d = 2e4,
  f = [
    { id: `all`, label: `All` },
    { id: `llm`, label: `LLM` },
    { id: `tool`, label: `Tools` },
    { id: `errors`, label: `Errors` },
    { id: `retries`, label: `Retries` },
  ],
  p = [
    { id: `request`, label: `Request` },
    { id: `response`, label: `Response` },
    { id: `timing`, label: `Timing` },
    { id: `retries`, label: `Retries` },
  ],
  ee = { queued: `Queued`, running: `Running`, done: `Done`, failed: `Failed` },
  m = (e) => (typeof e == `number` && Number.isFinite(e) ? e : void 0),
  h = (e) => Math.max(0, m(e) ?? 0),
  g = (e, t, n) => Math.min(n, Math.max(t, e)),
  _ = (e) => {
    let t = h(e);
    if (t < 1e3) return String(Math.round(t));
    let n = [
        [1e3, `K`],
        [1e6, `M`],
        [1e9, `B`],
        [0xe8d4a51000, `T`],
      ],
      r = 0;
    for (; r < n.length - 1 && t / n[r][0] >= 999.95;) r++;
    return `${(t / n[r][0]).toFixed(1).replace(/\.0$/, ``)}${n[r][1]}`;
  },
  te = (e) => {
    let t = h(e);
    if (t < 1e3) return `${Math.round(t)} B`;
    let n = [`KB`, `MB`, `GB`, `TB`, `PB`],
      r = 0,
      i = t / 1e3;
    for (; r < n.length - 1 && i >= 999.95;) ((i /= 1e3), r++);
    return `${i.toFixed(1).replace(/\.0$/, ``)} ${n[r]}`;
  },
  v = (e) => {
    let t = h(e);
    if (t < i) return `${Math.round(t)}ms`;
    if (t < 10 * i) return `${(t / i).toFixed(1)}s`;
    let n = Math.round(t / i);
    if (n < 60) return `${n}s`;
    let r = Math.floor(n / 60);
    if (r < 60) return `${r}m ${String(n % 60).padStart(2, `0`)}s`;
    let a = Math.floor(r / 60);
    return a < 24
      ? `${a}h ${String(r % 60).padStart(2, `0`)}m`
      : `${Math.floor(a / 24)}d ${a % 24}h`;
  },
  y = (e) => {
    let t = Math.round(e / i);
    return t < 60
      ? `${t}s`
      : t >= 3600
        ? t % 3600
          ? `${Math.floor(t / 3600)}h ${Math.floor((t % 3600) / 60)}m`
          : `${t / 3600}h`
        : t % 60
          ? `${Math.floor(t / 60)}m ${t % 60}s`
          : `${t / 60}m`;
  },
  ne = () =>
    typeof window < `u` &&
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  b = (e) => e.name?.trim() || `Untitled call`,
  re = (e) => {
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
  },
  ie = new WeakMap(),
  x = new Map(),
  ae = (e) => {
    if (typeof e == `object` && e) {
      let t = ie.get(e);
      return (t === void 0 && ie.set(e, (t = oe(e))), t);
    }
    if (typeof e != `string` || e.length < 2e3) return oe(e);
    let t = x.get(e);
    return (
      t === void 0 && (x.size > 16 && x.clear(), x.set(e, (t = oe(e)))),
      t
    );
  },
  oe = (e) => {
    if (e == null) return ``;
    if (typeof e == `string`) {
      let t = e.trim();
      if (/^[{[]/.test(t))
        try {
          return JSON.stringify(JSON.parse(t), null, 2);
        } catch {}
      return e;
    }
    try {
      return (
        JSON.stringify(
          e,
          (e, t) => (typeof t == `bigint` ? String(t) : t),
          2,
        ) ?? String(e)
      );
    } catch {
      return String(e);
    }
  },
  se =
    /("(?:\\.|[^"\\])*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g,
  ce = (e) => {
    let t = [],
      n = 0,
      i = 0;
    for (let a of e.matchAll(se)) {
      let o = a.index ?? 0;
      o > n && t.push(e.slice(n, o));
      let s = a[2] !== void 0,
        c = a[1] ?? a[0];
      if (!s && a[1] && c.includes(`\\n`)) {
        let t = e.slice(
            e.lastIndexOf(
              `
`,
              o,
            ) + 1,
            o,
          ),
          n = ` `.repeat((/^ */.exec(t)?.[0].length ?? 0) + 2);
        c = c.replace(/\\n/g, `\n${n}`);
      }
      (t.push(
        (0, r.jsx)(
          `span`,
          { "data-t": s ? `key` : a[1] ? `str` : `lit`, children: c },
          i++,
        ),
      ),
        a[2] && t.push(a[2]),
        (n = o + a[0].length));
    }
    return (n < e.length && t.push(e.slice(n)), t);
  },
  le = (e, t, n) => {
    let r = m(e.start) ?? 0,
      i = e.status === `running` || e.status === `queued`,
      a = Math.max(r, m(e.end) ?? (i ? Math.max(n, r) : r)),
      o = a - r,
      s = e.status === `queued` ? o : g(h(e.phases?.queued), 0, o),
      c =
        e.kind === `llm`
          ? e.status === `running` && e.phases?.waiting === void 0
            ? o - s
            : g(h(e.phases?.waiting), 0, o - s)
          : 0,
      l = (e.retries ?? []).filter((e) => m(e.start) !== void 0),
      u = Math.min(r, ...l.map((e) => e.start)),
      d = h(e.tokensIn) + h(e.tokensOut);
    return {
      c: e,
      i: t,
      first: u,
      start: r,
      end: a,
      dur: o,
      q: s,
      w: c,
      rest: Math.max(0, o - s - c),
      running: i,
      failed: e.status === `failed`,
      retried: l.length > 0,
      tokens: d,
      size: e.kind === `llm` ? d * 4 : h(e.bytes),
    };
  },
  ue = () =>
    (0, r.jsxs)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M17.5 17.5L22 22`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
        (0, r.jsx)(`path`, {
          d: `M20 11C20 6.02944 15.9706 2 11 2C6.02944 2 2 6.02944 2 11C2 15.9706 6.02944 20 11 20C15.9706 20 20 15.9706 20 11Z`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
          strokeLinejoin: `round`,
        }),
      ],
    }),
  de = ({ size: e = 14 }) =>
    (0, r.jsx)(`svg`, {
      width: e,
      height: e,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M19 5L5 19M5 5L19 19`,
        stroke: `currentColor`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: `1.8`,
      }),
    }),
  fe = () =>
    (0, r.jsxs)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M12 4V20`,
          stroke: `currentColor`,
          strokeWidth: `2`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
        (0, r.jsx)(`path`, {
          d: `M17 15C17 15 13.3176 20 12 20C10.6824 20 7 15 7 15`,
          stroke: `currentColor`,
          strokeWidth: `2`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
      ],
    }),
  pe = () =>
    (0, r.jsx)(`svg`, {
      width: `10`,
      height: `10`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9`,
        stroke: `currentColor`,
        strokeWidth: `2.4`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
      }),
    }),
  me = () =>
    (0, r.jsxs)(`svg`, {
      width: `13`,
      height: `13`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M9 15C9 12.1716 9 10.7574 9.87868 9.87868C10.7574 9 12.1716 9 15 9L16 9C18.8284 9 20.2426 9 21.1213 9.87868C22 10.7574 22 12.1716 22 15V16C22 18.8284 22 20.2426 21.1213 21.1213C20.2426 22 18.8284 22 16 22H15C12.1716 22 10.7574 22 9.87868 21.1213C9 20.2426 9 18.8284 9 16L9 15Z`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
        (0, r.jsx)(`path`, {
          d: `M16.9999 9C16.9975 6.04291 16.9528 4.51121 16.092 3.46243C15.9258 3.25989 15.7401 3.07418 15.5376 2.90796C14.4312 2 12.7875 2 9.5 2C6.21252 2 4.56878 2 3.46243 2.90796C3.25989 3.07417 3.07418 3.25989 2.90796 3.46243C2 4.56878 2 6.21252 2 9.5C2 12.7875 2 14.4312 2.90796 15.5376C3.07417 15.7401 3.25989 15.9258 3.46243 16.092C4.51121 16.9528 6.04291 16.9975 9 16.9999`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
      ],
    }),
  S = () =>
    (0, r.jsx)(`svg`, {
      width: `13`,
      height: `13`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M5 14L8.5 17.5L19 6.5`,
        stroke: `currentColor`,
        strokeWidth: `2`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
      }),
    }),
  he = () =>
    (0, r.jsxs)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M19 9H6.65856C5.65277 9 5.14987 9 5.02472 8.69134C4.89957 8.38268 5.25517 8.01942 5.96637 7.29289L8.21091 5`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
        (0, r.jsx)(`path`, {
          d: `M5 15H17.3414C18.3472 15 18.8501 15 18.9753 15.3087C19.1004 15.6173 18.7448 15.9806 18.0336 16.7071L15.7891 19`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
      ],
    }),
  ge = () =>
    (0, r.jsxs)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`circle`, {
          cx: `12`,
          cy: `12`,
          r: `9.25`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
        }),
        (0, r.jsx)(`path`, {
          d: `M14.5 9.5L9.5 14.5M9.5 9.5L14.5 14.5`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
      ],
    }),
  _e = () =>
    (0, r.jsxs)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`ellipse`, {
          cx: `12`,
          cy: `6.5`,
          rx: `7.5`,
          ry: `3`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
        }),
        (0, r.jsx)(`path`, {
          d: `M4.5 6.5V12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12V6.5`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
        }),
        (0, r.jsx)(`path`, {
          d: `M4.5 12V17.5C4.5 19.16 7.86 20.5 12 20.5C16.14 20.5 19.5 19.16 19.5 17.5V12`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
        }),
      ],
    }),
  ve = () =>
    (0, r.jsxs)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`circle`, {
          cx: `12`,
          cy: `12`,
          r: `9.25`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
        }),
        (0, r.jsx)(`path`, {
          d: `M12 8V12L14.5 14.5`,
          stroke: `currentColor`,
          strokeWidth: `1.8`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
      ],
    });
function ye({ id: e, color: t, busy: n }) {
  return (0, r.jsx)(`span`, {
    className: `ui-tcn__mark`,
    "data-busy": n ? `` : void 0,
    style: t ? { "--ui-tcn-c": t } : void 0,
    "aria-hidden": `true`,
    children: re(e).map((e, t) =>
      (0, r.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${l[t]}ms` } },
        t,
      ),
    ),
  });
}
var be = (0, n.memo)(
    function ({
      it: e,
      index: t,
      who: i,
      open: o,
      focusable: s,
      enter: c,
      on: l,
    }) {
      let { c: u } = e,
        [d] = (0, n.useState)(c),
        f = (u.retries ?? []).filter((e) => m(e.start) !== void 0),
        p = u.status === `failed` ? `failed` : e.retried ? `retried` : u.status,
        g =
          u.kind === `llm`
            ? e.tokens > 0
              ? `${_(e.tokens)} tok`
              : void 0
            : m(u.bytes) === void 0
              ? void 0
              : te(u.bytes),
        y =
          u.status === `failed`
            ? String(u.code ?? `Error`)
            : e.retried
              ? `×${f.length + 1}`
              : void 0;
      return (0, r.jsxs)(`div`, {
        ref: (e) => l.current?.el(u.id, e),
        className: `ui-tcn__row`,
        role: `row`,
        "aria-rowindex": t + 2,
        "aria-selected": o,
        "aria-label": `${b(u)}${u.detail ? ` ${u.detail}` : ``}, ${u.kind === `llm` ? `LLM call` : `Tool call`} by ${i.name}, ${ee[u.status]}${u.code === void 0 ? `` : ` ${u.code}`}${e.retried ? `, retried ${f.length}×` : ``}, ${v(e.dur)}`,
        tabIndex: s ? 0 : -1,
        "data-kind": u.kind,
        "data-state": p,
        "data-open": o ? `` : void 0,
        "data-enter": d === void 0 ? void 0 : ``,
        style: { top: t * a, animationDelay: d ? `${d}ms` : void 0 },
        onClick: () => l.current?.click(u.id),
        onFocus: (e) => e.target === e.currentTarget && l.current?.focus(u.id),
        onKeyDown: (e) => l.current?.key(e, u.id),
        children: [
          (0, r.jsx)(`span`, {
            className: `ui-tcn__cell ui-tcn__state`,
            role: `gridcell`,
            "aria-hidden": `true`,
            children: (0, r.jsx)(`span`, {
              className: `ui-tcn__dot`,
              "data-state": p,
            }),
          }),
          (0, r.jsxs)(`span`, {
            className: `ui-tcn__cell ui-tcn__name`,
            role: `gridcell`,
            children: [
              (0, r.jsx)(`span`, {
                className: `ui-tcn__icon`,
                children:
                  u.icon ??
                  (u.kind === `llm`
                    ? (0, r.jsx)(ye, {
                        id: u.agent,
                        color: i.color,
                        busy: e.running,
                      })
                    : (0, r.jsx)(`span`, { className: `ui-tcn__swatch` })),
              }),
              (0, r.jsxs)(`span`, {
                className: `ui-tcn__label`,
                title: `${b(u)}${u.detail ? ` · ${u.detail}` : ``}`,
                children: [
                  (0, r.jsx)(`span`, {
                    className: `ui-tcn__title`,
                    dir: `auto`,
                    "data-live": u.status === `running` ? `` : void 0,
                    children: b(u),
                  }),
                  u.detail &&
                    (0, r.jsx)(`span`, {
                      className: `ui-tcn__detail`,
                      dir: `auto`,
                      children: u.detail,
                    }),
                ],
              }),
              y &&
                (0, r.jsx)(`span`, {
                  className: `ui-tcn__badge`,
                  "data-state": p,
                  children: y,
                }),
            ],
          }),
          (0, r.jsxs)(`span`, {
            className: `ui-tcn__cell ui-tcn__agent`,
            role: `gridcell`,
            "data-col": `agent`,
            title: i.name,
            children: [
              (0, r.jsx)(ye, { id: u.agent, color: i.color, busy: i.busy }),
              (0, r.jsx)(`span`, { dir: `auto`, children: i.name }),
            ],
          }),
          (0, r.jsx)(`span`, {
            className: `ui-tcn__cell ui-tcn__num`,
            role: `gridcell`,
            "data-col": `size`,
            "data-none": g ? void 0 : ``,
            children: g ?? `–`,
          }),
          (0, r.jsx)(`span`, {
            className: `ui-tcn__cell ui-tcn__num`,
            role: `gridcell`,
            "data-col": `time`,
            children: (0, r.jsx)(`span`, {
              className: `ui-tcn__amount`,
              "data-live": e.running ? `` : void 0,
              children: v(e.dur),
            }),
          }),
          (0, r.jsxs)(`span`, {
            className: `ui-tcn__cell ui-tcn__track`,
            role: `gridcell`,
            "aria-hidden": `true`,
            children: [
              f.map((t, n) => {
                let i = n + 1 < f.length ? f[n + 1].start : e.start,
                  a = t.start + h(t.duration);
                return (0, r.jsxs)(
                  `span`,
                  {
                    children: [
                      (0, r.jsx)(`span`, {
                        className: `ui-tcn__try`,
                        style: { "--s": t.start, "--w": h(t.duration) },
                      }),
                      i > a &&
                        (0, r.jsx)(`span`, {
                          className: `ui-tcn__gap`,
                          style: { "--s": a, "--w": i - a },
                        }),
                    ],
                  },
                  n,
                );
              }),
              e.q > 0 &&
                (0, r.jsx)(`span`, {
                  className: `ui-tcn__queue`,
                  style: { "--s": e.start, "--w": e.q },
                }),
              u.status !== `queued` &&
                (0, r.jsx)(`span`, {
                  className: `ui-tcn__bar`,
                  "data-kind": u.kind,
                  "data-status": u.status,
                  style: {
                    "--s": e.start + e.q,
                    "--w": e.w + e.rest,
                    "--wp": `${e.w + e.rest > 0 ? (e.w / (e.w + e.rest)) * 100 : 0}%`,
                    animationDelay: d ? `${d + 60}ms` : void 0,
                  },
                }),
            ],
          }),
        ],
      });
    },
    (e, t) =>
      e.it.c === t.it.c &&
      e.it.dur === t.it.dur &&
      e.index === t.index &&
      e.open === t.open &&
      e.focusable === t.focusable &&
      e.who.name === t.who.name &&
      e.who.color === t.who.color &&
      e.who.busy === t.who.busy &&
      e.on === t.on,
  ),
  xe = (0, n.memo)(function ({ text: e, bad: t, label: i }) {
    let [a, o] = (0, n.useState)(!1),
      [s, c] = (0, n.useState)(!1);
    (0, n.useEffect)(() => {
      if (!s) return;
      let e = window.setTimeout(() => c(!1), 1400);
      return () => window.clearTimeout(e);
    }, [s]);
    let l = !a && e.length > d,
      u = l ? e.slice(0, d) : e;
    return (0, r.jsxs)(`div`, {
      className: `ui-tcn__code`,
      "data-bad": t ? `` : void 0,
      children: [
        (0, r.jsxs)(`pre`, {
          tabIndex: 0,
          "aria-label": i,
          children: [
            (0, r.jsx)(`code`, { children: e.length > 2e5 ? u : ce(u) }),
            l &&
              `
…`,
          ],
        }),
        (0, r.jsx)(`button`, {
          type: `button`,
          className: `ui-tcn__copy`,
          "aria-label": s ? `Copied` : `Copy ${i.toLowerCase()}`,
          onClick: () => {
            navigator.clipboard?.writeText(e).then(
              () => c(!0),
              () => void 0,
            );
          },
          children: s ? (0, r.jsx)(S, {}) : (0, r.jsx)(me, {}),
        }),
        l &&
          (0, r.jsxs)(`button`, {
            type: `button`,
            className: `ui-tcn__more`,
            onClick: () => o(!0),
            children: [`Show all `, te(e.length)],
          }),
      ],
    });
  });
function Se({
  calls: e,
  agents: t = [],
  now: l,
  startedAt: d,
  live: re,
  openId: ie,
  defaultOpenId: x = null,
  onOpenChange: oe,
  rows: se = 12,
  title: ce = `Tool calls`,
  className: me,
}) {
  let S = (0, n.useId)().replace(/[^a-zA-Z0-9_-]/g, ``),
    Se = (0, n.useRef)(null),
    C = (0, n.useRef)(null),
    w = (0, n.useRef)(null),
    we = (0, n.useRef)(null),
    Te = (0, n.useRef)(new Map()),
    Ee = Math.max(3, Math.round(m(se) ?? 12)),
    De = e.some((e) => e.status === `running` || e.status === `queued`),
    T = re ?? De,
    [Oe, ke] = (0, n.useState)(() => Date.now());
  (0, n.useEffect)(() => {
    if (l !== void 0 || d === void 0 || !T) return;
    let e = window.setInterval(() => ke(Date.now()), 100);
    return () => window.clearInterval(e);
  }, [T, l, d]);
  let Ae = Math.max(0, ...e.map((e) => m(e.end) ?? m(e.start) ?? 0)),
    E = Math.max(0, m(l) ?? (d !== void 0 && T ? Oe - d : Ae)),
    D = e.map((e, t) => le(e, t, E)),
    je = new Set(D.filter((e) => e.running).map((e) => e.c.agent)),
    O = (0, n.useRef)(new Map()),
    k = (e) => {
      let n = t.findIndex((t) => t.id === e),
        r = t[n],
        i = {
          name: r?.name?.trim() || e || `Agent`,
          color: r?.color ?? (n > 0 ? u[(n - 1) % u.length] : void 0),
          busy: je.has(e),
        },
        a = O.current.get(e);
      return a && a.name === i.name && a.color === i.color && a.busy === i.busy
        ? a
        : (O.current.set(e, i), i);
    },
    A = Math.max(T ? E : 0, ...D.map((e) => e.end)),
    j = Math.max(10 * i, A * 1.08),
    M = o.find((e) => e >= j) ?? Math.ceil(j / 864e5) * 864e5,
    [Me, Ne] = (0, n.useState)(0),
    Pe = Math.min(8, Math.max(2, Math.round((Me || 600) / 110))),
    N = s.find((e) => M / e <= Pe) ?? M / Pe,
    P = [];
  for (let e = N; e < M - N * 0.35 && P.length < 12; e += N) P.push(e);
  let [F, I] = (0, n.useState)(`all`),
    [L, R] = (0, n.useState)(``),
    [z, B] = (0, n.useState)(null),
    [V, Fe] = (0, n.useState)({ key: `start`, dir: 1 }),
    Ie = L.trim().toLowerCase(),
    Le = (e) =>
      !Ie ||
      [
        b(e.c),
        e.c.detail,
        k(e.c.agent).name,
        e.c.code === void 0 ? `` : String(e.c.code),
      ].some((e) => e?.toLowerCase().includes(Ie)),
    Re = (e) => !z || (e.first <= z[1] && e.end >= z[0]),
    ze = (e, t) =>
      t === `all` ||
      (t === `llm`
        ? e.c.kind === `llm`
        : t === `tool`
          ? e.c.kind === `tool`
          : t === `errors`
            ? e.failed
            : e.retried),
    Be = Object.fromEntries(
      f.map((e) => [e.id, D.filter((t) => ze(t, e.id)).length]),
    ),
    H = D.filter((e) => ze(e, F) && Le(e) && Re(e)),
    Ve = (e) =>
      V.key === `time` ? e.dur : V.key === `size` ? e.size : e.first,
    U =
      V.key === `name`
        ? [...H].sort(
            (e, t) => V.dir * b(e.c).localeCompare(b(t.c)) || e.i - t.i,
          )
        : [...H].sort(
            (e, t) =>
              V.dir * (Ve(e) - Ve(t)) ||
              V.dir * (e.first - t.first) ||
              e.i - t.i,
          ),
    W = V.key === `start` && V.dir === 1,
    He = (e) =>
      Fe((t) =>
        t.key === e
          ? e === `start` && t.dir === -1
            ? { key: e, dir: 1 }
            : { key: e, dir: t.dir === 1 ? -1 : 1 }
          : { key: e, dir: e === `time` || e === `size` ? -1 : 1 },
      ),
    Ue = (0, n.useRef)(!0),
    We = T && !z && M > c && Ue.current,
    Ge = z ? Math.max(1, z[1] - z[0]) : We ? c : M,
    Ke = z ? z[0] : We ? Math.max(0, E + c * 0.08 - c) : 0,
    G = (0, n.useRef)([M, Ke, Ge]),
    qe = (0, n.useRef)([M, Ke, Ge]);
  qe.current = [M, Ke, Ge];
  let K = (0, n.useRef)(0),
    Je = (0, n.useRef)(0),
    Ye = (0, n.useRef)(!0),
    Xe = (0, n.useRef)(!1);
  ((0, n.useLayoutEffect)(() => {
    let e = Se.current;
    if (!e) return;
    let t = (t) => {
      ((G.current = t),
        e.style.setProperty(`--ui-tcn-range`, String(t[0])),
        e.style.setProperty(`--ui-tcn-from`, String(t[1])),
        e.style.setProperty(`--ui-tcn-span`, String(t[2])));
    };
    if (Ye.current || ne() || Xe.current || document.hidden) {
      ((Ye.current = !1),
        cancelAnimationFrame(K.current),
        (K.current = 0),
        t(qe.current));
      return;
    }
    let n = window.setTimeout(() => {
        !K.current ||
          performance.now() - Je.current < 500 ||
          (cancelAnimationFrame(K.current), (K.current = 0), t(qe.current));
      }, 600),
      r = () => window.clearTimeout(n);
    if (K.current && performance.now() - Je.current < 400) return r;
    cancelAnimationFrame(K.current);
    let i = performance.now();
    Je.current = i;
    let a = (e) => {
      Je.current = performance.now();
      let n = 1 - Math.exp(-Math.max(0, e - i) / 110);
      i = e;
      let r = G.current,
        o = qe.current,
        s = r.map((e, t) => e + (o[t] - e) * n),
        c = s.every((e, t) => Math.abs(e - o[t]) < Math.max(1, o[t] / 4e3));
      (t(c ? o : s), (K.current = c ? 0 : requestAnimationFrame(a)));
    };
    return ((K.current = requestAnimationFrame(a)), r);
  }, [M, Ke, Ge]),
    (0, n.useEffect)(() => () => cancelAnimationFrame(K.current), []));
  let q = (0, n.useRef)(new Map()),
    J = [],
    Ze = M / 160,
    Qe = [...D].sort((e, t) => e.first - t.first || e.i - t.i),
    $e = new Map();
  for (let e of Qe) {
    let t = q.current.get(e.c.id);
    ((t === void 0 || (J[t] ?? -1 / 0) > e.first) &&
      ((t = J.findIndex((t) => t <= e.first)),
      t < 0 && (t = J.length),
      q.current.set(e.c.id, t)),
      (J[t] = e.running ? 1 / 0 : Math.max(J[t] ?? 0, e.end + Ze)),
      $e.set(e.c.id, t));
  }
  if (q.current.size > D.length * 2 + 64)
    for (let e of [...q.current.keys()]) $e.has(e) || q.current.delete(e);
  let et = Math.max(4, J.length);
  (0, n.useLayoutEffect)(() => {
    let e = w.current;
    if (!e) return;
    let t = new ResizeObserver(() => Ne(e.offsetWidth));
    return (t.observe(e), () => t.disconnect());
  }, []);
  let tt = (0, n.useRef)(null),
    nt = (e) => {
      let t = w.current.getBoundingClientRect();
      return g((e - t.left) / Math.max(1, t.width), 0, 1) * G.current[0];
    },
    rt = () =>
      (w.current?.getBoundingClientRect().width ?? 1) /
      Math.max(1, G.current[0]),
    it = M / 60,
    at = (e) => {
      if (e.button !== 0 || e.target.closest(`button`)) return;
      let t = nt(e.clientX),
        n = 8 / rt(),
        r = `new`;
      (z && Math.abs(t - z[0]) <= n
        ? (r = `a`)
        : z && Math.abs(t - z[1]) <= n
          ? (r = `b`)
          : z && t > z[0] && t < z[1] && (r = `move`),
        (tt.current = { mode: r, x0: e.clientX, t0: t, was: z }),
        (Xe.current = !0),
        e.currentTarget.setPointerCapture(e.pointerId));
    },
    ot = (e) => {
      let t = tt.current;
      if (!t) return;
      let n = nt(e.clientX),
        r = G.current[0];
      if (t.mode === `new`) {
        if (Math.abs(e.clientX - t.x0) < 4) return;
        B([Math.min(t.t0, n), Math.max(t.t0, n)]);
      } else if (t.mode === `move` && t.was) {
        let e = t.was[1] - t.was[0],
          i = g(t.was[0] + (n - t.t0), 0, r - e);
        B([i, i + e]);
      } else if (t.was) {
        let [e, r] = t.mode === `a` ? [n, t.was[1]] : [t.was[0], n];
        B([Math.min(e, r), Math.max(e, r)]);
      }
    },
    st = (e) => {
      let t = tt.current;
      if (((tt.current = null), (Xe.current = !1), t)) {
        if (t.mode === `new` && Math.abs(e.clientX - t.x0) < 4) return B(null);
        B((e) =>
          e && e[1] - e[0] < it ? [e[0], Math.min(G.current[0], e[0] + it)] : e,
        );
      }
    },
    ct = (e) => {
      let t = M / 50;
      if (e.key === `Escape` || e.key === `Backspace` || e.key === `Delete`)
        return z ? (e.preventDefault(), B(null)) : void 0;
      if (e.key !== `ArrowLeft` && e.key !== `ArrowRight`) return;
      e.preventDefault();
      let n = e.key === `ArrowLeft` ? -1 : 1,
        r = z ?? [0, M / 5];
      if (!z) return B(r);
      if (e.shiftKey) return B([r[0], g(r[1] + n * t, r[0] + it, M)]);
      let i = r[1] - r[0],
        a = g(r[0] + n * t, 0, M - i);
      B([a, a + i]);
    },
    [lt, ut] = (0, n.useState)(x),
    Y = ie === void 0 ? lt : ie,
    X = Y ? D.find((e) => e.c.id === Y) : void 0,
    dt = (t) => {
      (ut(t), oe?.(t, t ? e.find((e) => e.id === t) : void 0));
    },
    [Z, ft] = (0, n.useState)(`request`),
    [pt, mt] = (0, n.useState)(null),
    ht = (0, n.useRef)(void 0);
  (0, n.useLayoutEffect)(() => {
    let e = ht.current;
    if (((ht.current = X), e && !X && !ne())) {
      mt(e);
      let t = window.setTimeout(() => mt(null), 180);
      return () => window.clearTimeout(t);
    }
    X && mt(null);
  }, [X?.c.id]);
  let gt = X ?? pt ?? void 0,
    [_t, vt] = (0, n.useState)(!0);
  (0, n.useLayoutEffect)(() => {
    let e = Se.current;
    if (!e) return;
    let t = new ResizeObserver(() => vt(e.offsetWidth > 480));
    return (t.observe(e), () => t.disconnect());
  }, []);
  let [yt, bt] = (0, n.useState)(0),
    Q = (0, n.useRef)(!0),
    xt = (0, n.useRef)(0),
    [St, Ct] = (0, n.useState)([]),
    wt = (e) => e.scrollHeight - e.scrollTop - e.clientHeight < a / 2,
    Tt = () => {
      let e = C.current;
      if (!e) return;
      bt(e.scrollTop);
      let t = wt(e);
      (performance.now() < xt.current && !t) ||
        ((Q.current = t), t && Ct((e) => (e.length ? [] : e)));
    },
    Et = (e) => {
      let t = C.current;
      t &&
        ((xt.current = performance.now() + 700),
        (Q.current = !0),
        t.scrollTo({
          top: t.scrollHeight,
          behavior: e && !ne() ? `smooth` : `auto`,
        }),
        Ct([]));
    },
    Dt = (0, n.useRef)(null),
    Ot = (0, n.useRef)(new Map()),
    kt = (0, n.useRef)(0),
    At = e.map((e) => e.id),
    jt = At.join(``);
  (0, n.useLayoutEffect)(() => {
    if (!Dt.current) {
      ((Dt.current = new Set(At)),
        (kt.current = performance.now()),
        W && Et(!1));
      return;
    }
    let e = At.filter((e) => !Dt.current.has(e));
    if (((Dt.current = new Set(At)), !e.length)) return;
    let t = performance.now();
    for (let n of e) Ot.current.set(n, t);
    for (let [e, n] of Ot.current) t - n > 2e3 && Ot.current.delete(e);
    let n = e.filter((e) => U.some((t) => t.c.id === e));
    n.length &&
      W &&
      C.current &&
      (Q.current && !ht.current
        ? Et(!0)
        : Ct((e) => [...e, ...n.filter((t) => !e.includes(t))]));
  }, [jt]);
  let Mt = `${F}|${Ie}|${z ? `b` : ``}|${V.key}${V.dir}`,
    Nt = (0, n.useRef)(Mt);
  (0, n.useLayoutEffect)(() => {
    if (Nt.current === Mt) return;
    ((Nt.current = Mt), Ct([]));
    let e = C.current;
    e && (W ? Et(!1) : ((Q.current = !1), (e.scrollTop = 0)));
  });
  let Pt = (0, n.useRef)(W);
  ((Pt.current = W),
    (0, n.useLayoutEffect)(() => {
      let e = C.current;
      if (!e) return;
      let t = e.clientHeight,
        n = new ResizeObserver(() => {
          (e.clientHeight !== t &&
            Q.current &&
            Pt.current &&
            (e.scrollTop = e.scrollHeight),
            (t = e.clientHeight));
        });
      return (n.observe(e), () => n.disconnect());
    }, []),
    (Ue.current = Q.current && W));
  let Ft = U.length,
    It = Math.max(0, Math.floor(yt / a) - 6),
    Lt = Math.min(Ft, Math.ceil((yt + Ee * a) / a) + 6),
    [Rt, zt] = (0, n.useState)(null),
    Bt = U.findIndex((e) => e.c.id === Rt),
    Vt = Bt >= 0 ? Bt : g(Math.ceil(yt / a), 0, Math.max(0, U.length - 1)),
    Ht = U[Vt]?.c.id,
    Ut = (0, n.useRef)(null),
    Wt = (e) => {
      let t = C.current;
      if (!t) return;
      let n = e * a;
      (n < t.scrollTop
        ? (t.scrollTop = n)
        : n + a > t.scrollTop + t.clientHeight &&
          (t.scrollTop = n + a - t.clientHeight),
        bt(t.scrollTop));
    },
    $ = (e) => {
      let t = U[g(e, 0, U.length - 1)];
      t &&
        (zt(t.c.id), Wt(U.indexOf(t)), (Ut.current = t.c.id), X && dt(t.c.id));
    };
  (0, n.useLayoutEffect)(() => {
    let e = Ut.current;
    if (!e) return;
    let t = Te.current.get(e);
    t && ((Ut.current = null), t.focus({ preventScroll: !0 }));
  });
  let Gt = (e) => {
      (zt(e), dt(Y === e ? null : e));
    },
    Kt = (e) => {
      dt(null);
      let t = U.findIndex((t) => t.c.id === e);
      t < 0 || (zt(e), Wt(t), (Ut.current = e));
    },
    qt = (0, n.useRef)(!1);
  (0, n.useEffect)(() => {
    qt.current &&
      X &&
      ((qt.current = !1),
      we.current?.querySelector(`[role='tab'][aria-selected='true']`)?.focus());
  });
  let Jt = (0, n.useRef)(null);
  Jt.current = {
    click: (e) => Gt(e),
    focus: (e) => zt(e),
    key: (e, t) => {
      if (e.target !== e.currentTarget) return;
      let n = U.findIndex((e) => e.c.id === t),
        r = Ee - 1,
        i = {
          ArrowDown: () => $(n + 1),
          ArrowUp: () => $(n - 1),
          PageDown: () => $(n + r),
          PageUp: () => $(n - r),
          Home: () => $(0),
          End: () => $(U.length - 1),
          Enter: () => {
            (!_t && Y !== t && (qt.current = !0), Gt(t));
          },
          " ": () => Gt(t),
          Escape: () => Y && dt(null),
        };
      i[e.key] && (e.preventDefault(), i[e.key]());
    },
    el: (e, t) => {
      t ? Te.current.set(e, t) : Te.current.delete(e);
    },
  };
  let Yt = U.slice(It, Lt);
  (Ht && Vt < It && Yt.unshift(U[Vt]), Ht && Vt >= Lt && Yt.push(U[Vt]));
  let Xt = performance.now() - kt.current,
    Zt = (e, t) => {
      if (!Dt.current || Xt < 50) return Math.min(360, t * 22);
      let n = Ot.current.get(e.c.id);
      return n !== void 0 && performance.now() - n < 900 ? 0 : void 0;
    },
    Qt = D.filter((e) => e.failed).length,
    $t = D.reduce((e, t) => e + t.tokens, 0),
    en = H.reduce((e, t) => e + t.tokens, 0),
    tn = H.length !== D.length,
    nn = T
      ? E
      : Math.max(0, ...D.map((e) => e.end)) -
        Math.min(0, ...D.map((e) => e.first)),
    rn = tn ? H.filter((e) => e.failed).length : Qt,
    an = [
      {
        id: `calls`,
        icon: (0, r.jsx)(he, {}),
        text: tn
          ? `${H.length.toLocaleString(`en-US`)}/${D.length.toLocaleString(`en-US`)}`
          : D.length.toLocaleString(`en-US`),
        unit: D.length === 1 ? `call` : `calls`,
      },
      {
        id: `failed`,
        icon: (0, r.jsx)(ge, {}),
        text: `${rn.toLocaleString(`en-US`)} failed`,
        bad: rn > 0,
      },
      {
        id: `tokens`,
        icon: (0, r.jsx)(_e, {}),
        text: _(tn ? en : $t),
        unit: `tokens`,
      },
      { id: `time`, icon: (0, r.jsx)(ve, {}), text: v(nn), live: T },
    ],
    on = (e) => {
      let t = e.c,
        n = k(t.agent),
        a = (t.retries ?? []).filter((e) => m(e.start) !== void 0),
        o = ae(t.request),
        s = ae(t.response),
        c = t.kind === `llm` ? `Streaming` : `Tool exec`,
        l = [
          { id: `queued`, label: `Queued`, ms: e.q, at: e.start },
          ...(t.kind === `llm`
            ? [
                {
                  id: `waiting`,
                  label: `Waiting (TTFT)`,
                  ms: e.w,
                  at: e.start + e.q,
                },
              ]
            : []),
          {
            id: t.kind === `llm` ? `streaming` : `exec`,
            label: c,
            ms: e.rest,
            at: e.start + e.q + e.w,
          },
        ],
        u = Math.max(1, e.dur),
        d =
          t.kind === `llm` && e.rest > 300 && h(t.tokensOut) > 0
            ? Math.round(h(t.tokensOut) / (e.rest / i))
            : void 0,
        f = [
          t.kind === `llm` ? `LLM call` : `Tool call`,
          n.name,
          t.code === void 0 ? void 0 : String(t.code),
          v(e.dur),
        ]
          .filter(Boolean)
          .join(` · `),
        g = (e) => {
          let t = p.findIndex((e) => e.id === Z),
            n =
              e.key === `ArrowRight`
                ? t + 1
                : e.key === `ArrowLeft`
                  ? t - 1
                  : e.key === `Home`
                    ? 0
                    : e.key === `End`
                      ? p.length - 1
                      : null;
          if (n === null) return;
          e.preventDefault();
          let r = p[(n + p.length) % p.length].id;
          (ft(r), we.current?.querySelector(`#${S}-tab-${r}`)?.focus());
        };
      return (0, r.jsxs)(`div`, {
        ref: we,
        className: `ui-tcn__panel`,
        role: `region`,
        "aria-label": `${b(t)} details`,
        "data-closing": X ? void 0 : ``,
        onKeyDown: (e) => {
          e.key === `Escape` && (e.stopPropagation(), Kt(t.id));
        },
        children: [
          (0, r.jsxs)(`div`, {
            className: `ui-tcn__panel-head`,
            children: [
              (0, r.jsx)(`span`, {
                className: `ui-tcn__icon ui-tcn__icon--lg`,
                children:
                  t.icon ??
                  (t.kind === `llm`
                    ? (0, r.jsx)(ye, {
                        id: t.agent,
                        color: n.color,
                        busy: e.running,
                      })
                    : (0, r.jsx)(`span`, {
                        className: `ui-tcn__swatch`,
                        "data-kind": t.kind,
                      })),
              }),
              (0, r.jsxs)(`span`, {
                className: `ui-tcn__panel-who`,
                children: [
                  (0, r.jsxs)(`span`, {
                    className: `ui-tcn__panel-name`,
                    dir: `auto`,
                    title: b(t),
                    children: [
                      b(t),
                      t.detail &&
                        (0, r.jsxs)(`span`, { children: [` `, t.detail] }),
                    ],
                  }),
                  (0, r.jsx)(`span`, {
                    className: `ui-tcn__panel-meta`,
                    children: f,
                  }),
                ],
              }),
              (0, r.jsx)(`span`, {
                className: `ui-tcn__pill`,
                "data-status": t.status,
                children: ee[t.status],
              }),
              (0, r.jsx)(`button`, {
                type: `button`,
                className: `ui-tcn__close`,
                "aria-label": `Close details`,
                onClick: () => Kt(t.id),
                children: (0, r.jsx)(de, {}),
              }),
            ],
          }),
          (0, r.jsx)(`div`, {
            className: `ui-tcn__tabs`,
            role: `tablist`,
            "aria-label": `Call details`,
            children: p.map((e) =>
              (0, r.jsxs)(
                `button`,
                {
                  id: `${S}-tab-${e.id}`,
                  type: `button`,
                  role: `tab`,
                  className: `ui-tcn__seg`,
                  "aria-selected": Z === e.id,
                  "aria-controls": `${S}-tabpanel`,
                  tabIndex: Z === e.id ? 0 : -1,
                  onClick: () => ft(e.id),
                  onKeyDown: g,
                  children: [
                    e.label,
                    e.id === `retries` &&
                      a.length > 0 &&
                      (0, r.jsx)(`span`, {
                        className: `ui-tcn__count`,
                        children: a.length,
                      }),
                  ],
                },
                e.id,
              ),
            ),
          }),
          (0, r.jsxs)(
            `div`,
            {
              className: `ui-tcn__panel-body`,
              id: `${S}-tabpanel`,
              role: `tabpanel`,
              "aria-labelledby": `${S}-tab-${Z}`,
              children: [
                Z === `request` &&
                  (o
                    ? (0, r.jsx)(xe, { text: o, label: `Request` })
                    : (0, r.jsx)(`p`, {
                        className: `ui-tcn__empty-note`,
                        children:
                          t.status === `queued`
                            ? `Not sent yet – the call is queued.`
                            : `No request body.`,
                      })),
                Z === `response` &&
                  (t.status === `failed`
                    ? (0, r.jsxs)(r.Fragment, {
                        children: [
                          t.error &&
                            (0, r.jsx)(`p`, {
                              className: `ui-tcn__error`,
                              dir: `auto`,
                              children: t.error,
                            }),
                          s
                            ? (0, r.jsx)(xe, {
                                text: s,
                                label: `Response`,
                                bad: !0,
                              })
                            : !t.error &&
                              (0, r.jsx)(`p`, {
                                className: `ui-tcn__empty-note`,
                                children: `The call failed without a response.`,
                              }),
                        ],
                      })
                    : s
                      ? (0, r.jsx)(xe, { text: s, label: `Response` })
                      : (0, r.jsx)(`p`, {
                          className: `ui-tcn__empty-note`,
                          children: e.running
                            ? `Waiting for the response…`
                            : `No response body.`,
                        })),
                Z === `timing` &&
                  (0, r.jsxs)(`div`, {
                    className: `ui-tcn__timing`,
                    children: [
                      (0, r.jsxs)(`span`, {
                        className: `ui-tcn__timing-start`,
                        children: [`Started at +`, v(e.start), ` into the run`],
                      }),
                      l.map((n) =>
                        (0, r.jsxs)(
                          `div`,
                          {
                            className: `ui-tcn__phase`,
                            "data-phase": n.id,
                            "data-kind": t.kind,
                            "data-status": t.status,
                            children: [
                              (0, r.jsx)(`span`, {
                                className: `ui-tcn__phase-label`,
                                children: n.label,
                              }),
                              (0, r.jsx)(`span`, {
                                className: `ui-tcn__phase-track`,
                                children: (0, r.jsx)(`span`, {
                                  className: `ui-tcn__phase-bar`,
                                  style: {
                                    "--a": (n.at - e.start) / u,
                                    "--b": n.ms / u,
                                  },
                                }),
                              }),
                              (0, r.jsx)(`span`, {
                                className: `ui-tcn__phase-ms`,
                                children: (0, r.jsx)(`span`, {
                                  className: `ui-tcn__amount`,
                                  "data-live":
                                    e.running &&
                                    n.ms === l[l.length - 1].ms &&
                                    n.id === l[l.length - 1].id
                                      ? ``
                                      : void 0,
                                  children: v(n.ms),
                                }),
                              }),
                            ],
                          },
                          n.id,
                        ),
                      ),
                      (0, r.jsxs)(`div`, {
                        className: `ui-tcn__phase ui-tcn__phase--total`,
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-tcn__phase-label`,
                            children: `Total`,
                          }),
                          (0, r.jsx)(`span`, {
                            className: `ui-tcn__phase-note`,
                            children:
                              t.kind === `llm` && e.tokens > 0
                                ? `${_(t.tokensIn)} in · ${_(t.tokensOut)} out${d ? ` · ${_(d)} tok/s` : ``}`
                                : t.kind === `tool` && m(t.bytes) !== void 0
                                  ? te(t.bytes)
                                  : ``,
                          }),
                          (0, r.jsx)(`span`, {
                            className: `ui-tcn__phase-ms`,
                            children: v(e.dur),
                          }),
                        ],
                      }),
                    ],
                  }),
                Z === `retries` &&
                  (a.length
                    ? (0, r.jsx)(`ol`, {
                        className: `ui-tcn__tries`,
                        children: [
                          ...a.map((e) => ({
                            start: e.start,
                            duration: h(e.duration),
                            code: e.code,
                            error: e.error,
                            last: !1,
                          })),
                          {
                            start: e.start,
                            duration: e.dur,
                            code: t.code,
                            error: t.status === `failed` ? t.error : void 0,
                            last: !0,
                          },
                        ].map((n, i, a) => {
                          let o = a[i + 1],
                            s = o ? o.start - (n.start + n.duration) : 0,
                            c = !n.last || t.status === `failed`;
                          return (0, r.jsxs)(
                            `li`,
                            {
                              children: [
                                (0, r.jsx)(`span`, {
                                  className: `ui-tcn__try-n`,
                                  children: i + 1,
                                }),
                                (0, r.jsxs)(`span`, {
                                  className: `ui-tcn__try-main`,
                                  children: [
                                    (0, r.jsxs)(`span`, {
                                      className: `ui-tcn__try-line`,
                                      children: [
                                        (0, r.jsx)(`span`, {
                                          className: `ui-tcn__badge`,
                                          "data-state": c
                                            ? n.last
                                              ? `failed`
                                              : `retried`
                                            : `ok`,
                                          children:
                                            n.code ??
                                            (c
                                              ? `Error`
                                              : n.last && e.running
                                                ? `…`
                                                : `OK`),
                                        }),
                                        (0, r.jsx)(`span`, {
                                          className: `ui-tcn__try-what`,
                                          dir: `auto`,
                                          children:
                                            n.error ??
                                            (n.last
                                              ? e.running
                                                ? `In flight`
                                                : t.status === `failed`
                                                  ? `Failed`
                                                  : `Went through`
                                              : `Failed`),
                                        }),
                                      ],
                                    }),
                                    (0, r.jsxs)(`span`, {
                                      className: `ui-tcn__try-when`,
                                      children: [
                                        `+`,
                                        v(n.start),
                                        ` · took `,
                                        v(n.duration),
                                        s > 0 ? ` · waited ${v(s)}` : ``,
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            },
                            i,
                          );
                        }),
                      })
                    : (0, r.jsx)(`p`, {
                        className: `ui-tcn__empty-note`,
                        children: `No retries – it went through on the first try.`,
                      })),
              ],
            },
            `${t.id}-${Z}`,
          ),
        ],
      });
    },
    sn = P.map((e) =>
      (0, r.jsx)(
        `span`,
        {
          className: `ui-tcn__tick`,
          style: { "--v": e },
          children: (0, r.jsx)(`span`, { children: y(e) }),
        },
        e,
      ),
    ),
    cn = (e, t, n) => {
      if (!e)
        return (0, r.jsx)(`span`, {
          className: `ui-tcn__th`,
          role: `columnheader`,
          "data-col": n,
          children: t,
        });
      let i = V.key === e;
      return (0, r.jsx)(`span`, {
        className: `ui-tcn__th`,
        role: `columnheader`,
        "data-col": n,
        "aria-sort": i ? (V.dir === 1 ? `ascending` : `descending`) : `none`,
        children: (0, r.jsxs)(`button`, {
          type: `button`,
          className: `ui-tcn__sort`,
          "data-on": i ? `` : void 0,
          "data-dir": V.dir === 1 ? `up` : `down`,
          onClick: () => He(e),
          children: [t, (0, r.jsx)(pe, {})],
        }),
      });
    };
  return (0, r.jsxs)(`div`, {
    ref: Se,
    className: [`ui-tcn`, me].filter(Boolean).join(` `),
    "data-live": T ? `` : void 0,
    "data-panel": X ? `` : void 0,
    style: { "--ui-tcn-at": E, "--ui-tcn-rows": Ee },
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-tool-calls-network`,
        precedence: `default`,
        children: Ce,
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-tcn__toolbar`,
        children: [
          (0, r.jsx)(`div`, {
            className: `ui-tcn__filters`,
            role: `radiogroup`,
            "aria-label": `Show`,
            onKeyDown: (e) => {
              let t = f.findIndex((e) => e.id === F),
                n =
                  e.key === `ArrowRight` || e.key === `ArrowDown`
                    ? t + 1
                    : e.key === `ArrowLeft` || e.key === `ArrowUp`
                      ? t - 1
                      : null;
              if (n === null) return;
              e.preventDefault();
              let r = f[(n + f.length) % f.length].id;
              (I(r),
                e.currentTarget.querySelector(`[data-id="${r}"]`)?.focus());
            },
            children: f.map((e) =>
              (0, r.jsxs)(
                `button`,
                {
                  type: `button`,
                  role: `radio`,
                  "data-id": e.id,
                  className: `ui-tcn__seg`,
                  "aria-checked": F === e.id,
                  tabIndex: F === e.id ? 0 : -1,
                  onClick: () => I(e.id),
                  children: [
                    e.label,
                    (0, r.jsx)(`span`, {
                      className: `ui-tcn__count`,
                      children: Be[e.id].toLocaleString(`en-US`),
                    }),
                  ],
                },
                e.id,
              ),
            ),
          }),
          (0, r.jsxs)(`label`, {
            className: `ui-tcn__search`,
            children: [
              (0, r.jsx)(ue, {}),
              (0, r.jsx)(`input`, {
                type: `search`,
                placeholder: `Filter calls`,
                value: L,
                onChange: (e) => R(e.target.value),
                "aria-label": `Filter calls by name or agent`,
                onKeyDown: (e) =>
                  e.key === `Escape` && L && (e.preventDefault(), R(``)),
              }),
              L &&
                (0, r.jsx)(`button`, {
                  type: `button`,
                  className: `ui-tcn__clear`,
                  "aria-label": `Clear filter`,
                  onClick: () => R(``),
                  children: (0, r.jsx)(de, { size: 12 }),
                }),
            ],
          }),
        ],
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-tcn__overview`,
        children: [
          (0, r.jsxs)(`div`, {
            ref: w,
            className: `ui-tcn__strip`,
            role: `group`,
            tabIndex: 0,
            "aria-label": z
              ? `Time range ${y(z[0])} to ${y(z[1])} – arrows move it, Shift arrows resize it, Escape clears it`
              : `Timeline – drag to pick a time range, or press an arrow key`,
            "data-brush": z ? `` : void 0,
            onPointerDown: at,
            onPointerMove: ot,
            onPointerUp: st,
            onPointerCancel: st,
            onKeyDown: ct,
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-tcn__bins`,
                "aria-hidden": `true`,
                children: [
                  sn,
                  Qe.map((e) =>
                    (0, r.jsx)(
                      `span`,
                      {
                        className: `ui-tcn__line`,
                        "data-kind": e.c.kind,
                        "data-status": e.failed
                          ? `failed`
                          : e.running
                            ? `running`
                            : void 0,
                        style: {
                          "--s": e.first,
                          "--w": e.end - e.first,
                          "--l": $e.get(e.c.id) ?? 0,
                          "--n": et,
                        },
                      },
                      e.c.id,
                    ),
                  ),
                  We && (0, r.jsx)(`span`, { className: `ui-tcn__window` }),
                  T && (0, r.jsx)(`span`, { className: `ui-tcn__now` }),
                ],
              }),
              z &&
                (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsx)(`span`, {
                      className: `ui-tcn__shade`,
                      "data-side": `a`,
                      style: { "--a": z[0], "--b": z[1] },
                      "aria-hidden": `true`,
                    }),
                    (0, r.jsx)(`span`, {
                      className: `ui-tcn__shade`,
                      "data-side": `b`,
                      style: { "--a": z[0], "--b": z[1] },
                      "aria-hidden": `true`,
                    }),
                    (0, r.jsxs)(`span`, {
                      className: `ui-tcn__brush`,
                      style: { "--a": z[0], "--b": z[1] },
                      "aria-hidden": `true`,
                      children: [
                        (0, r.jsx)(`span`, {
                          className: `ui-tcn__grip`,
                          "data-side": `a`,
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-tcn__grip`,
                          "data-side": `b`,
                        }),
                      ],
                    }),
                  ],
                }),
            ],
          }),
          z &&
            (0, r.jsxs)(`button`, {
              type: `button`,
              className: `ui-tcn__chip`,
              onClick: () => B(null),
              "aria-label": `Clear time range ${y(z[0])} to ${y(z[1])}`,
              children: [
                (0, r.jsxs)(`span`, { children: [y(z[0]), ` – `, y(z[1])] }),
                (0, r.jsxs)(`span`, {
                  className: `ui-tcn__chip-x`,
                  children: [`Clear`, (0, r.jsx)(de, { size: 11 })],
                }),
              ],
            }),
        ],
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-tcn__body`,
        children: [
          (0, r.jsxs)(`div`, {
            className: `ui-tcn__grid`,
            role: `treegrid`,
            "aria-label": ce,
            "aria-rowcount": Ft + 1,
            "aria-colcount": 6,
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-tcn__head`,
                role: `row`,
                "aria-rowindex": 1,
                children: [
                  (0, r.jsx)(`span`, {
                    className: `ui-tcn__th`,
                    role: `columnheader`,
                    "aria-label": `Status`,
                  }),
                  cn(`name`, `Name`),
                  cn(null, `Agent`, `agent`),
                  cn(`size`, `Size`, `size`),
                  cn(`time`, `Time`, `time`),
                  (0, r.jsx)(`span`, {
                    className: `ui-tcn__th ui-tcn__th--wf`,
                    role: `columnheader`,
                    "aria-sort":
                      V.key === `start`
                        ? V.dir === 1
                          ? `ascending`
                          : `descending`
                        : `none`,
                    children: (0, r.jsxs)(`button`, {
                      type: `button`,
                      className: `ui-tcn__sort`,
                      "data-on": V.key === `start` ? `` : void 0,
                      "data-dir": V.dir === 1 ? `up` : `down`,
                      onClick: () => He(`start`),
                      "aria-describedby": `${S}-legend`,
                      children: [`Waterfall`, (0, r.jsx)(pe, {})],
                    }),
                  }),
                ],
              }),
              (0, r.jsxs)(`div`, {
                ref: C,
                className: `ui-tcn__scroll`,
                role: `rowgroup`,
                onScroll: Tt,
                children: [
                  (0, r.jsx)(`div`, {
                    className: `ui-tcn__rows`,
                    style: { height: Ft * a },
                    children: Yt.map((e) => {
                      let t = U.indexOf(e);
                      return (0, r.jsx)(
                        be,
                        {
                          it: e,
                          index: t,
                          who: k(e.c.agent),
                          open: Y === e.c.id,
                          focusable: Ht === e.c.id,
                          enter: Zt(e, t - It),
                          on: Jt,
                        },
                        e.c.id,
                      );
                    }),
                  }),
                  Ft === 0 &&
                    (0, r.jsx)(`div`, {
                      className: `ui-tcn__empty`,
                      children:
                        D.length === 0
                          ? (0, r.jsxs)(r.Fragment, {
                              children: [
                                (0, r.jsx)(`b`, { children: `No calls yet` }),
                                (0, r.jsx)(`span`, {
                                  children: `Calls show up here as the agents make them.`,
                                }),
                              ],
                            })
                          : (0, r.jsxs)(r.Fragment, {
                              children: [
                                (0, r.jsx)(`b`, { children: `No calls match` }),
                                (0, r.jsx)(`button`, {
                                  type: `button`,
                                  className: `ui-tcn__button`,
                                  onClick: () => {
                                    (I(`all`), R(``), B(null));
                                  },
                                  children: `Clear filters`,
                                }),
                              ],
                            }),
                    }),
                ],
              }),
            ],
          }),
          (0, r.jsxs)(`span`, {
            className: `ui-tcn__legend`,
            id: `${S}-legend`,
            role: `tooltip`,
            children: [
              (0, r.jsx)(`span`, {
                "data-phase": `queued`,
                children: `Queued`,
              }),
              (0, r.jsx)(`span`, {
                "data-phase": `waiting`,
                children: `Waiting / TTFT`,
              }),
              (0, r.jsx)(`span`, {
                "data-phase": `streaming`,
                children: `Streaming`,
              }),
              (0, r.jsx)(`span`, {
                "data-phase": `exec`,
                children: `Tool exec`,
              }),
              (0, r.jsx)(`span`, { "data-phase": `error`, children: `Failed` }),
            ],
          }),
          St.length > 0 &&
            !X &&
            (0, r.jsxs)(`button`, {
              type: `button`,
              className: `ui-tcn__new`,
              onClick: () => Et(!0),
              children: [
                (0, r.jsx)(fe, {}),
                St.length.toLocaleString(`en-US`),
                ` new`,
              ],
            }),
          gt && on(gt),
        ],
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-tcn__foot`,
        children: [
          (0, r.jsx)(`span`, {
            className: `ui-tcn__summary`,
            "aria-live": `polite`,
            children: an.map((e) =>
              (0, r.jsxs)(
                `span`,
                {
                  className: `ui-tcn__stat`,
                  "data-bad": e.bad ? `` : void 0,
                  children: [
                    e.icon,
                    (0, r.jsxs)(`span`, {
                      className: e.live ? `ui-tcn__amount` : void 0,
                      "data-live": e.live ? `` : void 0,
                      children: [
                        e.text,
                        e.unit &&
                          (0, r.jsxs)(`span`, {
                            className: `ui-tcn__unit`,
                            children: [` `, e.unit],
                          }),
                      ],
                    }),
                  ],
                },
                e.id,
              ),
            ),
          }),
          T &&
            (0, r.jsxs)(`span`, {
              className: `ui-tcn__pill ui-tcn__live`,
              "data-status": `running`,
              title: `Live`,
              children: [
                (0, r.jsx)(`span`, {
                  className: `ui-tcn__pulse`,
                  "aria-hidden": `true`,
                }),
                (0, r.jsx)(`span`, {
                  className: `ui-tcn__live-label`,
                  children: `Live`,
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
var Ce = `/* CSS extracted to .css */`,
  C = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 1200 1200`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        fill: `#D97757`,
        d: `M 233.959793 800.214905 L 468.644287 668.536987 L 472.590637 657.100647 L 468.644287 650.738403 L 457.208069 650.738403 L 417.986633 648.322144 L 283.892639 644.69812 L 167.597321 639.865845 L 54.926208 633.825623 L 26.577238 627.785339 L 3.3e-05 592.751709 L 2.73832 575.27533 L 26.577238 559.248352 L 60.724873 562.228149 L 136.187973 567.382629 L 249.422867 575.194763 L 331.570496 580.026978 L 453.261841 592.671082 L 472.590637 592.671082 L 475.328857 584.859009 L 468.724915 580.026978 L 463.570557 575.194763 L 346.389313 495.785217 L 219.543671 411.865906 L 153.100723 363.543762 L 117.181267 339.060425 L 99.060455 316.107361 L 91.248367 266.01355 L 123.865784 230.093994 L 167.677887 233.073853 L 178.872513 236.053772 L 223.248367 270.201477 L 318.040283 343.570496 L 441.825592 434.738342 L 459.946411 449.798706 L 467.194672 444.64447 L 468.080597 441.020203 L 459.946411 427.409485 L 392.617493 305.718323 L 320.778564 181.932983 L 288.80542 130.630859 L 280.348999 99.865845 C 277.369171 87.221436 275.194641 76.590698 275.194641 63.624268 L 312.322174 13.20813 L 332.8591 6.604126 L 382.389313 13.20813 L 403.248352 31.328979 L 434.013519 101.71814 L 483.865753 212.537048 L 561.181274 363.221497 L 583.812134 407.919434 L 595.892639 449.315491 L 600.40271 461.959839 L 608.214783 461.959839 L 608.214783 454.711609 L 614.577271 369.825623 L 626.335632 265.61084 L 637.771851 131.516846 L 641.718201 93.745117 L 660.402832 48.483276 L 697.530334 24.000122 L 726.52356 37.852417 L 750.362549 72 L 747.060486 94.067139 L 732.886047 186.201416 L 705.100708 330.52356 L 686.979919 427.167847 L 697.530334 427.167847 L 709.61084 415.087341 L 758.496704 350.174561 L 840.644348 247.490051 L 876.885925 206.738342 L 919.167847 161.71814 L 946.308838 140.29541 L 997.61084 140.29541 L 1035.38269 196.429626 L 1018.469849 254.416199 L 965.637634 321.422852 L 921.825562 378.201538 L 859.006714 462.765259 L 819.785278 530.41626 L 823.409424 535.812073 L 832.75177 534.92627 L 974.657776 504.724915 L 1051.328979 490.872559 L 1142.818848 475.167786 L 1184.214844 494.496582 L 1188.724854 514.147644 L 1172.456421 554.335693 L 1074.604126 578.496765 L 959.838989 601.449829 L 788.939636 641.879272 L 786.845764 643.409485 L 789.261841 646.389343 L 866.255127 653.637634 L 899.194702 655.409424 L 979.812134 655.409424 L 1129.932861 666.604187 L 1169.154419 692.537109 L 1192.671265 724.268677 L 1188.724854 748.429688 L 1128.322144 779.194641 L 1046.818848 759.865845 L 856.590759 714.604126 L 791.355774 698.335754 L 782.335693 698.335754 L 782.335693 703.731567 L 836.69812 756.885986 L 936.322205 846.845581 L 1061.073975 962.81897 L 1067.436279 991.490112 L 1051.409424 1014.120911 L 1034.496704 1011.704712 L 924.885986 929.234924 L 882.604126 892.107544 L 786.845764 811.48999 L 780.483276 811.48999 L 780.483276 819.946289 L 802.550415 852.241699 L 919.087341 1027.409424 L 925.127625 1081.127686 L 916.671204 1098.604126 L 886.469849 1109.154419 L 853.288696 1103.114136 L 785.073914 1007.355835 L 714.684631 899.516785 L 657.906067 802.872498 L 650.979858 806.81897 L 617.476624 1167.704834 L 601.771851 1186.147705 L 565.530212 1200 L 535.328857 1177.046997 L 519.302124 1139.919556 L 535.328857 1066.550537 L 554.657776 970.792053 L 570.362488 894.68457 L 584.536926 800.134277 L 592.993347 768.724976 L 592.429626 766.630859 L 585.503479 767.516968 L 514.22821 865.369263 L 405.825531 1011.865906 L 320.053711 1103.677979 L 299.516815 1111.812256 L 263.919525 1093.369263 L 267.221497 1060.429688 L 287.114136 1031.114136 L 405.825531 880.107361 L 477.422913 786.52356 L 523.651062 732.483276 L 523.328918 724.671265 L 520.590698 724.671265 L 205.288605 929.395935 L 149.154434 936.644409 L 124.993355 914.01355 L 127.973183 876.885986 L 139.409409 864.80542 L 234.201385 799.570435 L 233.879227 799.8927 Z`,
      }),
    }),
  w = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      style: { color: `var(--ui-tcn-ink, #000)` },
      children: (0, r.jsx)(`path`, {
        d: `M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z`,
      }),
    }),
  we = () => {
    let e = `gm` + (0, n.useId)().replace(/[^a-zA-Z0-9_-]/g, ``);
    return (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`defs`, {
          children: (0, r.jsxs)(`linearGradient`, {
            id: e,
            x1: `0`,
            y1: `24`,
            x2: `24`,
            y2: `0`,
            gradientUnits: `userSpaceOnUse`,
            children: [
              (0, r.jsx)(`stop`, { stopColor: `#1C7DFF` }),
              (0, r.jsx)(`stop`, { offset: `0.52`, stopColor: `#1C69FF` }),
              (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#B04DFF` }),
            ],
          }),
        }),
        (0, r.jsx)(`path`, {
          fill: `url(#${e})`,
          d: `M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81`,
        }),
      ],
    });
  },
  Te = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      style: { color: `var(--ui-tcn-ink, #181717)` },
      children: (0, r.jsx)(`path`, {
        d: `M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12`,
      }),
    }),
  Ee = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      style: { color: `var(--ui-tcn-ink, #000)` },
      children: (0, r.jsx)(`path`, {
        d: `M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z`,
      }),
    }),
  De = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 49.883 49.877`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M18.3549 10.4784C15.4713 10.4784 13.1157 8.12279 13.1157 5.2392C13.1157 2.35561 15.4713 0 18.3549 0C21.2385 0 23.5941 2.35561 23.5941 5.2392V10.4784H18.3549Z`,
          fill: `#36C5F0`,
        }),
        (0, r.jsx)(`path`, {
          d: `M18.3575 13.12C21.2411 13.12 23.5967 15.4756 23.5967 18.3592C23.5967 21.2428 21.2411 23.5984 18.3575 23.5984H5.2392C2.35561 23.5984 0 21.2428 0 18.3592C0 15.4756 2.35561 13.12 5.2392 13.12H18.3575Z`,
          fill: `#36C5F0`,
        }),
        (0, r.jsxs)(`g`, {
          transform: `translate(26.28 0)`,
          children: [
            (0, r.jsx)(`path`, {
              d: `M13.1244 18.3592C13.1244 15.4756 15.48 13.12 18.3636 13.12C21.2472 13.12 23.6028 15.4756 23.6028 18.3592C23.6028 21.2428 21.2472 23.5984 18.3636 23.5984H13.1244V18.3592Z`,
              fill: `#2EB67D`,
            }),
            (0, r.jsx)(`path`, {
              d: `M10.4785 18.3575C10.4785 21.2411 8.12286 23.5967 5.23927 23.5967C2.35568 23.5967 7.4362e-05 21.2411 7.4362e-05 18.3575V5.2392C7.4362e-05 2.35561 2.35568 0 5.23927 0C8.12286 0 10.4785 2.35561 10.4785 5.2392V18.3575Z`,
              fill: `#2EB67D`,
            }),
          ],
        }),
        (0, r.jsxs)(`g`, {
          transform: `translate(0 26.28)`,
          children: [
            (0, r.jsx)(`path`, {
              d: `M10.4784 5.2392C10.4784 8.12279 8.12279 10.4784 5.2392 10.4784C2.35561 10.4784 0 8.12279 0 5.2392C0 2.35561 2.35561 0 5.2392 0H10.4784V5.2392Z`,
              fill: `#E01E5A`,
            }),
            (0, r.jsx)(`path`, {
              d: `M13.1157 5.2392C13.1157 2.35561 15.4713 0 18.3549 0C21.2385 0 23.5941 2.35561 23.5941 5.2392V18.3575C23.5941 21.2411 21.2385 23.5967 18.3549 23.5967C15.4713 23.5967 13.1157 21.2411 13.1157 18.3575V5.2392Z`,
              fill: `#E01E5A`,
            }),
          ],
        }),
        (0, r.jsxs)(`g`, {
          transform: `translate(26.28 26.28)`,
          children: [
            (0, r.jsx)(`path`, {
              d: `M5.23927 13.1157C8.12286 13.1157 10.4785 15.4713 10.4785 18.3549C10.4785 21.2385 8.12286 23.5941 5.23927 23.5941C2.35568 23.5941 7.4362e-05 21.2385 7.4362e-05 18.3549V13.1157H5.23927Z`,
              fill: `#ECB22E`,
            }),
            (0, r.jsx)(`path`, {
              d: `M5.23927 10.4784C2.35568 10.4784 7.4362e-05 8.12279 7.4362e-05 5.2392C7.4362e-05 2.35561 2.35568 0 5.23927 0H18.3576C21.2412 0 23.5968 2.35561 23.5968 5.2392C23.5968 8.12279 21.2412 10.4784 18.3576 10.4784H5.23927Z`,
              fill: `#ECB22E`,
            }),
          ],
        }),
      ],
    }),
  T = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `#5E6AD2`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z`,
      }),
    }),
  Oe = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`circle`, {
          cx: `12`,
          cy: `12`,
          r: `9`,
          stroke: `#0a84ff`,
          strokeWidth: `1.8`,
        }),
        (0, r.jsx)(`path`, {
          d: `M3.5 12h17M12 3c-2.4 2.6-3.5 5.6-3.5 9s1.1 6.4 3.5 9c2.4-2.6 3.5-5.6 3.5-9S14.4 5.6 12 3Z`,
          stroke: `#0a84ff`,
          strokeWidth: `1.8`,
          strokeLinejoin: `round`,
        }),
      ],
    }),
  ke = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`rect`, {
          x: `2.5`,
          y: `4`,
          width: `19`,
          height: `16`,
          rx: `3.5`,
          fill: `#3a3a3c`,
        }),
        (0, r.jsx)(`path`, {
          d: `M7 9.5l3 2.5-3 2.5M12.5 15h4.5`,
          stroke: `#ffffff`,
          strokeWidth: `1.8`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
      ],
    }),
  Ae = [
    { id: `planner`, name: `Planner` },
    { id: `researcher`, name: `Researcher` },
    { id: `coder`, name: `Coder` },
    { id: `tests`, name: `Test Runner` },
    { id: `writer`, name: `Writer` },
  ],
  E = {
    planner: `You are the Planner. Break the release into tasks, hand them out and decide when it ships.`,
    researcher: `You are the Researcher. Find the cause, cite the code and the docs, keep it short.`,
    coder: `You are the Coder. Make the smallest change that fixes it, with tests.`,
    tests: `You are the Test Runner. Run the suite, read the failures, report what broke and why.`,
    writer: `You are the Writer. Plain words, one idea per sentence, no marketing.`,
  },
  D = {
    planner: { model: `claude-opus-5.5`, icon: (0, r.jsx)(C, {}) },
    researcher: { model: `gemini-3-pro`, icon: (0, r.jsx)(we, {}) },
    coder: { model: `gpt-5.5-codex`, icon: (0, r.jsx)(w, {}) },
    tests: { model: `gpt-5.5-mini`, icon: (0, r.jsx)(w, {}) },
    writer: { model: `claude-sonnet-5.5`, icon: (0, r.jsx)(C, {}) },
  },
  je = {
    github: (0, r.jsx)(Te, {}),
    notion: (0, r.jsx)(Ee, {}),
    slack: (0, r.jsx)(De, {}),
    linear: (0, r.jsx)(T, {}),
    shell: (0, r.jsx)(ke, {}),
    browser: (0, r.jsx)(Oe, {}),
  },
  O = 1e3,
  k = (e, t, n, r, i, a, o, s = {}) => {
    let c = D[t],
      { ttft: l, q: u, response: d, ...f } = s;
    return {
      id: e,
      agent: t,
      kind: `llm`,
      name: c.model,
      detail: n,
      icon: c.icon,
      status: `done`,
      start: r * O,
      end: (r + i) * O,
      phases: { queued: (u ?? 0.08) * O, waiting: (l ?? 0.9) * O },
      tokensIn: a,
      tokensOut: o,
      code: 200,
      request: {
        model: c.model,
        max_tokens: 4096,
        temperature: 0.2,
        messages: [
          { role: `system`, content: E[t] },
          {
            role: `user`,
            content: `${n[0].toUpperCase()}${n.slice(1)} – Ship v2.4: invoice totals are off by 1¢ when a line has three decimals.`,
          },
        ],
        tools: [`github.search_code`, `notion.fetch_page`, `shell.run`],
      },
      response: {
        id: `msg_${e}7f3a`,
        stop_reason: `end_turn`,
        content: d ?? `Done – ${n}.`,
        usage: { input_tokens: a, output_tokens: o },
      },
      ...f,
    };
  },
  A = (e, t, n, r, i, a, o, s, c, { q: l, ttft: u, ...d } = {}) => ({
    id: e,
    agent: t,
    kind: `tool`,
    name: n,
    detail: r,
    icon: je[n.split(`.`)[0]],
    status: `done`,
    start: i * O,
    end: (i + a) * O,
    phases: { queued: (l ?? 0.05) * O },
    bytes: o,
    code: 200,
    request: s,
    response: c,
    ...d,
  }),
  j = (e, t, n) => ({
    request: { q: e, repo: `acme/billing`, per_page: 30 },
    response: {
      total_count: t,
      items: n.map((e) => ({
        path: e.split(`:`)[0],
        line: Number(e.split(`:`)[1]),
      })),
    },
  }),
  M = (e, t, n = 0) => [
    { cmd: e, cwd: `~/acme/billing`, timeout_ms: 12e4 },
    { exit_code: n, stdout: t },
  ],
  Me = j(`round( path:billing/`, 14, [
    `billing/totals.ts:42`,
    `billing/totals.ts:88`,
    `billing/tax.ts:17`,
  ]),
  Ne = j(`toFixed( path:billing/`, 6, [
    `billing/format.ts:12`,
    `billing/totals.ts:91`,
  ]),
  Pe = j(`taxRate path:billing/`, 22, [
    `billing/tax.ts:8`,
    `billing/tax.ts:31`,
    `billing/invoice.ts:140`,
  ]),
  N = j(`lineTotal(`, 9, [
    `billing/invoice.ts:64`,
    `billing/credit-note.ts:22`,
  ]),
  P = j(`is:merged merged:>2026-11-18`, 7, [`#471`, `#474`, `#478`]),
  F = j(`tax path:billing/**/*.test.ts`, 4, [
    `billing/tax.test.ts:1`,
    `billing/invoice.test.ts:12`,
  ]),
  I = [
    k(`p1`, `planner`, `plan the release`, 0, 7.4, 4210, 1850, {
      ttft: 1.4,
      q: 0.12,
      response: `Five tasks: find the cause, fix it, test it, write the changelog and the help article, ship behind a review.`,
    }),
    A(
      `n1`,
      `planner`,
      `notion.fetch_page`,
      `Release checklist`,
      7.6,
      1.1,
      24800,
      { page_id: `c41f…9e2`, format: `markdown` },
      { title: `Release checklist`, last_edited: `2026-11-21`, blocks: 38 },
    ),
    k(`p2`, `planner`, `split into tasks`, 8.9, 5.2, 6120, 1240),
    k(`r1`, `researcher`, `find the rounding bug`, 14.3, 4.6, 3820, 620, {
      q: 0.4,
      ttft: 1.1,
    }),
    A(
      `r2`,
      `researcher`,
      `github.search_code`,
      `round( in billing/`,
      19.1,
      1.3,
      18400,
      Me.request,
      Me.response,
    ),
    A(
      `r3`,
      `researcher`,
      `github.search_code`,
      `toFixed( in billing/`,
      19.2,
      1.1,
      9600,
      Ne.request,
      Ne.response,
    ),
    A(
      `r4`,
      `researcher`,
      `github.search_code`,
      `taxRate in billing/`,
      19.3,
      1.6,
      31200,
      Pe.request,
      Pe.response,
    ),
    A(
      `r5`,
      `researcher`,
      `notion.fetch_page`,
      `Billing rules`,
      21,
      1.8,
      142e3,
      { page_id: `a9d2…41c`, format: `markdown` },
      {
        title: `Billing rules`,
        content: `Taxes are added per line, then rounded. Discounts are applied before tax.`,
      },
    ),
    A(
      `r6`,
      `researcher`,
      `browser.open`,
      `stripe.com/docs/currencies`,
      21.2,
      3.4,
      486e3,
      { url: `https://stripe.com/docs/currencies`, wait_until: `networkidle` },
      {
        status: 200,
        title: `Supported currencies`,
        text: `Amounts are integers in the smallest currency unit…`,
      },
    ),
    k(`r7`, `researcher`, `summarize the findings`, 25, 6.1, 12400, 1480, {
      ttft: 1.3,
      response: `Totals round per line in billing/totals.ts:42, then again per invoice – a line with three decimals loses a cent.`,
    }),
    k(`c1`, `coder`, `read billing/totals.ts`, 31.6, 5.4, 9080, 940, {
      q: 0.3,
      ttft: 0.8,
    }),
    A(
      `c2`,
      `coder`,
      `shell.run`,
      `git checkout -b fix/rounding`,
      37.2,
      0.6,
      312,
      ...M(
        `git checkout -b fix/invoice-rounding`,
        `Switched to a new branch 'fix/invoice-rounding'`,
      ),
    ),
    A(
      `c3`,
      `coder`,
      `github.search_code`,
      `callers of lineTotal`,
      37.9,
      1.2,
      12100,
      N.request,
      N.response,
    ),
    k(`c4`, `coder`, `write the fix`, 39.4, 11.8, 12200, 4120, {
      ttft: 1,
      response: `Round once per invoice, after tax, half to even. Lines keep full precision. 5 files, +128 −41.`,
    }),
    A(
      `c5`,
      `coder`,
      `shell.run`,
      `apply patch – 5 files`,
      51.4,
      0.9,
      1840,
      ...M(
        `git apply fix.patch`,
        `5 files changed, 128 insertions(+), 41 deletions(-)`,
      ),
    ),
    A(
      `t1`,
      `tests`,
      `shell.run`,
      `npm test -- billing`,
      52.6,
      9.8,
      64200,
      ...M(
        `npm test -- billing`,
        `FAIL billing/tax.test.ts
  ✕ rounds half to even (12 ms)
  ✕ keeps the line precision (4 ms)

Tests: 2 failed, 310 passed, 312 total`,
        1,
      ),
      {
        status: `failed`,
        code: `exit 1`,
        error: `2 of 312 tests failed – billing/tax.test.ts: rounds half to even, keeps the line precision.`,
      },
    ),
    k(`t2`, `tests`, `read the failures`, 62.6, 3.1, 7800, 410, {
      ttft: 0.5,
      response: `tax.test.ts expects 48.00 – the fix rounds half up, the spec says half to even.`,
    }),
    k(`c6`, `coder`, `fix half-to-even`, 66, 6.4, 9100, 1650, { ttft: 0.9 }),
    A(
      `c7`,
      `coder`,
      `shell.run`,
      `apply patch – 1 file`,
      72.6,
      0.5,
      420,
      ...M(
        `git apply fix-2.patch`,
        `1 file changed, 6 insertions(+), 3 deletions(-)`,
      ),
    ),
    A(
      `t3`,
      `tests`,
      `shell.run`,
      `npm test -- billing`,
      73.4,
      8.9,
      61800,
      ...M(
        `npm test -- billing`,
        `PASS billing/totals.test.ts (88)
PASS billing/tax.test.ts (64)
PASS billing/invoice.test.ts (160)

Tests: 312 passed, 312 total`,
      ),
    ),
    A(
      `t4`,
      `tests`,
      `browser.open`,
      `staging.acme.dev/invoices`,
      82.6,
      1.4,
      1180,
      {
        url: `https://staging.acme.dev/invoices/INV-2041`,
        wait_until: `networkidle`,
        screenshot: !0,
      },
      {
        status: 401,
        error: `unauthorized`,
        message: `The session expired at 10:41. Sign in again.`,
      },
      {
        status: `failed`,
        code: 401,
        error: `401 Unauthorized – the staging session expired, so the invoice screenshot wasn't taken.`,
      },
    ),
    k(`t5`, `tests`, `skip the visual check`, 84.2, 2.2, 3200, 180, {
      ttft: 0.4,
    }),
    A(
      `c8`,
      `coder`,
      `github.create_pull_request`,
      `#482 Round once per invoice`,
      86.6,
      2.6,
      24100,
      {
        head: `fix/invoice-rounding`,
        base: `main`,
        title: `Round once per invoice`,
        draft: !1,
      },
      {
        number: 482,
        url: `https://github.com/acme/billing/pull/482`,
        files_changed: 6,
        additions: 134,
        deletions: 44,
      },
      { code: 201 },
    ),
    k(`w1`, `writer`, `draft the changelog`, 89.4, 7.6, 7400, 1320, {
      ttft: 1.2,
      retries: [
        {
          start: 87 * O,
          duration: 320,
          code: 429,
          error: `Too Many Requests – retry after 2s`,
        },
      ],
      response: `Invoice totals now round once, after tax – no more cent-off totals on lines with three decimals.`,
    }),
    A(
      `w2`,
      `writer`,
      `notion.fetch_page`,
      `Changelog template`,
      89.5,
      0.9,
      8200,
      { page_id: `77be…0aa`, format: `markdown` },
      { title: `Changelog template`, blocks: 9 },
    ),
    A(
      `w3`,
      `writer`,
      `github.search_code`,
      `merged since v2.3`,
      89.6,
      1.4,
      14600,
      P.request,
      P.response,
    ),
    k(`p3`, `planner`, `review PR #482`, 89.8, 9.6, 16800, 1960, {
      ttft: 2.1,
      response: `Approve with one nit: name the rounding mode in the function, not in a comment.`,
    }),
    k(`r8`, `researcher`, `check the edge cases`, 92, 5.8, 8800, 960),
    k(`w4`, `writer`, `write the help article`, 97.4, 10.2, 9200, 2840, {
      ttft: 0.9,
    }),
    A(
      `r9`,
      `researcher`,
      `browser.open`,
      `en.wikipedia.org/wiki/Rounding`,
      98,
      2.1,
      312e3,
      { url: `https://en.wikipedia.org/wiki/Rounding#Rounding_half_to_even` },
      { status: 200, title: `Rounding – Wikipedia` },
    ),
    A(
      `p4`,
      `planner`,
      `github.search_code`,
      `tests touching tax`,
      99.6,
      1,
      7900,
      F.request,
      F.response,
    ),
    A(
      `p5`,
      `planner`,
      `linear.create_issue`,
      `BIL-519 Backfill rounded totals`,
      101,
      0.9,
      2100,
      { team: `BIL`, title: `Backfill rounded totals`, priority: 2 },
      { id: `BIL-519`, url: `https://linear.app/acme/issue/BIL-519` },
      { code: 201 },
    ),
    A(
      `p6`,
      `planner`,
      `linear.create_issue`,
      `BIL-520 Staging login for bots`,
      101.2,
      0.8,
      2040,
      { team: `BIL`, title: `Staging login for bots`, priority: 3 },
      { id: `BIL-520`, url: `https://linear.app/acme/issue/BIL-520` },
      { code: 201 },
    ),
    k(`c9`, `coder`, `address the review`, 101.6, 7.2, 10200, 1180),
    A(
      `w5`,
      `writer`,
      `notion.fetch_page`,
      `Help center – Invoices`,
      107.8,
      1.3,
      56e3,
      { page_id: `e012…7c4`, format: `markdown` },
      { title: `Help center – Invoices`, blocks: 64 },
    ),
    A(
      `c10`,
      `coder`,
      `shell.run`,
      `git push`,
      109,
      1.6,
      640,
      ...M(
        `git push origin fix/invoice-rounding`,
        `To github.com:acme/billing.git
   3f2a1c0..9b41e7d  fix/invoice-rounding`,
      ),
    ),
    k(`w6`, `writer`, `tighten the copy`, 109.4, 4.8, 5600, 820),
    A(
      `t6`,
      `tests`,
      `shell.run`,
      `npm test -- billing`,
      110.8,
      8.4,
      62400,
      ...M(`npm test -- billing`, `Tests: 312 passed, 312 total`),
    ),
    A(
      `w7`,
      `writer`,
      `slack.post_message`,
      `#releases – draft`,
      114.4,
      0.7,
      1200,
      {
        channel: `#releases`,
        text: `Draft changelog for v2.4 – have a look before 3pm.`,
      },
      { ok: !0, ts: `1764062210.4` },
    ),
    k(`p7`, `planner`, `go / no-go`, 119.4, 6.2, 11600, 940, {
      ttft: 1.6,
      response: `Go. Tests pass, the review is addressed, the changelog is ready.`,
    }),
    A(
      `c11`,
      `coder`,
      `shell.run`,
      `npm run build`,
      119.6,
      7.8,
      9400,
      ...M(`npm run build`, `✓ built in 7.6s`),
    ),
    k(`r10`, `researcher`, `final check`, 120, 4.4, 6400, 380),
    A(
      `p8`,
      `planner`,
      `slack.post_message`,
      `#releases – Ship v2.4`,
      125.8,
      0.8,
      1400,
      {
        channel: `#releases`,
        text: `v2.4 is out – invoice totals round once, after tax.`,
      },
      { ok: !0, ts: `1764062290.1` },
    ),
    A(
      `p9`,
      `planner`,
      `linear.create_issue`,
      `BIL-521 Watch rounding`,
      126,
      0.7,
      2080,
      {
        team: `BIL`,
        title: `Watch rounding complaints for a week`,
        priority: 3,
      },
      { id: `BIL-521` },
      { code: 201 },
    ),
    k(`w9`, `writer`, `summary for the team`, 126, 5.6, 4800, 760),
    A(
      `w8`,
      `writer`,
      `slack.post_message`,
      `#support – heads-up`,
      126.4,
      0.9,
      1300,
      {
        channel: `#support`,
        text: `Heads-up: totals on old invoices may change by 1¢ after the backfill.`,
      },
      { ok: !0, ts: `1764062301.8` },
    ),
    A(
      `t7`,
      `tests`,
      `shell.run`,
      `smoke test`,
      127.2,
      4.1,
      12600,
      ...M(`npm run smoke`, `✓ 18 checks`),
    ),
    k(`p10`, `planner`, `wrap up`, 128.4, 5.6, 9400, 620, { ttft: 0.8 }),
  ],
  L = Math.max(...I.map((e) => e.end ?? 0)),
  R = (e) =>
    I.filter(
      (t) => t.start <= e || (t.retries?.[0] && t.retries[0].start <= e),
    ).map((t) => {
      if (e >= (t.end ?? 0)) return t;
      let n = t.phases?.queued ?? 0,
        r = t.retries?.[0];
      if (r && e < r.start + r.duration)
        return {
          ...t,
          status: `running`,
          start: r.start,
          end: void 0,
          retries: void 0,
          phases: { queued: 0 },
          response: void 0,
          tokensOut: void 0,
          code: void 0,
        };
      if (e < t.start)
        return {
          ...t,
          status: `queued`,
          end: void 0,
          response: void 0,
          tokensOut: void 0,
          code: void 0,
        };
      if (e < t.start + n)
        return {
          ...t,
          status: `queued`,
          end: void 0,
          response: void 0,
          tokensIn: void 0,
          tokensOut: void 0,
          bytes: void 0,
        };
      let i = t.phases?.waiting ?? 0;
      if (t.kind === `llm`) {
        let r = e >= t.start + n + i,
          a = r
            ? Math.min(
                1,
                (e - t.start - n - i) /
                  Math.max(1, (t.end ?? e) - t.start - n - i),
              )
            : 0;
        return {
          ...t,
          status: `running`,
          end: void 0,
          phases: r ? { queued: n, waiting: i } : { queued: n },
          tokensOut: r ? Math.round((t.tokensOut ?? 0) * a) : void 0,
          response: void 0,
          code: void 0,
        };
      }
      return {
        ...t,
        status: `running`,
        end: void 0,
        response: void 0,
        bytes: void 0,
        code: void 0,
      };
    }),
  z = new Map(),
  B = (e) =>
    e.map((e) => (e.end === void 0 || z.get(e.id) === e || z.set(e.id, e), e)),
  V = 58 * O,
  Fe = 1.5;
function Ie() {
  let [e, t] = (0, n.useState)(V);
  return (
    (0, n.useEffect)(() => {
      let e = performance.now(),
        n = window.setInterval(() => {
          let r = Math.min(L, V + (performance.now() - e) * Fe);
          (t(r), r >= L && window.clearInterval(n));
        }, 100);
      return () => window.clearInterval(n);
    }, []),
    (0, r.jsx)(`div`, {
      className: `tcn-demo`,
      children: (0, r.jsx)(Se, {
        title: `Ship v2.4 – tool calls`,
        calls: B(R(e)),
        agents: Ae,
        now: e,
        live: e < L,
      }),
    })
  );
}
export { Ie as default };

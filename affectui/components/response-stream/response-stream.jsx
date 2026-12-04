import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t(),
  i = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  a = (e) => {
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
function o({ id: e, color: t, busy: n }) {
  return (0, r.jsx)(`span`, {
    className: `ui-rstr__mark`,
    "data-busy": n || void 0,
    style: t ? { "--ui-rstr-mark": t } : void 0,
    "aria-hidden": `true`,
    children: a(e).map((e, t) =>
      (0, r.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${i[t]}ms` } },
        t,
      ),
    ),
  });
}
var s = ({ d: e, size: t = 16 }) =>
    (0, r.jsx)(`svg`, {
      width: t,
      height: t,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.6`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, { d: e }),
    }),
  c = {
    stop: `M5 9.5c0-2.12 0-3.18.66-3.84C6.32 5 7.38 5 9.5 5h5c2.12 0 3.18 0 3.84.66.66.66.66 1.72.66 3.84v5c0 2.12 0 3.18-.66 3.84-.66.66-1.72.66-3.84.66h-5c-2.12 0-3.18 0-3.84-.66C5 17.68 5 16.62 5 14.5v-5Z`,
    play: `M18.89 12.85c-.35 1.34-2.02 2.29-5.36 4.19-3.23 1.83-4.84 2.75-6.14 2.38a3.2 3.2 0 0 1-1.42-.84C5 17.62 5 15.75 5 12s0-5.62.97-6.58a3.2 3.2 0 0 1 1.42-.84c1.3-.37 2.91.55 6.14 2.38 3.34 1.9 5.01 2.85 5.36 4.19.15.55.15 1.15 0 1.7Z`,
    retry: `M20 12a8 8 0 1 1-2.34-5.66M20 4v4.5h-4.5`,
    close: `M18 6 6 18M6 6l12 12`,
    copy: `M9 15c0-2.83 0-4.24.88-5.12C10.76 9 12.17 9 15 9h1c2.83 0 4.24 0 5.12.88.88.88.88 2.3.88 5.12v1c0 2.83 0 4.24-.88 5.12-.88.88-2.3.88-5.12.88h-1c-2.83 0-4.24 0-5.12-.88C9 20.24 9 18.83 9 16v-1ZM17 9c0-2.96-.04-4.49-.9-5.53a3.5 3.5 0 0 0-.47-.47C14.52 2 12.85 2 9.5 2c-3.29 0-5 .03-6.03.97a3.5 3.5 0 0 0-.47.47C2 4.52 2 6.17 2 9.5c0 3.35 0 5.02.91 6.13.14.17.3.33.47.47.98.81 2.62.89 5.62.9`,
    check: `M5 14.5s1.5 0 3.5 3.5c0 0 5.56-9.17 10.5-11`,
    steer: `M4 20v-5a6 6 0 0 1 6-6h10m0 0-4-4m4 4-4 4`,
    clock: `M12 8v4l2 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z`,
    alert: `M12 8v5m0 3.5v.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z`,
  };
function l(e, t) {
  if (t === `done` || !e || /\s$/.test(e)) return e;
  let n = e.search(/\S+$/);
  return n <= 0 ? (t === `streaming` ? `` : e) : e.slice(0, n);
}
function u(e, t) {
  let n = [],
    r = t,
    i = e.split(/(```[^\n]*\n?[\s\S]*?(?:```|$))/g);
  for (let e of i) {
    if (!e) continue;
    let t = /^```([^\n]*)\n?([\s\S]*?)(```)?$/.exec(e);
    if (t && e.startsWith("```")) {
      n.push({
        kind: `code`,
        lang: t[1].trim(),
        code: t[2].replace(/\n$/, ``),
        n: r++,
      });
      continue;
    }
    let i = (
      e
        .replace(/^\n+/, ``)
        .replace(/\n+(?=[ \t]*$)/, ``)
        .match(/\s*\S+\s*/g) ?? []
    ).map((e) => ({ w: e, n: r++ }));
    i.length && n.push({ kind: `text`, words: i });
  }
  return { blocks: n, next: r };
}
var d = 48,
  f = (e) =>
    e >= 6e4
      ? `${Math.floor(e / 6e4)}m ${Math.round((e % 6e4) / 1e3)}s`
      : `${(e / 1e3).toFixed(+(e < 1e4))}s`,
  p = (e) =>
    `${new Intl.NumberFormat(`en-US`, { notation: e >= 1e4 ? `compact` : `standard`, maximumFractionDigits: 1 }).format(e)} tokens`;
function m({
  text: e = ``,
  status: t,
  error: i,
  steer: a = [],
  bends: m = [],
  agent: g = { id: `assistant`, name: `Assistant` },
  meta: _,
  onStop: v,
  onContinue: y,
  onRetry: b,
  onDismiss: x,
  onRemoveSteer: S,
  onCopy: C,
  onRegenerate: w,
  escToStop: T = !0,
  className: E,
}) {
  let D = l(String(e ?? ``), t),
    O = t === `streaming`,
    k = m
      .filter((e) => Number.isFinite(e.at) && e.at > 0 && e.at < D.length)
      .map((e) => {
        let t = Math.round(e.at);
        for (; t < D.length && !/\s/.test(D[t - 1]);) t++;
        return { ...e, at: t };
      })
      .filter(
        (e, t, n) => e.at < D.length && n.findIndex((t) => t.at === e.at) === t,
      )
      .sort((e, t) => e.at - t.at),
    A = [],
    j = 0;
  for (let e of k)
    (A.push({
      text: D.slice(j, e.at),
      bend: A.length ? k[A.length - 1] : void 0,
    }),
      (j = e.at));
  A.push({ text: D.slice(j), bend: k.length ? k[k.length - 1] : void 0 });
  let M = 0,
    N = A.map((e) => {
      let t = u(e.text, M);
      return ((M = t.next), { ...e, blocks: t.blocks });
    }),
    P = M,
    F = (0, n.useRef)(v);
  ((F.current = v),
    (0, n.useEffect)(() => {
      if (!O || !T) return;
      let e = (e) => {
        if (e.key !== `Escape` || e.defaultPrevented) return;
        let t = e.target;
        (t &&
          (t.isContentEditable ||
            /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) ||
          F.current?.();
      };
      return (
        document.addEventListener(`keydown`, e),
        () => document.removeEventListener(`keydown`, e)
      );
    }, [O, T]));
  let [I, L] = (0, n.useState)(``),
    R = (0, n.useRef)(0);
  (0, n.useEffect)(() => {
    D.length < R.current && (R.current = 0);
    let e = D.slice(R.current),
      n = t === `streaming` ? [...e.matchAll(/[.!?…:](?=\s)/g)] : [],
      r =
        t === `streaming`
          ? n.length
            ? (n[n.length - 1].index ?? -1)
            : -1
          : e.length - 1;
    if (r < 0) return;
    let i = e.slice(0, r + 1).trim();
    ((R.current += r + 1), i && L(i.length > 400 ? `${i.slice(0, 400)}…` : i));
  }, [D, t]);
  let z =
      t === `stopped`
        ? `Answer stopped`
        : t === `failed`
          ? `Answer failed${i ? ` – ${i}` : ``}`
          : t === `done`
            ? `Answer finished`
            : `Writing an answer`,
    [B, V] = (0, n.useState)(!1),
    H = () => {
      if (B) return;
      let e =
        typeof window < `u` &&
        window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;
      (V(!0), window.setTimeout(() => x?.(), e ? 0 : 260));
    };
  (0, n.useEffect)(() => {
    t !== `stopped` && V(!1);
  }, [t]);
  let [U, W] = (0, n.useState)(!1),
    G = () => {
      try {
        navigator.clipboard?.writeText(D);
      } catch {}
      (C?.(D), W(!0), window.setTimeout(() => W(!1), 1400));
    },
    [K, q] = (0, n.useState)(!1),
    J = K ? a : a.slice(0, 3),
    Y = a.find((e) => e.kind === `queued`)?.id,
    X = O
      ? (0, r.jsx)(`span`, {
          className: `ui-rstr__caret`,
          "aria-hidden": `true`,
        })
      : null,
    Z = N.length - 1,
    Q = (e, t) => {
      if (e.kind === `code`)
        return (0, r.jsxs)(
          `pre`,
          {
            className: `ui-rstr__code`,
            "data-new": e.n >= P - d || void 0,
            children: [
              e.lang &&
                (0, r.jsx)(`span`, {
                  className: `ui-rstr__lang`,
                  children: e.lang,
                }),
              (0, r.jsx)(`code`, { children: e.code }),
              t && X,
            ],
          },
          `c${e.n}`,
        );
      let n = e.words.findIndex((e) => e.n >= P - d),
        i = n === -1 ? e.words : e.words.slice(0, n),
        a = n === -1 ? [] : e.words.slice(n);
      return (0, r.jsxs)(
        `p`,
        {
          className: `ui-rstr__p`,
          dir: `auto`,
          children: [
            i.map((e) => e.w).join(``),
            a.map((e) =>
              (0, r.jsx)(
                `span`,
                { className: `ui-rstr__w`, children: e.w },
                e.n,
              ),
            ),
            t && X,
          ],
        },
        `t${e.words[0].n}`,
      );
    };
  return (0, r.jsxs)(r.Fragment, {
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-response-stream`,
        precedence: `default`,
        children: h,
      }),
      (0, r.jsxs)(`article`, {
        className: [`ui-rstr`, E].filter(Boolean).join(` `),
        "data-status": t,
        "data-leaving": B || void 0,
        "aria-label": `${g.name || `Assistant`} answer`,
        "aria-busy": O || void 0,
        children: [
          a.length > 0 &&
            (0, r.jsxs)(`ul`, {
              className: `ui-rstr__chips`,
              "aria-label": `Sent while it writes`,
              children: [
                J.map((e) =>
                  (0, r.jsxs)(
                    `li`,
                    {
                      className: `ui-rstr__chip`,
                      "data-kind": e.kind,
                      children: [
                        (0, r.jsx)(`span`, {
                          className: `ui-rstr__chip-icon`,
                          children: (0, r.jsx)(s, {
                            d: e.kind === `steer` ? c.steer : c.clock,
                            size: 14,
                          }),
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-rstr__badge`,
                          "data-tone": e.kind === `steer` ? `blue` : void 0,
                          children:
                            e.kind === `steer`
                              ? `Steer`
                              : e.id === Y
                                ? `Next`
                                : `Queued`,
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-rstr__chip-text`,
                          title: e.text,
                          dir: `auto`,
                          children: e.text,
                        }),
                        S &&
                          (0, r.jsx)(`button`, {
                            type: `button`,
                            className: `ui-rstr__x`,
                            "aria-label": `Remove “${e.text.slice(0, 60)}”`,
                            onClick: () => S(e.id),
                            children: (0, r.jsx)(s, { d: c.close, size: 12 }),
                          }),
                      ],
                    },
                    e.id,
                  ),
                ),
                a.length > 3 &&
                  (0, r.jsx)(`li`, {
                    children: (0, r.jsx)(`button`, {
                      type: `button`,
                      className: `ui-rstr__more`,
                      "aria-expanded": K,
                      onClick: () => q((e) => !e),
                      children: K ? `Show less` : `+ ${a.length - 3} more`,
                    }),
                  }),
              ],
            }),
          (0, r.jsxs)(`header`, {
            className: `ui-rstr__head`,
            children: [
              (0, r.jsx)(o, {
                id: g.id || g.name || `assistant`,
                color: g.color,
                busy: O,
              }),
              (0, r.jsx)(`span`, {
                className: `ui-rstr__name`,
                title: g.name,
                dir: `auto`,
                children: g.name || `Assistant`,
              }),
              (0, r.jsx)(`span`, {
                className: `ui-rstr__state`,
                children: t === `streaming` ? `Writing` : ``,
              }),
            ],
          }),
          (0, r.jsxs)(`div`, {
            className: `ui-rstr__body`,
            children: [
              P === 0
                ? (0, r.jsxs)(`p`, {
                    className: `ui-rstr__p ui-rstr__p--empty`,
                    children: [
                      O
                        ? (0, r.jsx)(`span`, {
                            className: `ui-rstr__wait`,
                            children: `Thinking`,
                          })
                        : (0, r.jsx)(`span`, {
                            className: `ui-rstr__wait`,
                            children: `No answer yet`,
                          }),
                      X,
                    ],
                  })
                : N.map((e, t) =>
                    (0, r.jsxs)(
                      n.Fragment,
                      {
                        children: [
                          t > 0 &&
                            (0, r.jsxs)(`div`, {
                              className: `ui-rstr__bend`,
                              role: `separator`,
                              "aria-label": `Changed course${e.bend?.text ? `: ${e.bend.text}` : ``}`,
                              children: [
                                (0, r.jsx)(s, { d: c.steer, size: 12 }),
                                (0, r.jsx)(`span`, {
                                  title: e.bend?.text,
                                  children: e.bend?.text
                                    ? `Steered · ${e.bend.text}`
                                    : `Steered`,
                                }),
                              ],
                            }),
                          e.blocks.map((n, r) =>
                            Q(n, t === Z && r === e.blocks.length - 1),
                          ),
                        ],
                      },
                      t,
                    ),
                  ),
              t === `failed` &&
                (0, r.jsx)(`p`, {
                  className: `ui-rstr__fail`,
                  dir: `auto`,
                  children: i || `Something went wrong`,
                }),
              t === `stopped` &&
                (0, r.jsx)(`div`, {
                  className: `ui-rstr__cut`,
                  "aria-hidden": `true`,
                  children: (0, r.jsx)(`span`, { children: `Stopped` }),
                }),
            ],
          }),
          (0, r.jsxs)(`footer`, {
            className: `ui-rstr__foot`,
            children: [
              t === `streaming` &&
                (0, r.jsxs)(`button`, {
                  type: `button`,
                  className: `ui-rstr__btn`,
                  onClick: v,
                  children: [
                    (0, r.jsx)(s, { d: c.stop, size: 14 }),
                    `Stop`,
                    T &&
                      (0, r.jsx)(`kbd`, {
                        className: `ui-rstr__kbd`,
                        children: `Esc`,
                      }),
                  ],
                }),
              t === `stopped` &&
                (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsxs)(`button`, {
                      type: `button`,
                      className: `ui-rstr__btn ui-rstr__btn--primary`,
                      onClick: y,
                      children: [
                        (0, r.jsx)(s, { d: c.play, size: 14 }),
                        `Continue`,
                      ],
                    }),
                    (0, r.jsxs)(`button`, {
                      type: `button`,
                      className: `ui-rstr__btn`,
                      onClick: H,
                      children: [
                        (0, r.jsx)(s, { d: c.close, size: 14 }),
                        `Dismiss`,
                      ],
                    }),
                  ],
                }),
              t === `failed` &&
                (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsxs)(`span`, {
                      className: `ui-rstr__badge`,
                      "data-tone": `red`,
                      children: [
                        (0, r.jsx)(s, { d: c.alert, size: 12 }),
                        `Failed`,
                      ],
                    }),
                    (0, r.jsxs)(`button`, {
                      type: `button`,
                      className: `ui-rstr__btn ui-rstr__btn--primary`,
                      onClick: b,
                      children: [
                        (0, r.jsx)(s, { d: c.retry, size: 14 }),
                        `Retry`,
                      ],
                    }),
                  ],
                }),
              t === `done` &&
                (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsx)(`button`, {
                      type: `button`,
                      className: `ui-rstr__icon`,
                      "aria-label": U ? `Copied` : `Copy answer`,
                      title: U ? `Copied` : `Copy`,
                      "data-done": U || void 0,
                      onClick: G,
                      children: (0, r.jsx)(s, { d: U ? c.check : c.copy }),
                    }),
                    w &&
                      (0, r.jsx)(`button`, {
                        type: `button`,
                        className: `ui-rstr__icon`,
                        "aria-label": `Regenerate answer`,
                        title: `Regenerate`,
                        onClick: w,
                        children: (0, r.jsx)(s, { d: c.retry }),
                      }),
                    _ &&
                      (_.ms !== void 0 || _.tokens !== void 0) &&
                      (0, r.jsx)(`span`, {
                        className: `ui-rstr__meta`,
                        children: [
                          _.ms !== void 0 && Number.isFinite(_.ms)
                            ? f(Math.max(0, _.ms))
                            : null,
                          _.tokens !== void 0 && Number.isFinite(_.tokens)
                            ? p(Math.max(0, _.tokens))
                            : null,
                        ]
                          .filter(Boolean)
                          .join(` · `),
                      }),
                  ],
                }),
            ],
          }),
          (0, r.jsx)(`span`, {
            className: `ui-rstr__sr`,
            "aria-live": `polite`,
            children: I,
          }),
          (0, r.jsx)(`span`, {
            className: `ui-rstr__sr`,
            role: `status`,
            children: z,
          }),
        ],
      }),
    ],
  });
}
var h = `/* CSS extracted to .css */`,
  g = `Roll the new billing page out in three steps. First, ship it behind a flag to the internal team for a week and watch the error rate and the time to first payment. Then open it to 10 % of new sign-ups, keeping the old page as the fallback, and compare conversion day by day. `,
  _ =
    (
      g +
      `In short: flag it for the team, then 10 % of new sign-ups, then everyone once conversion holds for a full week. I'll draft the rollout checklist next.`
    ).match(/\S+\s*/g) ?? [],
  v = Math.round(_.length * 0.4),
  y = Math.round((g.match(/\S+\s*/g) ?? []).length * 0.78),
  b = (g.match(/\S+\s*/g) ?? []).length,
  x = b + 6,
  S = Math.round(_.length * 0.86),
  C = () => ({
    pos: 0,
    status: `streaming`,
    steer: [],
    bends: [],
    hidden: !1,
    seen: {},
  });
function w() {
  let [e, t] = (0, n.useState)(C),
    i = (0, n.useRef)([]),
    a = (e, t) => i.current.push(window.setTimeout(t, e));
  ((0, n.useEffect)(() => () => i.current.forEach(clearTimeout), []),
    (0, n.useEffect)(() => {
      if (e.status !== `streaming` || e.hidden) return;
      let n = window.setTimeout(
        () => {
          t((e) => {
            if (e.status !== `streaming`) return e;
            let n = Math.min(_.length, e.pos + 1),
              r = { ...e.seen },
              i = { ...e, pos: n, seen: r };
            return (
              n >= v && !r.stop
                ? ((r.stop = !0),
                  (i = { ...i, status: `stopped` }),
                  a(1900, () =>
                    t((e) =>
                      e.status === `stopped` && !e.hidden
                        ? { ...e, status: `streaming` }
                        : e,
                    ),
                  ))
                : n >= y && !r.steer
                  ? ((r.steer = !0),
                    (i = {
                      ...i,
                      steer: [
                        ...i.steer,
                        { id: `s1`, text: `Keep it shorter`, kind: `steer` },
                      ],
                    }))
                  : n >= b && !r.bend
                    ? ((r.bend = !0),
                      (i = {
                        ...i,
                        bends: [{ at: 274, text: `Keep it shorter` }],
                      }),
                      a(900, () =>
                        t((e) => ({
                          ...e,
                          steer: e.steer.filter((e) => e.id !== `s1`),
                        })),
                      ))
                    : n >= x && !r.queue
                      ? ((r.queue = !0),
                        (i = {
                          ...i,
                          steer: [
                            ...i.steer,
                            {
                              id: `q1`,
                              text: `Then draft the email to the finance team`,
                              kind: `queued`,
                            },
                          ],
                        }))
                      : n >= S && !r.fail
                        ? ((r.fail = !0),
                          (i = {
                            ...i,
                            status: `failed`,
                            error: `Rate limit – the model is busy. Retrying picks up from here.`,
                          }),
                          a(2600, () =>
                            t((e) =>
                              e.status === `failed`
                                ? { ...e, status: `streaming`, error: void 0 }
                                : e,
                            ),
                          ))
                        : n >= _.length &&
                          ((i = { ...i, status: `done` }),
                          a(5200, () => t(C()))),
              i
            );
          });
        },
        70 + Math.random() * 40,
      );
      return () => clearTimeout(n);
    }, [e]));
  let o = _.slice(0, e.pos).join(``);
  return (0, r.jsxs)(`div`, {
    className: `rstr-demo`,
    "data-style": `classic`,
    children: [
      (0, r.jsx)(`div`, {
        className: `rstr-demo__ask`,
        dir: `auto`,
        children: `How should we roll out the new billing page?`,
      }),
      e.hidden
        ? (0, r.jsx)(`p`, {
            className: `rstr-demo__gone`,
            children: `Answer dismissed`,
          })
        : (0, r.jsx)(m, {
            text: o,
            status: e.status,
            error: e.error,
            steer: e.steer,
            bends: e.bends,
            agent: { id: `atlas`, name: `Atlas` },
            meta: { tokens: 182, ms: 6400 },
            onStop: () => t((e) => ({ ...e, status: `stopped` })),
            onContinue: () => t((e) => ({ ...e, status: `streaming` })),
            onRetry: () =>
              t((e) => ({ ...e, status: `streaming`, error: void 0 })),
            onDismiss: () => {
              (t((e) => ({ ...e, hidden: !0 })), a(1400, () => t(C())));
            },
            onRemoveSteer: (e) =>
              t((t) => ({ ...t, steer: t.steer.filter((t) => t.id !== e) })),
            onRegenerate: () => t(C()),
          }),
    ],
  });
}
export { w as default };

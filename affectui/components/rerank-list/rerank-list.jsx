import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t(),
  i = 46,
  a = 30,
  o = 900,
  s = 300,
  c = 420,
  l = 3600,
  u = 460,
  d = (e) => (Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0),
  f = (e) => d(e).toFixed(2),
  p = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  m = (e) => {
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
function h({ id: e, busy: t }) {
  return (0, r.jsx)(`span`, {
    className: `ui-rkl__mark`,
    "data-busy": t ? `` : void 0,
    "aria-hidden": `true`,
    children: m(e).map((e, t) =>
      (0, r.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${p[t]}ms` } },
        t,
      ),
    ),
  });
}
var g = { width: 12, height: 12, viewBox: `0 0 24 24`, "aria-hidden": !0 },
  ee = () =>
    (0, r.jsxs)(`svg`, {
      ...g,
      fill: `currentColor`,
      children: [
        (0, r.jsx)(`rect`, {
          x: `6`,
          y: `5`,
          width: `4`,
          height: `14`,
          rx: `1.2`,
        }),
        (0, r.jsx)(`rect`, {
          x: `14`,
          y: `5`,
          width: `4`,
          height: `14`,
          rx: `1.2`,
        }),
      ],
    }),
  _ = () =>
    (0, r.jsx)(`svg`, {
      ...g,
      fill: `currentColor`,
      children: (0, r.jsx)(`path`, {
        d: `M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.3 0-1.7l-10-6.4C8.9 4.3 8 4.8 8 5.6Z`,
      }),
    }),
  v = ({ left: e }) =>
    (0, r.jsx)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.8`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: e ? `M15 6l-6 6 6 6` : `M9 6l6 6-6 6`,
      }),
    }),
  y = () =>
    (0, r.jsxs)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.8`,
      strokeLinecap: `round`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`circle`, { cx: `11`, cy: `11`, r: `6.5` }),
        (0, r.jsx)(`path`, { d: `m16 16 4 4` }),
      ],
    }),
  b = () =>
    (0, r.jsxs)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.8`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M6.5 3.5h7l4 4v12a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1Z`,
        }),
        (0, r.jsx)(`path`, { d: `M13.5 3.5v4h4M9 12.5h6M9 16h4` }),
      ],
    }),
  x = ({ up: e }) =>
    (0, r.jsx)(`svg`, {
      width: `8`,
      height: `8`,
      viewBox: `0 0 8 8`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: e ? `M4 1.5 7 6H1Z` : `M4 6.5 1 2h6Z`,
      }),
    });
function S({ id: e, children: t, className: i }) {
  let [a, o] = (0, n.useState)(null),
    s = (0, n.useRef)({ id: e, node: t });
  return (
    (0, n.useEffect)(() => {
      if (s.current.id === e) return;
      o(s.current);
      let t = window.setTimeout(() => o(null), u);
      return () => window.clearTimeout(t);
    }, [e]),
    (0, n.useEffect)(() => {
      s.current = { id: e, node: t };
    }),
    (0, r.jsxs)(`div`, {
      className: [`ui-rkl__swap`, i].filter(Boolean).join(` `),
      children: [
        a &&
          a.id !== e &&
          (0, r.jsx)(
            `div`,
            {
              className: `ui-rkl__swap-layer`,
              "data-leave": ``,
              "aria-hidden": `true`,
              inert: !0,
              children: a.node,
            },
            `old-${a.id}`,
          ),
        (0, r.jsx)(
          `div`,
          {
            className: `ui-rkl__swap-layer`,
            "data-enter": a ? `` : void 0,
            children: t,
          },
          e,
        ),
      ],
    })
  );
}
function C({
  queries: e,
  model: t,
  topK: u = 3,
  autoPlay: p = !0,
  className: m,
}) {
  let g = e.length,
    [C, T] = (0, n.useState)(0),
    E = g ? e[Math.min(C, g - 1)] : void 0,
    D = E?.chunks ?? [],
    O = Math.max(0, Math.min(D.length, Math.round(E?.topK ?? u))),
    { byVec: k, byRel: A } = (0, n.useMemo)(() => {
      let e = D.map((e, t) => t),
        t = [...e].sort(
          (e, t) => d(D[t].similarity) - d(D[e].similarity) || e - t,
        ),
        n = [...e].sort(
          (e, t) => d(D[t].relevance) - d(D[e].relevance) || e - t,
        ),
        r = [],
        i = [];
      return (
        t.forEach((e, t) => (r[e] = t)),
        n.forEach((e, t) => (i[e] = t)),
        { byVec: r, byRel: i }
      );
    }, [D]),
    [j, M] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    let e = window.matchMedia(`(prefers-reduced-motion: reduce)`),
      t = () => M(e.matches);
    return (
      t(),
      e.addEventListener(`change`, t),
      () => e.removeEventListener(`change`, t)
    );
  }, []);
  let [N, P] = (0, n.useState)(p),
    [F, I] = (0, n.useState)(null),
    [L, R] = (0, n.useState)(null),
    z = (0, n.useRef)(new Map()),
    B = (0, n.useRef)(null);
  (0, n.useEffect)(() => {
    (I(null), R(null), B.current?.scrollTo({ top: 0 }));
  }, [E?.id]);
  let [V, H] = (0, n.useState)(0),
    [U, W] = (0, n.useState)(!1),
    G = j,
    K = G ? D.length : Math.min(V, D.length),
    q = G || U;
  (0, n.useEffect)(() => {
    if (!E || j || !N || (U && F)) return;
    let e = window.setTimeout(
      () => {
        V < D.length
          ? H((e) => e + 1)
          : U
            ? g > 1
              ? (H(0), W(!1), T((e) => (e + 1) % g))
              : (H(0), W(!1))
            : W(!0);
      },
      U ? l : V === 0 ? o : V < D.length ? s : c,
    );
    return () => window.clearTimeout(e);
  }, [E, V, U, D.length, N, j, g, F]);
  let J = (e) => {
      g && (T((t) => (t + e + g) % g), H(2 ** 53 - 1), W(!0));
    },
    te = !j && N && !q,
    Y = (e) =>
      e.toggleAttribute(
        `data-more`,
        e.scrollTop + e.clientHeight < e.scrollHeight - 2,
      );
  (0, n.useEffect)(() => {
    B.current && Y(B.current);
  });
  let X = j || !N,
    Z = (e) => (q ? A[e] : k[e]),
    Q = (e) => `${e}:${D[e].id}`,
    ne = L !== null && L < D.length ? L : D.findIndex((e, t) => Z(t) === 0),
    re = (e) => {
      let t = Math.max(0, Math.min(D.length - 1, e)),
        n = D.findIndex((e, n) => Z(n) === t);
      n < 0 || (R(n), z.current.get(n)?.focus());
    },
    ie = (e) => k[e] < K,
    $ = D.map((e, t) => t)
      .filter((e) => A[e] < O)
      .sort((e, t) => A[e] - A[t]),
    ae = D.length * i - 2 + (O > 0 && O < D.length ? a : 0),
    oe = D.length
      ? q
        ? O
          ? `Top ${O} → prompt`
          : `None → prompt`
        : K > 0
          ? `Reranking ${Math.min(K, D.length)}/${D.length}`
          : `${D.length} found`
      : `No chunks`,
    se = (0, r.jsxs)(`ol`, {
      className: `ui-rkl__rows`,
      style: { height: ae },
      "aria-label": `Chunks`,
      children: [
        D.map((e, t) => {
          let n = Z(t),
            o = ie(t),
            s = q && A[t] < O,
            c = k[t] - A[t],
            l = d(o ? e.relevance : e.similarity),
            u = n * i + (q && n >= O && O > 0 ? a : 0);
          return (0, r.jsxs)(
            `li`,
            {
              ref: (e) => {
                e ? z.current.set(t, e) : z.current.delete(t);
              },
              className: `ui-rkl__row`,
              style: { transform: `translateY(${u}px)` },
              "data-in": s ? `` : void 0,
              "data-out": q && !s ? `` : void 0,
              "data-scoring": !G && N && !q && k[t] === K ? `` : void 0,
              "data-hot": F === Q(t) ? `` : void 0,
              tabIndex: t === ne ? 0 : -1,
              "aria-posinset": n + 1,
              "aria-setsize": D.length,
              "aria-label": `${e.title}${e.source?.name ? `, ${e.source.name}` : ``}: ${o ? `relevance ${f(e.relevance)}` : `similarity ${f(e.similarity)}`}${q ? `, rank ${n + 1}${s ? `, in the prompt` : ``}` : ``}`,
              title: e.snippet ? `${e.title}\n${e.snippet}` : e.title,
              onPointerEnter: () => I(Q(t)),
              onPointerLeave: () => I(null),
              onFocus: () => {
                (R(t), I(Q(t)));
              },
              onBlur: () => I(null),
              onKeyDown: (e) => {
                let t = {
                  ArrowDown: n + 1,
                  ArrowUp: n - 1,
                  Home: 0,
                  End: D.length - 1,
                }[e.key];
                t !== void 0 && (e.preventDefault(), re(t));
              },
              children: [
                (0, r.jsx)(`span`, {
                  className: `ui-rkl__rank`,
                  children: n + 1,
                }),
                (0, r.jsx)(`span`, {
                  className: `ui-rkl__logo`,
                  title: e.source?.name || void 0,
                  children: e.source?.logo ?? (0, r.jsx)(b, {}),
                }),
                (0, r.jsxs)(`span`, {
                  className: `ui-rkl__text`,
                  children: [
                    (0, r.jsx)(`b`, { dir: `auto`, children: e.title }),
                    e.snippet &&
                      (0, r.jsx)(`span`, { dir: `auto`, children: e.snippet }),
                  ],
                }),
                (0, r.jsx)(`span`, {
                  className: `ui-rkl__move`,
                  "data-up": c > 0 ? `` : void 0,
                  children:
                    q &&
                    c !== 0 &&
                    (0, r.jsxs)(
                      `span`,
                      { children: [(0, r.jsx)(x, { up: c > 0 }), Math.abs(c)] },
                      `${E?.id}-${c}`,
                    ),
                }),
                (0, r.jsx)(`span`, {
                  className: `ui-rkl__bar`,
                  "data-rel": o ? `` : void 0,
                  children: (0, r.jsx)(`i`, {
                    style: { width: `${Math.max(4, l * 100)}%` },
                  }),
                }),
                (0, r.jsx)(`span`, {
                  className: `ui-rkl__score`,
                  "data-rel": o ? `` : void 0,
                  children: (0, r.jsx)(
                    `span`,
                    { children: f(l) },
                    o ? `r` : `s`,
                  ),
                }),
              ],
            },
            Q(t),
          );
        }),
        O > 0 &&
          O < D.length &&
          (0, r.jsxs)(`li`, {
            className: `ui-rkl__cut`,
            style: { transform: `translateY(${O * i - 2}px)` },
            "data-on": q ? `` : void 0,
            "aria-hidden": `true`,
            children: [
              (0, r.jsx)(`i`, {}),
              (0, r.jsx)(`span`, { children: `Into the prompt` }),
              (0, r.jsx)(`i`, {}),
            ],
          }),
      ],
    });
  return (0, r.jsxs)(`section`, {
    className: [`ui-rkl`, m].filter(Boolean).join(` `),
    "aria-label": `${t.name} – rerank list`,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-rerank-list`,
        precedence: `default`,
        children: w,
      }),
      (0, r.jsxs)(`div`, {
        className: `ui-rkl__card`,
        "data-hot": F ? `` : void 0,
        children: [
          (0, r.jsxs)(`div`, {
            className: `ui-rkl__head`,
            children: [
              (0, r.jsx)(`span`, {
                className: `ui-rkl__avatar`,
                children: (0, r.jsx)(h, { id: t.id, busy: te }),
              }),
              (0, r.jsxs)(`span`, {
                className: `ui-rkl__who`,
                children: [
                  (0, r.jsx)(`b`, {
                    dir: `auto`,
                    title: t.name,
                    children: t.name,
                  }),
                  (0, r.jsx)(`span`, { children: t.subtitle ?? `Reranker` }),
                ],
              }),
              E &&
                (0, r.jsx)(`span`, {
                  className: `ui-rkl__tag`,
                  "data-done": q && D.length ? `` : void 0,
                  children: oe,
                }),
              !j &&
                e.some((e) => e.chunks.length > 0) &&
                (0, r.jsx)(`button`, {
                  type: `button`,
                  className: `ui-rkl__icon-btn`,
                  "aria-label": N ? `Pause` : `Play`,
                  onClick: () => P((e) => !e),
                  children: N ? (0, r.jsx)(ee, {}) : (0, r.jsx)(_, {}),
                }),
            ],
          }),
          E
            ? (0, r.jsxs)(r.Fragment, {
                children: [
                  (0, r.jsxs)(`div`, {
                    className: `ui-rkl__query`,
                    children: [
                      (0, r.jsx)(y, {}),
                      (0, r.jsx)(S, {
                        id: E.id,
                        className: `ui-rkl__query-swap`,
                        children: (0, r.jsx)(`p`, {
                          dir: `auto`,
                          title: E.query,
                          children: E.query,
                        }),
                      }),
                    ],
                  }),
                  (0, r.jsxs)(`div`, {
                    className: `ui-rkl__panel`,
                    children: [
                      (0, r.jsxs)(`div`, {
                        className: `ui-rkl__cols`,
                        "aria-hidden": `true`,
                        children: [
                          (0, r.jsx)(`span`, {
                            children:
                              D.length === 1 ? `1 chunk` : `${D.length} chunks`,
                          }),
                          (0, r.jsx)(`span`, {
                            className: `ui-rkl__cols-score`,
                            children: (0, r.jsx)(
                              `span`,
                              { children: K > 0 ? `Relevance` : `Similarity` },
                              K > 0 ? `rel` : `sim`,
                            ),
                          }),
                        ],
                      }),
                      D.length
                        ? (0, r.jsx)(`div`, {
                            ref: B,
                            className: `ui-rkl__scroll`,
                            onScroll: (e) => Y(e.currentTarget),
                            children: (0, r.jsx)(S, { id: E.id, children: se }),
                          })
                        : (0, r.jsx)(`p`, {
                            className: `ui-rkl__empty`,
                            children: `Nothing found`,
                          }),
                    ],
                  }),
                  g > 1 &&
                    (0, r.jsx)(`div`, {
                      className: `ui-rkl__nav-wrap`,
                      "data-open": X ? `` : void 0,
                      inert: !X,
                      children: (0, r.jsx)(`div`, {
                        className: `ui-rkl__nav-clip`,
                        children: (0, r.jsxs)(`div`, {
                          className: `ui-rkl__nav`,
                          children: [
                            (0, r.jsx)(`button`, {
                              type: `button`,
                              className: `ui-rkl__icon-btn`,
                              "aria-label": `Previous question`,
                              onClick: () => J(-1),
                              children: (0, r.jsx)(v, { left: !0 }),
                            }),
                            (0, r.jsxs)(`span`, {
                              children: [Math.min(C, g - 1) + 1, ` / `, g],
                            }),
                            (0, r.jsx)(`button`, {
                              type: `button`,
                              className: `ui-rkl__icon-btn`,
                              "aria-label": `Next question`,
                              onClick: () => J(1),
                              children: (0, r.jsx)(v, {}),
                            }),
                          ],
                        }),
                      }),
                    }),
                ],
              })
            : (0, r.jsx)(`p`, {
                className: `ui-rkl__empty`,
                children: `No questions yet`,
              }),
          (0, r.jsx)(`p`, {
            className: `ui-rkl__sr`,
            "aria-live": `polite`,
            children:
              E && q && $.length
                ? `Into the prompt: ${$.map((e) => D[e].title).join(`, `)}`
                : ``,
          }),
        ],
      }),
    ],
  });
}
var w = `/* CSS extracted to .css */`,
  T = ({ fill: e, children: t }) =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`rect`, { width: `24`, height: `24`, rx: `6`, fill: e }),
        t,
      ],
    }),
  E = (0, r.jsxs)(T, {
    fill: `#0190FE`,
    children: [
      (0, r.jsx)(`path`, {
        d: `M8 6.5h5.5L16.5 9.5v8a.9.9 0 0 1-.9.9H8a.9.9 0 0 1-.9-.9V7.4A.9.9 0 0 1 8 6.5Z`,
        fill: `#fff`,
      }),
      (0, r.jsx)(`path`, {
        d: `M9.5 12.5h5M9.5 15h3.5`,
        stroke: `#0190FE`,
        strokeWidth: `1.1`,
        strokeLinecap: `round`,
      }),
    ],
  }),
  D = (0, r.jsxs)(T, {
    fill: `#E5484D`,
    children: [
      (0, r.jsx)(`path`, {
        d: `M8 6.5h5.5L16.5 9.5v8a.9.9 0 0 1-.9.9H8a.9.9 0 0 1-.9-.9V7.4A.9.9 0 0 1 8 6.5Z`,
        fill: `#fff`,
      }),
      (0, r.jsx)(`path`, {
        d: `M9.5 12.5h5M9.5 15h3.5`,
        stroke: `#E5484D`,
        strokeWidth: `1.1`,
        strokeLinecap: `round`,
      }),
    ],
  }),
  O = (0, r.jsx)(T, {
    fill: `#A651F0`,
    children: (0, r.jsx)(`path`, {
      d: `M7 8.2c0-.9.7-1.6 1.6-1.6h6.8c.9 0 1.6.7 1.6 1.6v5c0 .9-.7 1.6-1.6 1.6H11l-2.8 2.3v-2.3h0c-.7 0-1.2-.6-1.2-1.3Z`,
      fill: `#fff`,
    }),
  }),
  k = (0, r.jsxs)(T, {
    fill: `#13B3A0`,
    children: [
      (0, r.jsx)(`circle`, {
        cx: `12`,
        cy: `12`,
        r: `5`,
        fill: `none`,
        stroke: `#fff`,
        strokeWidth: `1.6`,
      }),
      (0, r.jsx)(`circle`, { cx: `12`, cy: `12`, r: `1.5`, fill: `#fff` }),
    ],
  }),
  A = (0, r.jsx)(T, {
    fill: `#F28A2E`,
    children: (0, r.jsx)(`path`, {
      d: `M8 8.5h8M8 12h8M8 15.5h5`,
      stroke: `#fff`,
      strokeWidth: `1.6`,
      strokeLinecap: `round`,
    }),
  }),
  j = { name: `Docs`, logo: E },
  M = { name: `PDF`, logo: D },
  N = { name: `Support thread`, logo: O },
  P = [
    {
      id: `rotate`,
      query: `How do I rotate an API key without downtime?`,
      chunks: [
        {
          id: `create`,
          title: `API keys › Creating a key`,
          snippet: `Create a key under Settings → API keys and copy it – it's shown only once.`,
          source: j,
          similarity: 0.86,
          relevance: 0.31,
        },
        {
          id: `rotate`,
          title: `API keys › Rotating keys`,
          snippet: `Create the new key first, deploy it, then revoke the old one – both work for 24 hours.`,
          source: j,
          similarity: 0.84,
          relevance: 0.96,
        },
        {
          id: `overlap`,
          title: `Changelog 2.14`,
          snippet: `Keys can now overlap: an old key stays valid for 24 hours after a new one is made.`,
          source: { name: `Changelog`, logo: A },
          similarity: 0.79,
          relevance: 0.88,
        },
        {
          id: `thread`,
          title: `Key rotation at peak`,
          snippet: `We rotated during peak and got 401s – revoke only once the deploy is done.`,
          source: N,
          similarity: 0.77,
          relevance: 0.74,
        },
        {
          id: `security`,
          title: `Security overview`,
          snippet: `All keys are stored hashed and encrypted at rest.`,
          source: M,
          similarity: 0.75,
          relevance: 0.12,
        },
        {
          id: `incident`,
          title: `Runbook › Incident 412`,
          snippet: `The live key was revoked before the new one was out: 9 minutes of failed calls.`,
          source: M,
          similarity: 0.68,
          relevance: 0.61,
        },
      ],
    },
    {
      id: `charge`,
      query: `Why was my card charged twice?`,
      chunks: [
        {
          id: `methods`,
          title: `Billing › Payment methods`,
          snippet: `Add a card or pay by invoice under Settings → Billing.`,
          source: j,
          similarity: 0.88,
          relevance: 0.22,
        },
        {
          id: `holds`,
          title: `Billing › Pending holds`,
          snippet: `A hold of the same amount can show next to the charge for up to 7 days, then drops off.`,
          source: j,
          similarity: 0.83,
          relevance: 0.93,
        },
        {
          id: `pricing`,
          title: `Pricing`,
          snippet: `Plans are billed monthly or yearly, in USD or EUR.`,
          source: j,
          similarity: 0.81,
          relevance: 0.05,
        },
        {
          id: `double`,
          title: `Charged twice on the 1st`,
          snippet: `It was a hold plus the charge – the hold went away on the 4th.`,
          source: N,
          similarity: 0.78,
          relevance: 0.85,
        },
        {
          id: `refunds`,
          title: `Refunds`,
          snippet: `Refunds go back to the card within 5–10 business days.`,
          source: j,
          similarity: 0.76,
          relevance: 0.58,
        },
        {
          id: `prorate`,
          title: `Invoices › Prorations`,
          snippet: `Upgrading mid-month adds a prorated charge for the rest of the cycle.`,
          source: j,
          similarity: 0.71,
          relevance: 0.79,
        },
      ],
    },
    {
      id: `export`,
      query: `Can I export my data to CSV?`,
      chunks: [
        {
          id: `csv`,
          title: `Exports › CSV and JSON`,
          snippet: `Export any table as CSV or JSON from its ••• menu.`,
          source: j,
          similarity: 0.9,
          relevance: 0.97,
        },
        {
          id: `sheets`,
          title: `Integrations › Google Sheets`,
          snippet: `Sync a table to a sheet – it updates every 15 minutes.`,
          source: j,
          similarity: 0.82,
          relevance: 0.41,
        },
        {
          id: `retention`,
          title: `Data retention`,
          snippet: `Deleted records are kept for 30 days, then removed for good.`,
          source: M,
          similarity: 0.8,
          relevance: 0.18,
        },
        {
          id: `api`,
          title: `API › List records`,
          snippet: `Page through every record with GET /records – 1,000 per page.`,
          source: j,
          similarity: 0.77,
          relevance: 0.66,
        },
        {
          id: `timeout`,
          title: `#1288 Export times out`,
          snippet: `Exports over 50k rows timed out – fixed in 2.16, they now stream.`,
          source: { name: `Issues`, logo: k },
          similarity: 0.74,
          relevance: 0.83,
        },
        {
          id: `plans`,
          title: `Plans`,
          snippet: `Exports are included in every plan, with no row limit.`,
          source: j,
          similarity: 0.69,
          relevance: 0.71,
        },
      ],
    },
  ];
function F() {
  return (0, r.jsx)(`div`, {
    className: `rkl-demo`,
    children: (0, r.jsx)(C, {
      queries: P,
      model: { id: `rerank`, name: `Reranker`, subtitle: `Cross-encoder` },
      topK: 3,
    }),
  });
}
export { F as default };

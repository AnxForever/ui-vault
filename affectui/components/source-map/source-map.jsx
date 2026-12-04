import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t(),
  i = (e, t, n) => Math.min(n, Math.max(t, e)),
  a = 700,
  o = 650,
  s = 3200,
  c = 460,
  l = [`blue`, `purple`, `teal`, `orange`, `pink`, `green`],
  u = (e) =>
    typeof e.value == `boolean` || typeof e.value == `number`
      ? String(e.value)
      : (e.value ?? e.quote),
  d = (e) =>
    typeof e.value == `string` ||
    typeof e.value == `number` ||
    typeof e.value == `boolean`
      ? String(e.value)
      : (e.quote ?? ``),
  f = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  p = (e) => {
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
function m({ id: e, busy: t }) {
  return (0, r.jsx)(`span`, {
    className: `ui-smp__mark`,
    "data-busy": t ? `` : void 0,
    "aria-hidden": `true`,
    children: p(e).map((e, t) =>
      (0, r.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${f[t]}ms` } },
        t,
      ),
    ),
  });
}
var h = { width: 12, height: 12, viewBox: `0 0 24 24`, "aria-hidden": !0 },
  g = () =>
    (0, r.jsxs)(`svg`, {
      ...h,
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
      ...h,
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
      width: `16`,
      height: `16`,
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
    });
function b(e, t) {
  let n = e.toLowerCase(),
    r = [];
  return (
    t.forEach((t, i) => {
      let a = t.quote?.trim();
      if (!a) return;
      let o = e.indexOf(a);
      if ((o < 0 && (o = n.indexOf(a.toLowerCase())), o < 0)) return;
      let s = r.find((e) => o < e.end && e.start < o + a.length);
      s
        ? s.fields.push(i)
        : r.push({ start: o, end: o + a.length, fields: [i] });
    }),
    r.sort((e, t) => e.start - t.start)
  );
}
function x({ id: e, children: t, className: i }) {
  let [a, o] = (0, n.useState)(null),
    s = (0, n.useRef)({ id: e, node: t });
  return (
    (0, n.useEffect)(() => {
      if (s.current.id === e) return;
      o(s.current);
      let t = window.setTimeout(() => o(null), c);
      return () => window.clearTimeout(t);
    }, [e]),
    (0, n.useEffect)(() => {
      s.current = { id: e, node: t };
    }),
    (0, r.jsxs)(`div`, {
      className: [`ui-smp__swap`, i].filter(Boolean).join(` `),
      children: [
        a &&
          a.id !== e &&
          (0, r.jsx)(
            `div`,
            {
              className: `ui-smp__swap-layer`,
              "data-leave": ``,
              "aria-hidden": `true`,
              children: a.node,
            },
            `old-${a.id}`,
          ),
        (0, r.jsx)(
          `div`,
          {
            className: `ui-smp__swap-layer`,
            "data-enter": a ? `` : void 0,
            children: t,
          },
          e,
        ),
      ],
    })
  );
}
function S({ docs: e, model: t, autoPlay: f = !0, className: p }) {
  let h = e.length,
    [S, w] = (0, n.useState)(0),
    T = h ? e[Math.min(S, h - 1)] : void 0,
    E = T?.fields ?? [],
    D = (0, n.useMemo)(() => (T ? b(T.text, T.fields) : []), [T]),
    O = (0, n.useMemo)(() => new Set(D.flatMap((e) => e.fields)), [D]),
    [k, A] = (0, n.useState)(!1);
  (0, n.useEffect)(() => {
    let e = window.matchMedia(`(prefers-reduced-motion: reduce)`),
      t = () => A(e.matches);
    return (
      t(),
      e.addEventListener(`change`, t),
      () => e.removeEventListener(`change`, t)
    );
  }, []);
  let [j, M] = (0, n.useState)(f),
    [N, P] = (0, n.useState)(null);
  (0, n.useEffect)(() => {
    (P(null), H.current?.scrollTo({ top: 0 }));
  }, [T?.id]);
  let [F, I] = (0, n.useState)(0),
    L = k ? E.length : F;
  (0, n.useEffect)(() => {
    if (!T || k || !j) return;
    let e = F >= E.length;
    if (e && N) return;
    let t = window.setTimeout(
      () => {
        e ? h > 1 && (I(0), w((e) => (e + 1) % h)) : I((e) => e + 1);
      },
      e ? s : F === 0 ? a : o,
    );
    return () => window.clearTimeout(t);
  }, [T, F, E.length, j, k, h, N]);
  let R = (e) => {
      h && (w((t) => (t + e + h) % h), I(j && !k ? 0 : 2 ** 53 - 1));
    },
    z = !k && j && L < E.length,
    B = (0, n.useRef)(null),
    V = (0, n.useRef)(null),
    H = (0, n.useRef)(null),
    U = (0, n.useRef)(new Map()),
    W = (0, n.useRef)(new Map()),
    [G, K] = (0, n.useState)([]),
    [q, J] = (0, n.useState)({ w: 0, h: 0 }),
    [Y, X] = (0, n.useState)(!1);
  ((0, n.useEffect)(() => {
    X(!0);
    let e = window.setTimeout(() => X(!1), c);
    return () => window.clearTimeout(e);
  }, [T?.id]),
    (0, n.useLayoutEffect)(() => {
      let e = B.current;
      if (!e || !T) return;
      let t = () => {
        let t = e.getBoundingClientRect(),
          n = e.offsetWidth ? t.width / e.offsetWidth : 1,
          r =
            getComputedStyle(e).getPropertyValue(`--ui-smp-stacked`).trim() ===
            `1`,
          a = V.current?.getBoundingClientRect(),
          o = H.current?.getBoundingClientRect(),
          s = [];
        if (!r && a) {
          let e = (a.right - t.left) / n;
          E.forEach((r, a) => {
            if (a >= L || !O.has(a)) return;
            let c = U.current.get(`${T.id}:${r.id}`),
              u = W.current.get(r.id);
            if (!c || !u) return;
            let d = c.getClientRects()[0] ?? c.getBoundingClientRect(),
              f = u.getBoundingClientRect(),
              p = (d.top + d.height / 2 - t.top) / n;
            for (
              o &&
              (p = i(p, (o.top - t.top) / n + 10, (o.bottom - t.top) / n - 10));
              s.some((e) => Math.abs(e.from[1] - p) < 7);
            )
              p += 8;
            let m = (f.left - t.left) / n,
              h = (f.top + f.height / 2 - t.top) / n,
              g = (m - e) * 0.5;
            s.push({
              id: `${T.id}:${r.id}`,
              d: `M${e} ${p}C${e + g} ${p} ${m - g} ${h} ${m} ${h}`,
              from: [e, p],
              to: [m, h],
              tone: l[a % l.length],
            });
          });
        }
        let c = H.current;
        (c &&
          c.toggleAttribute(
            `data-more`,
            c.scrollTop + c.clientHeight < c.scrollHeight - 2,
          ),
          K(s),
          J({ w: e.offsetWidth, h: e.offsetHeight }));
      };
      t();
      let n = new ResizeObserver(t);
      (n.observe(e), V.current && n.observe(V.current));
      let r = 0,
        a = () => {
          (cancelAnimationFrame(r), (r = requestAnimationFrame(t)));
        },
        o = H.current;
      return (
        o?.addEventListener(`scroll`, a, { passive: !0 }),
        () => {
          (n.disconnect(),
            cancelAnimationFrame(r),
            o?.removeEventListener(`scroll`, a));
        }
      );
    }, [T, E, L, O]));
  let Z = N ?? (L > 0 && L <= E.length ? E[L - 1]?.id : void 0);
  (0, n.useEffect)(() => {
    let e = H.current,
      t = T && Z ? U.current.get(`${T.id}:${Z}`) : void 0;
    if (!e || !t || e.scrollHeight <= e.clientHeight + 1) return;
    let n = e.getBoundingClientRect(),
      r = t.getBoundingClientRect();
    (r.top >= n.top + 8 && r.bottom <= n.bottom - 8) ||
      e.scrollTo({
        top: e.scrollTop + (r.top - n.top) - n.height / 2 + r.height / 2,
        behavior: k ? `auto` : `smooth`,
      });
  }, [Z, T, k]);
  let Q = E.filter((e, t) => O.has(t)).length,
    $ = (e) => l[e % l.length];
  return (0, r.jsxs)(`section`, {
    className: [`ui-smp`, p].filter(Boolean).join(` `),
    "aria-label": `${t.name} – source map`,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-source-map`,
        precedence: `default`,
        children: C,
      }),
      T
        ? (0, r.jsxs)(`div`, {
            ref: B,
            className: `ui-smp__stage`,
            "data-hot": N ? `` : void 0,
            children: [
              (0, r.jsx)(`svg`, {
                className: `ui-smp__wires`,
                width: q.w,
                height: q.h,
                viewBox: `0 0 ${q.w || 1} ${q.h || 1}`,
                "aria-hidden": `true`,
                "data-swapping": Y ? `` : void 0,
                children: G.map((e) =>
                  (0, r.jsx)(
                    `path`,
                    {
                      d: e.d,
                      pathLength: 1,
                      className: `ui-smp__wire`,
                      "data-tone": e.tone,
                      "data-hot": N && e.id.endsWith(`:${N}`) ? `` : void 0,
                    },
                    e.id,
                  ),
                ),
              }),
              (0, r.jsx)(`svg`, {
                className: `ui-smp__wires ui-smp__ports`,
                width: q.w,
                height: q.h,
                viewBox: `0 0 ${q.w || 1} ${q.h || 1}`,
                "aria-hidden": `true`,
                "data-swapping": Y ? `` : void 0,
                children: G.flatMap((e) =>
                  [e.from, e.to].map((t, n) =>
                    (0, r.jsx)(
                      `circle`,
                      {
                        cx: t[0],
                        cy: t[1],
                        r: 3.25,
                        className: `ui-smp__port`,
                        "data-tone": e.tone,
                        "data-hot": N && e.id.endsWith(`:${N}`) ? `` : void 0,
                      },
                      `${e.id}${n}`,
                    ),
                  ),
                ),
              }),
              (0, r.jsxs)(`div`, {
                ref: V,
                className: `ui-smp__card ui-smp__doc`,
                children: [
                  (0, r.jsxs)(`div`, {
                    className: `ui-smp__head`,
                    children: [
                      (0, r.jsxs)(x, {
                        id: T.id,
                        className: `ui-smp__head-swap`,
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-smp__logo`,
                            children: T.source?.logo ?? (0, r.jsx)(y, {}),
                          }),
                          (0, r.jsxs)(`span`, {
                            className: `ui-smp__who`,
                            children: [
                              (0, r.jsx)(`b`, {
                                dir: `auto`,
                                title: T.source?.name,
                                children: T.source?.name ?? `Document`,
                              }),
                              (0, r.jsx)(`span`, { children: `Input` }),
                            ],
                          }),
                        ],
                      }),
                      h > 1 &&
                        !k &&
                        (0, r.jsx)(`button`, {
                          type: `button`,
                          className: `ui-smp__icon-btn`,
                          "aria-label": j ? `Pause` : `Play`,
                          onClick: () => M((e) => !e),
                          children: j ? (0, r.jsx)(g, {}) : (0, r.jsx)(_, {}),
                        }),
                    ],
                  }),
                  (0, r.jsx)(`div`, {
                    className: `ui-smp__paper`,
                    children: (0, r.jsx)(`div`, {
                      ref: H,
                      className: `ui-smp__scroll`,
                      children: (0, r.jsxs)(x, {
                        id: T.id,
                        children: [
                          (0, r.jsx)(`p`, {
                            className: `ui-smp__title`,
                            dir: `auto`,
                            title: T.title,
                            children: T.title,
                          }),
                          T.meta &&
                            (0, r.jsx)(`p`, {
                              className: `ui-smp__meta`,
                              dir: `auto`,
                              children: T.meta,
                            }),
                          (0, r.jsx)(`p`, {
                            className: `ui-smp__text`,
                            dir: `auto`,
                            children: ((e, t, n) => {
                              let i = [],
                                a = 0;
                              return (
                                t.forEach((t) => {
                                  t.start > a &&
                                    i.push(e.text.slice(a, t.start));
                                  let o = t.fields[0],
                                    s = e.fields[o],
                                    c = t.fields.map((t) => e.fields[t].id);
                                  (i.push(
                                    (0, r.jsx)(
                                      `mark`,
                                      {
                                        ref: (t) => {
                                          c.forEach((n) => {
                                            t
                                              ? U.current.set(`${e.id}:${n}`, t)
                                              : U.current.delete(
                                                  `${e.id}:${n}`,
                                                );
                                          });
                                        },
                                        className: `ui-smp__quote`,
                                        "data-tone": $(o),
                                        "data-on": t.fields.some((e) => e < n)
                                          ? ``
                                          : void 0,
                                        "data-hot":
                                          N && c.includes(N) ? `` : void 0,
                                        onPointerEnter: () => P(s.id),
                                        onPointerLeave: () => P(null),
                                        children: e.text.slice(t.start, t.end),
                                      },
                                      s.id,
                                    ),
                                  ),
                                    (a = t.end));
                                }),
                                a < e.text.length && i.push(e.text.slice(a)),
                                i
                              );
                            })(T, D, L),
                          }),
                        ],
                      }),
                    }),
                  }),
                  h > 1 &&
                    (0, r.jsx)(`div`, {
                      className: `ui-smp__nav-wrap`,
                      "data-open": k || !j ? `` : void 0,
                      inert: !(k || !j),
                      children: (0, r.jsx)(`div`, {
                        className: `ui-smp__nav-clip`,
                        children: (0, r.jsxs)(`div`, {
                          className: `ui-smp__nav`,
                          children: [
                            (0, r.jsx)(`button`, {
                              type: `button`,
                              className: `ui-smp__icon-btn`,
                              "aria-label": `Previous document`,
                              onClick: () => R(-1),
                              children: (0, r.jsx)(v, { left: !0 }),
                            }),
                            (0, r.jsxs)(`span`, {
                              children: [Math.min(S, h - 1) + 1, ` / `, h],
                            }),
                            (0, r.jsx)(`button`, {
                              type: `button`,
                              className: `ui-smp__icon-btn`,
                              "aria-label": `Next document`,
                              onClick: () => R(1),
                              children: (0, r.jsx)(v, {}),
                            }),
                          ],
                        }),
                      }),
                    }),
                ],
              }),
              (0, r.jsxs)(`div`, {
                className: `ui-smp__card ui-smp__out`,
                children: [
                  (0, r.jsxs)(`div`, {
                    className: `ui-smp__head`,
                    children: [
                      (0, r.jsx)(`span`, {
                        className: `ui-smp__avatar`,
                        children: (0, r.jsx)(m, { id: t.id, busy: z }),
                      }),
                      (0, r.jsxs)(`span`, {
                        className: `ui-smp__who`,
                        children: [
                          (0, r.jsx)(`b`, {
                            dir: `auto`,
                            title: t.name,
                            children: t.name,
                          }),
                          (0, r.jsx)(`span`, {
                            children: t.subtitle ?? `Typed output`,
                          }),
                        ],
                      }),
                      (0, r.jsx)(`span`, {
                        className: `ui-smp__tag`,
                        "data-done": L >= E.length ? `` : void 0,
                        title: `Fields found word for word in the input`,
                        children: E.length
                          ? L >= E.length
                            ? `${Q}/${E.length} from input`
                            : `Reading…`
                          : `No fields`,
                      }),
                    ],
                  }),
                  E.length > 0 &&
                    (0, r.jsx)(`ul`, {
                      className: `ui-smp__fields`,
                      "aria-label": `Fields`,
                      children: E.map((e, t) => {
                        let n = t < L,
                          i = O.has(t);
                        return (0, r.jsx)(
                          `li`,
                          {
                            children: (0, r.jsxs)(`button`, {
                              type: `button`,
                              ref: (t) => {
                                t
                                  ? W.current.set(e.id, t)
                                  : W.current.delete(e.id);
                              },
                              className: `ui-smp__field`,
                              "data-tone": $(t),
                              "data-on": n ? `` : void 0,
                              "data-missing": n && !i ? `` : void 0,
                              "data-hot": N === e.id ? `` : void 0,
                              disabled: !n,
                              title: n && i ? `“${e.quote}”` : void 0,
                              "aria-label": n
                                ? `${e.label}: ${i ? d(e) : `not in input`}`
                                : `${e.label}: reading`,
                              onPointerEnter: () => n && i && P(e.id),
                              onPointerLeave: () => P(null),
                              onFocus: () => n && i && P(e.id),
                              onBlur: () => P(null),
                              children: [
                                (0, r.jsx)(`code`, {
                                  className: `ui-smp__key`,
                                  dir: `ltr`,
                                  children: e.label,
                                }),
                                (0, r.jsx)(`span`, {
                                  className: `ui-smp__type`,
                                  children: e.type,
                                }),
                                (0, r.jsx)(`span`, {
                                  className: `ui-smp__value`,
                                  dir: `auto`,
                                  children: n
                                    ? i
                                      ? (0, r.jsx)(
                                          `span`,
                                          { children: u(e) },
                                          `v`,
                                        )
                                      : (0, r.jsx)(`span`, {
                                          className: `ui-smp__none`,
                                          children: `Not in input`,
                                        })
                                    : (0, r.jsx)(`i`, {
                                        className: `ui-smp__skel`,
                                      }),
                                }),
                              ],
                            }),
                          },
                          `${T.id}:${e.id}`,
                        );
                      }),
                    }),
                ],
              }),
              (0, r.jsx)(`p`, {
                className: `ui-smp__sr`,
                "aria-live": `polite`,
                children:
                  L >= E.length
                    ? `${T.title}: ${Q} of ${E.length} fields found in the input`
                    : ``,
              }),
            ],
          })
        : (0, r.jsx)(`p`, {
            className: `ui-smp__empty`,
            children: `No documents yet`,
          }),
    ],
  });
}
var C = `/* CSS extracted to .css */`,
  w = [
    {
      id: `invoice`,
      source: {
        name: `Gmail`,
        logo: (0, r.jsx)(
          () =>
            (0, r.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `52 42 88 66`,
              children: [
                (0, r.jsx)(`path`, {
                  fill: `#4285F4`,
                  d: `M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6`,
                }),
                (0, r.jsx)(`path`, {
                  fill: `#34A853`,
                  d: `M120 108h14c3.32 0 6-2.69 6-6V59l-20 15`,
                }),
                (0, r.jsx)(`path`, {
                  fill: `#FBBC04`,
                  d: `M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2`,
                }),
                (0, r.jsx)(`path`, {
                  fill: `#EA4335`,
                  d: `M72 74V48l24 18 24-18v26L96 92`,
                }),
                (0, r.jsx)(`path`, {
                  fill: `#C5221F`,
                  d: `M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2`,
                }),
              ],
            }),
          {},
        ),
      },
      title: `Invoice INV-20418 – November retainer`,
      meta: `billing@northwind.example · Nov 30`,
      text: `Hi team,

please find attached invoice INV-20418 for the November retainer. The total due is $4,280.00, payable by December 15, 2026 by bank transfer to the account ending in 7731.

Thanks,
Mara Lindqvist – Northwind Studio`,
      fields: [
        {
          id: `vendor`,
          label: `vendor`,
          type: `string`,
          value: `Northwind Studio`,
          quote: `Northwind Studio`,
        },
        {
          id: `invoice`,
          label: `invoice_no`,
          type: `string`,
          value: `INV-20418`,
          quote: `invoice INV-20418`,
        },
        {
          id: `amount`,
          label: `amount`,
          type: `number`,
          value: `4280.00`,
          quote: `$4,280.00`,
        },
        {
          id: `due`,
          label: `due_date`,
          type: `date`,
          value: `2026-12-15`,
          quote: `December 15, 2026`,
        },
        {
          id: `account`,
          label: `account_last4`,
          type: `string`,
          value: `7731`,
          quote: `ending in 7731`,
        },
        { id: `po`, label: `po_number`, type: `string` },
      ],
    },
    {
      id: `order`,
      source: {
        name: `Intercom`,
        logo: (0, r.jsx)(
          () =>
            (0, r.jsxs)(`svg`, {
              viewBox: `0 0 24 24`,
              "aria-hidden": `true`,
              children: [
                (0, r.jsx)(`rect`, {
                  width: `24`,
                  height: `24`,
                  rx: `6`,
                  fill: `#1F8DED`,
                }),
                (0, r.jsx)(`rect`, {
                  x: `4`,
                  y: `4`,
                  width: `16`,
                  height: `16`,
                  rx: `2`,
                  fill: `#fff`,
                }),
                (0, r.jsx)(`path`, {
                  transform: `translate(3.5 3.5) scale(0.7083)`,
                  fill: `#1F8DED`,
                  d: `M21 0H3C1.343 0 0 1.343 0 3v18c0 1.658 1.343 3 3 3h18c1.658 0 3-1.342 3-3V3c0-1.657-1.342-3-3-3zm-5.801 4.399c0-.44.36-.8.802-.8.44 0 .8.36.8.8v10.688c0 .442-.36.801-.8.801-.443 0-.802-.359-.802-.801V4.399zM11.2 3.994c0-.44.357-.799.8-.799s.8.359.8.799v11.602c0 .44-.357.8-.8.8s-.8-.36-.8-.8V3.994zm-4 .405c0-.44.359-.8.799-.8.443 0 .802.36.802.8v10.688c0 .442-.36.801-.802.801-.44 0-.799-.359-.799-.801V4.399zM3.199 6c0-.442.36-.8.802-.8.44 0 .799.358.799.8v7.195c0 .441-.359.8-.799.8-.443 0-.802-.36-.802-.8V6zM20.52 18.202c-.123.105-3.086 2.593-8.52 2.593-5.433 0-8.397-2.486-8.521-2.593-.335-.288-.375-.792-.086-1.128.285-.334.79-.375 1.125-.09.047.041 2.693 2.211 7.481 2.211 4.848 0 7.456-2.186 7.479-2.207.334-.289.839-.25 1.128.086.289.336.25.84-.086 1.128zm.281-5.007c0 .441-.36.8-.801.8-.441 0-.801-.36-.801-.8V6c0-.442.361-.8.801-.8.441 0 .801.357.801.8v7.195z`,
                }),
              ],
            }),
          {},
        ),
      },
      title: `My order arrived broken`,
      meta: `Sam Ortega · Order help · 2 min ago`,
      text: `Hey, my order #48213 arrived today and the glass lamp is cracked right down the middle. I'd like my money back please – I don't need a replacement.

You can reach me at sam.ortega@example.com.`,
      fields: [
        {
          id: `order`,
          label: `order_id`,
          type: `string`,
          value: `48213`,
          quote: `#48213`,
        },
        {
          id: `product`,
          label: `product`,
          type: `string`,
          value: `Glass lamp`,
          quote: `glass lamp`,
        },
        {
          id: `issue`,
          label: `issue`,
          type: `enum`,
          value: `damaged`,
          quote: `cracked`,
        },
        {
          id: `refund`,
          label: `wants_refund`,
          type: `boolean`,
          value: `true`,
          quote: `I'd like my money back`,
        },
        {
          id: `email`,
          label: `email`,
          type: `string`,
          value: `sam.ortega@example.com`,
          quote: `sam.ortega@example.com`,
        },
        { id: `amount`, label: `order_total`, type: `number` },
      ],
    },
    {
      id: `contract`,
      source: {
        name: `Acme_MSA_v3.pdf`,
        logo: (0, r.jsx)(
          () =>
            (0, r.jsxs)(`svg`, {
              viewBox: `0 0 24 24`,
              "aria-hidden": `true`,
              children: [
                (0, r.jsx)(`rect`, {
                  width: `24`,
                  height: `24`,
                  rx: `6`,
                  fill: `#E5484D`,
                }),
                (0, r.jsx)(`path`, {
                  d: `M7.5 5.5h6l3.5 3.5v9a1 1 0 0 1-1 1h-8.5a1 1 0 0 1-1-1v-11.5a1 1 0 0 1 1-1Z`,
                  fill: `#fff`,
                }),
                (0, r.jsx)(`path`, {
                  d: `M13.5 5.5V9H17`,
                  fill: `none`,
                  stroke: `#E5484D`,
                  strokeWidth: `1`,
                  strokeLinejoin: `round`,
                  opacity: `0.45`,
                }),
                (0, r.jsx)(`path`, {
                  d: `M9 12.5h5M9 15h3.5`,
                  stroke: `#E5484D`,
                  strokeWidth: `1.2`,
                  strokeLinecap: `round`,
                }),
              ],
            }),
          {},
        ),
      },
      title: `Master services agreement – §4 Term and fees`,
      meta: `Page 2 of 14`,
      text: `4.1 This Agreement starts on January 1, 2027 and runs for an initial term of 24 months.
4.2 Either party may end it with 60 days' written notice.
4.3 Fees rise by no more than 5% per year, on each anniversary of the start date.`,
      fields: [
        {
          id: `start`,
          label: `start_date`,
          type: `date`,
          value: `2027-01-01`,
          quote: `January 1, 2027`,
        },
        {
          id: `term`,
          label: `term_months`,
          type: `number`,
          value: `24`,
          quote: `24 months`,
        },
        {
          id: `notice`,
          label: `notice_days`,
          type: `number`,
          value: `60`,
          quote: `60 days'`,
        },
        {
          id: `cap`,
          label: `fee_cap_pct`,
          type: `number`,
          value: `5`,
          quote: `5% per year`,
        },
        { id: `renew`, label: `auto_renews`, type: `boolean` },
      ],
    },
  ];
function T() {
  return (0, r.jsx)(`div`, {
    className: `smp-demo`,
    children: (0, r.jsx)(S, {
      docs: w,
      model: {
        id: `field-extractor`,
        name: `Field extractor`,
        subtitle: `Typed output`,
      },
    }),
  });
}
export { T as default };

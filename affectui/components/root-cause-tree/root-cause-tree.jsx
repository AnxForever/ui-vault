import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t(),
  i = 84,
  a = 12,
  o = 44,
  s = 8,
  c = 150,
  l = 184,
  u = 204,
  d = 232,
  f = 300,
  p = 47,
  m = (e) => String(e).padStart(2, `0`),
  h = (e) => {
    let t = Math.max(0, Math.round(e / 1e3));
    return t >= 3600
      ? `${Math.floor(t / 3600)}:${m(Math.floor((t % 3600) / 60))}:${m(t % 60)}`
      : `${Math.floor(t / 60)}:${m(t % 60)}`;
  },
  g = (e) => `${e} ${e === 1 ? `hypothesis` : `hypotheses`}`,
  _ = (e, t, n) =>
    e
      ? n
        ? `${t}/${e} ruled out`
        : `${g(e)} · ${t} ruled out`
      : `No hypotheses yet`,
  v = new Map(),
  y,
  b = (e, t) => {
    let n = `${+!!t}${e}`,
      r = v.get(n);
    if (r !== void 0) return r;
    y === void 0 &&
      (y =
        typeof document < `u`
          ? document.createElement(`canvas`).getContext(`2d`)
          : null);
    let i = e.length * 7.4;
    return (
      y &&
        ((y.font = `500 13px Inter, InterVariable, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`),
        (i = y.measureText(e).width)),
      v.set(n, i),
      i
    );
  };
function x(e, t = 0) {
  let n = [],
    r = (e, t) => {
      let i = Math.min(
        t === 0 ? f : d,
        Math.ceil(b(e.title, t === 0) + (e.icon ? p : 22)),
      );
      n[t] = Math.max(n[t] ?? 0, i, t === 0 ? u : c);
      for (let n of e.children ?? []) r(n, t + 1);
    };
  r(e, 0);
  let i = Math.max(...n.slice(1)),
    s = t ? Math.max(c, Math.min(t, Math.max(l, i))) : i;
  for (let e = 1; e < n.length; e++) n[e] = s;
  let m = new Map(),
    h = (e, t) => {
      let r = e.children ?? [],
        i =
          r.reduce((e, n) => e + h(n, t + 1), 0) +
          Math.max(0, r.length - 1) * a,
        o = Math.max(n[t], i);
      return (m.set(e, o), o);
    },
    g = h(e, 0),
    _ = [],
    v = (e, t, r, i) => {
      let o = m.get(e),
        s = {
          c: e,
          depth: t,
          cx: r + o / 2,
          y: t * 128,
          w: n[t],
          parent: i,
          kids: [],
          path: !1,
        };
      _.push(s);
      let c = e.children ?? [],
        l =
          r +
          (o -
            (c.reduce((e, t) => e + m.get(t), 0) +
              Math.max(0, c.length - 1) * a)) /
            2;
      for (let e of c) (s.kids.push(v(e, t + 1, l, s)), (l += m.get(e) + a));
      return s;
    },
    y = v(e, 0, 0);
  for (let e of _)
    if ((e.c.status ?? `open`) === `confirmed` && e.depth !== 0)
      for (let t = e; t; t = t.parent) t.path = !0;
  return { all: _, top: y, width: g, height: n.length * 128 - o };
}
var S = (e) => {
    let t = e.parent,
      n = e.cx,
      r = e.y,
      a = t.cx,
      c = t.y + i,
      l = c + o * 0.62;
    if (Math.abs(n - a) < 1) return `M${n} ${r}V${c}`;
    let u = Math.sign(a - n),
      d = Math.min(s, Math.abs(a - n) / 2, r - l, l - c);
    return `M${n} ${r}V${l + d}Q${n} ${l} ${n + u * d} ${l}H${a - u * d}Q${a} ${l} ${a} ${l - d}V${c}`;
  },
  C = () =>
    (0, r.jsxs)(`svg`, {
      width: `16`,
      height: `16`,
      viewBox: `0 0 16 16`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M8 5.2v2.3M4 10.5V8.6h8v1.9`,
          stroke: `currentColor`,
          strokeWidth: `1.5`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          opacity: `0.45`,
        }),
        (0, r.jsx)(`rect`, {
          x: `5.4`,
          y: `1.6`,
          width: `5.2`,
          height: `3.6`,
          rx: `1.2`,
          fill: `currentColor`,
        }),
        (0, r.jsx)(`circle`, {
          cx: `4`,
          cy: `12.4`,
          r: `1.9`,
          fill: `currentColor`,
        }),
        (0, r.jsx)(`circle`, {
          cx: `12`,
          cy: `12.4`,
          r: `1.9`,
          fill: `currentColor`,
        }),
      ],
    }),
  w = () =>
    (0, r.jsxs)(`svg`, {
      className: `ui-rct__spin`,
      width: `10`,
      height: `10`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`circle`, {
          cx: `12`,
          cy: `12`,
          r: `8.5`,
          stroke: `currentColor`,
          strokeOpacity: `0.25`,
          strokeWidth: `3`,
        }),
        (0, r.jsx)(`path`, {
          d: `M12 3.5A8.5 8.5 0 0 1 20.5 12`,
          stroke: `currentColor`,
          strokeLinecap: `round`,
          strokeWidth: `3`,
        }),
      ],
    }),
  T = ({ status: e }) =>
    e === `checking`
      ? (0, r.jsx)(w, {})
      : e === `ruled-out`
        ? (0, r.jsx)(`svg`, {
            width: `10`,
            height: `10`,
            viewBox: `0 0 24 24`,
            fill: `none`,
            "aria-hidden": `true`,
            children: (0, r.jsx)(`path`, {
              d: `M18 6L6 18M6 6l12 12`,
              stroke: `currentColor`,
              strokeWidth: `2.6`,
              strokeLinecap: `round`,
            }),
          })
        : e === `confirmed`
          ? (0, r.jsx)(`svg`, {
              width: `10`,
              height: `10`,
              viewBox: `0 0 24 24`,
              "aria-hidden": `true`,
              children: (0, r.jsx)(`circle`, {
                cx: `12`,
                cy: `12`,
                r: `7`,
                fill: `currentColor`,
              }),
            })
          : (0, r.jsx)(`svg`, {
              width: `10`,
              height: `10`,
              viewBox: `0 0 24 24`,
              fill: `none`,
              "aria-hidden": `true`,
              children: (0, r.jsx)(`circle`, {
                cx: `12`,
                cy: `12`,
                r: `7`,
                stroke: `currentColor`,
                strokeWidth: `2.4`,
              }),
            }),
  E = () =>
    (0, r.jsxs)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M13.9248 21H10.0752C5.44476 21 3.12955 21 2.27636 19.4939C1.42317 17.9879 2.60736 15.9914 4.97574 11.9985L6.90057 8.75333C9.17559 4.91778 10.3131 3 12 3C13.6869 3 14.8244 4.91777 17.0994 8.75332L19.0243 11.9985C21.3926 15.9914 22.5768 17.9879 21.7236 19.4939C20.8704 21 18.5552 21 13.9248 21Z`,
          stroke: `currentColor`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeWidth: `2`,
        }),
        (0, r.jsx)(`path`, {
          d: `M12 9V13`,
          stroke: `currentColor`,
          strokeLinecap: `round`,
          strokeWidth: `2.2`,
        }),
        (0, r.jsx)(`path`, {
          d: `M12 16.8V17`,
          stroke: `currentColor`,
          strokeLinecap: `round`,
          strokeWidth: `2.6`,
        }),
      ],
    }),
  D = () =>
    (0, r.jsxs)(`svg`, {
      width: `11`,
      height: `11`,
      viewBox: `0 0 12 12`,
      fill: `none`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M2.4 1.9c0-.55.45-1 1-1h3.4l2.8 2.8v6.4c0 .55-.45 1-1 1H3.4c-.55 0-1-.45-1-1Z`,
          fill: `currentColor`,
          opacity: `0.45`,
        }),
        (0, r.jsx)(`path`, {
          d: `M6.8.9v1.9c0 .5.4.9.9.9h1.9Z`,
          fill: `currentColor`,
        }),
      ],
    }),
  O = (e) => e.split(`/`).filter(Boolean).pop() ?? e;
function k({ files: e }) {
  return (0, r.jsxs)(r.Fragment, {
    children: [
      (0, r.jsxs)(`span`, {
        className: `ui-rct__file`,
        title: e.join(`
`),
        children: [
          (0, r.jsx)(D, {}),
          (0, r.jsx)(`span`, {
            className: `ui-rct__file-name`,
            children: O(e[0]),
          }),
        ],
      }),
      e.length > 1 &&
        (0, r.jsxs)(`span`, {
          className: `ui-rct__file-more`,
          children: [`+`, e.length - 1],
        }),
    ],
  });
}
var A = {
  open: `Not checked`,
  checking: `Checking`,
  "ruled-out": `Ruled out`,
  confirmed: `Confirmed`,
};
function j({
  failure: e,
  onAction: t,
  formatTime: s = h,
  title: c = `Root cause`,
  className: l,
}) {
  let u = (0, n.useRef)(null),
    [d, f] = (0, n.useState)(0);
  (0, n.useLayoutEffect)(() => {
    let e = u.current;
    if (!e) return;
    f(e.clientWidth);
    let t = new ResizeObserver(() => f(e.clientWidth));
    return (t.observe(e), () => t.disconnect());
  }, []);
  let p = (e) =>
      e.children?.length ? e.children.reduce((e, t) => e + p(t), 0) : 1,
    m = Math.max(1, p(e)),
    {
      all: v,
      top: y,
      width: b,
      height: O,
    } = x(e, d ? Math.floor((d - (m - 1) * a) / m) : 0),
    j = d > 0 && d < b,
    N = Math.max(0, ((d || b) - b) / 2),
    P = v.filter((e) => e.depth > 0),
    F = (e) => e.c.status ?? `open`,
    I = P.filter((e) => F(e) === `ruled-out`).length,
    L = P.some((e) => F(e) === `checking`),
    R = P.filter((e) => F(e) === `confirmed` && !e.kids.length),
    z = y.kids.some((e) => F(e) === `confirmed`),
    B = (e) => F(e) === `confirmed` && !e.kids.length,
    [V, H] = (0, n.useState)(null),
    U =
      v.find((e) => e.c.id === V) ??
      P.find((e) => F(e) === `checking`) ??
      R[0] ??
      y,
    [W, G] = (0, n.useState)(null),
    K = v.find((e) => e.c.id === W) ?? y,
    q = (e) => {
      (G(e.c.id),
        u.current?.querySelector(`[data-id="${CSS.escape(e.c.id)}"]`)?.focus());
    },
    J = (e) => {
      let t = K,
        n = v,
        r = n.indexOf(t),
        i = v.filter((e) => e.depth === t.depth).sort((e, t) => e.cx - t.cx),
        a = i.indexOf(t),
        o;
      if (e.key === `ArrowDown`) o = j ? n[r + 1] : t.kids[0];
      else if (e.key === `ArrowUp`) o = j ? n[r - 1] : t.parent;
      else if (e.key === `ArrowRight`) o = j ? t.kids[0] : i[a + 1];
      else if (e.key === `ArrowLeft`) o = j ? t.parent : i[a - 1];
      else if (e.key === `Home`) o = n[0];
      else if (e.key === `End`) o = n[n.length - 1];
      else if (e.key === `Enter` || e.key === ` `) {
        (e.preventDefault(), H(V === t.c.id ? null : t.c.id));
        return;
      } else if (e.key === `Escape` && V) {
        (e.preventDefault(), H(null));
        return;
      }
      o && (e.preventDefault(), q(o));
    },
    Y = (t) => {
      let n = F(t),
        i = t.depth === 0,
        a = i
          ? `${t.c.title}, failed${z ? `, root cause found` : L ? `, investigating` : ``}`
          : `${t.c.title}, ${B(t) ? `root cause` : A[n].toLowerCase()}${t.kids.length ? `, ${(t.c.gate ?? `or`) === `and` ? `all` : `any`} of ${t.kids.length} below` : ``}`;
      return (0, r.jsxs)(
        `div`,
        {
          role: `treeitem`,
          "aria-level": t.depth + 1,
          "aria-setsize": t.parent ? t.parent.kids.length : 1,
          "aria-posinset": t.parent ? t.parent.kids.indexOf(t) + 1 : 1,
          "aria-selected": U === t,
          "aria-label": a,
          tabIndex: K === t ? 0 : -1,
          "data-id": t.c.id,
          "data-status": i ? `failed` : n,
          "data-root": i ? `` : void 0,
          "data-path": t.path ? `` : void 0,
          "data-dim": V && V !== t.c.id ? `` : void 0,
          className: `ui-rct__card`,
          style: j
            ? { "--ui-rct-depth": t.depth }
            : { left: N + t.cx - t.w / 2, top: t.y, width: t.w },
          onFocus: () => G(t.c.id),
          onClick: () => H(V === t.c.id ? null : t.c.id),
          children: [
            (0, r.jsxs)(`span`, {
              className: `ui-rct__card-in`,
              children: [
                (0, r.jsxs)(`span`, {
                  className: `ui-rct__card-top`,
                  children: [
                    t.c.icon &&
                      (0, r.jsx)(`span`, {
                        className: `ui-rct__tile`,
                        children: t.c.icon,
                      }),
                    (0, r.jsx)(`span`, {
                      className: `ui-rct__name`,
                      dir: `auto`,
                      title: t.c.title,
                      children: t.c.title,
                    }),
                    j &&
                      t.kids.length > 0 &&
                      (0, r.jsx)(`span`, {
                        className: `ui-rct__gate ui-rct__gate--inline`,
                        children: (t.c.gate ?? `or`).toUpperCase(),
                      }),
                  ],
                }),
                (0, r.jsx)(`span`, {
                  className: `ui-rct__files`,
                  children: t.c.files?.length
                    ? (0, r.jsx)(k, { files: t.c.files })
                    : null,
                }),
              ],
            }),
            (0, r.jsxs)(`span`, {
              className: `ui-rct__meta`,
              children: [
                (0, r.jsx)(`span`, {
                  className: `ui-rct__glyph`,
                  children: i
                    ? (0, r.jsx)(E, {})
                    : (0, r.jsx)(T, { status: n }),
                }),
                i
                  ? (0, r.jsxs)(r.Fragment, {
                      children: [
                        (0, r.jsx)(`span`, {
                          className: `ui-rct__badge`,
                          "data-kind": `failed`,
                          children: `Failed`,
                        }),
                        (0, r.jsx)(`span`, {
                          className: `ui-rct__detail`,
                          dir: `auto`,
                          children: e.detail,
                        }),
                        z
                          ? (0, r.jsx)(
                              `span`,
                              {
                                className: `ui-rct__badge`,
                                "data-kind": `found`,
                                children: `Cause found`,
                              },
                              `found`,
                            )
                          : L
                            ? (0, r.jsx)(`span`, {
                                className: `ui-rct__state ui-rct__state--live`,
                                children: `Investigating`,
                              })
                            : null,
                      ],
                    })
                  : B(t)
                    ? (0, r.jsx)(
                        `span`,
                        {
                          className: `ui-rct__badge`,
                          "data-kind": `root`,
                          children: `Root cause`,
                        },
                        `root`,
                      )
                    : (0, r.jsxs)(`span`, {
                        className: `ui-rct__state`,
                        "data-status": n,
                        children: [
                          A[n],
                          n !== `open` &&
                            n !== `checking` &&
                            t.c.at !== void 0 &&
                            ` · ${s(t.c.at)}`,
                        ],
                      }),
              ],
            }),
          ],
        },
        t.c.id,
      );
    },
    X = F(U),
    Z = (0, n.useRef)(null),
    [Q, $] = (0, n.useState)(void 0);
  (0, n.useLayoutEffect)(() => {
    let e = Z.current;
    if (!e) return;
    $(e.offsetHeight);
    let t = new ResizeObserver(() => $(e.offsetHeight));
    return (t.observe(e), () => t.disconnect());
  }, [U.c.id]);
  let ee = t && B(U);
  return (0, r.jsxs)(`div`, {
    className: [`ui-rct`, l].filter(Boolean).join(` `),
    "data-narrow": j ? `` : void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-root-cause-tree`,
        precedence: `default`,
        children: M,
      }),
      (0, r.jsxs)(`header`, {
        className: `ui-rct__head`,
        children: [
          (0, r.jsx)(`span`, {
            className: `ui-rct__mark`,
            children: (0, r.jsx)(C, {}),
          }),
          (0, r.jsx)(`span`, {
            className: `ui-rct__title`,
            dir: `auto`,
            children: c,
          }),
          (0, r.jsxs)(`span`, {
            className: `ui-rct__live`,
            "data-on": L ? `` : void 0,
            "aria-hidden": !L || void 0,
            children: [(0, r.jsx)(w, {}), `Investigating`],
          }),
          (0, r.jsx)(`span`, {
            className: `ui-rct__sum`,
            "aria-live": `polite`,
            children: _(P.length, I, j),
          }),
        ],
      }),
      (0, r.jsxs)(`div`, {
        ref: u,
        className: `ui-rct__tree`,
        role: `tree`,
        "aria-label": `Why ${e.title}`,
        style: j ? void 0 : { height: O },
        onKeyDown: J,
        children: [
          !j &&
            d > 0 &&
            (0, r.jsxs)(`svg`, {
              className: `ui-rct__lines`,
              width: d,
              height: O,
              "aria-hidden": `true`,
              children: [
                P.map((e) =>
                  (0, r.jsx)(
                    `path`,
                    {
                      className: `ui-rct__line`,
                      "data-status": F(e),
                      d: S(e),
                      transform: `translate(${N} 0)`,
                    },
                    e.c.id,
                  ),
                ),
                P.filter((e) => e.path).map((e) =>
                  (0, r.jsx)(
                    `path`,
                    {
                      className: `ui-rct__line ui-rct__line--path`,
                      d: S(e),
                      pathLength: 1,
                      transform: `translate(${N} 0)`,
                      style: {
                        "--ui-rct-step":
                          Math.max(...v.map((e) => e.depth)) - e.depth,
                      },
                    },
                    `${e.c.id}:path`,
                  ),
                ),
              ],
            }),
          !j &&
            d > 0 &&
            v
              .filter((e) => e.kids.length > 0)
              .map((e) =>
                (0, r.jsx)(
                  `span`,
                  {
                    className: `ui-rct__gate`,
                    "data-path": e.kids.some((e) => e.path) ? `` : void 0,
                    style: { left: N + e.cx, top: e.y + i + o * 0.31 },
                    title:
                      (e.c.gate ?? `or`) === `and`
                        ? `All of these together`
                        : `Any one of these`,
                    children: (e.c.gate ?? `or`).toUpperCase(),
                  },
                  `${e.c.id}:gate`,
                ),
              ),
          (j || d > 0) && v.map(Y),
        ],
      }),
      (0, r.jsx)(`section`, {
        className: `ui-rct__panel`,
        "aria-label": `Evidence`,
        "aria-live": `polite`,
        "data-status": U === y ? `failed` : X,
        style: { height: Q },
        children: (0, r.jsxs)(
          `div`,
          {
            className: `ui-rct__panel-in`,
            ref: Z,
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-rct__panel-head`,
                children: [
                  U.c.icon
                    ? (0, r.jsx)(`span`, {
                        className: `ui-rct__tile`,
                        children: U.c.icon,
                      })
                    : (0, r.jsx)(`span`, {
                        className: `ui-rct__glyph`,
                        children:
                          U === y
                            ? (0, r.jsx)(E, {})
                            : (0, r.jsx)(T, { status: X }),
                      }),
                  (0, r.jsx)(`span`, {
                    className: `ui-rct__panel-name`,
                    dir: `auto`,
                    children: U.c.title,
                  }),
                  U !== y &&
                    (0, r.jsxs)(`span`, {
                      className: `ui-rct__panel-meta`,
                      children: [
                        B(U) ? `Root cause` : A[X],
                        U.c.at !== void 0 &&
                          X !== `open` &&
                          X !== `checking` &&
                          ` · ${s(U.c.at)}`,
                      ],
                    }),
                ],
              }),
              (0, r.jsxs)(`div`, {
                className: `ui-rct__panel-card`,
                children: [
                  U.c.verdict
                    ? (0, r.jsx)(`p`, {
                        className: `ui-rct__verdict`,
                        dir: `auto`,
                        children: U.c.verdict,
                      })
                    : (0, r.jsx)(`p`, {
                        className: `ui-rct__verdict ui-rct__verdict--quiet`,
                        children:
                          U === y
                            ? z
                              ? ``
                              : P.length
                                ? `${g(P.length)} to check.`
                                : `No hypotheses yet.`
                            : X === `checking`
                              ? `Checking this now…`
                              : `Not checked yet.`,
                      }),
                  U.c.files?.length
                    ? (0, r.jsx)(`ul`, {
                        className: `ui-rct__panel-files`,
                        "aria-label": `Files`,
                        children: U.c.files.map((e, t) =>
                          (0, r.jsxs)(
                            `li`,
                            {
                              className: `ui-rct__file`,
                              title: e,
                              children: [
                                (0, r.jsx)(D, {}),
                                (0, r.jsx)(`span`, {
                                  className: `ui-rct__file-name`,
                                  dir: `auto`,
                                  children: e,
                                }),
                              ],
                            },
                            `${t}:${e}`,
                          ),
                        ),
                      })
                    : null,
                  U.c.evidence &&
                    (0, r.jsxs)(`div`, {
                      className: `ui-rct__evidence`,
                      children: [
                        (0, r.jsxs)(`span`, {
                          className: `ui-rct__label`,
                          children: [
                            U.c.evidence.kind,
                            U.c.evidence.source &&
                              (0, r.jsx)(`span`, {
                                className: `ui-rct__source`,
                                children: U.c.evidence.source,
                              }),
                          ],
                        }),
                        (0, r.jsx)(`pre`, {
                          className: `ui-rct__code`,
                          tabIndex: 0,
                          "aria-label": U.c.evidence.kind,
                          children: U.c.evidence.content,
                        }),
                      ],
                    }),
                ],
              }),
              ee &&
                (0, r.jsxs)(`div`, {
                  className: `ui-rct__actions`,
                  children: [
                    (0, r.jsx)(`button`, {
                      type: `button`,
                      className: `ui-rct__btn`,
                      onClick: () => t(U.c, `retry`),
                      children: `Retry from here`,
                    }),
                    (0, r.jsx)(`button`, {
                      type: `button`,
                      className: `ui-rct__btn ui-rct__btn--primary`,
                      onClick: () => t(U.c, `fix`),
                      children: `Fix it`,
                    }),
                  ],
                }),
            ],
          },
          U.c.id,
        ),
      }),
    ],
  });
}
var M = `/* CSS extracted to .css */`,
  N = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      style: { color: `var(--ui-rct-strong, #181717)` },
      children: (0, r.jsx)(`path`, {
        d: `M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12`,
      }),
    }),
  P = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`rect`, {
          width: `24`,
          height: `24`,
          rx: `6`,
          fill: `#635BFF`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#fff`,
          transform: `translate(5 5) scale(0.5833)`,
          d: `M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z`,
        }),
      ],
    }),
  F = {
    id: `failure`,
    title: `Checkout tests failing`,
    icon: (0, r.jsx)(
      () =>
        (0, r.jsxs)(`svg`, {
          viewBox: `0 0 24 24`,
          fill: `none`,
          "aria-hidden": `true`,
          style: { color: `var(--ui-rct-strong, #000)` },
          children: [
            (0, r.jsx)(`rect`, {
              x: `2.5`,
              y: `3.5`,
              width: `19`,
              height: `17`,
              rx: `4`,
              stroke: `currentColor`,
              strokeWidth: `2`,
            }),
            (0, r.jsx)(`path`, {
              d: `M7 9.5l3 2.5-3 2.5M12.5 15H17`,
              stroke: `currentColor`,
              strokeWidth: `2`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
          ],
        }),
      {},
    ),
    files: [`tests/checkout.test.ts`],
    detail: `4 of 12`,
    gate: `or`,
    children: [
      {
        id: `coupon`,
        title: `Coupon ignored`,
        icon: (0, r.jsx)(P, {}),
        files: [`app/checkout/coupon.ts`, `app/cart/total.ts`],
        gate: `and`,
        verdict: `Both halves are true – the discount goes out wrong and the cart throws it away.`,
        children: [
          {
            id: `percent`,
            title: `Sent as amount`,
            icon: (0, r.jsx)(P, {}),
            files: [`app/checkout/coupon.ts`],
            verdict: `The coupon goes out as 20 – Stripe reads that as $20 off, not 20 %.`,
            evidence: {
              kind: `Diff`,
              source: `app/checkout/coupon.ts`,
              content: `- discounts: [{ coupon: code, amount_off: value }]
+ discounts: [{ coupon: code, percent_off: value }]`,
            },
          },
          {
            id: `recompute`,
            title: `Cart drops it`,
            icon: (0, r.jsx)(N, {}),
            files: [`app/cart/total.ts`, `app/cart/use-cart.ts`],
            verdict: `The cart recomputes its total after the coupon, so the discount is dropped.`,
            evidence: {
              kind: `Log`,
              source: `checkout.test.ts`,
              content: `applyCoupon(LAUNCH20)   total 199.00 → 159.20
updateCart()            total 159.20 → 199.00
✕ expected 159.20, received 199.00`,
            },
          },
        ],
      },
      {
        id: `stripe`,
        title: `Stripe errors`,
        icon: (0, r.jsx)(P, {}),
        files: [`logs/stripe.log`],
        verdict: `Every Stripe call in the run came back fine – 14 of 14 with 200.`,
        evidence: {
          kind: `Tool call`,
          source: `stripe.logs.list`,
          content: `{ "since": "14:02", "status": "error" }
→ 0 results`,
        },
      },
      {
        id: `fixtures`,
        title: `Stale fixtures`,
        icon: (0, r.jsx)(
          () =>
            (0, r.jsxs)(`svg`, {
              viewBox: `0 0 24 24`,
              fill: `none`,
              "aria-hidden": `true`,
              style: { color: `#13b3a0` },
              children: [
                (0, r.jsx)(`ellipse`, {
                  cx: `12`,
                  cy: `5`,
                  rx: `8`,
                  ry: `3`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                }),
                (0, r.jsx)(`path`, {
                  d: `M20 12C20 13.6569 16.4183 15 12 15C7.58172 15 4 13.6569 4 12`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                }),
                (0, r.jsx)(`path`, {
                  d: `M20 5V19C20 20.6569 16.4183 22 12 22C7.58172 22 4 20.6569 4 19V5`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                }),
              ],
            }),
          {},
        ),
        files: [`fixtures/prices.json`],
        verdict: `The fixtures were made this morning – every price ID still matches.`,
        evidence: {
          kind: `Query`,
          source: `fixtures/prices.json`,
          content: `price_monthly   1900   ✓ in Stripe
price_yearly   18000   ✓ in Stripe`,
        },
      },
    ],
  },
  I = [
    { at: 2, id: `stripe`, status: `checking` },
    { at: 4, id: `stripe`, status: `ruled-out` },
    { at: 5, id: `fixtures`, status: `checking` },
    { at: 7, id: `fixtures`, status: `ruled-out` },
    { at: 8, id: `coupon`, status: `checking` },
    { at: 9, id: `percent`, status: `checking` },
    { at: 11, id: `percent`, status: `confirmed` },
    { at: 12, id: `recompute`, status: `checking` },
    { at: 14, id: `recompute`, status: `confirmed` },
    { at: 14, id: `coupon`, status: `confirmed` },
  ],
  L = 900,
  R = 24,
  z = 161e3,
  B = 4e3;
function V(e) {
  let t = new Map();
  for (let n of I)
    n.at <= e && t.set(n.id, { status: n.status, at: z + n.at * B });
  let n = (e) => {
    let r = t.get(e.id);
    return {
      ...e,
      status: r?.status ?? `open`,
      at: r && r.status !== `checking` ? r.at : void 0,
      verdict: r && r.status !== `checking` ? e.verdict : void 0,
      evidence: r && r.status !== `checking` ? e.evidence : void 0,
      children: e.children?.map(n),
    };
  };
  return { ...n(F), detail: F.detail };
}
function H() {
  let [e, t] = (0, n.useState)(0),
    i = (0, n.useRef)(!1);
  (0, n.useEffect)(() => {
    let e = setInterval(() => t((e) => (e >= R ? 0 : e + 1)), L);
    return () => clearInterval(e);
  }, []);
  let a = V(e);
  return (
    i.current && e < 14 && (i.current = !1),
    (0, r.jsx)(`div`, {
      className: `rct-demo`,
      children: (0, r.jsx)(j, {
        failure: {
          ...a,
          detail: i.current ? `Fix pushed – re-running` : a.detail,
        },
        onAction: (n, r) => {
          if (r === `retry`) return t(0);
          ((i.current = !0), t(Math.max(e, 15)));
        },
      }),
    })
  );
}
export { H as default };

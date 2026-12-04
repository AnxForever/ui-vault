import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { t as n } from "./HugeiconsIcon-C2cDExRS.js";
import { t as r } from "./Csv01Icon-Ds3OtOdC.js";
import { n as i, r as a, t as o } from "./FolderOpenIcon-gBHxtNPt.js";
import { t as s } from "./Folder01Icon-CEhnVDRo.js";
import { t as c } from "./Image01Icon-f2njTfyB.js";
import { t as l } from "./Pdf01Icon-BQai0-Yi.js";
/* empty css             */ var u = e(),
  d = t();
function f({
  items: e,
  expanded: t,
  defaultExpanded: n,
  onExpandedChange: r,
  selected: i,
  defaultSelected: a = null,
  onSelect: o,
  guides: s = !0,
  emptyText: c = `Empty`,
  "aria-label": l,
  "aria-labelledby": f,
  className: g,
}) {
  let _ = (0, u.useId)(),
    v = (0, u.useRef)(null),
    y = (0, u.useRef)(new Map()),
    { roots: b, byId: x } = (0, u.useMemo)(() => p(e), [e]),
    [S, C] = (0, u.useState)(() => (Array.isArray(n) ? n : [])),
    w = t === void 0 ? S : Array.isArray(t) ? t : [],
    T = (0, u.useMemo)(() => new Set(w.map(String)), [w]),
    [E, D] = (0, u.useState)(a),
    O = i === void 0 ? E : i,
    [k, A] = (0, u.useState)(null),
    j = (0, u.useRef)(new Set()),
    M = (0, u.useMemo)(() => {
      let e = [],
        t = (n) => {
          for (let r of n) (e.push(r), r.kids && T.has(r.id) && t(r.kids));
        };
      return (t(b), e);
    }, [b, T]),
    N = M.filter((e) => !e.node.disabled),
    P = (e, n) => {
      if (T.has(e) === n) return;
      let i = n ? [...w, e] : w.filter((t) => String(t) !== e);
      (t === void 0 && C(i), r?.(i));
    },
    F = (e) => {
      let n = e.filter((e) => !T.has(e));
      if (!n.length) return;
      let i = [...w, ...n];
      (t === void 0 && C(i), r?.(i));
    },
    I = (e) => {
      e.node.disabled || (i === void 0 && D(e.id), o?.(e.id, e.node));
    },
    L = (e) => {
      e && y.current.get(e)?.focus();
    },
    R = (N.find((e) => e.id === k) ?? N.find((e) => e.id === O) ?? N[0])?.id;
  (0, u.useEffect)(() => {
    let e = document.activeElement;
    if (!e || !v.current?.contains(e) || e.getAttribute(`role`) !== `treeitem`)
      return;
    let t = e.dataset.id,
      n = new Set(M.map((e) => e.id));
    if (!(t && n.has(t))) {
      for (; t && !n.has(t);) t = x.get(t)?.parent;
      t && L(t);
    }
  }, [M, x]);
  let z = (0, u.useRef)({ text: ``, at: 0 }),
    B = (e, t) => {
      let n = Date.now(),
        r = z.current;
      ((r.text = n - r.at > 700 ? e : r.text + e), (r.at = n));
      let i = r.text.toLocaleLowerCase(),
        a = [...i].every((e) => e === i[0]),
        o = a ? i[0] : i,
        s = a ? t + 1 : t;
      for (let e = 0; e < N.length; e++) {
        let t = N[(s + e + N.length) % N.length];
        if (
          String(t.node.label ?? ``)
            .trimStart()
            .toLocaleLowerCase()
            .startsWith(o)
        )
          return L(t.id);
      }
    },
    V = (e) => {
      let t = e.target;
      if (
        t.getAttribute(`role`) !== `treeitem` ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
      )
        return;
      let n = x.get(t.dataset.id ?? ``);
      if (!n) return;
      let r = N.indexOf(n),
        i = v.current ? getComputedStyle(v.current).direction === `rtl` : !1,
        a = i ? `ArrowLeft` : `ArrowRight`,
        o = i ? `ArrowRight` : `ArrowLeft`,
        s = n.kids !== null && T.has(n.id),
        c = !0;
      switch (e.key) {
        case `ArrowDown`:
          L(N[r + 1]?.id);
          break;
        case `ArrowUp`:
          L(r > 0 ? N[r - 1].id : void 0);
          break;
        case `Home`:
          L(N[0]?.id);
          break;
        case `End`:
          L(N[N.length - 1]?.id);
          break;
        case a:
          n.kids &&
            !n.node.disabled &&
            (s ? L(n.kids.find((e) => !e.node.disabled)?.id) : P(n.id, !0));
          break;
        case o:
          s ? P(n.id, !1) : L(n.parent ?? void 0);
          break;
        case `Enter`:
          (I(n), n.kids && !n.node.disabled && P(n.id, !s));
          break;
        case ` `:
          I(n);
          break;
        case `*`: {
          let e = n.parent ? (x.get(n.parent)?.kids ?? []) : b;
          F(e.filter((e) => e.kids && !e.node.disabled).map((e) => e.id));
          break;
        }
        default:
          e.key.length === 1 && /\S/.test(e.key) ? B(e.key, r) : (c = !1);
      }
      c && e.preventDefault();
    },
    H = (e) =>
      e.map((e) => {
        let t = e.kids !== null,
          n = t && T.has(e.id);
        n && j.current.add(e.id);
        let r = !!e.node.disabled,
          i = `${_}-l${e.n}`,
          a = `${_}-m${e.n}`,
          o = n && e.node.openIcon != null ? e.node.openIcon : e.node.icon;
        return (0, d.jsxs)(
          `li`,
          {
            ref: (t) => {
              t ? y.current.set(e.id, t) : y.current.delete(e.id);
            },
            role: `treeitem`,
            className: `ui-tv__item`,
            "data-id": e.id,
            "aria-level": e.depth + 1,
            "aria-posinset": e.pos,
            "aria-setsize": e.size,
            "aria-expanded": t ? n : void 0,
            "aria-selected": e.id === O,
            "aria-disabled": r || void 0,
            "aria-labelledby": i,
            "aria-describedby": e.node.meta == null ? void 0 : a,
            tabIndex: e.id === R ? 0 : -1,
            onFocus: (t) => {
              t.target === t.currentTarget && A(e.id);
            },
            children: [
              (0, d.jsxs)(`div`, {
                className: `ui-tv__row`,
                style: { "--ui-tv-d": e.depth },
                onMouseDown: r ? (e) => e.preventDefault() : void 0,
                onClick: () => {
                  r || (I(e), t && P(e.id, !n));
                },
                children: [
                  (0, d.jsx)(`span`, {
                    className: `ui-tv__chev`,
                    "aria-hidden": `true`,
                    onClick: t
                      ? (t) => {
                          (t.stopPropagation(), r || P(e.id, !n));
                        }
                      : void 0,
                    children: t && (0, d.jsx)(m, {}),
                  }),
                  o != null &&
                    (0, d.jsx)(`span`, {
                      className: `ui-tv__icon`,
                      "aria-hidden": `true`,
                      children: o,
                    }),
                  (0, d.jsx)(`span`, {
                    className: `ui-tv__label`,
                    id: i,
                    dir: `auto`,
                    title: e.node.label,
                    children: e.node.label,
                  }),
                  e.node.meta != null &&
                    (0, d.jsx)(`span`, {
                      className: `ui-tv__meta`,
                      id: a,
                      dir: `auto`,
                      children: e.node.meta,
                    }),
                ],
              }),
              t &&
                (0, d.jsx)(`div`, {
                  className: `ui-tv__fold`,
                  "data-open": n || void 0,
                  children: (0, d.jsx)(`ul`, {
                    role: `group`,
                    className: `ui-tv__group`,
                    style: { "--ui-tv-d": e.depth + 1 },
                    children:
                      (n || j.current.has(e.id)) &&
                      (e.kids.length
                        ? H(e.kids)
                        : (0, d.jsx)(`li`, {
                            role: `none`,
                            className: `ui-tv__empty`,
                            style: { "--ui-tv-d": e.depth + 1 },
                            children: c,
                          })),
                  }),
                }),
            ],
          },
          e.id,
        );
      });
  return (0, d.jsxs)(`ul`, {
    ref: v,
    role: `tree`,
    "aria-label": l,
    "aria-labelledby": f,
    className: [`ui-tv`, g].filter(Boolean).join(` `),
    "data-guides": s || void 0,
    onKeyDown: V,
    children: [
      (0, d.jsx)(`style`, {
        href: `ui-tree-view`,
        precedence: `default`,
        children: h,
      }),
      H(b),
    ],
  });
}
function p(e) {
  let t = new Map(),
    n = 0,
    r = (e, i, a) => {
      let o = [];
      for (let r of Array.isArray(e) ? e : []) {
        if (!r || r.id == null) continue;
        let e = String(r.id);
        if (t.has(e)) continue;
        let s = {
          node: r,
          id: e,
          n: n++,
          depth: i,
          parent: a,
          pos: 0,
          size: 0,
          kids: null,
        };
        (t.set(e, s), o.push(s));
      }
      return (
        o.forEach((e, t) => {
          ((e.pos = t + 1),
            (e.size = o.length),
            (e.kids = Array.isArray(e.node.children)
              ? r(e.node.children, i + 1, e.id)
              : null));
        }),
        o
      );
    };
  return { roots: r(e, 0, null), byId: t };
}
var m = () =>
    (0, d.jsx)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: (0, d.jsx)(`path`, {
        d: `M9 6c0 0 6 4.42 6 6s-6 6-6 6`,
        stroke: `currentColor`,
        strokeWidth: `2`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
      }),
    }),
  h = `/* CSS extracted to .css */`,
  g = (e) => (0, d.jsx)(n, { icon: e, size: 16, strokeWidth: 1.6 }),
  _ = (e, t, n, r = {}) => ({
    id: e,
    label: t,
    icon: g(s),
    openIcon: g(o),
    children: n,
    ...r,
  }),
  v = (e, t, n = a, r) => ({ id: e, label: t, icon: g(n), meta: r }),
  y = [
    _(
      `prompts`,
      `prompts`,
      [
        v(`prompts/system`, `system.md`),
        v(`prompts/tools`, `tools.md`),
        v(`prompts/style`, `style-guide.md`),
      ],
      { meta: `3` },
    ),
    _(`runs`, `runs`, [
      _(
        `runs/418`,
        `run-418`,
        [
          v(`runs/418/report`, `report.md`, a, `12 KB`),
          v(`runs/418/sources`, `sources.csv`, r, `48 rows`),
          _(`runs/418/charts`, `charts`, [
            v(`runs/418/charts/revenue`, `revenue-by-region.png`, c),
          ]),
        ],
        { meta: `Today` },
      ),
      _(`runs/417`, `run-417`, [v(`runs/417/report`, `report.md`, a, `9 KB`)], {
        meta: `Yesterday`,
      }),
      _(`runs/409`, `run-409 · archived`, [], { disabled: !0 }),
    ]),
    _(`memory`, `memory`, []),
    _(`knowledge`, `knowledge`, [
      v(
        `knowledge/pricing`,
        `pricing-2026-competitor-analysis-final-v3-reviewed.pdf`,
        l,
        `2.4 MB`,
      ),
    ]),
    v(`agent`, `agent.yaml`, i),
    v(`readme`, `README.md`),
  ],
  b = (e, t, n = new Map()) => {
    for (let r of e)
      (n.set(r.id, { node: r, parent: t }),
        r.children && b(r.children, r.id, n));
    return n;
  },
  x = [
    [[`runs`], null],
    [[`runs`, `runs/418`], null],
    [[`runs`, `runs/418`], `runs/418/report`],
  ];
function S() {
  let [e, t] = (0, u.useState)([]),
    [n, r] = (0, u.useState)(null),
    i = (0, u.useRef)([]),
    a = (0, u.useId)(),
    o = (0, u.useMemo)(() => b(y), []),
    s = () => {
      (i.current.forEach(clearTimeout), (i.current = []));
    };
  (0, u.useEffect)(
    () => (
      (i.current = x.map(([e, n], i) =>
        window.setTimeout(
          () => {
            (t(e), r(n));
          },
          900 + i * 1100,
        ),
      )),
      s
    ),
    [],
  );
  let c = [];
  for (let e = n ?? void 0; e; e = o.get(e)?.parent)
    c.unshift(o.get(e)?.node.label ?? ``);
  return (0, d.jsx)(`div`, {
    className: `tv-demo`,
    onPointerDownCapture: s,
    onKeyDownCapture: s,
    children: (0, d.jsxs)(`div`, {
      className: `tv-demo__card`,
      children: [
        (0, d.jsxs)(`div`, {
          className: `tv-demo__head`,
          children: [
            (0, d.jsx)(`span`, {
              className: `tv-demo__title`,
              id: `${a}-title`,
              children: `Workspace`,
            }),
            (0, d.jsx)(`span`, {
              className: `tv-demo__sub`,
              children: `research-agent`,
            }),
          ],
        }),
        (0, d.jsx)(`div`, {
          className: `tv-demo__scroll`,
          children: (0, d.jsx)(f, {
            items: y,
            expanded: e,
            onExpandedChange: t,
            selected: n,
            onSelect: r,
            "aria-labelledby": `${a}-title`,
          }),
        }),
        (0, d.jsx)(`div`, {
          className: `tv-demo__foot`,
          title: c.join(` / `) || void 0,
          children: c.length ? c.join(` / `) : `Pick a file`,
        }),
      ],
    }),
  });
}
export { S as default };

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
function o({ id: e, busy: t }) {
  return (0, r.jsx)(`span`, {
    className: `ui-csm__mark`,
    "data-busy": t ? `` : void 0,
    "aria-hidden": `true`,
    children: a(e || `agent`).map((e, t) =>
      (0, r.jsx)(
        `i`,
        { "data-on": e ? `` : void 0, style: { animationDelay: `${i[t]}ms` } },
        t,
      ),
    ),
  });
}
function s({ name: e, photo: t }) {
  let [i, a] = (0, n.useState)(!1),
    o = Array.from(String(e || `?`).trim())[0]?.toUpperCase() || `?`;
  return (0, r.jsx)(`span`, {
    className: `ui-csm__face`,
    children:
      t && !i
        ? (0, r.jsx)(`img`, { src: t, alt: ``, onError: () => a(!0) })
        : o,
  });
}
var c = ({ d: e, size: t = 13, w: n = 1.8 }) =>
    (0, r.jsx)(`svg`, {
      width: t,
      height: t,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: n,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: e,
    }),
  l = () =>
    (0, r.jsx)(c, {
      size: 16,
      w: 1.6,
      d: (0, r.jsx)(`path`, {
        d: `M3.5 7.5c0-1.4 1.1-2.5 2.5-2.5h3.6c.6 0 1.2.3 1.6.7l1.1 1.3c.4.5 1 .7 1.6.7H18c1.4 0 2.5 1.1 2.5 2.5V17c0 1.4-1.1 2.5-2.5 2.5H6c-1.4 0-2.5-1.1-2.5-2.5V7.5Z`,
      }),
    }),
  u = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsxs)(r.Fragment, {
        children: [
          (0, r.jsx)(`path`, {
            d: `M6 3.5h7.5L18.5 8.5V19a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V5A1.5 1.5 0 0 1 6 3.5Z`,
          }),
          (0, r.jsx)(`path`, { d: `M13 3.5V9h5.5M8 13h8M8 16.5h5` }),
        ],
      }),
    }),
  d = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsxs)(r.Fragment, {
        children: [
          (0, r.jsx)(`path`, { d: `M5 21V4` }),
          (0, r.jsx)(`path`, { d: `M5 4.5h11.5l-2.5 4 2.5 4H5` }),
        ],
      }),
    }),
  f = () =>
    (0, r.jsx)(c, {
      w: 2.2,
      d: (0, r.jsx)(`path`, { d: `M5.5 12.5l4 4 9-9.5` }),
    }),
  p = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsxs)(r.Fragment, {
        children: [
          (0, r.jsx)(`circle`, { cx: `12`, cy: `12`, r: `8.5` }),
          (0, r.jsx)(`path`, { d: `M12 7.5V12l3 2` }),
        ],
      }),
    }),
  ee = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsx)(`rect`, {
        x: `3.5`,
        y: `5.5`,
        width: `17`,
        height: `13`,
        rx: `3`,
        strokeDasharray: `3 2.6`,
      }),
    }),
  te = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsx)(r.Fragment, {
        children: (0, r.jsx)(`path`, { d: `M8.5 6v12M15.5 6v12` }),
      }),
    }),
  ne = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsx)(`path`, { d: `M8 5.5v13l10.5-6.5L8 5.5Z` }),
    }),
  re = () =>
    (0, r.jsx)(c, {
      d: (0, r.jsxs)(r.Fragment, {
        children: [
          (0, r.jsx)(`path`, { d: `M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9` }),
          (0, r.jsx)(`path`, { d: `M4.5 4.5V9H9` }),
        ],
      }),
    }),
  ie = () =>
    (0, r.jsx)(c, {
      size: 16,
      w: 1.6,
      d: (0, r.jsxs)(r.Fragment, {
        children: [
          (0, r.jsx)(`circle`, { cx: `12`, cy: `12`, r: `8.5` }),
          (0, r.jsx)(`path`, { d: `M8.5 12h7M12 8.5v7` }),
        ],
      }),
    });
function ae({ done: e, of: t }) {
  let n = 5.25,
    i = 2 * Math.PI * n,
    a = t ? Math.min(1, e / t) : 0;
  return (0, r.jsxs)(`svg`, {
    className: `ui-csm__ring`,
    width: `14`,
    height: `14`,
    viewBox: `0 0 14 14`,
    "aria-hidden": `true`,
    children: [
      (0, r.jsx)(`circle`, {
        cx: `7`,
        cy: `7`,
        r: n,
        fill: `none`,
        strokeWidth: `1.5`,
        className: `ui-csm__ring-bg`,
      }),
      (0, r.jsx)(`circle`, {
        cx: `7`,
        cy: `7`,
        r: n,
        fill: `none`,
        strokeWidth: `1.5`,
        strokeLinecap: `round`,
        strokeDasharray: `${i * a} ${i}`,
        transform: `rotate(-90 7 7)`,
        className: `ui-csm__ring-fg`,
      }),
    ],
  });
}
var m = {
    stageW: 240,
    gap: 60,
    pad: 16,
    tab: 48,
    head: 46,
    card: [208, 84],
    slot: 112,
    pill: 34,
    pillSlot: 56,
  },
  oe = 10,
  se = 4,
  h = 750,
  ce = 100,
  le = [
    `var(--aui-blue, #0190fe)`,
    `var(--aui-purple, #a651f0)`,
    `var(--aui-pink, #ee3e9e)`,
    `var(--aui-orange, #f28a2e)`,
    `var(--aui-teal, #13b3a0)`,
    `var(--aui-green, #5fc88a)`,
  ],
  ue = { agent: 2200, tool: 1300, person: 2800 },
  de = () =>
    typeof window < `u` &&
    !!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,
  fe = (e, t = 0) => (typeof e == `number` && Number.isFinite(e) ? e : t),
  pe = (e) =>
    !!e &&
    typeof CSS < `u` &&
    typeof CSS.supports == `function` &&
    CSS.supports(`color`, e);
function me({ d: e }) {
  let t = (0, n.useRef)(null);
  return (
    (0, n.useEffect)(() => {
      let e = t.current;
      if (!e || de()) return;
      let n = [...e.querySelectorAll(`path`)],
        r = n[0]?.getTotalLength?.() ?? 0;
      if (!r) return;
      let i = Math.min(64, r * 0.7),
        a = n.map((e, t) => {
          let n = (i * (t + 1)) / se;
          return (
            (e.style.strokeDasharray = `${n} ${r + i * 2}`),
            e.animate(
              [{ strokeDashoffset: n }, { strokeDashoffset: -(r + i) + n }],
              {
                duration: 1e3,
                easing: `cubic-bezier(0.45, 0, 0.25, 1)`,
                fill: `forwards`,
              },
            )
          );
        });
      return () => a.forEach((e) => e.cancel());
    }, [e]),
    (0, r.jsx)(`g`, {
      ref: t,
      className: `ui-csm__light`,
      children: Array.from({ length: se }, (t, n) =>
        (0, r.jsx)(
          `path`,
          { d: e, style: { strokeDasharray: `0 1000000` } },
          n,
        ),
      ),
    })
  );
}
function he({ run: e, dir: t }) {
  let [i, a] = (0, n.useState)(0);
  return (
    (0, n.useEffect)(() => {
      if (!e) return;
      a(0);
      let t = 0,
        n = requestAnimationFrame(
          () => (t = requestAnimationFrame(() => a(e))),
        );
      return () => {
        (cancelAnimationFrame(n), cancelAnimationFrame(t));
      };
    }, [e]),
    (0, r.jsx)(`span`, {
      className: `ui-csm__wave`,
      "data-dir": t,
      "data-run": i ? `` : void 0,
      "aria-hidden": `true`,
      children: (0, r.jsxs)(`span`, {
        className: `ui-csm__flood`,
        children: [
          (0, r.jsx)(`i`, {}),
          (0, r.jsx)(`i`, {}),
          (0, r.jsx)(`i`, {}),
        ],
      }),
    })
  );
}
function ge(e, t, n, r, i, a) {
  let o = new Map(),
    s = new Map();
  e.forEach((e) => o.set(e.id, Math.max(0, fe(e.at))));
  let c = new Set(t.filter((e) => e.optional).map((e) => e.id)),
    l = new Set([
      ...e.map((e) => e.id),
      ...t.map((e) => e.id),
      ...n.map((e) => e.id),
    ]),
    u = (e) =>
      (Array.isArray(e) ? e : []).filter(
        (e) => l.has(e) && (!c.has(e) || r.has(e)),
      );
  for (let c = 0; c < 64; c++) {
    let c = !1;
    for (let n of t) {
      if (o.has(n.id) || (n.optional && !r.has(n.id))) continue;
      let t = u(n.entry).filter((e) => e !== n.id);
      if (!t.every((e) => o.has(e))) continue;
      let l = t.length
          ? Math.max(...t.map((e) => o.get(e))) +
            (t.some((t) => e.every((e) => e.id !== t)) ? h : 250)
          : 250,
        d = Math.max(l, n.optional ? r.get(n.id) : 0),
        f = Math.max(300, fe(n.takes, ue[n.kind] ?? ue.agent)),
        p =
          n.kind === `person`
            ? i.has(n.id)
              ? Math.max(d + 300, i.get(n.id))
              : a
                ? d + f
                : 1 / 0
            : d + f;
      (s.set(n.id, d), o.set(n.id, p), (c = !0));
    }
    for (let e of n) {
      if (o.has(e.id)) continue;
      let t = u(e.entry).filter((t) => t !== e.id);
      t.every((e) => o.has(e)) &&
        (o.set(e.id, t.length ? Math.max(...t.map((e) => o.get(e))) + h : 250),
        (c = !0));
    }
    if (!c) break;
  }
  let d = [
    ...t.filter((e) => !e.optional || r.has(e.id)).map((e) => e.id),
    ...n.map((e) => e.id),
  ];
  return {
    done: o,
    start: s,
    end: d.length
      ? Math.max(
          ...d.map((e) => o.get(e) ?? 1 / 0),
          ...e.map((e) => o.get(e.id)),
        )
      : 0,
  };
}
function _e({
  cases: e,
  defaultCase: t,
  onCaseChange: i,
  name: a,
  detail: c,
  stages: se,
  items: ue,
  tasks: _e,
  milestones: g,
  planned: _,
  autoApprove: ye = !0,
  loop: be = !0,
  onApprove: xe,
  onPlan: Se,
  className: Ce,
}) {
  let v = (e, t = new Set()) =>
      (Array.isArray(e) ? e : []).filter(
        (e) =>
          e && typeof e.id == `string` && e.id && !t.has(e.id) && !!t.add(e.id),
      ),
    y = v(e).length
      ? v(e)
      : [
          {
            id: `case`,
            name: a ?? ``,
            detail: c,
            stages: se ?? [],
            items: ue,
            tasks: _e ?? [],
            milestones: g,
            planned: _,
          },
        ],
    [we, Te] = (0, n.useState)(() =>
      t && y.some((e) => e.id === t) ? t : y[0].id,
    ),
    b = y.find((e) => e.id === we) ?? y[0],
    Ee = b.items ?? [],
    De = b.tasks,
    Oe = b.milestones ?? [],
    ke = b.planned,
    Ae = new Set(),
    x = v(b.stages),
    je = new Map(x.map((e, t) => [e.id, t])),
    S = v(Ee, Ae),
    C = v(De, Ae).filter((e) => je.has(e.stage)),
    w = v(Oe, Ae).filter((e) => je.has(e.stage)),
    T = new Map(C.map((e) => [e.id, e])),
    E = new Map(w.map((e) => [e.id, e])),
    D = new Map(S.map((e) => [e.id, e])),
    Me = (e) =>
      T.get(e)?.label?.trim() ||
      E.get(e)?.label?.trim() ||
      D.get(e)?.label?.trim() ||
      `Untitled`,
    [O, Ne] = (0, n.useState)(0),
    [Pe, Fe] = (0, n.useState)(0),
    [k, Ie] = (0, n.useState)(!0),
    [A, Le] = (0, n.useState)(() => new Map((ke ?? []).map((e) => [e, 0]))),
    [Re, ze] = (0, n.useState)(() => new Map()),
    j = (0, n.useMemo)(
      () => ge(S, C, w, A, Re, ye),
      [JSON.stringify([S, C.map(({ logo: e, ...t }) => t), w]), A, Re, ye],
    ),
    M = (e) => j.done.get(e) ?? 1 / 0,
    N = (e) => j.start.get(e) ?? 1 / 0,
    [P, F] = (0, n.useState)(null),
    I = !!P;
  (0, n.useEffect)(() => {
    if (!k || I) return;
    let e = window.setInterval(() => Ne((e) => e + ce), ce);
    return () => window.clearInterval(e);
  }, [k, I]);
  let Be = Number.isFinite(j.end) && O >= j.end;
  (0, n.useEffect)(() => {
    if (!Be || !be || !k || I) return;
    let e = window.setTimeout(() => He(), 2600);
    return () => window.clearTimeout(e);
  }, [Be, be, k, I]);
  let Ve = (0, n.useRef)(!0);
  (0, n.useEffect)(() => {
    if (Ve.current) {
      Ve.current = !1;
      return;
    }
    He();
  }, [b.id]);
  function He() {
    (Ne(0),
      Fe((e) => e + 1),
      ze(new Map()),
      Le(new Map((ke ?? []).map((e) => [e, 0]))),
      F(null));
  }
  let Ue = (e) => T.has(e) || E.has(e) || D.has(e),
    We = (e) => Ue(e) && (!T.get(e)?.optional || A.has(e)),
    L = (e, t) => [
      ...new Set((Array.isArray(e) ? e : []).filter((e) => e !== t && We(e))),
    ],
    R = (e) =>
      O >= M(e.id)
        ? `done`
        : O >= N(e.id)
          ? e.kind === `person`
            ? `approval`
            : `active`
          : e.optional && !A.has(e.id)
            ? `optional`
            : `waiting`,
    z = (e) => O >= M(e) + (D.has(e) ? 0 : h * 0.9),
    [B, Ge] = m.card,
    V = [],
    Ke = x.map((e, t) => {
      let n = m.pad + t * (m.stageW + m.gap),
        r = m.tab + m.pad + m.head;
      return (
        C.filter((t) => t.stage === e.id).forEach((e) => {
          (V.push({
            id: e.id,
            x: n + (m.stageW - B) / 2,
            y: r,
            w: B,
            h: Ge,
            stage: t,
            kind: `task`,
          }),
            (r += m.slot));
        }),
        w
          .filter((t) => t.stage === e.id)
          .forEach((e) => {
            (V.push({
              id: e.id,
              x: n + (m.stageW - B) / 2,
              y: r,
              w: B,
              h: m.pill,
              stage: t,
              kind: `milestone`,
            }),
              (r += m.pillSlot));
          }),
        { ...e, x: n, y: m.tab + m.pad, h: r - (m.tab + m.pad) }
      );
    }),
    qe = new Map(V.map((e) => [e.id, e])),
    Je = y.map((e) => {
      let t = v(e.stages),
        n = new Set(t.map((e) => e.id)),
        r = t.map(
          (t) =>
            m.head +
            (Array.isArray(e.tasks) ? e.tasks : []).filter(
              (e) => e && e.stage === t.id && n.has(e.stage),
            ).length *
              m.slot +
            (Array.isArray(e.milestones) ? e.milestones : []).filter(
              (e) => e && e.stage === t.id,
            ).length *
              m.pillSlot,
        );
      return { n: t.length, h: Math.max(0, ...r) };
    }),
    Ye = Math.max(1, x.length, ...Je.map((e) => e.n)),
    H = m.pad * 2 + Ye * m.stageW + (Ye - 1) * m.gap,
    Xe = Math.max(m.head + 40, ...Ke.map((e) => e.h), ...Je.map((e) => e.h)),
    U = m.tab + m.pad + Xe + m.pad,
    W = [];
  V.forEach((e) => {
    let t = e.kind === `task` ? T.get(e.id)?.entry : E.get(e.id)?.entry;
    L(t, e.id).forEach((t) => {
      let n = qe.get(t);
      if (!n) return;
      if (n.stage === e.stage && n.y < e.y) {
        let r = e.x + e.w / 2;
        W.push({
          id: `${t}>${e.id}`,
          from: t,
          to: e.id,
          d: `M${r} ${n.y + n.h}V${e.y - 6}`,
          port: [r, n.y + n.h],
          side: `top`,
        });
        return;
      }
      let r = n.stage <= e.stage ? n.x + n.w : n.x,
        i = n.y + n.h / 2,
        a = e.x - 6,
        o = e.y + e.h / 2,
        s;
      if (n.stage < e.stage) {
        let e = r + (a - r) / 2 + (m.stageW - B) / 4,
          t = Math.max(0, Math.min(oe, Math.abs(o - i) / 2)),
          n = o >= i ? 1 : -1;
        s =
          Math.abs(o - i) < 1
            ? `M${r} ${i}H${a}`
            : `M${r} ${i}H${e - t}Q${e} ${i} ${e} ${i + n * t}V${o - n * t}Q${e} ${o} ${e + t} ${o}H${a}`;
      } else
        s = `M${r} ${i}H${Math.min(r, e.x) - (m.stageW - B) / 2 + 4}V${o}H${a}`;
      W.push({
        id: `${t}>${e.id}`,
        from: t,
        to: e.id,
        d: s,
        port: [r, i],
        side: `left`,
      });
    });
  });
  let Ze = (e) => ({
      top: W.some((t) => t.to === e && t.side === `top`),
      left:
        W.some((t) => t.to === e && t.side === `left`) ||
        !W.some((t) => t.to === e),
    }),
    Qe = (e, t, n) => {
      let r = L(n, e),
        i = r.filter((n) => {
          let r = W.find((t) => t.to === e && t.from === n);
          return r ? r.side === t : t === `left`;
        });
      return i.length ? i.every(z) : t === `left` && !r.length;
    },
    G = (0, n.useRef)(null),
    [K, $e] = (0, n.useState)(1);
  (0, n.useLayoutEffect)(() => {
    let e = G.current;
    if (!e) return;
    let t = () => $e(Math.max(0.62, Math.min(1, (e.clientWidth - 2) / H)));
    t();
    let n = new ResizeObserver(t);
    return (n.observe(e), () => n.disconnect());
  }, [H]);
  let [q, et] = (0, n.useState)({ l: !1, r: !1 });
  (0, n.useEffect)(() => {
    let e = G.current;
    if (!e) return;
    let t = () => {
      let t = e.scrollWidth - e.clientWidth,
        n = Math.abs(e.scrollLeft),
        r = getComputedStyle(e).direction === `rtl`,
        i = t > 2 && n > 2,
        a = t > 2 && n < t - 2,
        o = r ? a : i,
        s = r ? i : a;
      et((e) => (e.l === o && e.r === s ? e : { l: o, r: s }));
    };
    (t(), e.addEventListener(`scroll`, t, { passive: !0 }));
    let n = new ResizeObserver(t);
    return (
      n.observe(e),
      () => {
        (e.removeEventListener(`scroll`, t), n.disconnect());
      }
    );
  }, [K, H]);
  let tt = (e) => {
      if (e === b.id) return;
      let t = J.current?.querySelector(`:scope > .ui-csm__case`);
      if (t && J.current && !de()) {
        let e = t.cloneNode(!0);
        (e.classList.add(`ui-csm__case--leaving`),
          e.setAttribute(`aria-hidden`, `true`),
          e.setAttribute(`inert`, ``),
          e.querySelectorAll(`[id]`).forEach((e) => e.removeAttribute(`id`)),
          J.current.appendChild(e),
          window.setTimeout(() => e.remove(), 460));
      }
      (Te(e), i?.(e));
    },
    nt = (0, n.useRef)(null),
    rt = (e) => {
      if (
        y.length < 2 ||
        ![`ArrowLeft`, `ArrowRight`, `Home`, `End`].includes(e.key)
      )
        return;
      e.preventDefault();
      let t = y.findIndex((e) => e.id === b.id),
        n = getComputedStyle(e.currentTarget).direction === `rtl`,
        r = (e.key === `ArrowRight`) === n ? -1 : 1,
        i =
          e.key === `Home`
            ? 0
            : e.key === `End`
              ? y.length - 1
              : (t + r + y.length) % y.length;
      (tt(y[i].id),
        nt.current
          ?.querySelector(`[data-tab="${CSS.escape(y[i].id)}"]`)
          ?.focus());
    },
    it = (0, n.useRef)(null),
    J = (0, n.useRef)(null),
    Y = (0, n.useRef)(null),
    X = `ui-csm-pop` + (0, n.useId)().replace(/[^a-zA-Z0-9_-]/g, ``),
    [Z, at] = (0, n.useState)({ top: 0, left: 0 }),
    ot = (0, n.useRef)(null),
    st = (0, n.useRef)(!1),
    ct = (e, t) => {
      ((ot.current = t.currentTarget),
        (st.current = t.detail === 0),
        F((t) => (t === e ? null : e)));
    };
  ((0, n.useLayoutEffect)(() => {
    if (!P) return;
    let e = it.current,
      t = J.current?.querySelector(`[data-box="${CSS.escape(P)}"]`);
    if (!e || !t) return;
    let n = e.getBoundingClientRect(),
      r = e.offsetWidth ? n.width / e.offsetWidth : 1,
      i = t.getBoundingClientRect(),
      a = Math.min(300 * K, e.offsetWidth - 16),
      o = (Y.current?.getBoundingClientRect().height ?? 0) / r,
      s = (i.bottom - n.top) / r + 8,
      c = (i.top - n.top) / r - 8 - o,
      l = -1 / 0,
      u = 1 / 0;
    for (
      let t = e.parentElement;
      t && t !== document.body && t !== document.documentElement;
      t = t.parentElement
    ) {
      if (getComputedStyle(t).overflowY === `visible`) continue;
      let e = t.getBoundingClientRect();
      ((l = (e.top - n.top) / r + 6), (u = (e.bottom - n.top) / r - 6));
      break;
    }
    let d =
        !o || s + o <= u
          ? s
          : c >= l
            ? c
            : u - s >= (i.top - n.top) / r - l
              ? Math.max(l, u - o)
              : Math.max(l, c),
      f = (i.left + i.width / 2 - n.left) / r;
    at({
      top: d / K,
      left: Math.max(8, Math.min(e.offsetWidth - a - 8, f - a / 2)) / K,
    });
  }, [P, K]),
    (0, n.useEffect)(() => {
      if (!P) return;
      st.current && ((st.current = !1), Y.current?.focus());
      let e = (e) => {
          e.target?.closest?.(`.ui-csm__hit, .ui-csm__pop`) || F(null);
        },
        t = (e) => {
          if (e.key !== `Escape`) return;
          F(null);
          let t = ot.current;
          t &&
            (it.current?.contains(document.activeElement) ||
              document.activeElement === document.body) &&
            t.focus();
        },
        n = () => F(null),
        r = G.current;
      return (
        document.addEventListener(`pointerdown`, e),
        document.addEventListener(`keydown`, t),
        r?.addEventListener(`scroll`, n, { passive: !0 }),
        () => {
          (document.removeEventListener(`pointerdown`, e),
            document.removeEventListener(`keydown`, t),
            r?.removeEventListener(`scroll`, n));
        }
      );
    }, [P]));
  let lt =
      [
        ...C.flatMap((e) => [
          {
            t: N(e.id),
            text:
              e.kind === `person`
                ? `${e.label} waits for ${e.by}`
                : `${e.label} started`,
          },
          { t: M(e.id), text: `${e.label} done` },
        ]),
        ...w.map((e) => ({
          t: M(e.id),
          text: `Milestone reached: ${e.label}`,
        })),
        ...S.filter((e) => fe(e.at) > 0).map((e) => ({
          t: M(e.id),
          text: `${e.label} came in`,
        })),
      ]
        .filter((e) => Number.isFinite(e.t) && e.t <= O)
        .sort((e, t) => t.t - e.t)[0]?.text ?? ``,
    Q = P ? (T.get(P) ?? null) : null,
    $ = P ? (E.get(P) ?? null) : null,
    ut = {
      waiting: `Waiting`,
      optional: `Optional`,
      active: `Working`,
      approval: `Needs approval`,
      done: `Done`,
    },
    dt = (e) =>
      Number.isFinite(e) ? `${Math.max(1, Math.round(e / 1e3))}s` : `—`,
    ft = (e, t) =>
      (0, r.jsx)(`span`, {
        className: `ui-csm__logo`,
        "data-kind": e.kind,
        style:
          e.kind === `agent` && pe(e.color)
            ? { "--ui-csm-tint": e.color }
            : void 0,
        children:
          e.kind === `person`
            ? (0, r.jsx)(s, { name: e.by, photo: e.photo })
            : e.kind === `agent`
              ? (0, r.jsx)(o, { id: e.agentId || e.id, busy: t })
              : (e.logo ?? (0, r.jsx)(ie, {})),
      });
  return (0, r.jsxs)(`section`, {
    ref: it,
    className: [`ui-csm`, Ce].filter(Boolean).join(` `),
    "aria-label": `Case: ${a?.trim() || `Untitled`}`,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-case-model`,
        precedence: `default`,
        children: ve,
      }),
      (0, r.jsx)(`div`, {
        ref: G,
        className: `ui-csm__frame`,
        "data-more": q.l && q.r ? `both` : q.l ? `start` : q.r ? `end` : void 0,
        children: x.length
          ? (0, r.jsxs)(`div`, {
              ref: J,
              className: `ui-csm__stage`,
              style: { width: H, height: U, zoom: K },
              children: [
                (0, r.jsx)(`div`, {
                  className: `ui-csm__plan`,
                  "data-first": y[0].id === b.id ? `` : void 0,
                  style: { top: m.tab, height: U - m.tab },
                }),
                (0, r.jsxs)(`div`, {
                  className: `ui-csm__top`,
                  style: { height: m.tab },
                  children: [
                    (0, r.jsx)(`div`, {
                      ref: nt,
                      className: `ui-csm__tabs`,
                      role: y.length > 1 ? `tablist` : void 0,
                      "aria-label": y.length > 1 ? `Cases` : void 0,
                      onKeyDown: rt,
                      children: y.map((e, t) => {
                        let n = y.findIndex((e) => e.id === b.id),
                          i = e.id === b.id,
                          a = pe(e.color) ? e.color : le[t % le.length],
                          o = Math.abs(t - n),
                          s = t < n ? -1 : 1,
                          c = !i && y[t + s] !== void 0,
                          u = (0, r.jsxs)(r.Fragment, {
                            children: [
                              i
                                ? (0, r.jsx)(`span`, {
                                    className: `ui-csm__tab-bg`,
                                    "data-on": ``,
                                    "data-shadow": ``,
                                    style: {
                                      zIndex: y.length + 1,
                                      clipPath: `inset(-24px ${t === y.length - 1 ? -14 : -32}px 3px ${t === 0 ? 0 : -32}px)`,
                                    },
                                    "aria-hidden": `true`,
                                  })
                                : null,
                              (0, r.jsx)(`span`, {
                                className: `ui-csm__tab-bg`,
                                "data-on": i ? `` : void 0,
                                style: {
                                  zIndex: i ? y.length + 2 : y.length - o,
                                  clipPath: i
                                    ? void 0
                                    : `inset(0 ${c && s > 0 ? -32 : -14}px 0 ${c && s < 0 ? -32 : -14}px)`,
                                },
                                "aria-hidden": `true`,
                              }),
                            ],
                          }),
                          d = (0, r.jsxs)(r.Fragment, {
                            children: [
                              u,
                              (0, r.jsx)(`span`, {
                                className: `ui-csm__logo`,
                                children: (0, r.jsx)(l, {}),
                              }),
                              (0, r.jsx)(`b`, {
                                className: `ui-csm__tab-name`,
                                dir: `auto`,
                                children: e.name?.trim() || `Untitled case`,
                              }),
                            ],
                          }),
                          f = {
                            "--ui-csm-tone": a,
                            "--ui-csm-depth": o,
                            "--ui-csm-sx": c ? `${s * 3}px` : `0px`,
                          };
                        return y.length > 1
                          ? (0, r.jsx)(
                              `button`,
                              {
                                type: `button`,
                                role: `tab`,
                                "data-tab": e.id,
                                className: `ui-csm__tab`,
                                "data-on": i ? `` : void 0,
                                style: f,
                                "aria-selected": i,
                                tabIndex: i ? 0 : -1,
                                title: [e.name?.trim(), e.detail?.trim()]
                                  .filter(Boolean)
                                  .join(` · `),
                                onClick: () => {
                                  i || tt(e.id);
                                },
                                children: d,
                              },
                              e.id,
                            )
                          : (0, r.jsx)(
                              `div`,
                              {
                                "data-tab": e.id,
                                className: `ui-csm__tab`,
                                "data-on": ``,
                                style: f,
                                title: [e.name?.trim(), e.detail?.trim()]
                                  .filter(Boolean)
                                  .join(` · `),
                                children: d,
                              },
                              e.id,
                            );
                      }),
                    }),
                    (0, r.jsxs)(`div`, {
                      className: `ui-csm__file`,
                      role: `list`,
                      "aria-label": `Case file`,
                      style: { minWidth: S.length * 33 + 58 },
                      children: [
                        S.map((e) => {
                          let t = O >= M(e.id);
                          return (0, r.jsxs)(
                            `span`,
                            {
                              role: `listitem`,
                              className: `ui-csm__doc`,
                              "data-in": t ? `` : void 0,
                              title: `${e.label?.trim() || `Untitled`} – ${t ? `in the case file` : `not in yet`}`,
                              children: [
                                t ? (0, r.jsx)(u, {}) : (0, r.jsx)(p, {}),
                                (0, r.jsx)(`span`, {
                                  dir: `auto`,
                                  children: e.label?.trim() || `Untitled`,
                                }),
                              ],
                            },
                            `${e.id}-${Pe}`,
                          );
                        }),
                        (0, r.jsxs)(`span`, {
                          className: `ui-csm__controls`,
                          children: [
                            (0, r.jsx)(`button`, {
                              type: `button`,
                              className: `ui-csm__icon-btn`,
                              "aria-label": k ? `Pause` : `Play`,
                              onClick: () => Ie((e) => !e),
                              children: k
                                ? (0, r.jsx)(te, {})
                                : (0, r.jsx)(ne, {}),
                            }),
                            (0, r.jsx)(`button`, {
                              type: `button`,
                              className: `ui-csm__icon-btn`,
                              "aria-label": `Restart`,
                              onClick: He,
                              children: (0, r.jsx)(re, {}),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, r.jsxs)(
                  `div`,
                  {
                    className: `ui-csm__case`,
                    children: [
                      Ke.map((e) =>
                        (0, r.jsx)(
                          `div`,
                          {
                            className: `ui-csm__stage-area`,
                            style: {
                              left: e.x,
                              top: e.y,
                              width: m.stageW,
                              height: Xe,
                            },
                            children: (0, r.jsx)(`span`, {
                              className: `ui-csm__stage-label`,
                              dir: `auto`,
                              title: e.label?.trim() || void 0,
                              children: e.label?.trim() || `Stage`,
                            }),
                          },
                          e.id,
                        ),
                      ),
                      (0, r.jsxs)(`svg`, {
                        className: `ui-csm__wires`,
                        width: H,
                        height: U,
                        viewBox: `0 0 ${H} ${U}`,
                        "aria-hidden": `true`,
                        children: [
                          W.map((e) =>
                            (0, r.jsx)(
                              `path`,
                              {
                                d: e.d,
                                className: `ui-csm__wire`,
                                "data-on": O >= M(e.from) ? `` : void 0,
                              },
                              e.id,
                            ),
                          ),
                          W.filter(
                            (e) => O >= M(e.from) && O < M(e.from) + h + 400,
                          ).map((e) =>
                            (0, r.jsx)(me, { d: e.d }, `${e.id}-${Pe}`),
                          ),
                          W.map((e) =>
                            (0, r.jsx)(
                              `circle`,
                              {
                                cx: e.port[0],
                                cy: e.port[1],
                                r: 3,
                                className: `ui-csm__port`,
                                "data-on": O >= M(e.from) ? `` : void 0,
                              },
                              `p-${e.id}`,
                            ),
                          ),
                        ],
                      }),
                      V.map((e) => {
                        let t = T.get(e.id),
                          n = E.get(e.id),
                          i = t?.entry ?? n?.entry,
                          a = Ze(e.id),
                          o = [`top`, `left`]
                            .filter((e) => a[e])
                            .map((n) =>
                              (0, r.jsx)(
                                `i`,
                                {
                                  className: `ui-csm__sentry`,
                                  "data-side": n,
                                  "data-met":
                                    Qe(e.id, n, i) &&
                                    (!t?.optional || A.has(t.id))
                                      ? ``
                                      : void 0,
                                  "aria-hidden": `true`,
                                },
                                n,
                              ),
                            );
                        if (n) {
                          let t = O >= M(n.id);
                          return (0, r.jsxs)(
                            `div`,
                            {
                              "data-box": e.id,
                              className: `ui-csm__mile`,
                              "data-reached": t ? `` : void 0,
                              "data-open": P === e.id ? `` : void 0,
                              style: {
                                left: e.x,
                                top: e.y,
                                width: e.w,
                                height: e.h,
                              },
                              children: [
                                (0, r.jsx)(`button`, {
                                  type: `button`,
                                  className: `ui-csm__hit`,
                                  "aria-label": `Milestone ${n.label?.trim() || `Untitled`}, ${t ? `reached` : `not reached yet`}`,
                                  "aria-expanded": P === e.id,
                                  "aria-controls": P === e.id ? X : void 0,
                                  onClick: (t) => ct(e.id, t),
                                }),
                                o,
                                (0, r.jsx)(`span`, {
                                  className: `ui-csm__mile-icon`,
                                  children: t
                                    ? (0, r.jsx)(f, {})
                                    : (0, r.jsx)(d, {}),
                                }),
                                (0, r.jsx)(`span`, {
                                  className: `ui-csm__mile-label`,
                                  dir: `auto`,
                                  children: n.label?.trim() || `Untitled`,
                                }),
                              ],
                            },
                            e.id,
                          );
                        }
                        let s = t,
                          c = R(s),
                          l = L(s.entry, s.id),
                          u = l.filter(z).length,
                          p = N(s.id),
                          ee = c === `active` && s.kind === `agent` && !I,
                          te = O >= p && O < p + 1300 ? Pe * 1e3 + 1 : 0;
                        return (0, r.jsxs)(
                          `div`,
                          {
                            "data-box": e.id,
                            className: `ui-csm__task`,
                            "data-state": c,
                            "data-optional": s.optional ? `` : void 0,
                            "data-open": P === e.id ? `` : void 0,
                            style: {
                              left: e.x,
                              top: e.y,
                              width: e.w,
                              height: e.h,
                            },
                            children: [
                              (0, r.jsx)(he, {
                                run: te,
                                dir:
                                  a.top &&
                                  !W.some(
                                    (t) => t.to === e.id && t.side === `left`,
                                  )
                                    ? `y`
                                    : `x`,
                              }),
                              (0, r.jsx)(`button`, {
                                type: `button`,
                                className: `ui-csm__hit`,
                                title: `${s.label?.trim() || `Untitled`} · ${s.by?.trim() || ``}`,
                                "aria-label": `${s.label?.trim() || `Untitled`}, ${s.by?.trim() || `unassigned`}, ${ut[c]}${s.optional ? `, optional` : ``}`,
                                "aria-expanded": P === e.id,
                                "aria-controls": P === e.id ? X : void 0,
                                onClick: (t) => ct(e.id, t),
                              }),
                              o,
                              (0, r.jsxs)(`div`, {
                                className: `ui-csm__head`,
                                children: [
                                  ft(s, ee),
                                  (0, r.jsxs)(`span`, {
                                    className: `ui-csm__who`,
                                    children: [
                                      (0, r.jsx)(`b`, {
                                        dir: `auto`,
                                        children: s.label?.trim() || `Untitled`,
                                      }),
                                      (0, r.jsx)(`span`, {
                                        dir: `auto`,
                                        children: s.by?.trim() || `Unassigned`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, r.jsxs)(`div`, {
                                className: `ui-csm__meta`,
                                children: [
                                  (0, r.jsxs)(`span`, {
                                    className: `ui-csm__state`,
                                    "data-state": c,
                                    children: [
                                      c === `done` ? (0, r.jsx)(f, {}) : null,
                                      ut[c],
                                    ],
                                  }),
                                  c === `done`
                                    ? (0, r.jsx)(`span`, {
                                        className: `ui-csm__count`,
                                        children: dt(M(s.id) - p),
                                      })
                                    : c === `optional`
                                      ? (0, r.jsx)(`span`, {
                                          className: `ui-csm__count`,
                                          children: `Not planned`,
                                        })
                                      : c === `waiting`
                                        ? l.length
                                          ? (0, r.jsxs)(`span`, {
                                              className: `ui-csm__count`,
                                              title: `${u} of ${l.length} ready`,
                                              children: [
                                                (0, r.jsx)(ae, {
                                                  done: u,
                                                  of: l.length,
                                                }),
                                                u,
                                                `/`,
                                                l.length,
                                              ],
                                            })
                                          : null
                                        : (0, r.jsx)(`span`, {
                                            className: `ui-csm__count`,
                                            children: dt(O - p),
                                          }),
                                ],
                              }),
                            ],
                          },
                          e.id,
                        );
                      }),
                    ],
                  },
                  b.id,
                ),
              ],
            })
          : (0, r.jsx)(`p`, {
              className: `ui-csm__empty`,
              children: `No stages yet`,
            }),
      }),
      Q
        ? (0, r.jsxs)(`div`, {
            ref: Y,
            id: X,
            className: `ui-csm__pop`,
            tabIndex: -1,
            role: `dialog`,
            "aria-label": Q.label?.trim() || `Untitled`,
            style: { top: Z.top, left: Z.left, zoom: K },
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-csm__head`,
                children: [
                  ft(Q),
                  (0, r.jsxs)(`span`, {
                    className: `ui-csm__who`,
                    children: [
                      (0, r.jsx)(`b`, {
                        dir: `auto`,
                        children: Q.label?.trim() || `Untitled`,
                      }),
                      (0, r.jsx)(`span`, {
                        dir: `auto`,
                        children: Q.by?.trim() || `Unassigned`,
                      }),
                    ],
                  }),
                  (0, r.jsx)(`span`, {
                    className: `ui-csm__state`,
                    "data-state": R(Q),
                    children: ut[R(Q)],
                  }),
                ],
              }),
              (0, r.jsxs)(`dl`, {
                className: `ui-csm__facts`,
                children: [
                  (0, r.jsxs)(`div`, {
                    children: [
                      (0, r.jsxs)(`dt`, {
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-csm__fact-icon`,
                            children: (0, r.jsx)(ee, {}),
                          }),
                          `Stage`,
                        ],
                      }),
                      (0, r.jsx)(`dd`, {
                        dir: `auto`,
                        children:
                          x.find((e) => e.id === Q.stage)?.label?.trim() ||
                          `Stage`,
                      }),
                    ],
                  }),
                  (0, r.jsxs)(`div`, {
                    children: [
                      (0, r.jsxs)(`dt`, {
                        children: [
                          (0, r.jsx)(`span`, {
                            className: `ui-csm__fact-icon`,
                            children: (0, r.jsx)(p, {}),
                          }),
                          R(Q) === `done` ? `Took` : `Started`,
                        ],
                      }),
                      (0, r.jsx)(`dd`, {
                        children:
                          R(Q) === `done`
                            ? dt(M(Q.id) - N(Q.id))
                            : O >= N(Q.id)
                              ? `${dt(O - N(Q.id))} ago`
                              : `Not yet`,
                      }),
                    ],
                  }),
                ],
              }),
              (0, r.jsx)(`p`, {
                className: `ui-csm__sub`,
                children: Q.optional
                  ? `Optional – starts once planned, when`
                  : `Starts when`,
              }),
              L(Q.entry, Q.id).length
                ? (0, r.jsx)(`ul`, {
                    className: `ui-csm__needs`,
                    children: L(Q.entry, Q.id).map((e) =>
                      (0, r.jsxs)(
                        `li`,
                        {
                          "data-met": z(e) ? `` : void 0,
                          children: [
                            (0, r.jsx)(`span`, {
                              className: `ui-csm__need-icon`,
                              children: z(e)
                                ? (0, r.jsx)(f, {})
                                : D.has(e)
                                  ? (0, r.jsx)(u, {})
                                  : E.has(e)
                                    ? (0, r.jsx)(d, {})
                                    : (0, r.jsx)(p, {}),
                            }),
                            (0, r.jsx)(`span`, {
                              dir: `auto`,
                              children: Me(e),
                            }),
                            (0, r.jsx)(`span`, {
                              className: `ui-csm__need-kind`,
                              children: D.has(e)
                                ? z(e)
                                  ? `In the file`
                                  : `Not in yet`
                                : E.has(e)
                                  ? z(e)
                                    ? `Reached`
                                    : `Milestone`
                                  : z(e)
                                    ? `Done`
                                    : `Task`,
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  })
                : (0, r.jsx)(`p`, {
                    className: `ui-csm__none`,
                    children: `Right away – it waits for nothing`,
                  }),
              R(Q) === `approval`
                ? (0, r.jsxs)(`button`, {
                    type: `button`,
                    className: `ui-csm__btn`,
                    onClick: () => {
                      (ze((e) => new Map(e).set(Q.id, O)),
                        xe?.(Q.id),
                        Y.current?.focus());
                    },
                    children: [(0, r.jsx)(f, {}), `Approve`],
                  })
                : R(Q) === `optional`
                  ? (0, r.jsxs)(`button`, {
                      type: `button`,
                      className: `ui-csm__btn`,
                      onClick: () => {
                        (Le((e) => new Map(e).set(Q.id, O)),
                          Se?.(Q.id),
                          Y.current?.focus());
                      },
                      children: [(0, r.jsx)(d, {}), `Plan task`],
                    })
                  : null,
            ],
          })
        : null,
      $
        ? (0, r.jsxs)(`div`, {
            ref: Y,
            id: X,
            className: `ui-csm__pop`,
            tabIndex: -1,
            role: `dialog`,
            "aria-label": $.label?.trim() || `Untitled`,
            style: { top: Z.top, left: Z.left, zoom: K },
            children: [
              (0, r.jsxs)(`div`, {
                className: `ui-csm__head`,
                children: [
                  (0, r.jsx)(`span`, {
                    className: `ui-csm__logo`,
                    children:
                      O >= M($.id) ? (0, r.jsx)(f, {}) : (0, r.jsx)(d, {}),
                  }),
                  (0, r.jsxs)(`span`, {
                    className: `ui-csm__who`,
                    children: [
                      (0, r.jsx)(`b`, {
                        dir: `auto`,
                        children: $.label?.trim() || `Untitled`,
                      }),
                      (0, r.jsx)(`span`, { children: `Milestone` }),
                    ],
                  }),
                  (0, r.jsx)(`span`, {
                    className: `ui-csm__state`,
                    "data-state": O >= M($.id) ? `done` : `waiting`,
                    children: O >= M($.id) ? `Reached` : `Not yet`,
                  }),
                ],
              }),
              (0, r.jsx)(`p`, {
                className: `ui-csm__sub`,
                children: `Reached when`,
              }),
              L($.entry, $.id).length
                ? (0, r.jsx)(`ul`, {
                    className: `ui-csm__needs`,
                    children: L($.entry, $.id).map((e) =>
                      (0, r.jsxs)(
                        `li`,
                        {
                          "data-met": z(e) ? `` : void 0,
                          children: [
                            (0, r.jsx)(`span`, {
                              className: `ui-csm__need-icon`,
                              children: z(e)
                                ? (0, r.jsx)(f, {})
                                : (0, r.jsx)(p, {}),
                            }),
                            (0, r.jsx)(`span`, {
                              dir: `auto`,
                              children: Me(e),
                            }),
                            (0, r.jsx)(`span`, {
                              className: `ui-csm__need-kind`,
                              children: z(e) ? `Done` : `Not yet`,
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  })
                : (0, r.jsx)(`p`, {
                    className: `ui-csm__none`,
                    children: `Right away`,
                  }),
            ],
          })
        : null,
      (0, r.jsx)(`span`, {
        className: `ui-csm__sr`,
        "aria-live": `polite`,
        children: lt,
      }),
    ],
  });
}
var ve = `/* CSS extracted to .css */`,
  g = (0, r.jsx)(`svg`, {
    viewBox: `0 0 24 24`,
    fill: `#635BFF`,
    "aria-hidden": `true`,
    children: (0, r.jsx)(`path`, {
      d: `M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z`,
    }),
  }),
  _ = [
    { id: `intake`, label: `Intake` },
    { id: `assess`, label: `Assessment` },
    { id: `settle`, label: `Settlement` },
  ],
  ye = [
    { id: `form`, label: `Claim form` },
    { id: `policy`, label: `Policy` },
    { id: `photos`, label: `Photos`, at: 4200 },
  ],
  be = [
    {
      id: `read`,
      stage: `intake`,
      label: `Read the claim`,
      kind: `agent`,
      by: `Intake agent`,
      agentId: `intake`,
      entry: [`form`],
    },
    {
      id: `cover`,
      stage: `intake`,
      label: `Check the cover`,
      kind: `agent`,
      by: `Policy agent`,
      agentId: `policy`,
      color: `var(--aui-purple, #a651f0)`,
      entry: [`read`, `policy`],
    },
    {
      id: `damage`,
      stage: `assess`,
      label: `Assess the damage`,
      kind: `agent`,
      by: `Vision agent`,
      agentId: `vision`,
      color: `var(--aui-teal, #13b3a0)`,
      entry: [`covered`, `photos`],
    },
    {
      id: `price`,
      stage: `assess`,
      label: `Price the repair`,
      kind: `agent`,
      by: `Estimate agent`,
      agentId: `estimate`,
      color: `var(--aui-pink, #ee3e9e)`,
      entry: [`damage`],
    },
    {
      id: `visit`,
      stage: `assess`,
      label: `Site visit`,
      kind: `person`,
      by: `Theo Laurent, adjuster`,
      photo: `/avatars/theo.jpg`,
      entry: [`price`],
      optional: !0,
    },
    {
      id: `approve`,
      stage: `settle`,
      label: `Approve the payout`,
      kind: `person`,
      by: `Mara Lindqvist`,
      photo: `/avatars/mara.jpg`,
      entry: [`price`, `visit`],
    },
    {
      id: `pay`,
      stage: `settle`,
      label: `Pay out $2,480`,
      kind: `tool`,
      by: `Stripe`,
      logo: g,
      entry: [`approve`],
    },
  ],
  xe = [
    {
      id: `covered`,
      stage: `intake`,
      label: `Claim covered`,
      entry: [`cover`],
    },
    { id: `settled`, stage: `settle`, label: `Claim settled`, entry: [`pay`] },
  ],
  Se = {
    id: `4822`,
    name: `Claim #4822`,
    detail: `Storm damage`,
    stages: _,
    items: [
      { id: `form`, label: `Claim form` },
      { id: `photos`, label: `Roof photos`, at: 2600 },
      { id: `quote`, label: `Roofer's quote`, at: 6200 },
    ],
    tasks: [
      {
        id: `read`,
        stage: `intake`,
        label: `Read the claim`,
        kind: `agent`,
        by: `Intake agent`,
        agentId: `intake`,
        entry: [`form`],
      },
      {
        id: `cover`,
        stage: `intake`,
        label: `Check the cover`,
        kind: `agent`,
        by: `Policy agent`,
        agentId: `policy`,
        color: `var(--aui-purple, #a651f0)`,
        entry: [`read`],
      },
      {
        id: `damage`,
        stage: `assess`,
        label: `Assess the roof`,
        kind: `agent`,
        by: `Vision agent`,
        agentId: `vision`,
        color: `var(--aui-teal, #13b3a0)`,
        entry: [`covered`, `photos`],
      },
      {
        id: `price`,
        stage: `assess`,
        label: `Check the quote`,
        kind: `agent`,
        by: `Estimate agent`,
        agentId: `estimate`,
        color: `var(--aui-pink, #ee3e9e)`,
        entry: [`damage`, `quote`],
      },
      {
        id: `approve`,
        stage: `settle`,
        label: `Approve the payout`,
        kind: `person`,
        by: `Jonas Weber`,
        photo: `/avatars/jonas.jpg`,
        entry: [`price`],
      },
      {
        id: `pay`,
        stage: `settle`,
        label: `Pay out $6,150`,
        kind: `tool`,
        by: `Stripe`,
        logo: g,
        entry: [`approve`],
      },
    ],
    milestones: [
      {
        id: `covered`,
        stage: `intake`,
        label: `Claim covered`,
        entry: [`cover`],
      },
      {
        id: `settled`,
        stage: `settle`,
        label: `Claim settled`,
        entry: [`pay`],
      },
    ],
  },
  Ce = {
    id: `4819`,
    name: `Claim #4819`,
    detail: `Bike theft`,
    stages: _,
    items: [
      { id: `form`, label: `Claim form` },
      { id: `receipt`, label: `Receipt` },
      { id: `police`, label: `Police report`, at: 5e3 },
    ],
    tasks: [
      {
        id: `read`,
        stage: `intake`,
        label: `Read the claim`,
        kind: `agent`,
        by: `Intake agent`,
        agentId: `intake`,
        entry: [`form`, `receipt`],
      },
      {
        id: `fraud`,
        stage: `intake`,
        label: `Screen for fraud`,
        kind: `agent`,
        by: `Fraud agent`,
        agentId: `fraud`,
        color: `var(--aui-orange, #f28a2e)`,
        entry: [`read`],
      },
      {
        id: `verify`,
        stage: `assess`,
        label: `Verify the report`,
        kind: `agent`,
        by: `Police-report agent`,
        agentId: `verify`,
        color: `var(--aui-teal, #13b3a0)`,
        entry: [`fraud`, `police`],
      },
      {
        id: `value`,
        stage: `assess`,
        label: `Value the bike`,
        kind: `agent`,
        by: `Estimate agent`,
        agentId: `estimate`,
        color: `var(--aui-pink, #ee3e9e)`,
        entry: [`verify`],
      },
      {
        id: `pay`,
        stage: `settle`,
        label: `Pay out $1,290`,
        kind: `tool`,
        by: `Stripe`,
        logo: g,
        entry: [`value`],
      },
    ],
    milestones: [
      {
        id: `settled`,
        stage: `settle`,
        label: `Claim settled`,
        entry: [`pay`],
      },
    ],
  },
  v = {
    id: `4821`,
    name: `Claim #4821`,
    detail: `Water damage`,
    stages: _,
    items: ye,
    tasks: be,
    milestones: xe,
  };
function y() {
  return (0, r.jsx)(`div`, {
    className: `csm-demo`,
    children: (0, r.jsx)(_e, { cases: [v, Se, Ce] }),
  });
}
export { y as default };

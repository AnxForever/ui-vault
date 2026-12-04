import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { t as n } from "./HugeiconsIcon-C2cDExRS.js";
import { t as r } from "./Delete02Icon-CsyBlwAn.js";
import { t as i } from "./PencilEdit02Icon-DOK5yPzb.js";
import { t as a } from "./component-Dj_uYLO2.js";
/* empty css             */ var o = e(),
  s = t();
function c({
  open: e,
  defaultOpen: t,
  onOpenChange: n,
  trigger: r,
  title: i,
  description: a,
  size: o = `md`,
  width: c,
  initialFocus: l,
  contained: u,
  children: m,
  footer: h,
  closeOnBackdrop: g = !0,
  closeButton: _ = !0,
  closeLabel: v = `Close`,
  ...y
}) {
  let [b, x, S] = f(e, t, n);
  return (0, s.jsxs)(s.Fragment, {
    children: [
      p(r, b, x, S),
      (0, s.jsx)(d, {
        ...y,
        open: b,
        onDismiss: () => x(!1),
        title: i,
        description: a,
        size: o,
        width: c,
        initialFocus: l,
        contained: u,
        closeOnBackdrop: g,
        opener: S,
        close: _ ? { label: v, onClick: () => x(!1) } : void 0,
        footer: h,
        children: m,
      }),
    ],
  });
}
function l({
  open: e,
  defaultOpen: t,
  onOpenChange: n,
  trigger: r,
  title: i,
  description: a,
  size: c = `sm`,
  width: l,
  initialFocus: u,
  contained: m,
  children: h,
  confirmLabel: g = `Confirm`,
  cancelLabel: _ = `Cancel`,
  onConfirm: v,
  onCancel: y,
  danger: b,
  ...x
}) {
  let [S, C, w] = f(e, t, n),
    [T, E] = (0, o.useState)(!1),
    D = (0, o.useRef)(null),
    O = () => {
      T || (y?.(), C(!1));
    },
    k = async () => {
      if (T) return;
      let e = v?.();
      if (!e || typeof e.then != `function`) return C(!1);
      E(!0);
      try {
        (await e, C(!1));
      } catch {
      } finally {
        E(!1);
      }
    };
  return (0, s.jsxs)(s.Fragment, {
    children: [
      p(r, S, C, w),
      (0, s.jsx)(d, {
        ...x,
        alert: !0,
        open: S,
        onDismiss: O,
        title: i,
        description: a,
        size: c,
        width: l,
        initialFocus: u ?? D,
        contained: m,
        closeOnBackdrop: !1,
        busy: T,
        opener: w,
        footer: (0, s.jsxs)(s.Fragment, {
          children: [
            (0, s.jsx)(`button`, {
              ref: D,
              type: `button`,
              className: `ui-dlg__btn`,
              disabled: T,
              onClick: O,
              children: _,
            }),
            (0, s.jsxs)(`button`, {
              type: `button`,
              className: `ui-dlg__btn`,
              "data-tone": b ? `danger` : `primary`,
              "data-busy": T || void 0,
              "aria-disabled": T || void 0,
              onClick: k,
              children: [
                (0, s.jsx)(`span`, {
                  className: `ui-dlg__btn-label`,
                  children: g,
                }),
                T &&
                  (0, s.jsx)(`span`, {
                    className: `ui-dlg__spin`,
                    "aria-hidden": `true`,
                  }),
              ],
            }),
          ],
        }),
        children: h,
      }),
    ],
  });
}
var u = 200;
function d({
  open: e,
  onDismiss: t,
  title: n,
  description: r,
  size: i = `md`,
  width: a,
  initialFocus: c,
  contained: l,
  closeOnBackdrop: d,
  opener: f,
  alert: p,
  busy: g,
  close: _,
  footer: b,
  children: x,
  className: T,
  style: E,
  ...D
}) {
  let O = (0, o.useId)(),
    k = `${O}-title`,
    A = `${O}-desc`,
    j = (0, o.useRef)(null),
    M = (0, o.useRef)(null),
    N = (0, o.useRef)(t);
  N.current = t;
  let P = (0, o.useRef)(g);
  P.current = g;
  let F = (0, o.useRef)(e),
    [I, L] = (0, o.useState)(e),
    [R, z] = (0, o.useState)(!1),
    [B, V] = (0, o.useState)(e);
  (e !== B && (V(e), e ? (L(!0), z(!1)) : I && z(!0)),
    (0, o.useEffect)(() => {
      if (!R) return;
      let e = window.setTimeout(
        () => {
          (L(!1), z(!1));
        },
        h() ? 0 : u,
      );
      return () => window.clearTimeout(e);
    }, [R]),
    (0, o.useLayoutEffect)(() => {
      let e = j.current;
      if (!I || !e) return;
      let t = f.current ?? document.activeElement;
      f.current = null;
      let n = !l;
      (e.open || (n ? e.showModal() : e.show()),
        n && S(),
        (n || !F.current) &&
          (
            c?.current ??
            e.querySelector(`[data-autofocus]`) ??
            v(e.querySelector(`.ui-dlg__body`)) ??
            v(e.querySelector(`.ui-dlg__foot`)) ??
            v(e) ??
            M.current
          )?.focus({ preventScroll: !0 }),
        (F.current = !1));
      let r = (e) => {
          (e.preventDefault(), P.current || N.current());
        },
        i = () => {
          if (!e.open) {
            if (!P.current) return N.current();
            n ? e.showModal() : e.show();
          }
        },
        a = (t) => {
          (t.key === `Escape` &&
            (t.stopPropagation(), !n && !t.defaultPrevented && r(t)),
            t.key === `Tab` && !n && y(t, e));
        };
      return (
        e.addEventListener(`cancel`, r),
        e.addEventListener(`close`, i),
        e.addEventListener(`keydown`, a),
        () => {
          (e.removeEventListener(`cancel`, r),
            e.removeEventListener(`close`, i),
            e.removeEventListener(`keydown`, a));
          let o = e.contains(document.activeElement);
          (e.open && e.close(), n && C());
          let s = document.activeElement;
          t?.isConnected &&
            (o || !s || s === document.body) &&
            t.focus({ preventScroll: !0 });
        }
      );
    }, [I]));
  let H = (0, o.useRef)(!1),
    U = (e) => {
      let t = H.current && e.target === e.currentTarget;
      if (((H.current = !1), t && !R)) {
        if (d && !g) return N.current();
        h() ||
          M.current?.animate(
            [
              { transform: `scale(1)` },
              { transform: `scale(1.012)` },
              { transform: `scale(1)` },
            ],
            { duration: 240, easing: `ease-out` },
          );
      }
    };
  if (!I) return null;
  let W =
    a == null ? void 0 : { "--ui-dlg-w": typeof a == `number` ? `${a}px` : a };
  return (0, s.jsxs)(`dialog`, {
    ...D,
    ref: j,
    className: [`ui-dlg`, T].filter(Boolean).join(` `),
    style: E,
    role: p ? `alertdialog` : D.role,
    "aria-modal": l ? !0 : void 0,
    "aria-labelledby": k,
    "aria-describedby": m(r) ? A : D[`aria-describedby`],
    "aria-busy": g || void 0,
    "data-contained": l || void 0,
    "data-leaving": R || void 0,
    onPointerDown: (e) => (H.current = e.target === e.currentTarget),
    onClick: U,
    children: [
      (0, s.jsx)(`style`, {
        href: `ui-dialog`,
        precedence: `default`,
        children: w,
      }),
      (0, s.jsxs)(`div`, {
        ref: M,
        className: `ui-dlg__panel`,
        "data-size": i,
        "data-alert": p || void 0,
        tabIndex: -1,
        style: W,
        children: [
          (0, s.jsxs)(`div`, {
            className: `ui-dlg__card`,
            children: [
              (0, s.jsxs)(`div`, {
                className: `ui-dlg__head`,
                children: [
                  (0, s.jsxs)(`div`, {
                    className: `ui-dlg__heading`,
                    children: [
                      (0, s.jsx)(`h2`, {
                        className: `ui-dlg__title`,
                        id: k,
                        children: n,
                      }),
                      m(r) &&
                        (0, s.jsx)(`p`, {
                          className: `ui-dlg__desc`,
                          id: A,
                          children: r,
                        }),
                    ],
                  }),
                  _ &&
                    (0, s.jsx)(`button`, {
                      type: `button`,
                      className: `ui-dlg__close`,
                      "aria-label": _.label,
                      title: _.label,
                      onClick: _.onClick,
                      children: (0, s.jsx)(`svg`, {
                        viewBox: `0 0 24 24`,
                        fill: `none`,
                        "aria-hidden": `true`,
                        focusable: `false`,
                        children: (0, s.jsx)(`path`, {
                          d: `M18 6L6.00081 17.9992M17.9992 18L6 6.00085`,
                          stroke: `currentColor`,
                          strokeWidth: `1.75`,
                          strokeLinecap: `round`,
                          strokeLinejoin: `round`,
                        }),
                      }),
                    }),
                ],
              }),
              m(x) &&
                (0, s.jsx)(`div`, { className: `ui-dlg__body`, children: x }),
            ],
          }),
          m(b) && (0, s.jsx)(`div`, { className: `ui-dlg__foot`, children: b }),
        ],
      }),
    ],
  });
}
function f(e, t, n) {
  let [r, i] = (0, o.useState)(t ?? !1),
    a = (0, o.useRef)(null),
    s = e !== void 0,
    c = s ? e : r;
  return [
    c,
    (e) => {
      e !== c && (s || i(e), n?.(e));
    },
    a,
  ];
}
function p(e, t, n, r) {
  return (0, o.isValidElement)(e)
    ? (0, o.cloneElement)(e, {
        "aria-haspopup": `dialog`,
        "aria-expanded": t,
        onClick: (t) => {
          (e.props.onClick?.(t),
            !t.defaultPrevented && ((r.current = t.currentTarget), n(!0)));
        },
      })
    : null;
}
var m = (e) => e != null && typeof e != `boolean` && e !== ``,
  h = () =>
    typeof window < `u` &&
    window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,
  g = `input, textarea, select, button, [href], [tabindex], [contenteditable='true']`,
  _ = (e) =>
    e
      ? [...e.querySelectorAll(g)].filter(
          (e) =>
            e.tabIndex >= 0 && !e.disabled && e.getClientRects().length > 0,
        )
      : [],
  v = (e) => _(e)[0] ?? null;
function y(e, t) {
  let n = _(t);
  if (!n.length) return e.preventDefault();
  let r = n[0],
    i = n[n.length - 1],
    a = document.activeElement,
    o = !a || !n.includes(a);
  e.shiftKey && (a === r || o)
    ? (e.preventDefault(), i.focus())
    : !e.shiftKey && (a === i || o) && (e.preventDefault(), r.focus());
}
var b = 0,
  x = null;
function S() {
  if (b++ > 0) return;
  let e = document.documentElement,
    t = window.innerWidth - e.clientWidth;
  ((x = { overflow: e.style.overflow, gutter: e.style.scrollbarGutter }),
    (e.style.overflow = `hidden`),
    t > 0 && (e.style.scrollbarGutter = `stable`));
}
function C() {
  if (--b > 0 || !x) return;
  b = 0;
  let e = document.documentElement;
  ((e.style.overflow = x.overflow),
    (e.style.scrollbarGutter = x.gutter),
    (x = null));
}
var w = `/* CSS extracted to .css */`,
  T = (e) => new Promise((t) => setTimeout(t, e)),
  E = [
    {
      id: `release-notes`,
      name: `Release notes writer`,
      when: `Every Monday · posts to #eng-updates`,
      instructions: `Sum up last week's merged pull requests in plain words. Group them by area, leave out chores and dependency bumps.`,
      runs: 14,
      tone: `blue`,
    },
    {
      id: `inbox-triage`,
      name: `Inbox triage`,
      when: `On every new email · labels and drafts replies`,
      instructions: `Label each email by team and urgency. Draft a reply when the answer is in our docs, never send it.`,
      runs: 212,
      tone: `purple`,
    },
  ];
function D() {
  let e = (0, o.useRef)(null),
    [t, u] = (0, o.useState)(E),
    [d, f] = (0, o.useState)(E[0].id);
  (0, o.useLayoutEffect)(() => {
    e.current?.closest(`.card__preview`) && f(null);
  }, []);
  let p = t.find((e) => e.id === d),
    [m, h] = (0, o.useState)(E[0].name),
    [g, _] = (0, o.useState)(E[0].instructions),
    v = (e) => {
      (h(e.name), _(e.instructions), f(e.id));
    },
    y = () => {
      let e = m.trim();
      e &&
        (u((t) =>
          t.map((t) => (t.id === d ? { ...t, name: e, instructions: g } : t)),
        ),
        f(null));
    },
    b = (e, t) =>
      u((n) => n.map((n) => (n.id === e ? { ...n, deleted: t } : n)));
  return (0, s.jsx)(`div`, {
    ref: e,
    className: `dlg-demo dlg-demo--classic`,
    children: (0, s.jsxs)(`section`, {
      className: `dlg-demo__frame`,
      "aria-label": `Agents`,
      children: [
        (0, s.jsxs)(`header`, {
          className: `dlg-demo__top`,
          children: [
            (0, s.jsx)(`span`, {
              className: `dlg-demo__heading`,
              children: `Agents`,
            }),
            (0, s.jsx)(`span`, {
              className: `dlg-demo__count`,
              children: t.filter((e) => !e.deleted).length,
            }),
          ],
        }),
        (0, s.jsx)(`ul`, {
          className: `dlg-demo__list`,
          children: t.map((t) =>
            (0, s.jsxs)(
              `li`,
              {
                className: `dlg-demo__row`,
                "data-deleted": t.deleted || void 0,
                children: [
                  t.deleted
                    ? (0, s.jsxs)(`span`, {
                        className: `dlg-demo__gone`,
                        children: [t.name, ` was deleted`],
                      })
                    : (0, s.jsxs)(s.Fragment, {
                        children: [
                          (0, s.jsx)(k, { id: t.id, tone: t.tone }),
                          (0, s.jsxs)(`span`, {
                            className: `dlg-demo__text`,
                            children: [
                              (0, s.jsx)(`span`, {
                                className: `dlg-demo__name`,
                                children: t.name,
                              }),
                              (0, s.jsx)(`span`, {
                                className: `dlg-demo__meta`,
                                children: t.when,
                              }),
                            ],
                          }),
                        ],
                      }),
                  (0, s.jsxs)(`span`, {
                    className: `dlg-demo__tools`,
                    children: [
                      t.deleted
                        ? (0, s.jsx)(a, {
                            variant: `ghost`,
                            size: `sm`,
                            "data-undo": t.id,
                            onClick: () => b(t.id, !1),
                            children: `Undo`,
                          })
                        : (0, s.jsx)(a, {
                            variant: `secondary`,
                            size: `sm`,
                            icon: (0, s.jsx)(n, {
                              icon: i,
                              size: 14,
                              strokeWidth: 1.6,
                            }),
                            onClick: () => v(t),
                            children: `Edit`,
                          }),
                      (0, s.jsx)(l, {
                        trigger: t.deleted
                          ? void 0
                          : (0, s.jsx)(a, {
                              variant: `ghost`,
                              size: `sm`,
                              "aria-label": `Delete ${t.name}`,
                              title: `Delete`,
                              icon: (0, s.jsx)(n, {
                                icon: r,
                                size: 14,
                                strokeWidth: 1.6,
                              }),
                            }),
                        title: `Delete ${t.name}?`,
                        description: `It stops running, and its ${t.runs} past runs are deleted with it. This can't be undone.`,
                        confirmLabel: `Delete agent`,
                        cancelLabel: `Keep it`,
                        danger: !0,
                        onConfirm: () =>
                          T(700).then(() => {
                            (b(t.id, !0),
                              T(260).then(() =>
                                e.current
                                  ?.querySelector(`[data-undo="${t.id}"]`)
                                  ?.focus(),
                              ));
                          }),
                      }),
                    ],
                  }),
                ],
              },
              t.id,
            ),
          ),
        }),
        (0, s.jsx)(c, {
          contained: !0,
          open: !!p,
          onOpenChange: (e) => !e && f(null),
          title: `Edit agent`,
          description: `Changes apply from its next run.`,
          footer: (0, s.jsxs)(s.Fragment, {
            children: [
              (0, s.jsx)(a, {
                variant: `secondary`,
                size: `sm`,
                onClick: () => f(null),
                children: `Cancel`,
              }),
              (0, s.jsx)(a, {
                size: `sm`,
                disabled: !m.trim(),
                onClick: y,
                children: `Save`,
              }),
            ],
          }),
          children: (0, s.jsxs)(`form`, {
            className: `dlg-demo__form`,
            onSubmit: (e) => {
              (e.preventDefault(), y());
            },
            children: [
              (0, s.jsxs)(`label`, {
                className: `dlg-demo__field`,
                children: [
                  (0, s.jsx)(`span`, { children: `Name` }),
                  (0, s.jsx)(`input`, {
                    className: `dlg-demo__input`,
                    value: m,
                    onChange: (e) => h(e.target.value),
                    maxLength: 60,
                  }),
                ],
              }),
              (0, s.jsxs)(`label`, {
                className: `dlg-demo__field`,
                children: [
                  (0, s.jsx)(`span`, { children: `Instructions` }),
                  (0, s.jsx)(`textarea`, {
                    className: `dlg-demo__input`,
                    rows: 4,
                    value: g,
                    onChange: (e) => _(e.target.value),
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
var O = (e) => {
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
function k({ id: e, tone: t }) {
  return (0, s.jsx)(`span`, {
    className: `dlg-demo__mark`,
    "data-tone": t,
    "aria-hidden": `true`,
    children: O(e).map((e, t) =>
      (0, s.jsx)(`i`, { "data-on": e ? `` : void 0 }, t),
    ),
  });
}
export { D as default };

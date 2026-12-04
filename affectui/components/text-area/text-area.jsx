import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t();
function i({
  label: e,
  hint: t,
  error: i,
  optional: l = !1,
  counter: u = !1,
  minRows: d = 3,
  maxRows: f = 10,
  expandable: p = !1,
  expandedRows: m = 16,
  expanded: h,
  onExpandedChange: g,
  onSubmitShortcut: _,
  className: v,
  inputClassName: y,
  id: b,
  value: x,
  defaultValue: S,
  onChange: C,
  onKeyDown: w,
  disabled: T,
  readOnly: E,
  maxLength: D,
  ref: O,
  "aria-describedby": k,
  ...A
}) {
  let j = (0, n.useId)(),
    M = b ?? `${j}-input`,
    N = `${j}-message`,
    P = `${j}-count`,
    F = (0, n.useRef)(null),
    [I, L] = (0, n.useState)(String(S ?? ``)),
    R = x == null ? I : String(x),
    [z, B] = (0, n.useState)(!1),
    V = p && (h ?? z),
    [H, U] = (0, n.useState)(!1),
    W = (0, n.useRef)(0);
  (0, n.useEffect)(() => () => window.clearTimeout(W.current), []);
  let G = !!i || A[`aria-invalid`] === !0 || A[`aria-invalid`] === `true`,
    K = a(i) ? i : a(t) ? t : null,
    q = u && typeof D == `number`,
    J =
      e == null &&
      !A[`aria-label`] &&
      !A[`aria-labelledby`] &&
      typeof A.placeholder == `string`
        ? A.placeholder
        : void 0,
    Y = () => {
      let e = F.current;
      if (!e) return;
      let t = getComputedStyle(e),
        n = parseFloat(t.lineHeight) || 20,
        r = parseFloat(t.paddingTop) + parseFloat(t.paddingBottom),
        i = (V ? Math.max(m, d) : d) * n + r,
        a = (V ? Math.max(m, f) : Math.max(f, d)) * n + r,
        o = e.style.height;
      e.style.height = `auto`;
      let s = e.scrollHeight,
        c = Math.min(Math.max(s, i), a);
      ((e.style.height = o),
        e.offsetHeight,
        (e.style.height = `${c}px`),
        (e.style.overflowY = s > a + 1 ? `auto` : `hidden`));
    };
  ((0, n.useLayoutEffect)(Y, [R, V, d, f, m]),
    (0, n.useEffect)(() => {
      let e = F.current;
      if (!e || typeof ResizeObserver > `u`) return;
      let t = e.clientWidth,
        n = new ResizeObserver(() => {
          e.clientWidth !== t && ((t = e.clientWidth), Y());
        }),
        r = window.matchMedia(`(pointer: coarse)`);
      return (
        r.addEventListener(`change`, Y),
        n.observe(e),
        () => {
          (n.disconnect(), r.removeEventListener(`change`, Y));
        }
      );
    }),
    (0, n.useEffect)(() => {
      let e = F.current?.form;
      if (!e || x !== void 0) return;
      let t = () => window.setTimeout(() => L(F.current?.value ?? ``));
      return (
        e.addEventListener(`reset`, t),
        () => e.removeEventListener(`reset`, t)
      );
    }, [x]));
  let X = () => {
    let e = !V;
    (U(!0),
      window.clearTimeout(W.current),
      (W.current = window.setTimeout(() => U(!1), 320)),
      h === void 0 && B(e),
      g?.(e));
  };
  return (0, r.jsxs)(`div`, {
    className: [`ui-ta`, v].filter(Boolean).join(` `),
    "data-invalid": G || void 0,
    "data-disabled": T || void 0,
    "data-readonly": E || void 0,
    "data-expandable": p || void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-text-area`,
        precedence: `default`,
        children: c,
      }),
      e != null &&
        (0, r.jsxs)(`div`, {
          className: `ui-ta__head`,
          children: [
            (0, r.jsx)(`label`, {
              className: `ui-ta__label`,
              htmlFor: M,
              children: e,
            }),
            l &&
              (0, r.jsx)(`span`, {
                className: `ui-ta__optional`,
                children: `Optional`,
              }),
          ],
        }),
      (0, r.jsxs)(`div`, {
        className: `ui-ta__box`,
        children: [
          (0, r.jsx)(`textarea`, {
            ...A,
            ref: (e) => {
              ((F.current = e),
                typeof O == `function` ? O(e) : O && (O.current = e));
            },
            id: M,
            className: [`ui-ta__input`, y].filter(Boolean).join(` `),
            rows: d,
            value: x,
            defaultValue: S,
            disabled: T,
            readOnly: E,
            maxLength: D,
            dir: A.dir ?? `auto`,
            "aria-label": A[`aria-label`] ?? J,
            "aria-invalid": G || void 0,
            "aria-describedby":
              [k, K ? N : null, q ? P : null].filter(Boolean).join(` `) ||
              void 0,
            "aria-keyshortcuts": _
              ? `Meta+Enter Control+Enter`
              : A[`aria-keyshortcuts`],
            "data-gliding": H || void 0,
            onChange: (e) => {
              (x === void 0 && L(e.target.value), C?.(e));
            },
            onKeyDown: (e) => {
              (_ &&
                e.key === `Enter` &&
                (e.metaKey || e.ctrlKey) &&
                !e.nativeEvent.isComposing &&
                (e.preventDefault(), _(e.currentTarget.value)),
                w?.(e));
            },
          }),
          p &&
            !T &&
            (0, r.jsx)(`button`, {
              type: `button`,
              className: `ui-ta__expand`,
              "aria-label": V ? `Less room` : `More room`,
              "aria-pressed": V,
              "aria-controls": M,
              onClick: X,
              children: (0, r.jsx)(
                `span`,
                {
                  className: `ui-ta__swap`,
                  children: V ? (0, r.jsx)(s, {}) : (0, r.jsx)(o, {}),
                },
                V ? `less` : `more`,
              ),
            }),
        ],
      }),
      (K || q) &&
        (0, r.jsxs)(`div`, {
          className: `ui-ta__foot`,
          children: [
            (0, r.jsx)(
              `p`,
              {
                className: `ui-ta__message`,
                id: N,
                dir: `auto`,
                "aria-live": a(i) ? `polite` : void 0,
                children: K,
              },
              a(i) ? `error` : `hint`,
            ),
            q &&
              (0, r.jsxs)(`span`, {
                className: `ui-ta__count`,
                id: P,
                "data-full": R.length === D || void 0,
                "data-over": R.length > D || void 0,
                children: [R.length.toLocaleString(), `/`, D.toLocaleString()],
              }),
          ],
        }),
    ],
  });
}
var a = (e) => e != null && typeof e != `boolean` && e !== ``;
function o() {
  return (0, r.jsx)(`svg`, {
    viewBox: `0 0 24 24`,
    width: `16`,
    height: `16`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: `1.6`,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": `true`,
    children: (0, r.jsx)(`path`, {
      d: `M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6`,
    }),
  });
}
function s() {
  return (0, r.jsx)(`svg`, {
    viewBox: `0 0 24 24`,
    width: `16`,
    height: `16`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: `1.6`,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    "aria-hidden": `true`,
    children: (0, r.jsx)(`path`, {
      d: `M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20`,
    }),
  });
}
var c = `/* CSS extracted to .css */`,
  l = `We're Acme, a 40-person B2B company selling scheduling software to clinics in Germany and Austria.
Common terms: MRR, churn, onboarding call, practice (= customer).
Answer in English unless someone writes in German.`;
function u() {
  let [e, t] = (0, n.useState)(l),
    [a, o] = (0, n.useState)(``),
    [s, c] = (0, n.useState)(!1);
  return (0, r.jsx)(`div`, {
    className: `ta-demo`,
    children: (0, r.jsx)(`div`, {
      className: `ta-demo__tray`,
      children: (0, r.jsxs)(`form`, {
        className: `ta-demo__card`,
        onSubmit: (e) => e.preventDefault(),
        children: [
          (0, r.jsx)(i, {
            label: `Company context`,
            value: e,
            onChange: (e) => t(e.target.value),
            hint: `Added to every chat in this workspace.`,
            maxLength: 2e3,
            counter: !0,
            minRows: 3,
            maxRows: 7,
            expandable: !0,
            expandedRows: 12,
          }),
          (0, r.jsx)(i, {
            label: `Note for the reviewer`,
            optional: !0,
            value: a,
            minRows: 2,
            placeholder: `What should they look at first?`,
            onChange: (e) => {
              (o(e.target.value), c(!1));
            },
            onSubmitShortcut: (e) => {
              e.trim() && (o(``), c(!0));
            },
            hint: s ? `Sent – thanks!` : `⌘ Enter to send`,
          }),
        ],
      }),
    }),
  });
}
export { u as default };

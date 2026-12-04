import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t();
function i({
  value: e,
  defaultValue: t = [],
  onChange: i,
  label: o,
  hint: s,
  error: c,
  optional: l = !1,
  placeholder: u = `Add…`,
  validate: d,
  normalize: f = (e) => e.trim(),
  splitOnSpace: p = !1,
  max: m,
  avatar: h = !1,
  disabled: g = !1,
  name: _,
  id: v,
  className: y,
  "aria-label": b,
  ref: x,
}) {
  let S = (0, n.useId)(),
    C = v ?? `${S}-input`,
    w = `${S}-label`,
    T = `${S}-message`,
    E = `${S}-live`,
    [D, O] = (0, n.useState)(t),
    k = e ?? D,
    [A, j] = (0, n.useState)(``),
    [M, N] = (0, n.useState)(``),
    [P, F] = (0, n.useState)(!1),
    [I, L] = (0, n.useState)(null),
    [R, z] = (0, n.useState)(``),
    B = (0, n.useRef)(null),
    V = (0, n.useRef)(null),
    H = m != null && k.length >= m,
    U = c != null && typeof c != `boolean` && c !== `` ? c : M || null,
    W = !!c || !!M,
    G = U ?? (s != null && typeof s != `boolean` && s !== `` ? s : null),
    K = p ? /[\s,;]+/ : /[,;\n]+/,
    q = (t) => {
      (e === void 0 && O(t), i?.(t));
    },
    J = (e, t = ``) => {
      let n = e.split(K).map(f).filter(Boolean);
      if (!n.length) {
        j(t);
        return;
      }
      let r = [],
        i = [],
        a = ``;
      for (let e of n) {
        let t = !d || d(e);
        t === !0
          ? k.includes(e) || r.includes(e)
            ? L({ tag: e, n: Date.now() })
            : m != null && k.length + r.length >= m
              ? (i.push(e), (a ||= `Up to ${m} at a time.`))
              : r.push(e)
          : (i.push(e), (a ||= t));
      }
      (r.length &&
        (q([...k, ...r]),
        z(r.length === 1 ? `${r[0]} added` : `${r.length} added`)),
        j([i.join(p ? ` ` : `, `), t].filter(Boolean).join(p ? ` ` : `, `)),
        N(a));
    },
    Y = (e, t = !0) => {
      (q(k.filter((t) => t !== e)), z(`${e} removed`), t && B.current?.focus());
    },
    X = () => [...(V.current?.querySelectorAll(`.ui-tag__chip`) ?? [])],
    Z = (e) => {
      if (e.nativeEvent.isComposing) return;
      let t = e.key === `,` || e.key === `;` || (p && e.key === ` `);
      if ((e.key === `Enter` || e.key === `Tab` || t) && A.trim()) {
        (e.preventDefault(), J(A));
        return;
      }
      if (t) {
        e.preventDefault();
        return;
      }
      if (e.key === `Backspace` && !A && k.length) {
        (e.preventDefault(), P ? (Y(k[k.length - 1]), F(!1)) : F(!0));
        return;
      }
      if (
        e.key === `ArrowLeft` &&
        e.currentTarget.selectionStart === 0 &&
        k.length
      ) {
        (e.preventDefault(), X().at(-1)?.focus());
        return;
      }
      (e.key === `Escape` && A && (e.preventDefault(), j(``), N(``)), F(!1));
    },
    Q = (e, t) => {
      let n = X();
      if (e.key === `ArrowLeft`)
        (e.preventDefault(), n[Math.max(0, t - 1)]?.focus());
      else if (e.key === `ArrowRight`)
        (e.preventDefault(),
          t + 1 < n.length ? n[t + 1].focus() : B.current?.focus());
      else if (e.key === `Backspace` || e.key === `Delete`) {
        e.preventDefault();
        let r = n[t + 1] ?? null;
        (Y(k[t], !1),
          window.setTimeout(() =>
            r && r.isConnected ? r.focus() : B.current?.focus(),
          ));
      }
    };
  return (0, r.jsxs)(`div`, {
    className: [`ui-tag`, y].filter(Boolean).join(` `),
    "data-invalid": W || void 0,
    "data-disabled": g || void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-tag-input`,
        precedence: `default`,
        children: a,
      }),
      o != null &&
        (0, r.jsxs)(`div`, {
          className: `ui-tag__head`,
          children: [
            (0, r.jsx)(`label`, {
              className: `ui-tag__label`,
              id: w,
              htmlFor: C,
              children: o,
            }),
            l &&
              (0, r.jsx)(`span`, {
                className: `ui-tag__optional`,
                children: `Optional`,
              }),
          ],
        }),
      (0, r.jsxs)(`div`, {
        ref: V,
        className: `ui-tag__box`,
        onPointerDown: (e) => {
          e.target === e.currentTarget &&
            (e.preventDefault(), B.current?.focus());
        },
        children: [
          k.map((e, t) =>
            (0, r.jsxs)(
              `span`,
              {
                className: `ui-tag__chip`,
                tabIndex: -1,
                title: e,
                "data-armed": (P && t === k.length - 1) || void 0,
                "data-flash": I?.tag === e ? I.n : void 0,
                onKeyDown: (e) => Q(e, t),
                onAnimationEnd: (e) =>
                  e.animationName === `ui-tag-flash` && L(null),
                children: [
                  h &&
                    (0, r.jsx)(`span`, {
                      className: `ui-tag__avatar`,
                      "aria-hidden": `true`,
                      children: (Array.from(e)[0] ?? ``).toUpperCase(),
                    }),
                  (0, r.jsx)(`span`, {
                    className: `ui-tag__text`,
                    children: e,
                  }),
                  !g &&
                    (0, r.jsx)(`button`, {
                      type: `button`,
                      className: `ui-tag__remove`,
                      tabIndex: -1,
                      "aria-label": `Remove ${e}`,
                      onPointerDown: (e) => e.preventDefault(),
                      onClick: () => Y(e),
                      children: (0, r.jsx)(`svg`, {
                        viewBox: `0 0 12 12`,
                        width: `10`,
                        height: `10`,
                        "aria-hidden": `true`,
                        children: (0, r.jsx)(`path`, {
                          d: `M3 3l6 6M9 3l-6 6`,
                        }),
                      }),
                    }),
                ],
              },
              e,
            ),
          ),
          (0, r.jsx)(`input`, {
            ref: (e) => {
              ((B.current = e),
                typeof x == `function` ? x(e) : x && (x.current = e));
            },
            id: C,
            className: `ui-tag__input`,
            value: A,
            placeholder: H ? `` : k.length ? `Add more…` : u,
            disabled: g || H,
            dir: `auto`,
            autoComplete: `off`,
            spellCheck: !1,
            "aria-label": b,
            "aria-invalid": W || void 0,
            "aria-describedby": [G ? T : null, E].filter(Boolean).join(` `),
            onChange: (e) => {
              let t = e.target.value;
              (F(!1), M && N(``));
              let n = t.split(K);
              n.length > 1
                ? J(n.slice(0, -1).join(`,`), n[n.length - 1])
                : j(t);
            },
            onKeyDown: Z,
            onPaste: (e) => {
              let t = e.clipboardData.getData(`text`);
              K.test(t.trim()) &&
                (e.preventDefault(), J(A + (A ? (p ? ` ` : `,`) : ``) + t));
            },
            onBlur: () => {
              (F(!1), A.trim() && J(A));
            },
          }),
        ],
      }),
      _ &&
        k.map((e) =>
          (0, r.jsx)(`input`, { type: `hidden`, name: _, value: e }, e),
        ),
      (G || m != null) &&
        (0, r.jsxs)(`div`, {
          className: `ui-tag__foot`,
          children: [
            G &&
              (0, r.jsx)(
                `p`,
                {
                  className: `ui-tag__message`,
                  id: T,
                  "aria-live": U ? `polite` : void 0,
                  children: G,
                },
                U ? `error` : `hint`,
              ),
            m != null &&
              (0, r.jsxs)(`span`, {
                className: `ui-tag__count`,
                "data-full": H || void 0,
                children: [k.length, `/`, m],
              }),
          ],
        }),
      (0, r.jsx)(`span`, {
        className: `ui-tag__sr`,
        id: E,
        role: `status`,
        children: R,
      }),
    ],
  });
}
var a = `/* CSS extracted to .css */`,
  o = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function s() {
  let [e, t] = (0, n.useState)([`maya@acme.com`, `jonas@acme.com`]),
    [a, s] = (0, n.useState)([`Onboarding`, `Q4 launch`]);
  return (0, r.jsx)(`div`, {
    className: `tag-demo`,
    children: (0, r.jsx)(`div`, {
      className: `tag-demo__tray`,
      children: (0, r.jsxs)(`form`, {
        className: `tag-democ tag-demo__card`,
        onSubmit: (e) => e.preventDefault(),
        children: [
          (0, r.jsx)(i, {
            label: `Invite people`,
            value: e,
            onChange: t,
            placeholder: `name@company.com`,
            avatar: !0,
            splitOnSpace: !0,
            max: 10,
            normalize: (e) => e.trim().toLowerCase(),
            validate: (e) =>
              o.test(e) ? !0 : `“${e}” doesn't look like an email address.`,
            hint: `Paste a whole list – commas, spaces or new lines.`,
          }),
          (0, r.jsx)(i, {
            label: `Labels`,
            value: a,
            onChange: s,
            placeholder: `Add a label`,
            optional: !0,
            hint: `Press Enter or a comma after each one.`,
          }),
        ],
      }),
    }),
  });
}
export { s as default };

import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t();
function i({
  label: e,
  hint: t,
  error: i,
  required: c = !1,
  optional: l = !1,
  counter: u,
  disabled: d = !1,
  htmlFor: f,
  className: p,
  children: m,
  ...h
}) {
  let g = (0, n.useId)(),
    _ = typeof m == `function` ? null : (0, n.isValidElement)(m) ? m : null,
    v = _?.props ?? {},
    y = (typeof v.id == `string` && v.id) || f || `${g}-control`,
    b = `${g}-label`,
    x = `${g}-message`,
    S = `${g}-count`,
    C = !!i,
    w = o(i) ? i : o(t) ? t : null,
    T = o(u),
    E =
      [
        typeof v[`aria-describedby`] == `string` ? v[`aria-describedby`] : null,
        w ? x : null,
        T ? S : null,
      ]
        .filter(Boolean)
        .join(` `) || void 0,
    D = {
      id: y,
      "aria-describedby": E,
      "aria-invalid": C || void 0,
      "aria-required": c || void 0,
      labelId: b,
      disabled: d || void 0,
    },
    O = null;
  if (typeof m == `function`) O = m(D);
  else if (_) {
    let t = typeof _.type == `string` ? _.type : null,
      r = t !== null && a.includes(t),
      i = v[`aria-label`] != null || v[`aria-labelledby`] != null;
    O = (0, n.cloneElement)(_, {
      id: y,
      "aria-describedby": E,
      "aria-invalid": C || v[`aria-invalid`] || void 0,
      "aria-required": c || v[`aria-required`] || void 0,
      ...(r && c ? { required: !0 } : null),
      ...(t !== null && !r && !i && e != null
        ? { "aria-labelledby": b }
        : null),
      ...(d ? { disabled: !0 } : null),
    });
  }
  return (0, r.jsxs)(`div`, {
    ...h,
    className: [`ui-fld`, p].filter(Boolean).join(` `),
    "data-invalid": C || void 0,
    "data-disabled": d || void 0,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-form-field`,
        precedence: `default`,
        children: s,
      }),
      e != null &&
        (0, r.jsxs)(`div`, {
          className: `ui-fld__head`,
          children: [
            (0, r.jsxs)(`label`, {
              className: `ui-fld__label`,
              id: b,
              htmlFor: y,
              children: [
                e,
                c &&
                  (0, r.jsx)(`span`, {
                    className: `ui-fld__required`,
                    "aria-hidden": `true`,
                    children: `*`,
                  }),
              ],
            }),
            l &&
              !c &&
              (0, r.jsx)(`span`, {
                className: `ui-fld__optional`,
                children: `Optional`,
              }),
          ],
        }),
      O,
      (w || T) &&
        (0, r.jsxs)(`div`, {
          className: `ui-fld__foot`,
          children: [
            (0, r.jsx)(
              `p`,
              {
                className: `ui-fld__message`,
                id: x,
                dir: `auto`,
                "aria-live": o(i) ? `polite` : void 0,
                children: w,
              },
              o(i) ? `error` : `hint`,
            ),
            T &&
              (0, r.jsx)(`span`, {
                className: `ui-fld__count`,
                id: S,
                children: u,
              }),
          ],
        }),
    ],
  });
}
var a = [`input`, `select`, `textarea`],
  o = (e) => e != null && typeof e != `boolean` && e !== ``,
  s = `/* CSS extracted to .css */`,
  c = [`Claude Sonnet`, `Claude Opus`, `Claude Haiku`];
function l() {
  let [e, t] = (0, n.useState)(`Release notes writer`),
    [a, o] = (0, n.useState)(`140`),
    [s, l] = (0, n.useState)(
      `Summarise merged pull requests for the changelog.`,
    ),
    u = Number(a),
    d =
      a.trim() === ``
        ? `Enter an amount.`
        : !Number.isFinite(u) || u < 0
          ? `Use a number, like 40.`
          : u > 100
            ? `Your plan allows up to $100 per run.`
            : void 0;
  return (0, r.jsx)(`div`, {
    className: `fld-demo`,
    children: (0, r.jsx)(`div`, {
      className: `fld-demo__tray`,
      children: (0, r.jsxs)(`form`, {
        className: `fld-demo__card`,
        onSubmit: (e) => e.preventDefault(),
        noValidate: !0,
        children: [
          (0, r.jsx)(i, {
            label: `Agent name`,
            required: !0,
            counter: `${e.length}/40`,
            children: (0, r.jsx)(`input`, {
              className: `fld-demo__input`,
              value: e,
              maxLength: 40,
              onChange: (e) => t(e.target.value),
            }),
          }),
          (0, r.jsx)(i, {
            label: `Model`,
            hint: `Opus thinks longer and costs more.`,
            children: (0, r.jsx)(`select`, {
              className: `fld-demo__input fld-demo__select`,
              defaultValue: c[0],
              children: c.map((e) => (0, r.jsx)(`option`, { children: e }, e)),
            }),
          }),
          (0, r.jsx)(i, {
            label: `Budget per run`,
            hint: `In US dollars – the run stops once it's spent.`,
            error: d,
            children: (0, r.jsx)(`input`, {
              className: `fld-demo__input`,
              inputMode: `decimal`,
              value: a,
              onChange: (e) => o(e.target.value),
            }),
          }),
          (0, r.jsx)(i, {
            label: `Brief`,
            optional: !0,
            counter: `${s.length}/280`,
            children: (0, r.jsx)(`textarea`, {
              className: `fld-demo__input fld-demo__area`,
              rows: 2,
              value: s,
              maxLength: 280,
              onChange: (e) => l(e.target.value),
            }),
          }),
        ],
      }),
    }),
  });
}
export { l as default };

import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { g as n, h as r, p as i } from "./index-CkutvXn_.js";
import {
  c as a,
  i as o,
  l as s,
  o as c,
  r as l,
  s as u,
} from "./component-CsU2zNUK.js";
var d = e(),
  f = t(),
  p = [
    { id: `friendly`, label: `Friendly` },
    { id: `neutral`, label: `Neutral` },
    { id: `formal`, label: `Formal` },
  ],
  m = [
    { id: `short`, label: `Short` },
    { id: `balanced`, label: `Balanced` },
    { id: `detailed`, label: `Detailed` },
  ],
  h = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());
function g({
  domain: e = `northwind.com`,
  brand: t,
  aliases: n = [`Northwind Co.`],
  defaultName: r,
  defaultTone: i = `neutral`,
  defaultLength: g = `balanced`,
  defaultHandover: b = !0,
  defaultEmail: x,
  onContinue: S,
  onBack: C,
  onLogout: w,
  email: T = `alex@northwind.com`,
  product: E = `Lumen`,
  logo: D,
  autoFocus: O,
  layout: k,
  step: A = 3,
  steps: j = 4,
  className: M,
}) {
  let N = t ?? a(e),
    [P, F] = (0, d.useState)(r ?? `${N} Assistant`),
    [I, L] = (0, d.useState)(i),
    [R, z] = (0, d.useState)(g),
    [B, V] = (0, d.useState)(b),
    [H, U] = (0, d.useState)(x ?? `support@${e}`),
    W = !!P.trim() && (!B || h(H)),
    G = (0, d.useId)();
  return (0, f.jsxs)(o, {
    className: M,
    email: T,
    product: E,
    logo: D,
    autoFocus: O,
    layout: k,
    onBack: C,
    onLogout: w,
    preview: (0, f.jsx)(c, {
      brand: N,
      aliases: n,
      domains: [e],
      agentName: P,
      tone: I,
      length: R,
      handoverTo: B && h(H) ? H.trim() : void 0,
      focus: `chat`,
    }),
    children: [
      (0, f.jsx)(`style`, {
        href: `ui-screen-onboarding-tone`,
        precedence: `default`,
        children: y,
      }),
      (0, f.jsx)(u, { step: A, steps: j }),
      (0, f.jsx)(`h1`, {
        className: `ui-obw-title`,
        children: `How should your assistant sound?`,
      }),
      (0, f.jsx)(`p`, {
        className: `ui-obw-sub`,
        children: `Give it a name, a voice and someone to ask.`,
      }),
      (0, f.jsxs)(`form`, {
        className: `ui-obw-form ui-obt`,
        onSubmit: (e) => {
          (e.preventDefault(),
            W &&
              S?.({
                name: P.trim(),
                tone: I,
                length: R,
                handover: B,
                email: H.trim(),
              }));
        },
        noValidate: !0,
        children: [
          (0, f.jsxs)(`div`, {
            className: `ui-obt-field`,
            children: [
              (0, f.jsx)(`label`, {
                className: `ui-obt-label`,
                htmlFor: `${G}-name`,
                children: `Name`,
              }),
              (0, f.jsx)(`span`, {
                className: `ui-obt-input`,
                children: (0, f.jsx)(`input`, {
                  id: `${G}-name`,
                  value: P,
                  onChange: (e) => F(e.target.value),
                  maxLength: 40,
                  spellCheck: !1,
                  autoComplete: `off`,
                }),
              }),
            ],
          }),
          (0, f.jsxs)(`div`, {
            className: `ui-obt-field`,
            children: [
              (0, f.jsx)(`span`, {
                className: `ui-obt-label`,
                id: `${G}-tone`,
                children: `Tone`,
              }),
              (0, f.jsx)(_, {
                options: p,
                value: I,
                onChange: L,
                labelledBy: `${G}-tone`,
              }),
            ],
          }),
          (0, f.jsxs)(`div`, {
            className: `ui-obt-field`,
            children: [
              (0, f.jsx)(`span`, {
                className: `ui-obt-label`,
                id: `${G}-length`,
                children: `Reply length`,
              }),
              (0, f.jsx)(_, {
                options: m,
                value: R,
                onChange: z,
                labelledBy: `${G}-length`,
              }),
            ],
          }),
          (0, f.jsxs)(`div`, {
            className: `ui-obt-field`,
            children: [
              (0, f.jsxs)(`div`, {
                className: `ui-obt-switch-row`,
                children: [
                  (0, f.jsxs)(`span`, {
                    className: `ui-obt-label`,
                    id: `${G}-hand`,
                    children: [
                      `Hand over to a person`,
                      (0, f.jsx)(`span`, {
                        className: `ui-obt-note`,
                        children: `When it can't answer for sure`,
                      }),
                    ],
                  }),
                  (0, f.jsx)(v, {
                    on: B,
                    onChange: V,
                    labelledBy: `${G}-hand`,
                  }),
                ],
              }),
              (0, f.jsx)(`span`, {
                className: `ui-obt-input`,
                "data-off": !B || void 0,
                children: (0, f.jsx)(`input`, {
                  type: `email`,
                  value: H,
                  onChange: (e) => U(e.target.value),
                  disabled: !B,
                  "aria-label": `Hand over to`,
                  "aria-invalid": (B && !!H && !h(H)) || void 0,
                  autoComplete: `email`,
                  spellCheck: !1,
                }),
              }),
            ],
          }),
          (0, f.jsxs)(`button`, {
            type: `submit`,
            className: `ui-obt-go`,
            disabled: !W,
            children: [`Continue`, (0, f.jsx)(l, { icon: s, size: 14 })],
          }),
        ],
      }),
    ],
  });
}
function _({ options: e, value: t, onChange: n, labelledBy: r }) {
  return (0, f.jsx)(`div`, {
    className: `ui-obt-seg`,
    role: `radiogroup`,
    "aria-labelledby": r,
    onKeyDown: (r) => {
      let i =
        r.key === `ArrowRight` || r.key === `ArrowDown`
          ? 1
          : r.key === `ArrowLeft` || r.key === `ArrowUp`
            ? -1
            : 0;
      if (!i) return;
      r.preventDefault();
      let a = (e.findIndex((e) => e.id === t) + i + e.length) % e.length;
      (n(e[a].id), r.currentTarget.children[a]?.focus());
    },
    children: e.map((e) =>
      (0, f.jsx)(
        `button`,
        {
          type: `button`,
          role: `radio`,
          "aria-checked": t === e.id,
          tabIndex: t === e.id ? 0 : -1,
          onClick: () => n(e.id),
          children: e.label,
        },
        e.id,
      ),
    ),
  });
}
function v({ on: e, onChange: t, labelledBy: n }) {
  return (0, f.jsx)(`button`, {
    type: `button`,
    role: `switch`,
    "aria-checked": e,
    "aria-labelledby": n,
    className: `ui-obt-switch`,
    onClick: () => t(!e),
    children: (0, f.jsx)(`i`, {}),
  });
}
var y = `/* CSS extracted to .css */`;
function b() {
  let e = (0, d.useContext)(i);
  return (0, f.jsx)(r, {
    children: (0, f.jsx)(g, {
      autoFocus: e,
      onBack: () => n(`Onboarding: Brand`),
      onContinue: () => n(`Onboarding: Ready`),
    }),
  });
}
export { b as default };

import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
import { t as n } from "./HugeiconsIcon-C2cDExRS.js";
import { t as r } from "./CodeIcon-D_1ATyfx.js";
import { n as i, r as a, t as o } from "./TextItalicIcon-Bf8QbmXo.js";
/* empty css             */ var s = e(),
  c = t();
function l(e) {
  let {
      items: t,
      size: n = `md`,
      variant: r = `tray`,
      disabled: i = !1,
      "aria-label": a,
      "aria-labelledby": o,
      className: l,
    } = e,
    f = e.type === `single`,
    p = (0, s.useMemo)(() => {
      let e = new Set();
      return (Array.isArray(t) ? t : []).filter((t) =>
        !t || t.value == null || e.has(String(t.value))
          ? !1
          : (e.add(String(t.value)), !0),
      );
    }, [t]),
    m = n === `sm` || n === `lg` ? n : `md`,
    h = r === `buttons` ? `buttons` : `tray`,
    [g, _] = (0, s.useState)(() => u(e.defaultValue)),
    v = e.value !== void 0,
    y = v ? u(e.value) : g,
    b = (0, s.useRef)(null),
    [x, S] = (0, s.useState)(null),
    C = (t) => {
      let n = p.find((e) => e.value === t);
      if (!n || n.disabled || i) return;
      let r = y.includes(t),
        a = f
          ? r
            ? []
            : [t]
          : p.map((e) => e.value).filter((e) => (e === t ? !r : y.includes(e)));
      (v || _(a),
        e.type === `single` ? e.onChange?.(a[0] ?? null) : e.onChange?.(a));
    },
    w = p.filter((e) => !e.disabled && !i),
    T =
      w.find((e) => e.value === x)?.value ??
      w.find((e) => y.includes(e.value))?.value ??
      w[0]?.value;
  return (0, c.jsxs)(`div`, {
    ref: b,
    role: `group`,
    "aria-label": a,
    "aria-labelledby": o,
    "aria-disabled": i || void 0,
    className: [`ui-tgl`, l].filter(Boolean).join(` `),
    "data-size": m,
    "data-variant": h,
    "data-disabled": i || void 0,
    onKeyDown: (e) => {
      if (!w.length || e.altKey || e.ctrlKey || e.metaKey) return;
      let t = Array.from(
          b.current?.querySelectorAll(
            `:scope > .ui-tgl__item:not(:disabled)`,
          ) ?? [],
        ),
        n = t.indexOf(document.activeElement);
      if (n < 0) return;
      let r = b.current ? getComputedStyle(b.current).direction === `rtl` : !1,
        i = r ? `ArrowLeft` : `ArrowRight`,
        a = r ? `ArrowRight` : `ArrowLeft`,
        o = -1;
      (e.key === i || e.key === `ArrowDown`
        ? (o = (n + 1) % t.length)
        : e.key === a || e.key === `ArrowUp`
          ? (o = (n - 1 + t.length) % t.length)
          : e.key === `Home`
            ? (o = 0)
            : e.key === `End` && (o = t.length - 1),
        !(o < 0) && (e.preventDefault(), t[o].focus()));
    },
    children: [
      (0, c.jsx)(`style`, {
        href: `ui-toggle-group`,
        precedence: `default`,
        children: d,
      }),
      p.map((e) => {
        let t = y.includes(e.value),
          n = e.label ?? (e.icon ? null : String(e.value)),
          r = n == null;
        return (0, c.jsxs)(
          `button`,
          {
            type: `button`,
            className: `ui-tgl__item`,
            "aria-pressed": t,
            "aria-label": e.ariaLabel,
            title: r ? e.ariaLabel : void 0,
            "data-icon-only": r || void 0,
            disabled: e.disabled || i,
            tabIndex: e.value === T ? 0 : -1,
            onFocus: () => S(e.value),
            onClick: () => C(e.value),
            children: [
              e.icon != null &&
                (0, c.jsx)(`span`, {
                  className: `ui-tgl__icon`,
                  "aria-hidden": `true`,
                  children: e.icon,
                }),
              n != null &&
                (0, c.jsx)(`span`, {
                  className: `ui-tgl__label`,
                  dir: `auto`,
                  children: n,
                }),
            ],
          },
          String(e.value),
        );
      }),
    ],
  });
}
function u(e) {
  return Array.isArray(e) ? e.filter((e) => e != null) : e == null ? [] : [e];
}
var d = `/* CSS extracted to .css */`,
  f = (e) => (0, c.jsx)(n, { icon: e, size: 15, strokeWidth: 1.8 }),
  p = [
    { value: `running`, label: `Running` },
    { value: `needs-you`, label: `Needs you` },
    { value: `done`, label: `Done` },
    { value: `failed`, label: `Failed` },
  ],
  m = [
    { value: `bold`, icon: f(i), ariaLabel: `Bold` },
    { value: `italic`, icon: f(o), ariaLabel: `Italic` },
    { value: `code`, icon: f(r), ariaLabel: `Code` },
    { value: `list`, icon: f(a), ariaLabel: `List` },
  ],
  h = [
    { value: `agent`, label: `Agent` },
    { value: `model`, label: `Model` },
    { value: `day`, label: `Day` },
  ],
  g = [
    [`running`, `needs-you`, `failed`],
    [`needs-you`, `failed`],
    [`needs-you`],
    [`running`, `needs-you`],
  ];
function _() {
  let [e, t] = (0, s.useState)([`running`, `needs-you`]),
    [n, r] = (0, s.useState)([`bold`]),
    [i, a] = (0, s.useState)(`agent`),
    o = (0, s.useRef)([]),
    u = (0, s.useId)(),
    d = () => {
      (o.current.forEach(clearTimeout), (o.current = []));
    };
  return (
    (0, s.useEffect)(
      () => (
        (o.current = g.map((e, n) =>
          window.setTimeout(() => t(e), 1e3 + n * 1300),
        )),
        d
      ),
      [],
    ),
    (0, c.jsx)(`div`, {
      className: `tgl-demo`,
      onPointerDownCapture: d,
      onKeyDownCapture: d,
      children: (0, c.jsxs)(`div`, {
        className: `tgl-demo__card`,
        children: [
          (0, c.jsxs)(`div`, {
            className: `tgl-demo__row`,
            children: [
              (0, c.jsx)(`span`, {
                className: `tgl-demo__label`,
                id: `${u}-status`,
                children: `Show runs`,
              }),
              (0, c.jsx)(l, {
                items: p,
                value: e,
                onChange: t,
                variant: `buttons`,
                "aria-labelledby": `${u}-status`,
              }),
            ],
          }),
          (0, c.jsxs)(`div`, {
            className: `tgl-demo__row`,
            children: [
              (0, c.jsx)(`span`, {
                className: `tgl-demo__label`,
                id: `${u}-format`,
                children: `Prompt formatting`,
              }),
              (0, c.jsx)(l, {
                items: m,
                value: n,
                onChange: r,
                size: `sm`,
                "aria-labelledby": `${u}-format`,
              }),
            ],
          }),
          (0, c.jsxs)(`div`, {
            className: `tgl-demo__row`,
            children: [
              (0, c.jsx)(`span`, {
                className: `tgl-demo__label`,
                id: `${u}-group`,
                children: `Group by · press again for none`,
              }),
              (0, c.jsx)(l, {
                type: `single`,
                items: h,
                value: i,
                onChange: a,
                size: `sm`,
                "aria-labelledby": `${u}-group`,
              }),
            ],
          }),
        ],
      }),
    })
  );
}
export { _ as default };

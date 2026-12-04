import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t();
function i({
  code: e,
  language: t,
  filename: i,
  showLineNumbers: a = !1,
  highlightLines: o,
  wrap: l = !1,
  maxHeight: u,
  copyable: d = !0,
  onCopy: f,
  className: p,
  style: v,
}) {
  let y = typeof e == `string` ? e : e == null ? `` : String(e),
    b = y
      .replace(
        /\r\n?/g,
        `
`,
      )
      .replace(/\n$/, ``),
    x = s(t),
    S = (0, n.useMemo)(() => h(m(b, x)), [b, x]),
    C = (0, n.useMemo)(() => new Set(Array.isArray(o) ? o : []), [o]),
    w = i || c(t),
    T = (0, n.useRef)(null),
    [E, D] = (0, n.useState)(!1),
    [O, k] = (0, n.useState)(!1);
  ((0, n.useLayoutEffect)(() => {
    let e = T.current;
    if (!e) return;
    let t = () =>
      D(
        e.scrollWidth > e.clientWidth + 1 ||
          e.scrollHeight > e.clientHeight + 1,
      );
    t();
    let n = new ResizeObserver(t);
    return (
      n.observe(e),
      e.firstElementChild && n.observe(e.firstElementChild),
      () => n.disconnect()
    );
  }, [b, l, u, a]),
    (0, n.useEffect)(() => {
      if (!O) return;
      let e = window.setTimeout(() => k(!1), 1400);
      return () => window.clearTimeout(e);
    }, [O]));
  let A = () =>
      g(y).then((e) => {
        e && (k(!0), f?.(y));
      }),
    j = !!w || d,
    M = String(S.length).length;
  return (0, r.jsxs)(`figure`, {
    className: [`ui-code`, p].filter(Boolean).join(` `),
    "data-wrap": l || void 0,
    "data-numbers": a || void 0,
    style: { ...v, "--ui-code-digits": M },
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-code-block`,
        precedence: `default`,
        children: _,
      }),
      j &&
        (0, r.jsxs)(`figcaption`, {
          className: `ui-code__head`,
          children: [
            (0, r.jsx)(`span`, {
              className: `ui-code__label`,
              dir: `auto`,
              title: w || void 0,
              children: w,
            }),
            d &&
              (0, r.jsxs)(`button`, {
                type: `button`,
                className: `ui-code__copy`,
                "data-copied": O || void 0,
                "aria-label": O ? `Copied` : `Copy code`,
                title: O ? `Copied` : `Copy code`,
                onClick: A,
                children: [
                  (0, r.jsxs)(`svg`, {
                    className: `ui-code__copy-icon`,
                    viewBox: `0 0 16 16`,
                    "aria-hidden": `true`,
                    children: [
                      (0, r.jsx)(`rect`, {
                        x: `5.5`,
                        y: `5.5`,
                        width: `8.5`,
                        height: `8.5`,
                        rx: `2`,
                      }),
                      (0, r.jsx)(`path`, {
                        d: `M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25`,
                      }),
                    ],
                  }),
                  (0, r.jsx)(`svg`, {
                    className: `ui-code__copy-done`,
                    viewBox: `0 0 16 16`,
                    "aria-hidden": `true`,
                    children: (0, r.jsx)(`path`, {
                      d: `M3.5 8.4 6.6 11.3 12.5 4.9`,
                    }),
                  }),
                ],
              }),
          ],
        }),
      d &&
        (0, r.jsx)(`span`, {
          className: `ui-code__sr`,
          role: `status`,
          children: O ? `Copied` : ``,
        }),
      (0, r.jsx)(`div`, {
        ref: T,
        className: `ui-code__scroll`,
        style: u == null ? void 0 : { maxHeight: u },
        tabIndex: E ? 0 : void 0,
        role: E ? `region` : void 0,
        "aria-label": E ? `${w || `Code`}, code` : void 0,
        children: (0, r.jsx)(`pre`, {
          className: `ui-code__pre`,
          dir: `ltr`,
          children: (0, r.jsx)(`code`, {
            className: `ui-code__code`,
            children: S.map((e, t) =>
              (0, r.jsxs)(
                `span`,
                {
                  className: `ui-code__line`,
                  "data-marked": C.has(t + 1) || void 0,
                  children: [
                    a &&
                      (0, r.jsx)(`span`, {
                        className: `ui-code__ln`,
                        "aria-hidden": `true`,
                        children: t + 1,
                      }),
                    (0, r.jsx)(`span`, {
                      className: `ui-code__text`,
                      children: e.map(([e, t], n) =>
                        e
                          ? (0, r.jsx)(
                              `span`,
                              { className: `ui-code__t-${e}`, children: t },
                              n,
                            )
                          : t,
                      ),
                    }),
                  ],
                },
                t,
              ),
            ),
          }),
        }),
      }),
    ],
  });
}
var a = {
    ts: `js`,
    tsx: `js`,
    typescript: `js`,
    js: `js`,
    jsx: `js`,
    javascript: `js`,
    mjs: `js`,
    cjs: `js`,
    json: `json`,
    jsonc: `json`,
    bash: `bash`,
    sh: `bash`,
    shell: `bash`,
    zsh: `bash`,
    console: `bash`,
    python: `python`,
    py: `python`,
  },
  o = {
    ts: `TypeScript`,
    typescript: `TypeScript`,
    tsx: `TSX`,
    js: `JavaScript`,
    javascript: `JavaScript`,
    jsx: `JSX`,
    mjs: `JavaScript`,
    cjs: `JavaScript`,
    json: `JSON`,
    jsonc: `JSON`,
    bash: `Bash`,
    sh: `Shell`,
    shell: `Shell`,
    zsh: `Zsh`,
    console: `Terminal`,
    python: `Python`,
    py: `Python`,
  },
  s = (e) => (e ? (a[e.toLowerCase()] ?? null) : null),
  c = (e) => (e ? (o[e.toLowerCase()] ?? e) : ``),
  l = `(?![\\s\\S])`,
  u = `\\/\\*[\\s\\S]*?(?:\\*\\/|${l})`,
  d = {
    js: [
      [`com`, `\\/\\/[^\\n]*|${u}`],
      [
        `str`,
        `"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?|\`(?:[^\`\\\\]|\\\\[\\s\\S])*\`?`,
      ],
      [
        `num`,
        `\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b`,
      ],
      [`lit`, `\\b(?:true|false|null|undefined|NaN|Infinity)\\b`],
      [
        `kw`,
        `\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b`,
      ],
      [`fn`, `(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()`],
    ],
    json: [
      [`com`, `\\/\\/[^\\n]*|${u}`],
      [`key`, `"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)`],
      [`str`, `"(?:[^"\\\\\\n]|\\\\.)*"?`],
      [`num`, `-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b`],
      [`lit`, `\\b(?:true|false|null)\\b`],
    ],
    bash: [
      [`com`, `(?<![^\\s;|&(])#[^\\n]*`],
      [`str`, `"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],
      [`var`, `\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]`],
      [
        `kw`,
        `\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b`,
      ],
      [
        `fn`,
        `(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])`,
      ],
    ],
    python: [
      [`com`, `#[^\\n]*`],
      [
        `str`,
        `(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${l})|'''[\\s\\S]*?(?:'''|${l})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`,
      ],
      [`fn`, `@[A-Za-z_][\\w.]*`],
      [
        `num`,
        `\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b`,
      ],
      [`lit`, `\\b(?:True|False|None|self|cls)\\b`],
      [
        `kw`,
        `\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b`,
      ],
      [`fn`, `\\b[A-Za-z_]\\w*(?=\\s*\\()`],
    ],
  },
  f = new Map();
function p(e) {
  let t = f.get(e);
  if (!t) {
    let n = d[e];
    ((t = {
      re: new RegExp(n.map(([, e]) => `(${e})`).join(`|`), `gm`),
      kinds: n.map(([e]) => e),
    }),
      f.set(e, t));
  }
  return t;
}
function m(e, t) {
  if (!t || !e) return [[null, e]];
  let { re: n, kinds: r } = p(t);
  n.lastIndex = 0;
  let i = [],
    a = 0,
    o;
  for (; (o = n.exec(e));) {
    if (!o[0]) {
      n.lastIndex++;
      continue;
    }
    o.index > a && i.push([null, e.slice(a, o.index)]);
    let t = o.findIndex((e, t) => t > 0 && e !== void 0);
    (i.push([r[t - 1] ?? null, o[0]]), (a = o.index + o[0].length));
  }
  return (a < e.length && i.push([null, e.slice(a)]), i);
}
function h(e) {
  let t = [[]];
  for (let [n, r] of e)
    r.split(
      `
`,
    ).forEach((e, r) => {
      (r && t.push([]), e && t[t.length - 1].push([n, e]));
    });
  return t;
}
async function g(e) {
  try {
    return (await navigator.clipboard.writeText(e), !0);
  } catch {
    let t = document.createElement(`textarea`);
    ((t.value = e),
      t.setAttribute(`readonly`, ``),
      (t.style.cssText = `position:fixed;opacity:0;pointer-events:none`),
      document.body.appendChild(t),
      t.select());
    let n = !1;
    try {
      n = document.execCommand(`copy`);
    } catch {
      n = !1;
    }
    return (t.remove(), n);
  }
}
var _ = `/* CSS extracted to .css */`,
  v = `import { defineAgent } from "@acme/agents";

export const reviewer = defineAgent({
  name: "Code reviewer",
  model: "claude-opus",
  tools: ["github", "linear"],
  // Ask before anything leaves the repo
  approval: { required: true, timeout: "2h" },
  maxSteps: 24,
});
`,
  y = `npm install @acme/agents
npx acme run reviewer --watch`;
function b() {
  return (0, r.jsxs)(`div`, {
    className: `codeb-demo codeb-demo--classic`,
    children: [
      (0, r.jsx)(i, {
        language: `ts`,
        filename: `agents/reviewer.ts`,
        code: v,
        showLineNumbers: !0,
        highlightLines: [8, 9],
      }),
      (0, r.jsx)(i, { language: `bash`, code: y }),
    ],
  });
}
export { b as default };

import { t as e } from "./react-BkAXpnfr.js";
import { t } from "./jsx-runtime-CTsRTJUX.js";
/* empty css             */ var n = e(),
  r = t(),
  i = () =>
    typeof window < `u` &&
    window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  a = (e) =>
    Number.isFinite(e)
      ? new Date(e).toLocaleDateString(`en-US`, {
          month: `short`,
          day: `numeric`,
        })
      : ``,
  o = (e) => e !== void 0 && Number.isFinite(e),
  s = (e) => {
    let t = Math.max(0, Math.round(e / 1e3));
    if (t < 60) return `just now`;
    let n = Math.round(t / 60);
    if (n < 60) return `${n}m ago`;
    let r = Math.round(n / 60);
    return r < 24 ? `${r}h ago` : `${Math.round(r / 24)}d ago`;
  },
  c = [0, 120, 240, 120, 240, 360, 240, 360, 480],
  l = (e) => {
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
  },
  u = ({ id: e, busy: t }) =>
    (0, r.jsx)(`span`, {
      className: `ui-mg__mark`,
      "data-busy": t ? `` : void 0,
      children: l(e).map((e, t) =>
        (0, r.jsx)(
          `i`,
          {
            "data-on": e ? `` : void 0,
            style: { animationDelay: `${c[t]}ms` },
          },
          t,
        ),
      ),
    }),
  d = {
    xls: `sheet`,
    xlsx: `sheet`,
    numbers: `sheet`,
    csv: `csv`,
    doc: `doc`,
    docx: `doc`,
    pages: `doc`,
    txt: `doc`,
    md: `md`,
    mdx: `md`,
    pdf: `pdf`,
    png: `image`,
    jpg: `image`,
    jpeg: `image`,
    gif: `image`,
    webp: `image`,
    svg: `image`,
    fig: `design`,
    ics: `calendar`,
    eml: `mail`,
    js: `code`,
    ts: `code`,
    tsx: `code`,
    py: `code`,
    json: `code`,
  },
  f = (e) =>
    e.kind ??
    (/^https?:|\.(com|app|io|dev|org)(\/|$)/i.test(e.name)
      ? `link`
      : (d[e.name.split(`.`).pop()?.toLowerCase() ?? ``] ?? `file`)),
  p = {
    sheet: `Excel`,
    csv: `Google Sheets`,
    doc: `Word`,
    md: `Markdown`,
    pdf: `PDF`,
    image: `Image`,
    design: `Figma`,
    calendar: `Google Calendar`,
    mail: `Gmail`,
    chat: `Chat`,
    link: `Link`,
    folder: `Folder`,
    code: `Code`,
    file: `File`,
  },
  m = `#00A1FF`,
  h = `#3CC7FF`,
  g = {
    sheet: (0, r.jsxs)(`svg`, {
      viewBox: `0 0 32 32`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M19.581 15.35 8.512 13.4v14.409A1.192 1.192 0 0 0 9.705 29h19.1A1.192 1.192 0 0 0 30 27.809V22.5Z`,
          fill: `#185C37`,
        }),
        (0, r.jsx)(`path`, {
          d: `M19.581 3H9.705A1.192 1.192 0 0 0 8.512 4.191V9.5L19.581 16l5.861 1.95L30 16V9.5Z`,
          fill: `#21A366`,
        }),
        (0, r.jsx)(`path`, {
          d: `M8.512 9.5h11.069V16H8.512Z`,
          fill: `#107C41`,
        }),
        (0, r.jsx)(`path`, {
          d: `M28.806 3h-9.225v6.5H30V4.191A1.192 1.192 0 0 0 28.806 3Z`,
          fill: `#33C481`,
        }),
        (0, r.jsx)(`path`, { d: `M19.581 16H30v6.5H19.581Z`, fill: `#107C41` }),
        (0, r.jsx)(`rect`, {
          x: `2`,
          y: `8`,
          width: `16`,
          height: `16`,
          rx: `1.19`,
          fill: `#107C41`,
        }),
        (0, r.jsx)(`path`, {
          d: `m5.9 20.4 3.27-5.07-3-5.04h2.4l1.64 3.2c.15.3.25.53.3.68h.02c.1-.24.22-.46.34-.7l1.75-3.18h2.21l-3.07 5.01 3.15 5.1h-2.36l-1.89-3.54a2.86 2.86 0 0 1-.22-.47h-.03a2.2 2.2 0 0 1-.22.46l-1.95 3.55Z`,
          fill: `#fff`,
        }),
      ],
    }),
    csv: (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M14.5 2H6.2A2.2 2.2 0 0 0 4 4.2v15.6A2.2 2.2 0 0 0 6.2 22h11.6a2.2 2.2 0 0 0 2.2-2.2V7.5z`,
          fill: `#0F9D58`,
        }),
        (0, r.jsx)(`path`, {
          d: `M14.5 2v3.8a1.7 1.7 0 0 0 1.7 1.7H20z`,
          fill: `#87CEAC`,
        }),
        (0, r.jsx)(`path`, { d: `M7.5 10.5h9v8h-9z`, fill: `#fff` }),
        (0, r.jsx)(`path`, {
          d: `M11.4 10.5h1.2v8h-1.2zM7.5 13.1h9v1.1h-9zM7.5 15.8h9v1.1h-9z`,
          fill: `#0F9D58`,
        }),
      ],
    }),
    doc: (0, r.jsxs)(`svg`, {
      viewBox: `0 0 32 32`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M28.806 3H9.705A1.192 1.192 0 0 0 8.512 4.191V9.5L19.581 12.75 30 9.5V4.191A1.192 1.192 0 0 0 28.806 3Z`,
          fill: `#41A5EE`,
        }),
        (0, r.jsx)(`path`, {
          d: `M30 9.5H8.512V16l11.069 1.95L30 16Z`,
          fill: `#2B7CD3`,
        }),
        (0, r.jsx)(`path`, {
          d: `M8.512 16v6.5l10.418 1.3L30 22.5V16Z`,
          fill: `#185ABD`,
        }),
        (0, r.jsx)(`path`, {
          d: `M9.705 29h19.1A1.192 1.192 0 0 0 30 27.809V22.5H8.512v5.309A1.192 1.192 0 0 0 9.705 29Z`,
          fill: `#103F91`,
        }),
        (0, r.jsx)(`rect`, {
          x: `2`,
          y: `8`,
          width: `16`,
          height: `16`,
          rx: `1.19`,
          fill: `#185ABD`,
        }),
        (0, r.jsx)(`path`, {
          d: `M7.05 19.1c.04.27.06.5.07.7h.03c.02-.19.05-.42.1-.69l.11-.6 1.24-5.33h1.6l1.29 5.25c.07.31.13.62.16.94h.03c.03-.31.07-.61.12-.91l1.03-5.28h1.46l-1.8 7.64h-1.71l-1.23-5.07a7.6 7.6 0 0 1-.12-.62 5.6 5.6 0 0 1-.06-.4h-.02l-.08.44c-.03.17-.07.36-.11.56l-1.15 5.09H6.39l-1.84-7.64h1.5l1.13 5.35c.03.11.05.25.07.42Z`,
          fill: `#fff`,
        }),
      ],
    }),
    md: (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      style: { color: `var(--ui-mg-strong)` },
      children: [
        (0, r.jsx)(`rect`, {
          x: `2.6`,
          y: `6.1`,
          width: `18.8`,
          height: `11.8`,
          rx: `2.2`,
          fill: `none`,
          stroke: `currentColor`,
          strokeWidth: `1.3`,
        }),
        (0, r.jsx)(`path`, {
          d: `M5.6 15V9h1.7l1.6 2.1L10.5 9h1.7v6h-1.7v-3.5l-1.6 2.1-1.6-2.1V15zm10.6 0-2.7-3.1h1.7V9h2v2.9h1.7z`,
          fill: `currentColor`,
        }),
      ],
    }),
    pdf: (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      children: [
        (0, r.jsx)(`rect`, {
          x: `2`,
          y: `2`,
          width: `20`,
          height: `20`,
          rx: `5`,
          fill: `#B30B00`,
        }),
        (0, r.jsx)(`path`, {
          d: `M17.6 14.05c-.62-.63-2.3-.37-2.7-.32-.6-.57-1-1.27-1.15-1.52.21-.62.36-1.24.37-1.9 0-.57-.23-1.19-.87-1.19-.23 0-.45.14-.57.33-.28.48-.17 1.45.27 2.45a15.7 15.7 0 0 1-1.03 2.58c-.95.37-2.95 1.29-3.14 2.3-.06.3.04.6.27.79.23.18.5.25.78.25 1.13 0 2.26-1.55 3.03-2.89.65-.21 1.67-.52 2.69-.7 1.2 1.06 2.25 1.23 2.79 1.23.73 0 1-.32 1.08-.53.15-.37.03-.78-.1-.88Zm-.75.52c-.04.22-.26.37-.6.37-.08 0-.17-.01-.26-.04-.61-.15-1.18-.45-1.67-.85.41-.06 1.34-.15 2.01 0 .26.07.53.23.52.52Zm-4.22-5.13c.04-.07.12-.11.2-.11.21 0 .25.25.25.46-.02.48-.11.95-.27 1.41-.35-.92-.28-1.56-.18-1.76Zm-.04 4.39c.25-.48.6-1.37.73-1.74.28.47.75 1.02 1 1.27 0 .02-.98.21-1.73.47Zm-1.84 1.24c-.72 1.18-1.46 1.93-1.86 1.93a.38.38 0 0 1-.21-.06.32.32 0 0 1-.12-.28c.05-.43.88-1.05 2.19-1.59Z`,
          fill: `#fff`,
        }),
      ],
    }),
    design: (0, r.jsxs)(`svg`, {
      viewBox: `0 0 38 57`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z`,
          fill: `#1ABCFE`,
        }),
        (0, r.jsx)(`path`, {
          d: `M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z`,
          fill: `#0ACF83`,
        }),
        (0, r.jsx)(`path`, {
          d: `M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z`,
          fill: `#FF7262`,
        }),
        (0, r.jsx)(`path`, {
          d: `M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z`,
          fill: `#F24E1E`,
        }),
        (0, r.jsx)(`path`, {
          d: `M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z`,
          fill: `#A259FF`,
        }),
      ],
    }),
    calendar: (0, r.jsx)(`svg`, {
      viewBox: `0 0 200 200`,
      children: (0, r.jsxs)(`g`, {
        transform: `translate(3.75 3.75)`,
        children: [
          (0, r.jsx)(`path`, {
            fill: `#FFFFFF`,
            d: `M148.882 43.618l-47.368-5.263-57.895 5.263-5.264 52.632 5.263 52.632 52.632 6.579 52.632-6.579 5.263-53.947z`,
          }),
          (0, r.jsx)(`path`, {
            fill: `#1A73E8`,
            d: `M65.211 125.276c-3.934-2.658-6.658-6.539-8.145-11.671l9.132-3.763c.829 3.158 2.276 5.605 4.342 7.342 2.053 1.737 4.553 2.592 7.474 2.592 2.987 0 5.553-.908 7.697-2.724s3.224-4.132 3.224-6.934c0-2.868-1.132-5.211-3.395-7.026s-5.105-2.724-8.5-2.724h-5.276v-9.039H76.5c2.921 0 5.382-.789 7.382-2.368 2-1.579 3-3.737 3-6.487 0-2.447-.895-4.395-2.684-5.855s-4.053-2.197-6.803-2.197c-2.684 0-4.816.711-6.395 2.145s-2.724 3.197-3.447 5.276l-9.039-3.763c1.197-3.395 3.395-6.395 6.618-8.987 3.224-2.592 7.342-3.895 12.342-3.895 3.697 0 7.026.711 9.974 2.145 2.947 1.434 5.263 3.421 6.934 5.947 1.671 2.539 2.5 5.382 2.5 8.539 0 3.224-.776 5.947-2.329 8.184-1.553 2.237-3.461 3.947-5.724 5.145v.539c2.987 1.25 5.421 3.158 7.342 5.724 1.908 2.566 2.868 5.632 2.868 9.211s-.908 6.776-2.724 9.579c-1.816 2.803-4.329 5.013-7.513 6.618-3.197 1.605-6.789 2.421-10.776 2.421-4.618.013-8.881-1.316-12.815-3.974z`,
          }),
          (0, r.jsx)(`path`, {
            fill: `#1A73E8`,
            d: `M121.25 79.961l-9.974 7.25-5.013-7.605 17.987-12.974h6.895v61.197h-9.895z`,
          }),
          (0, r.jsx)(`path`, {
            fill: `#EA4335`,
            d: `M148.882 196.25l47.368-47.368-23.684-10.526-23.684 10.526-10.526 23.684z`,
          }),
          (0, r.jsx)(`path`, {
            fill: `#34A853`,
            d: `M33.092 172.566l10.526 23.684h105.263v-47.368H43.618z`,
          }),
          (0, r.jsx)(`path`, {
            fill: `#4285F4`,
            d: `M11.974-3.75C3.25-3.75-3.75 3.25-3.75 11.974v136.908l23.684 10.526 23.684-10.526V43.618h105.263l10.526-23.684L148.882-3.75z`,
          }),
          (0, r.jsx)(`path`, {
            fill: `#188038`,
            d: `M-3.75 148.882v31.579c0 8.724 7.066 15.789 15.789 15.789h31.579v-47.368z`,
          }),
          (0, r.jsx)(`path`, {
            fill: `#FBBC04`,
            d: `M148.882 43.618v105.263h47.368V43.618l-23.684-10.526z`,
          }),
          (0, r.jsx)(`path`, {
            fill: `#1967D2`,
            d: `M196.25 43.618V11.974c0-8.724-7.066-15.789-15.789-15.789h-31.579v47.368z`,
          }),
        ],
      }),
    }),
    mail: (0, r.jsxs)(`svg`, {
      viewBox: `52 42 88 66`,
      children: [
        (0, r.jsx)(`path`, {
          fill: `#4285F4`,
          d: `M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#34A853`,
          d: `M120 108h14c3.32 0 6-2.69 6-6V59l-20 15`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#FBBC04`,
          d: `M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#EA4335`,
          d: `M72 74V48l24 18 24-18v26L96 92`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#C5221F`,
          d: `M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2`,
        }),
      ],
    }),
    chat: (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M9 3.5h9A3 3 0 0 1 21 6.5v6a3 3 0 0 1-3 3h-.5V18l-3-2.5H9a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3Z`,
          fill: m,
        }),
        (0, r.jsx)(`path`, {
          d: `M3 9.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5.5a3 3 0 0 1-3 3H9.2L5.5 21v-3H6a3 3 0 0 1-3-3z`,
          fill: h,
        }),
      ],
    }),
    link: (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `none`,
      strokeWidth: `2.6`,
      strokeLinecap: `round`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M10.5 13.5a4 4 0 0 0 5.66 0l3.2-3.2a4 4 0 0 0-5.66-5.66l-1.1 1.1`,
          stroke: m,
        }),
        (0, r.jsx)(`path`, {
          d: `M13.5 10.5a4 4 0 0 0-5.66 0l-3.2 3.2a4 4 0 0 0 5.66 5.66l1.1-1.1`,
          stroke: h,
        }),
      ],
    }),
    image: (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      children: [
        (0, r.jsx)(`rect`, {
          x: `3`,
          y: `4`,
          width: `18`,
          height: `16`,
          rx: `3`,
          fill: h,
        }),
        (0, r.jsx)(`path`, {
          d: `M3 16.5 8.2 11a1.5 1.5 0 0 1 2.2 0l3.1 3.3 1.6-1.6a1.5 1.5 0 0 1 2.1 0L21 16.5V17a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z`,
          fill: m,
        }),
        (0, r.jsx)(`circle`, { cx: `15.5`, cy: `8.5`, r: `1.8`, fill: `#fff` }),
      ],
    }),
    folder: (0, r.jsxs)(`svg`, {
      viewBox: `0 0 67 67`,
      fill: `none`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M11.17 15.35v15.36h44.67v-6.98c0-3.86-3.13-6.98-6.98-6.98H33.5l-3.93-5.89a5.58 5.58 0 0 0-4.64-2.49h-6.78c-3.86 0-6.98 3.13-6.98 6.98Z`,
          fill: m,
        }),
        (0, r.jsx)(`path`, {
          d: `M33.5 16.75l-3.93-5.89a5.58 5.58 0 0 0-4.64-2.49h-6.78c-3.86 0-6.98 3.13-6.98 6.98v15.36h44.67v-6.98c0-3.86-3.13-6.98-6.98-6.98H33.5Zm0 0h-9.77`,
          stroke: m,
          strokeWidth: `4.19`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
        (0, r.jsx)(`path`, {
          d: `M6.59 42.38c-1.05-5.26-1.57-7.89-.08-9.67l.31-.34c1.66-1.66 4.59-1.66 10.45-1.66h32.46c5.86 0 8.79 0 10.45 1.66l.31.34c1.49 1.78.97 4.41-.08 9.67-1.51 7.56-2.26 11.34-5.1 13.66l-.6.46c-3.01 2.13-7.23 2.13-15.66 2.13h-11.1c-8.43 0-12.64 0-15.66-2.13l-.6-.46c-2.84-2.32-3.6-6.1-5.1-13.66Z`,
          fill: h,
          stroke: h,
          strokeWidth: `4.19`,
        }),
      ],
    }),
    code: (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      children: [
        (0, r.jsx)(`rect`, {
          x: `3`,
          y: `4`,
          width: `18`,
          height: `16`,
          rx: `3`,
          fill: h,
        }),
        (0, r.jsx)(`path`, {
          d: `m9.5 9.5-2.5 2.5 2.5 2.5M14.5 9.5l2.5 2.5-2.5 2.5`,
          fill: `none`,
          stroke: `#fff`,
          strokeWidth: `1.8`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
      ],
    }),
    file: (0, r.jsxs)(`svg`, {
      viewBox: `0 0 24 24`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M14.5 2H6.2A2.2 2.2 0 0 0 4 4.2v15.6A2.2 2.2 0 0 0 6.2 22h11.6a2.2 2.2 0 0 0 2.2-2.2V7.5z`,
          fill: h,
        }),
        (0, r.jsx)(`path`, {
          d: `M14.5 2v3.8a1.7 1.7 0 0 0 1.7 1.7H20z`,
          fill: m,
        }),
      ],
    }),
  },
  _ = ({ a: e }) =>
    (0, r.jsx)(`span`, {
      className: `ui-mg__file`,
      "aria-hidden": `true`,
      children: e.logo ?? g[f(e)],
    }),
  v = ({ t: e }) =>
    e.logo
      ? (0, r.jsx)(r.Fragment, { children: e.logo })
      : (0, r.jsx)(`span`, {
          className: `ui-mg__letter`,
          children: Array.from(e.name.trim())[0]?.toUpperCase() ?? `?`,
        }),
  y = 74,
  ee = 224,
  te = 100,
  ne = 6,
  re = [30, 60, 80, 100, 120, 150],
  ie = (e) => {
    let t = (e - 1) / 2;
    return Array.from({ length: e }, (e, t) => t).sort(
      (e, n) => Math.abs(e - t) - Math.abs(n - t) || e - n,
    );
  },
  ae = (e, t, n, r, i, a = 8) => {
    let o = r - t;
    if (Math.abs(o) < 2) return `M${e} ${t}H${n}`;
    let s = Math.sign(i - e) || 1,
      c = Math.sign(n - i) || 1,
      l = Math.sign(o),
      u = Math.max(
        0,
        Math.min(a, Math.abs(o) / 2, Math.abs(i - e), Math.abs(n - i)),
      );
    return `M${e} ${t}H${i - s * u}Q${i} ${t} ${i} ${t + l * u}V${r - l * u}Q${i} ${r} ${i + c * u} ${r}H${n}`;
  },
  b = (e, t, n, r, i, a = 8) => {
    let o = n - e;
    if (Math.abs(o) < 2) return `M${e} ${t}V${r}`;
    let s = Math.sign(i - t) || 1,
      c = Math.sign(r - i) || 1,
      l = Math.sign(o),
      u = Math.max(
        0,
        Math.min(a, Math.abs(o) / 2, Math.abs(i - t), Math.abs(r - i)),
      );
    return `M${e} ${t}V${i - s * u}Q${e} ${i} ${e + l * u} ${i}H${n - l * u}Q${n} ${i} ${n} ${i + c * u}V${r}`;
  },
  oe = (e, t, n, r, i = 8) => {
    let a = Math.max(0, Math.min(i, (n - e) / 2, (r - t) / 2));
    return n - e < 2
      ? `M${e} ${t}V${r}`
      : `M${e} ${t}V${r - a}Q${e} ${r} ${e + a} ${r}H${n}`;
  },
  se = (e, t, n) => {
    let r = t.y + t.h / 2,
      i = t.x + t.w / 2;
    if (t.x + t.w <= e.x - 16) {
      let i = Math.round(t.x + t.w + (e.x - t.x - t.w) / 2);
      return { d: ae(e.x, n, t.x + t.w, r, i), from: [e.x, n], side: `right` };
    }
    if (t.x >= e.x + e.w + 16) {
      let i = Math.round(e.x + e.w + (t.x - e.x - e.w) / 2);
      return {
        d: ae(e.x + e.w, n, t.x, r, i),
        from: [e.x + e.w, n],
        side: `left`,
      };
    }
    if (t.y + t.h <= e.y) {
      let r = Math.round(Math.min(t.y + t.h + 14, (t.y + t.h + e.y) / 2));
      return { d: b(n, e.y, i, t.y + t.h, r), from: [n, e.y], side: `bottom` };
    }
    let a = Math.round(Math.max(t.y - 14, (e.y + e.h + t.y) / 2));
    return { d: b(n, e.y + e.h, i, t.y, a), from: [n, e.y + e.h], side: `top` };
  },
  ce = (e, t) => {
    let n = new Map(),
      r = (n) =>
        t
          .filter(({ r: t }) =>
            n < 0 ? t.x + t.w <= e.x - 16 : t.x >= e.x + e.w + 16,
          )
          .sort((e, t) => e.r.y - t.r.y);
    for (let t of [r(-1), r(1)])
      t.forEach(({ key: r }, i) =>
        n.set(
          r,
          Math.round(
            t.length === 1
              ? e.y + e.h / 2
              : e.y + 18 + (i * (e.h - 36)) / (t.length - 1),
          ),
        ),
      );
    for (let { key: r, r: i } of t)
      n.has(r) ||
        n.set(
          r,
          Math.round(
            Math.min(e.x + e.w - 20, Math.max(e.x + 20, i.x + i.w / 2)),
          ),
        );
    return n;
  },
  le = (e) => {
    let t = e.match(/[MHVQL][^MHVQL]*/g) ?? [],
      n = 0,
      r = 0,
      i = [];
    for (let e of t) {
      let t = e
          .slice(1)
          .trim()
          .split(/[\s,]+/)
          .map(Number),
        a = e[0];
      if (a === `Q`) {
        (i.push({ q: [t[0], t[1]], to: [t[2], t[3]] }),
          ([n, r] = [t[2], t[3]]));
        continue;
      }
      (a === `M` || a === `L`
        ? ([n, r] = [t[0], t[1]])
        : a === `H`
          ? (n = t[0])
          : a === `V` && (r = t[0]),
        i.push({ to: [n, r] }));
    }
    if (!i.length) return e;
    let a = `M${i[i.length - 1].to[0]} ${i[i.length - 1].to[1]}`;
    for (let e = i.length - 1; e > 0; e--) {
      let t = i[e - 1].to,
        n = i[e].q;
      a += n ? `Q${n[0]} ${n[1]} ${t[0]} ${t[1]}` : `L${t[0]} ${t[1]}`;
    }
    return a;
  };
function ue({
  anchor: e,
  bounds: t,
  label: i,
  onClose: a,
  kind: o,
  children: s,
}) {
  let c = (0, n.useRef)(null);
  return (
    (0, n.useLayoutEffect)(() => {
      let n = c.current;
      if (!n) return;
      try {
        n.showPopover?.();
      } catch {}
      let r = () => {
        let r = e.getBoundingClientRect(),
          i = (t.current ?? document.body).getBoundingClientRect(),
          a = n.offsetWidth,
          s = n.offsetHeight,
          c = Math.max(8, i.left),
          l = Math.min(window.innerWidth - 8, i.right),
          u = o === `add` ? 6 : 8,
          d = r.bottom + u + s <= window.innerHeight - 8 || r.top - u - s < 8,
          f = d ? r.bottom + u : r.top - u - s,
          p = r.left + r.width / 2 - a / 2;
        ((p = Math.min(Math.max(p, c), Math.max(c, l - a))),
          (n.style.left = `${Math.round(p)}px`),
          (n.style.top = `${Math.round(f)}px`),
          n.toggleAttribute(`data-up`, !d));
      };
      r();
      let i = new ResizeObserver(r);
      return (
        i.observe(n),
        window.addEventListener(`scroll`, r, !0),
        window.addEventListener(`resize`, r),
        () => {
          (i.disconnect(),
            window.removeEventListener(`scroll`, r, !0),
            window.removeEventListener(`resize`, r));
          try {
            n.hidePopover?.();
          } catch {}
        }
      );
    }, [e, t, o]),
    (0, n.useEffect)(() => {
      let t = (t) => {
        let n = t.target;
        c.current?.contains(n) ||
          e.contains(n) ||
          n.closest?.(
            `.ui-mg__mem, .ui-mg__tool, .ui-mg__agent, .ui-mg__more`,
          ) ||
          a();
      };
      return (
        document.addEventListener(`pointerdown`, t),
        () => document.removeEventListener(`pointerdown`, t)
      );
    }, [e, a]),
    (0, r.jsx)(`div`, {
      ref: c,
      popover: `manual`,
      role: `dialog`,
      tabIndex: -1,
      "aria-label": i,
      className: `ui-mg__card`,
      "data-kind": o,
      onKeyDown: (e) => {
        e.key === `Escape` && (e.stopPropagation(), a(!0));
      },
      children: s,
    })
  );
}
var de = () =>
    (0, r.jsx)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M18 6 6 18M6 6l12 12`,
        stroke: `currentColor`,
        strokeWidth: `2`,
        strokeLinecap: `round`,
      }),
    }),
  fe = () =>
    (0, r.jsx)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.8`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M4 7h16M9 7V5h6v2M6.5 7l.8 12a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9l.8-12M10 11v6M14 11v6`,
      }),
    }),
  pe = () =>
    (0, r.jsx)(`svg`, {
      width: `12`,
      height: `12`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `2`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4`,
      }),
    }),
  me = 44,
  x = 8;
function he({ d: e, onArrive: t, onDone: i }) {
  let a = (0, n.useRef)([]),
    o = (0, n.useRef)(t);
  o.current = t;
  let s = (0, n.useRef)(i);
  return (
    (s.current = i),
    (0, n.useLayoutEffect)(() => {
      let e = a.current.filter(Boolean),
        t = e[0]?.getTotalLength() ?? 0;
      if (!t) {
        (o.current(), s.current());
        return;
      }
      let n = Math.max(520, Math.min(1300, 380 + t * 1.6)),
        r = e.map((e, r) => {
          let i = (me * (x - r)) / x;
          e.style.strokeDasharray = `${i} ${t + 88}`;
          let a = (e) => -(e - i / 2);
          return e.animate(
            [{ strokeDashoffset: a(-22) }, { strokeDashoffset: a(t + me / 2) }],
            {
              duration: n,
              easing: `cubic-bezier(0.45, 0, 0.3, 1)`,
              fill: `both`,
            },
          );
        }),
        i = window.setTimeout(() => o.current(), n * 0.88);
      return (
        (r[r.length - 1].onfinish = () => s.current()),
        () => {
          (window.clearTimeout(i), r.forEach((e) => e.cancel()));
        }
      );
    }, []),
    (0, r.jsx)(`g`, {
      className: `ui-mg__light`,
      children: Array.from({ length: x }, (t, n) =>
        (0, r.jsx)(
          `path`,
          {
            ref: (e) => {
              a.current[n] = e;
            },
            d: e,
          },
          n,
        ),
      ),
    })
  );
}
var S = 950,
  ge = 208,
  _e = {
    k: 1,
    v1: [926.8, 565.8],
    c: [302.1, 297.3],
    l: [291.3, 291.3],
    bottom: 1222.8,
    r: [3155.8, 361.3],
    v4: [2493.8, 565.8],
    v3: [2189.3, 565.8],
    m2: [1898.8, 428.8],
    m1: [1510.8, 428.8],
    v2: [1230.8, 565.8],
  },
  ve = {
    k: 0.8427,
    v1: [781.039, 476.815],
    c: [254.588, 250.543],
    l: [245.486, 245.486],
    bottom: 1030.49,
    r: [2659.48, 304.477],
    v4: [2101.59, 476.815],
    v3: [1844.98, 476.815],
    m2: [1600.17, 361.361],
    m1: [1273.19, 361.361],
    v2: [1037.23, 476.815],
  },
  C = (e, t) => {
    let n = {
        l: 110 * Math.sin(t),
        m: -110 * Math.sin(t + 0.5),
        r: 110 * Math.sin(t + 1),
        vL: 80 * Math.sin(t + Math.PI / 2 + 0.25),
        vR: 80 * Math.sin(t - Math.PI / 2 + 0.75),
      },
      r = (t, n) => (t[1] + n * e.k).toFixed(1);
    return `M${e.v1[0]} ${r(e.v1, n.vL)}C${e.v1[0]} ${r(e.v1, n.vL)} ${e.c[0]} ${r(e.c, n.l)} ${e.l[0]} ${r(e.l, n.l)}V${e.bottom}H${e.r[0]}V${r(e.r, n.r)}L${e.v4[0]} ${r(e.v4, n.vR)}H${e.v3[0]}V${r(e.v3, n.vR)}L${e.m2[0]} ${r(e.m2, n.m)}H${e.m1[0]}V${r(e.m1, n.m)}L${e.v2[0]} ${r(e.v2, n.vL)}H${e.v1[0]}V${r(e.v1, n.vL)}Z`;
  },
  w = 0;
function ye({ side: e }) {
  let t = (0, n.useRef)(`ui-mg-gf${++w}`).current,
    i = (0, n.useRef)(null),
    a = (0, n.useRef)(null);
  return (
    (0, n.useEffect)(() => {
      let e = 0,
        t = performance.now(),
        n = (r) => {
          let o = ((r - t) / 1100) * Math.PI * 2;
          (i.current?.setAttribute(`d`, C(_e, o)),
            a.current?.setAttribute(`d`, C(ve, o)),
            r - t < S && (e = requestAnimationFrame(n)));
        };
      return ((e = requestAnimationFrame(n)), () => cancelAnimationFrame(e));
    }, []),
    (0, r.jsx)(`span`, {
      className: `ui-mg__got`,
      "data-side": e,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`span`, {
        className: `ui-mg__floor`,
        children: (0, r.jsx)(`span`, {
          className: `ui-mg__floor-turn`,
          children: (0, r.jsxs)(`span`, {
            className: `ui-mg__floor-rise`,
            children: [
              (0, r.jsx)(`span`, {
                className: `ui-mg__gf ui-mg__gf--color`,
                children: (0, r.jsx)(`span`, {
                  className: `ui-mg__gf-bleed`,
                  children: (0, r.jsxs)(`svg`, {
                    viewBox: `0 0 3447.1 1514.1`,
                    preserveAspectRatio: `none`,
                    children: [
                      (0, r.jsx)(`defs`, {
                        children: (0, r.jsxs)(`linearGradient`, {
                          id: `${t}-fill`,
                          x1: `1723.8`,
                          y1: `423.3`,
                          x2: `1723.8`,
                          y2: `894.3`,
                          gradientUnits: `userSpaceOnUse`,
                          children: [
                            (0, r.jsx)(`stop`, {
                              style: { stopColor: `var(--ui-mg-floor-1)` },
                            }),
                            (0, r.jsx)(`stop`, {
                              offset: `0.302885`,
                              style: { stopColor: `var(--ui-mg-floor-2)` },
                            }),
                            (0, r.jsx)(`stop`, {
                              offset: `0.673077`,
                              style: { stopColor: `var(--ui-mg-floor-3)` },
                            }),
                          ],
                        }),
                      }),
                      (0, r.jsx)(`path`, {
                        ref: i,
                        d: C(_e, 0),
                        fill: `url(#${t}-fill)`,
                      }),
                    ],
                  }),
                }),
              }),
              (0, r.jsx)(`span`, {
                className: `ui-mg__gf ui-mg__gf--light`,
                children: (0, r.jsx)(`span`, {
                  className: `ui-mg__gf-bleed`,
                  children: (0, r.jsx)(`svg`, {
                    viewBox: `0 0 2904.96 1275.97`,
                    preserveAspectRatio: `none`,
                    children: (0, r.jsx)(`path`, {
                      ref: a,
                      d: C(ve, 0),
                      fill: `#fff`,
                      fillOpacity: `0.8`,
                    }),
                  }),
                }),
              }),
            ],
          }),
        }),
      }),
    })
  );
}
var T = (e) => `calc(${e} * 100cqw / 2200)`,
  E = () =>
    (0, r.jsx)(`svg`, {
      width: `14`,
      height: `14`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `2`,
      strokeLinecap: `round`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, { d: `M12 5v14M5 12h14` }),
    });
function be({ name: e, catalog: t, onFiles: a, onTool: o, onClose: s }) {
  let [c, l] = (0, n.useState)(!1),
    [u, d] = (0, n.useState)(!1),
    f = (0, n.useRef)(null),
    p = (0, n.useRef)(null),
    m = (0, n.useRef)(null);
  (0, n.useLayoutEffect)(() => {
    let e = f.current?.closest(`.ui-mg__card`);
    if (!e || (e.toggleAttribute(`data-wide`, c), !c || !m.current || i()))
      return;
    let t = e.getBoundingClientRect();
    e.style.overflow = `hidden`;
    let n = e.animate(
      [
        { width: `${m.current.width}px`, height: `${m.current.height}px` },
        { width: `${t.width}px`, height: `${t.height}px` },
      ],
      { duration: 300, easing: `cubic-bezier(0.32, 0.72, 0.24, 1)` },
    );
    ((n.onfinish = n.oncancel = () => (e.style.overflow = ``)),
      e.focus({ preventScroll: !0 }));
  }, [c]);
  let h = (e) => {
    let t = e ? [...e] : [];
    t.length && (a?.(t), s());
  };
  return c
    ? (0, r.jsxs)(`div`, {
        ref: f,
        className: `ui-mg__add`,
        "data-wide": ``,
        children: [
          (0, r.jsxs)(`div`, {
            className: `ui-mg__card-top`,
            children: [
              (0, r.jsxs)(`p`, {
                className: `ui-mg__card-text ui-mg__card-name`,
                children: [`Add to `, e],
              }),
              (0, r.jsx)(`button`, {
                type: `button`,
                className: `ui-mg__card-close`,
                "aria-label": `Close`,
                onClick: () => s(!0),
                children: (0, r.jsx)(de, {}),
              }),
            ],
          }),
          a
            ? (0, r.jsxs)(`div`, {
                className: `ui-mg__drop`,
                "data-over": u ? `` : void 0,
                onDragOver: (e) => {
                  (e.preventDefault(), d(!0));
                },
                onDragLeave: () => d(!1),
                onDrop: (e) => {
                  (e.preventDefault(), d(!1), h(e.dataTransfer.files));
                },
                children: [
                  (0, r.jsx)(`span`, {
                    className: `ui-mg__drop-icon`,
                    "aria-hidden": `true`,
                    children: g.folder,
                  }),
                  (0, r.jsxs)(`span`, {
                    className: `ui-mg__drop-text`,
                    children: [
                      (0, r.jsx)(`span`, {
                        className: `ui-mg__drop-title`,
                        children: `Drop a file`,
                      }),
                      (0, r.jsxs)(`span`, {
                        className: `ui-mg__drop-hint`,
                        children: [
                          `or`,
                          ` `,
                          (0, r.jsx)(`button`, {
                            type: `button`,
                            className: `ui-mg__drop-browse`,
                            onClick: () => p.current?.click(),
                            children: `browse`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, r.jsx)(`input`, {
                    ref: p,
                    type: `file`,
                    multiple: !0,
                    hidden: !0,
                    onChange: (e) => h(e.currentTarget.files),
                  }),
                ],
              })
            : null,
          o && t.length
            ? (0, r.jsxs)(`div`, {
                className: `ui-mg__add-tools`,
                children: [
                  (0, r.jsx)(`p`, {
                    className: `ui-mg__add-head`,
                    children: `Connect a tool`,
                  }),
                  (0, r.jsx)(`ul`, {
                    className: `ui-mg__add-list`,
                    children: t.map((e) =>
                      (0, r.jsx)(
                        `li`,
                        {
                          children: (0, r.jsxs)(`button`, {
                            type: `button`,
                            className: `ui-mg__add-tool`,
                            onClick: () => {
                              (o(e), s());
                            },
                            children: [
                              (0, r.jsx)(`span`, {
                                className: `ui-mg__logo`,
                                children: (0, r.jsx)(v, { t: e }),
                              }),
                              (0, r.jsxs)(`span`, {
                                className: `ui-mg__tool-who`,
                                children: [
                                  (0, r.jsx)(`span`, {
                                    className: `ui-mg__tool-name`,
                                    dir: `auto`,
                                    children: e.name,
                                  }),
                                  (0, r.jsx)(`span`, {
                                    className: `ui-mg__tool-what`,
                                    dir: `auto`,
                                    children:
                                      [e.access, e.scope]
                                        .filter(Boolean)
                                        .join(` · `) || `Connect`,
                                  }),
                                ],
                              }),
                              (0, r.jsx)(`span`, {
                                className: `ui-mg__add-plus`,
                                "aria-hidden": `true`,
                                children: (0, r.jsx)(E, {}),
                              }),
                            ],
                          }),
                        },
                        e.id,
                      ),
                    ),
                  }),
                ],
              })
            : null,
        ],
      })
    : (0, r.jsx)(`div`, {
        ref: f,
        className: `ui-mg__add`,
        children: (0, r.jsxs)(`button`, {
          type: `button`,
          className: `ui-mg__add-btn`,
          onClick: (e) => {
            ((m.current = e.currentTarget
              .closest(`.ui-mg__card`)
              .getBoundingClientRect()),
              l(!0));
          },
          children: [(0, r.jsx)(E, {}), `Add`],
        }),
      });
}
var xe = ({ on: e, label: t, onChange: n }) =>
  (0, r.jsxs)(`button`, {
    type: `button`,
    role: `switch`,
    "aria-checked": e,
    className: `ui-mg__switch-row`,
    onClick: () => n(!e),
    children: [
      (0, r.jsx)(`span`, { children: t }),
      (0, r.jsx)(`span`, {
        className: `ui-mg__switch`,
        "data-on": e ? `` : void 0,
        "aria-hidden": `true`,
        children: (0, r.jsx)(`i`, {}),
      }),
    ],
  });
function D({
  agent: e,
  memories: t,
  tools: c = [],
  recalling: l = [],
  using: d = [],
  title: m,
  onSelect: h,
  onForget: b,
  onToggle: me,
  catalog: x = [],
  onAddTool: S,
  onAddFiles: ge,
  formatDate: _e = a,
  now: ve,
  className: C,
}) {
  let w = (0, n.useRef)(null),
    T = (0, n.useRef)(null),
    E = (0, n.useMemo)(() => {
      let e = new Set(t.map((e) => e.replaces).filter(Boolean));
      return t.map((t) =>
        e.has(t.id) && !t.outdated ? { ...t, outdated: !0 } : t,
      );
    }, [t]),
    D = (0, n.useMemo)(() => new Map(E.map((e) => [e.id, e])), [E]),
    O = (0, n.useMemo)(() => new Map(c.map((e) => [e.id, e])), [c]),
    [k, Ce] = (0, n.useState)(0);
  (0, n.useLayoutEffect)(() => {
    let e = T.current;
    if (!e) return;
    let t = new ResizeObserver(() => Ce(Math.round(e.clientWidth)));
    return (t.observe(e), Ce(Math.round(e.clientWidth)), () => t.disconnect());
  }, []);
  let A = k >= 640,
    j = (0, n.useRef)(new Map()),
    M = (0, n.useMemo)(() => {
      if (!k) return null;
      let e = [];
      if (A) {
        let t = ne,
          n = Math.round(Math.min(208, Math.max(172, (k - ee) / 2.5))),
          r = re.map((e) => (e * Math.PI) / 180),
          i = Math.min(
            ...r.slice(1).map((e, t) => Math.cos(r[t]) - Math.cos(e)),
          ),
          a = Math.max(236, 96 / i),
          o = Math.round(2 * a * Math.cos(r[0]) + y + 8),
          s = k / 2,
          l = o / 2,
          u = k / 2 - n / 2 - 2,
          d = c.length ? te : 66,
          f = {
            x: Math.round(s - ee / 2),
            y: Math.round(l - d / 2),
            w: ee,
            h: d,
          },
          p = (e, t) => {
            let i = r[t],
              o = s + e * u * Math.sin(i),
              c = l - a * Math.cos(i);
            return {
              x: Math.round(o - n / 2),
              y: Math.round(c - y / 2),
              w: n,
              h: y,
            };
          },
          m = ie(t),
          h = m[5],
          g = E.length > t,
          _ = new Set(g ? [h] : []);
        for (let [e, t] of [...j.current])
          !D.has(e) || (g && t === h) ? j.current.delete(e) : _.add(t);
        for (let e of E) {
          if (j.current.has(e.id)) continue;
          let t = m.find((e) => !_.has(e));
          t !== void 0 && (j.current.set(e.id, t), _.add(t));
        }
        let v = [];
        for (let e of E) {
          let t = j.current.get(e.id);
          t !== void 0 &&
            v.push({ key: e.id, kind: `mem`, ref: e.id, r: p(-1, t), k: t });
        }
        let ae = E.filter((e) => !j.current.has(e.id)).map((e) => e.id);
        ae.length &&
          v.push({
            key: `more:mem`,
            kind: `mem`,
            ref: ``,
            r: p(-1, h),
            k: h,
            more: ae,
          });
        let b = c.length > t ? 5 : t;
        (c
          .slice(0, b)
          .forEach((e, t) =>
            v.push({
              key: `t:${e.id}`,
              kind: `tool`,
              ref: e.id,
              r: p(1, m[t]),
              k: m[t],
            }),
          ),
          c.length > b &&
            v.push({
              key: `more:tool`,
              kind: `tool`,
              ref: ``,
              r: p(1, h),
              k: h,
              more: c.slice(b).map((e) => e.id),
            }));
        let oe = ce(
          f,
          Array.from({ length: t }, (e, t) => [
            { key: `L${t}`, r: p(-1, t) },
            { key: `R${t}`, r: p(1, t) },
          ]).flat(),
        );
        for (let { k: t, ...n } of v)
          e.push({
            ...n,
            ...se(f, n.r, oe.get(`${n.kind === `mem` ? `L` : `R`}${t}`)),
          });
        return { A: f, H: o, placed: e, labels: [] };
      }
      let t = { x: 0, y: 0, w: Math.min(k, 264), h: c.length ? te : 66 },
        n = k - 28,
        r = t.h + 12,
        i = [];
      if (E.length) {
        (i.push({
          text: `Memory`,
          n: E.filter((e) => !e.outdated).length,
          y: r,
        }),
          (r += 24));
        for (let i of E) {
          let a = { x: 28, y: r, w: n, h: y };
          (e.push({
            key: i.id,
            kind: `mem`,
            ref: i.id,
            r: a,
            d: oe(18, t.h, 28, r + y / 2),
            from: [18, t.h],
            side: `left`,
          }),
            (r += 82));
        }
        r += 8;
      }
      if (c.length) {
        (i.push({ text: `Tools`, n: c.length, y: r }), (r += 24));
        for (let i of c) {
          let a = { x: 28, y: r, w: n, h: y };
          (e.push({
            key: `t:${i.id}`,
            kind: `tool`,
            ref: i.id,
            r: a,
            d: oe(18, t.h, 28, r + y / 2),
            from: [18, t.h],
            side: `left`,
          }),
            (r += 82));
        }
      }
      return { A: t, H: r, placed: e, labels: i };
    }, [k, A, E, c, D]),
    N = (0, n.useMemo)(() => {
      let e = new Map();
      for (let t of M?.placed ?? []) {
        e.set(t.key, t);
        for (let n of t.more ?? []) e.set(t.kind === `tool` ? `t:${n}` : n, t);
      }
      return e;
    }, [M]),
    we = (e) => N.get(e)?.key === e,
    P = (0, n.useRef)(null);
  P.current === null && (P.current = new Set(t.map((e) => e.id)));
  let F = (0, n.useRef)(null);
  F.current === null && (F.current = new Set(d));
  let [Te, Ee] = (0, n.useState)([]),
    [I, L] = (0, n.useState)(new Set()),
    [R, De] = (0, n.useState)({}),
    [Oe, ke] = (0, n.useState)(``),
    z = E.filter((e) => !P.current.has(e.id)),
    Ae = (0, n.useRef)(null);
  Ae.current === null && (Ae.current = new Set(c.map((e) => e.id)));
  let B = c.filter((e) => !Ae.current.has(e.id));
  (0, n.useEffect)(() => {
    if (!M) return;
    let t = new Set(d.filter((e) => O.has(e) && !V(`t:${e}`))),
      n = [...t].filter((e) => !F.current.has(e));
    F.current = t;
    let r = [];
    if (n.length) {
      ke(`${e.name} is using ${n.map((e) => O.get(e).name).join(`, `)}`);
      for (let e of n) {
        let t = N.get(`t:${e}`);
        t &&
          r.push({
            key: `t:${e}:${Date.now()}`,
            d: t.d,
            to: t.key,
            id: `t:${e}`,
          });
      }
    }
    if (B.length && B.every((e) => N.has(`t:${e.id}`))) {
      (B.forEach((e) => Ae.current.add(e.id)),
        ke(`${e.name} can now reach ${B.map((e) => e.name).join(`, `)}`),
        L((e) => new Set([...e, ...B.map((e) => `t:${e.id}`)])));
      for (let e of B) {
        let t = N.get(`t:${e.id}`);
        r.push({ key: `n:${e.id}`, d: t.d, to: t.key, id: `t:${e.id}` });
      }
    }
    if (z.length && z.every((e) => N.has(e.id))) {
      (z.forEach((e) => P.current.add(e.id)),
        ke(`${e.name} learned: ${z[z.length - 1].text}`),
        L((e) => new Set([...e, ...z.map((e) => e.id)])));
      for (let e of z) {
        let t = N.get(e.id),
          n = e.via ? N.get(`t:${e.via}`) : void 0,
          i = n
            ? `${le(n.d)}L${t.from[0]} ${t.from[1]}${t.d.replace(/^M[^HVQL]+/, ``)}`
            : t.d;
        r.push({ key: `m:${e.id}`, d: i, to: t.key, id: e.id });
      }
    }
    if (r.length) {
      if (i()) {
        L(new Set());
        return;
      }
      Ee((e) => [...e, ...r]);
    }
  });
  let je = (e, t) => {
      let n = N.get(e);
      (L((e) => {
        if (!e.has(t)) return e;
        let n = new Set(e);
        return (n.delete(t), n);
      }),
        n &&
          De((t) => ({ ...t, [e]: { n: (t[e]?.n ?? 0) + 1, side: n.side } })));
    },
    Me = (e) => Ee((t) => t.filter((t) => t.key !== e)),
    Ne = I.size > 0 || Te.some((e) => e.key.startsWith(`m:`)),
    [Pe, Fe] = (0, n.useState)(new Map()),
    V = (e) =>
      Pe.get(e) ??
      (e.startsWith(`t:`)
        ? !!O.get(e.slice(2))?.disabled
        : !!D.get(e)?.disabled),
    Ie = (e, t, n) => {
      (Fe((r) => new Map(r).set(e === `tool` ? `t:${t}` : t, !n)),
        me?.(e, t, n));
    },
    H = (0, n.useRef)(new Map()),
    [Le, Re] = (0, n.useState)(null),
    [U, W] = (0, n.useState)(null),
    ze = (0, n.useRef)(h);
  ze.current = h;
  let G = (0, n.useCallback)((e) => {
      W((t) => {
        if (
          (t?.kind === `mem` && window.setTimeout(() => ze.current?.(null)),
          e && t)
        ) {
          let e =
              t.kind === `tool`
                ? `t:${t.id}`
                : t.kind === `agent`
                  ? `@agent`
                  : t.id,
            n = H.current.get(e) ?? H.current.get(N.get(e)?.key ?? ``);
          window.requestAnimationFrame(() => n?.focus());
        }
        return null;
      });
    }, []),
    K = (e) => {
      let t = U?.kind === `mem` && U.id === e.id;
      (W(t ? null : { kind: `mem`, id: e.id }), h?.(t ? null : e));
    },
    Be = (e) => {
      (U?.kind === `mem` && h?.(null),
        W(
          U?.kind === `tool` && U.id === e.id
            ? null
            : { kind: `tool`, id: e.id },
        ));
    };
  (0, n.useEffect)(() => {
    U &&
      U.kind !== `agent` &&
      !(U.kind === `more`
        ? N.has(U.id)
        : U.kind === `mem`
          ? D.has(U.id)
          : O.has(U.id)) &&
      W(null);
  }, [D, O, U, N]);
  let q = (U?.kind === `mem` ? U.id : null) ?? (Le && D.has(Le) ? Le : null),
    Ve = (() => {
      if (!q) return [];
      let e = D.get(q);
      return e
        ? [
            ...new Set([
              ...(e.related ?? []),
              ...(e.replaces ? [e.replaces] : []),
              ...E.filter(
                (t) => t.related?.includes(e.id) || t.replaces === e.id,
              ).map((e) => e.id),
            ]),
          ]
            .filter((t) => D.has(t) && t !== e.id)
            .map((t) => ({
              id: t,
              replace: e.replaces === t || D.get(t).replaces === e.id,
            }))
        : [];
    })(),
    He = new Set(Ve.map((e) => e.id)),
    Ue = q ? D.get(q)?.via : void 0,
    We = (e, t, n = 0) => {
      let r = N.get(e)?.r,
        i = N.get(t)?.r;
      if (!r || !i) return null;
      let a = A ? r.x : r.x + r.w,
        o = A ? i.x : i.x + i.w;
      return ae(
        a,
        r.y + r.h / 2,
        o,
        i.y + i.h / 2,
        A ? Math.min(a, o) - 14 - n * 7 : Math.max(a, o) + 14 + n * 7,
      );
    },
    [Ge, Ke] = (0, n.useState)({ mem: ``, tool: `` }),
    qe = (e) =>
      (M?.placed ?? [])
        .filter((t) => t.kind === e)
        .sort((e, t) => e.r.y - t.r.y || e.r.x - t.r.x)
        .map((e) => e.key),
    Je = qe(`mem`),
    Ye = qe(`tool`),
    J = (e) => {
      let t = e === `mem` ? Je : Ye;
      return t.includes(Ge[e]) ? Ge[e] : t[0];
    },
    Y = (e, t) => {
      t && (Ke((n) => ({ ...n, [e]: t })), H.current.get(t)?.focus());
    },
    Xe = (e, t) => (n) => {
      let r = e === `mem` ? Je : Ye,
        i = r.indexOf(t),
        a = {
          ArrowDown: () => Y(e, r[Math.min(r.length - 1, i + 1)]),
          ArrowUp: () => Y(e, r[Math.max(0, i - 1)]),
          Home: () => Y(e, r[0]),
          End: () => Y(e, r[r.length - 1]),
          [e === `mem` ? `ArrowRight` : `ArrowLeft`]: () =>
            H.current.get(`@agent`)?.focus(),
          Escape: () => U && G(),
        }[n.key];
      a && (n.preventDefault(), a());
    },
    Ze = (e) => {
      let t =
        e.key === `ArrowLeft`
          ? [`mem`, J(`mem`)]
          : e.key === `ArrowRight`
            ? [`tool`, J(`tool`)]
            : null;
      if (e.key === `Escape` && U) {
        (e.preventDefault(), G());
        return;
      }
      t?.[1] && (e.preventDefault(), Y(t[0], t[1]));
    },
    X = new Set(l.filter((e) => D.has(e) && !V(e))),
    Z = new Set(d.filter((e) => O.has(e) && !V(`t:${e}`))),
    Qe = E.filter((e) => !e.outdated).length,
    $e =
      Qe === 0
        ? `Nothing remembered yet`
        : Qe === 1
          ? `1 memory`
          : `${Qe} memories`,
    et = Z.size
      ? `Using ${[...Z].map((e) => O.get(e).name).join(`, `)}`
      : X.size
        ? `Recalling ${X.size} ${X.size === 1 ? `memory` : `memories`}`
        : Ne
          ? `Learning…`
          : $e,
    Q = U
      ? U.kind === `tool`
        ? `t:${U.id}`
        : U.kind === `agent`
          ? `@agent`
          : U.id
      : null,
    tt = (e) =>
      (e.more ?? []).filter((t) => (e.kind === `tool` ? O.has(t) : D.has(t))),
    nt = !!ge || (!!S && x.some((e) => !O.has(e.id))),
    $ = Q ? (H.current.get(Q) ?? H.current.get(N.get(Q)?.key ?? ``)) : null,
    rt = ve ?? Date.now(),
    it = M
      ? [
          ...new Map(
            M.placed.map((e) => [`${e.from[0]}-${e.from[1]}`, e.from]),
          ).values(),
        ]
      : [];
  return (0, r.jsxs)(`section`, {
    ref: w,
    className: [`ui-mg`, C].filter(Boolean).join(` `),
    "aria-label": m || `${e.name}'s memory`,
    children: [
      (0, r.jsx)(`style`, {
        href: `ui-memory-graph`,
        precedence: `default`,
        children: Se,
      }),
      m
        ? (0, r.jsxs)(`div`, {
            className: `ui-mg__bar`,
            children: [
              (0, r.jsx)(`p`, {
                className: `ui-mg__title`,
                dir: `auto`,
                title: m,
                children: m,
              }),
              (0, r.jsxs)(`p`, {
                className: `ui-mg__sum`,
                children: [
                  (0, r.jsx)(`span`, { children: $e }),
                  c.length
                    ? (0, r.jsx)(`span`, {
                        children:
                          c.length === 1 ? `1 tool` : `${c.length} tools`,
                      })
                    : null,
                ],
              }),
            ],
          })
        : null,
      (0, r.jsx)(`div`, {
        ref: T,
        className: `ui-mg__stage`,
        "data-wide": A ? `` : void 0,
        style: { height: M?.H ?? 0 },
        children: M
          ? (0, r.jsxs)(r.Fragment, {
              children: [
                (0, r.jsxs)(`svg`, {
                  className: `ui-mg__lines`,
                  width: k,
                  height: M.H,
                  "aria-hidden": `true`,
                  children: [
                    M.placed.map((e) => {
                      let t = e.kind === `mem` ? D.get(e.ref) : void 0,
                        n = e.kind === `mem` ? X.has(e.ref) : Z.has(e.ref);
                      return (0, r.jsx)(
                        `path`,
                        {
                          className: `ui-mg__line`,
                          "data-hot": n ? `` : void 0,
                          "data-lit":
                            e.kind === `tool` && Ue === e.ref ? `` : void 0,
                          "data-old": t?.outdated ? `` : void 0,
                          "data-off": V(e.key) ? `` : void 0,
                          "data-wait":
                            t && (I.has(t.id) || z.includes(t)) ? `` : void 0,
                          d: e.d,
                        },
                        e.key,
                      );
                    }),
                    q
                      ? Ve.map((e, t) => {
                          let n = We(q, e.id, t);
                          return n
                            ? (0, r.jsx)(
                                `path`,
                                {
                                  className: `ui-mg__link`,
                                  "data-replace": e.replace ? `` : void 0,
                                  d: n,
                                },
                                `${q}-${e.id}`,
                              )
                            : null;
                        })
                      : null,
                    Te.map((e) =>
                      (0, r.jsx)(
                        he,
                        {
                          d: e.d,
                          onArrive: () => je(e.to, e.id),
                          onDone: () => Me(e.key),
                        },
                        e.key,
                      ),
                    ),
                  ],
                }),
                (0, r.jsx)(`svg`, {
                  className: `ui-mg__lines ui-mg__dots`,
                  width: k,
                  height: M.H,
                  "aria-hidden": `true`,
                  children: it.map(([e, t]) =>
                    (0, r.jsx)(
                      `circle`,
                      { className: `ui-mg__ring`, cx: e, cy: t, r: `3` },
                      `${e}-${t}`,
                    ),
                  ),
                }),
                M.labels.map((e) =>
                  (0, r.jsxs)(
                    `p`,
                    {
                      className: `ui-mg__head`,
                      style: { top: e.y, left: 30 },
                      children: [
                        e.text,
                        ` `,
                        (0, r.jsx)(`span`, { children: e.n }),
                      ],
                    },
                    e.text,
                  ),
                ),
                (0, r.jsxs)(`button`, {
                  ref: (e) => {
                    H.current.set(`@agent`, e);
                  },
                  type: `button`,
                  className: `ui-mg__node ui-mg__agent`,
                  "data-open": Q === `@agent` ? `` : void 0,
                  "data-static": nt ? void 0 : ``,
                  "aria-haspopup": nt ? `dialog` : void 0,
                  "aria-expanded": nt ? Q === `@agent` : void 0,
                  "aria-label": `${e.name}${e.subtitle ? `, ${e.subtitle}` : ``} – ${et}${nt ? `. Add files or tools` : ``}`,
                  style: {
                    left: M.A.x,
                    top: M.A.y,
                    width: M.A.w,
                    height: M.A.h,
                  },
                  onKeyDown: Ze,
                  onClick: () => {
                    nt &&
                      (U?.kind === `mem` && h?.(null),
                      W((t) =>
                        t?.kind === `agent`
                          ? null
                          : { kind: `agent`, id: e.id },
                      ));
                  },
                  children: [
                    (0, r.jsxs)(`span`, {
                      className: `ui-mg__agent-top`,
                      children: [
                        (0, r.jsx)(`span`, {
                          className: `ui-mg__avatar`,
                          children:
                            e.logo ??
                            (0, r.jsx)(u, {
                              id: e.id,
                              busy: Ne || X.size > 0 || Z.size > 0,
                            }),
                        }),
                        (0, r.jsxs)(`span`, {
                          className: `ui-mg__who`,
                          children: [
                            (0, r.jsx)(`span`, {
                              className: `ui-mg__name`,
                              dir: `auto`,
                              title: e.name,
                              children: e.name,
                            }),
                            Ne || X.size || Z.size
                              ? (0, r.jsx)(`span`, {
                                  className: `ui-mg__status`,
                                  "data-live": ``,
                                  title: et,
                                  children: et,
                                })
                              : (0, r.jsx)(`span`, {
                                  className: `ui-mg__status`,
                                  dir: `auto`,
                                  title: e.subtitle ?? et,
                                  children: e.subtitle ?? et,
                                }),
                          ],
                        }),
                      ],
                    }),
                    c.length
                      ? (0, r.jsxs)(`span`, {
                          className: `ui-mg__agent-tools`,
                          "aria-label": `Tools: ${c.map((e) => e.name + (Z.has(e.id) ? ` (in use)` : ``)).join(`, `)}`,
                          children: [
                            (c.length > 6
                              ? [...c]
                                  .sort(
                                    (e, t) =>
                                      Number(Z.has(t.id)) - Number(Z.has(e.id)),
                                  )
                                  .slice(0, 5)
                              : c
                            ).map((e) =>
                              (0, r.jsx)(
                                `span`,
                                {
                                  className: `ui-mg__agent-tool`,
                                  "data-on": Z.has(e.id) ? `` : void 0,
                                  "data-off": V(`t:${e.id}`) ? `` : void 0,
                                  title: e.name,
                                  children: (0, r.jsx)(v, { t: e }),
                                },
                                e.id,
                              ),
                            ),
                            c.length > 6
                              ? (0, r.jsxs)(`span`, {
                                  className: `ui-mg__agent-tool ui-mg__agent-more`,
                                  children: [`+`, c.length - 5],
                                })
                              : null,
                          ],
                        })
                      : null,
                  ],
                }),
                E.length
                  ? (0, r.jsx)(`ul`, {
                      className: `ui-mg__list`,
                      "aria-label": `Memory`,
                      children: E.map((e) => {
                        let t = N.get(e.id);
                        if (!t || !we(e.id)) return null;
                        let n = e.artifact;
                        return (0, r.jsx)(
                          `li`,
                          {
                            style: { left: t.r.x, top: t.r.y, width: t.r.w },
                            children: (0, r.jsxs)(`button`, {
                              ref: (t) => {
                                H.current.set(e.id, t);
                              },
                              type: `button`,
                              className: `ui-mg__node ui-mg__mem`,
                              "data-old": e.outdated ? `` : void 0,
                              "data-hot": X.has(e.id) ? `` : void 0,
                              "data-open": Q === e.id ? `` : void 0,
                              "data-linked": He.has(e.id) ? `` : void 0,
                              "data-rising":
                                I.has(e.id) || z.includes(e) ? `` : void 0,
                              "data-off": V(e.id) ? `` : void 0,
                              tabIndex: J(`mem`) === e.id ? 0 : -1,
                              "aria-haspopup": `dialog`,
                              "aria-expanded": Q === e.id,
                              "aria-label": `${e.text}${n ? `, from ${n.name}` : ``}${e.outdated ? `, outdated` : ``}${V(e.id) ? `, switched off` : ``}${X.has(e.id) ? `, recalled now` : ``}`,
                              onClick: () => {
                                (Ke((t) => ({ ...t, mem: e.id })), K(e));
                              },
                              onKeyDown: Xe(`mem`, e.id),
                              onPointerEnter: () => Re(e.id),
                              onPointerLeave: () =>
                                Re((t) => (t === e.id ? null : t)),
                              children: [
                                R[e.id]
                                  ? (0, r.jsx)(
                                      ye,
                                      { side: R[e.id].side },
                                      R[e.id].n,
                                    )
                                  : null,
                                (0, r.jsx)(`span`, {
                                  className: `ui-mg__text`,
                                  dir: `auto`,
                                  title: e.text,
                                  children: e.text,
                                }),
                                (0, r.jsx)(`span`, {
                                  className: `ui-mg__sub`,
                                  dir: `auto`,
                                  title: e.source,
                                  children: e.source ?? e.tag ?? `Remembered`,
                                }),
                                n
                                  ? (0, r.jsxs)(`span`, {
                                      className: `ui-mg__from`,
                                      children: [
                                        (0, r.jsx)(_, { a: n }),
                                        (0, r.jsx)(`span`, {
                                          className: `ui-mg__fname`,
                                          dir: `auto`,
                                          title: n.name,
                                          children: n.name,
                                        }),
                                      ],
                                    })
                                  : null,
                              ],
                            }),
                          },
                          e.id,
                        );
                      }),
                    })
                  : null,
                c.length
                  ? (0, r.jsx)(`ul`, {
                      className: `ui-mg__list`,
                      "aria-label": `Tools`,
                      children: c.map((e) => {
                        let t = N.get(`t:${e.id}`);
                        if (!t || !we(`t:${e.id}`)) return null;
                        let n = Z.has(e.id);
                        return (0, r.jsx)(
                          `li`,
                          {
                            style: { left: t.r.x, top: t.r.y, width: t.r.w },
                            children: (0, r.jsxs)(`button`, {
                              ref: (t) => {
                                H.current.set(`t:${e.id}`, t);
                              },
                              type: `button`,
                              className: `ui-mg__node ui-mg__tool`,
                              "data-hot": n ? `` : void 0,
                              "data-linked": Ue === e.id ? `` : void 0,
                              "data-open": Q === `t:${e.id}` ? `` : void 0,
                              "data-off": V(`t:${e.id}`) ? `` : void 0,
                              "data-rising":
                                I.has(`t:${e.id}`) || B.includes(e)
                                  ? ``
                                  : void 0,
                              tabIndex: J(`tool`) === `t:${e.id}` ? 0 : -1,
                              "aria-haspopup": `dialog`,
                              "aria-expanded": Q === `t:${e.id}`,
                              "aria-label": `${e.name}${e.access ? `, ${e.access}` : ``}${e.scope ? `, ${e.scope}` : ``}${V(`t:${e.id}`) ? `, switched off` : n ? `, in use` : ``}`,
                              onClick: () => {
                                (Ke((t) => ({ ...t, tool: `t:${e.id}` })),
                                  Be(e));
                              },
                              onKeyDown: Xe(`tool`, `t:${e.id}`),
                              children: [
                                R[`t:${e.id}`]
                                  ? (0, r.jsx)(
                                      ye,
                                      { side: R[`t:${e.id}`].side },
                                      R[`t:${e.id}`].n,
                                    )
                                  : null,
                                (0, r.jsxs)(`span`, {
                                  className: `ui-mg__tool-head`,
                                  children: [
                                    (0, r.jsx)(`span`, {
                                      className: `ui-mg__tool-logo`,
                                      "aria-hidden": `true`,
                                      children: (0, r.jsx)(v, { t: e }),
                                    }),
                                    (0, r.jsx)(`span`, {
                                      className: `ui-mg__tool-name`,
                                      dir: `auto`,
                                      title: e.name,
                                      children: e.name,
                                    }),
                                    (0, r.jsx)(`span`, {
                                      className: `ui-mg__tool-when`,
                                      "data-live": n ? `` : void 0,
                                      children: V(`t:${e.id}`)
                                        ? `Off`
                                        : n
                                          ? `In use`
                                          : o(e.used)
                                            ? s(rt - e.used)
                                            : ``,
                                    }),
                                  ],
                                }),
                                (0, r.jsx)(`span`, {
                                  className: `ui-mg__tool-what`,
                                  dir: `auto`,
                                  title: [e.access, e.scope]
                                    .filter(Boolean)
                                    .join(` · `),
                                  children:
                                    [e.access, e.scope]
                                      .filter(Boolean)
                                      .join(` · `) || `Connected`,
                                }),
                                (0, r.jsx)(`span`, {
                                  className: `ui-mg__sub`,
                                  dir: `auto`,
                                  title: e.note,
                                  children:
                                    e.note ??
                                    (o(e.calls)
                                      ? `${Math.max(0, Math.round(e.calls))} calls`
                                      : ``),
                                }),
                              ],
                            }),
                          },
                          e.id,
                        );
                      }),
                    })
                  : null,
                M.placed.some((e) => e.more)
                  ? (0, r.jsx)(`ul`, {
                      className: `ui-mg__list`,
                      "aria-label": `More`,
                      children: M.placed
                        .filter((e) => e.more)
                        .map((e) => {
                          let t = tt(e),
                            n =
                              e.kind === `tool`
                                ? t.map((e) => O.get(e))
                                : t.map((e) => D.get(e));
                          return (0, r.jsx)(
                            `li`,
                            {
                              style: { left: e.r.x, top: e.r.y, width: e.r.w },
                              children: (0, r.jsxs)(`button`, {
                                ref: (t) => {
                                  H.current.set(e.key, t);
                                },
                                type: `button`,
                                className: `ui-mg__node ui-mg__more`,
                                "data-open": Q === e.key ? `` : void 0,
                                tabIndex: J(e.kind) === e.key ? 0 : -1,
                                onKeyDown: Xe(e.kind, e.key),
                                "aria-haspopup": `dialog`,
                                "aria-expanded": Q === e.key,
                                "aria-label": `${t.length} more ${e.kind === `tool` ? `tools` : `memories`}`,
                                onClick: () => {
                                  (U?.kind === `mem` && h?.(null),
                                    Ke((t) => ({ ...t, [e.kind]: e.key })),
                                    W((t) =>
                                      t?.kind === `more` && t.id === e.key
                                        ? null
                                        : { kind: `more`, id: e.key },
                                    ));
                                },
                                children: [
                                  R[e.key]
                                    ? (0, r.jsx)(
                                        ye,
                                        { side: R[e.key].side },
                                        R[e.key].n,
                                      )
                                    : null,
                                  (0, r.jsx)(`span`, {
                                    className: `ui-mg__more-logos`,
                                    "aria-hidden": `true`,
                                    children: n
                                      .slice(0, 3)
                                      .map((t) =>
                                        e.kind === `tool`
                                          ? (0, r.jsx)(
                                              `span`,
                                              {
                                                className: `ui-mg__more-logo`,
                                                children: (0, r.jsx)(v, { t }),
                                              },
                                              t.id,
                                            )
                                          : (0, r.jsx)(
                                              `span`,
                                              {
                                                className: `ui-mg__more-logo`,
                                                children: t.artifact
                                                  ? (0, r.jsx)(_, {
                                                      a: t.artifact,
                                                    })
                                                  : g.file,
                                              },
                                              t.id,
                                            ),
                                      ),
                                  }),
                                  (0, r.jsxs)(`span`, {
                                    className: `ui-mg__more-who`,
                                    children: [
                                      (0, r.jsxs)(`span`, {
                                        className: `ui-mg__text`,
                                        children: [`+`, t.length, ` more`],
                                      }),
                                      (0, r.jsx)(`span`, {
                                        className: `ui-mg__sub`,
                                        children:
                                          e.kind === `tool`
                                            ? t.length === 1
                                              ? `tool`
                                              : `tools`
                                            : t.length === 1
                                              ? `memory`
                                              : `memories`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            },
                            e.key,
                          );
                        }),
                    })
                  : null,
                !E.length && !c.length
                  ? (0, r.jsx)(`p`, {
                      className: `ui-mg__empty`,
                      children: `Nothing remembered yet`,
                    })
                  : null,
              ],
            })
          : null,
      }),
      U?.kind === `mem` && $ && D.get(U.id)
        ? (() => {
            let e = D.get(U.id),
              t = E.find((t) => t.replaces === e.id),
              n = e.replaces ? D.get(e.replaces) : void 0,
              i = Ve.map((e) => D.get(e.id)).filter(
                (e) => e && e !== t && e !== n,
              ),
              a = e.via ? O.get(e.via) : void 0;
            return (0, r.jsx)(
              ue,
              {
                anchor: $,
                bounds: w,
                label: e.text,
                onClose: G,
                children: (0, r.jsxs)(`div`, {
                  className: `ui-mg__card-in`,
                  children: [
                    (0, r.jsxs)(`div`, {
                      className: `ui-mg__card-top`,
                      children: [
                        e.tag
                          ? (0, r.jsx)(`span`, {
                              className: `ui-mg__chip`,
                              children: e.tag,
                            })
                          : null,
                        e.outdated
                          ? (0, r.jsx)(`span`, {
                              className: `ui-mg__chip`,
                              children: `Outdated`,
                            })
                          : null,
                        V(e.id)
                          ? (0, r.jsx)(`span`, {
                              className: `ui-mg__chip`,
                              children: `Off`,
                            })
                          : null,
                        X.has(e.id)
                          ? (0, r.jsx)(`span`, {
                              className: `ui-mg__chip`,
                              "data-tone": `run`,
                              children: `Recalled now`,
                            })
                          : null,
                        (0, r.jsx)(`button`, {
                          type: `button`,
                          className: `ui-mg__card-close`,
                          "aria-label": `Close`,
                          onClick: () => G(!0),
                          children: (0, r.jsx)(de, {}),
                        }),
                      ],
                    }),
                    (0, r.jsx)(`p`, {
                      className: `ui-mg__card-text`,
                      dir: `auto`,
                      "data-old": e.outdated ? `` : void 0,
                      children: e.text,
                    }),
                    e.artifact
                      ? (0, r.jsxs)(`div`, {
                          className: `ui-mg__card-file`,
                          children: [
                            (0, r.jsx)(_, { a: e.artifact }),
                            (0, r.jsxs)(`span`, {
                              className: `ui-mg__card-fname`,
                              children: [
                                (0, r.jsx)(`b`, {
                                  dir: `auto`,
                                  title: e.artifact.name,
                                  children: e.artifact.name,
                                }),
                                (0, r.jsxs)(`span`, {
                                  children: [
                                    p[f(e.artifact)],
                                    a ? ` · via ${a.name}` : ``,
                                  ],
                                }),
                              ],
                            }),
                            e.artifact.href
                              ? (0, r.jsx)(`a`, {
                                  className: `ui-mg__card-open`,
                                  href: e.artifact.href,
                                  target: `_blank`,
                                  rel: `noreferrer`,
                                  "aria-label": `Open ${e.artifact.name}`,
                                  children: (0, r.jsx)(pe, {}),
                                })
                              : null,
                          ],
                        })
                      : null,
                    e.source
                      ? (0, r.jsx)(`p`, {
                          className: `ui-mg__card-src`,
                          dir: `auto`,
                          children: e.source,
                        })
                      : null,
                    t
                      ? (0, r.jsxs)(`p`, {
                          className: `ui-mg__card-note`,
                          children: [
                            `Replaced by`,
                            ` `,
                            (0, r.jsx)(`button`, {
                              type: `button`,
                              className: `ui-mg__card-link`,
                              onClick: () => K(t),
                              children: t.text,
                            }),
                          ],
                        })
                      : n
                        ? (0, r.jsxs)(`p`, {
                            className: `ui-mg__card-note`,
                            children: [
                              `Replaces`,
                              ` `,
                              (0, r.jsx)(`button`, {
                                type: `button`,
                                className: `ui-mg__card-link`,
                                "data-old": ``,
                                onClick: () => K(n),
                                children: n.text,
                              }),
                            ],
                          })
                        : null,
                    i.length
                      ? (0, r.jsxs)(`div`, {
                          className: `ui-mg__card-rel`,
                          children: [
                            (0, r.jsx)(`span`, { children: `Linked to` }),
                            i.map((e) =>
                              (0, r.jsx)(
                                `button`,
                                {
                                  type: `button`,
                                  className: `ui-mg__card-link`,
                                  title: e.text,
                                  onClick: () => K(e),
                                  children: e.text,
                                },
                                e.id,
                              ),
                            ),
                          ],
                        })
                      : null,
                    (0, r.jsx)(xe, {
                      on: !V(e.id),
                      label: `Use this memory`,
                      onChange: (t) => Ie(`memory`, e.id, t),
                    }),
                    (0, r.jsxs)(`div`, {
                      className: `ui-mg__card-foot`,
                      children: [
                        (0, r.jsxs)(`span`, {
                          className: `ui-mg__card-meta`,
                          children: [
                            o(e.learned)
                              ? (0, r.jsxs)(`span`, {
                                  children: [`Learned `, _e(e.learned)],
                                })
                              : null,
                            o(e.uses)
                              ? (0, r.jsxs)(`span`, {
                                  children: [
                                    `Used `,
                                    Math.max(0, Math.round(e.uses)),
                                    `×`,
                                  ],
                                })
                              : null,
                          ],
                        }),
                        b
                          ? (0, r.jsxs)(`button`, {
                              type: `button`,
                              className: `ui-mg__btn`,
                              onClick: () => {
                                (b(e), G());
                              },
                              children: [(0, r.jsx)(fe, {}), `Forget`],
                            })
                          : null,
                      ],
                    }),
                  ],
                }),
              },
              e.id,
            );
          })()
        : null,
      U?.kind === `tool` && $ && O.get(U.id)
        ? (() => {
            let e = O.get(U.id),
              t = E.filter((t) => t.via === e.id);
            return (0, r.jsx)(
              ue,
              {
                anchor: $,
                bounds: w,
                label: e.name,
                onClose: G,
                children: (0, r.jsxs)(`div`, {
                  className: `ui-mg__card-in`,
                  children: [
                    (0, r.jsxs)(`div`, {
                      className: `ui-mg__card-top`,
                      children: [
                        (0, r.jsx)(`span`, {
                          className: `ui-mg__logo`,
                          children: (0, r.jsx)(v, { t: e }),
                        }),
                        (0, r.jsx)(`p`, {
                          className: `ui-mg__card-text ui-mg__card-name`,
                          dir: `auto`,
                          title: e.name,
                          children: e.name,
                        }),
                        Z.has(e.id)
                          ? (0, r.jsx)(`span`, {
                              className: `ui-mg__chip`,
                              "data-tone": `run`,
                              children: `In use`,
                            })
                          : null,
                        (0, r.jsx)(`button`, {
                          type: `button`,
                          className: `ui-mg__card-close`,
                          "aria-label": `Close`,
                          onClick: () => G(!0),
                          children: (0, r.jsx)(de, {}),
                        }),
                      ],
                    }),
                    e.access || e.scope
                      ? (0, r.jsxs)(`p`, {
                          className: `ui-mg__card-tags`,
                          children: [
                            e.access
                              ? (0, r.jsx)(`span`, {
                                  className: `ui-mg__chip`,
                                  children: e.access,
                                })
                              : null,
                            e.scope
                              ? (0, r.jsx)(`span`, {
                                  className: `ui-mg__chip`,
                                  title: e.scope,
                                  children: e.scope,
                                })
                              : null,
                          ],
                        })
                      : null,
                    (0, r.jsx)(xe, {
                      on: !V(`t:${e.id}`),
                      label: `Allow access`,
                      onChange: (t) => Ie(`tool`, e.id, t),
                    }),
                    t.length
                      ? (0, r.jsxs)(`div`, {
                          className: `ui-mg__card-rel`,
                          children: [
                            (0, r.jsx)(`span`, { children: `Taught` }),
                            t.map((e) =>
                              (0, r.jsx)(
                                `button`,
                                {
                                  type: `button`,
                                  className: `ui-mg__card-link`,
                                  "data-old": e.outdated ? `` : void 0,
                                  title: e.text,
                                  onClick: () => K(e),
                                  children: e.text,
                                },
                                e.id,
                              ),
                            ),
                          ],
                        })
                      : null,
                    o(e.used) || o(e.calls)
                      ? (0, r.jsx)(`div`, {
                          className: `ui-mg__card-foot`,
                          children: (0, r.jsxs)(`span`, {
                            className: `ui-mg__card-meta`,
                            children: [
                              o(e.used)
                                ? (0, r.jsxs)(`span`, {
                                    children: [`Used `, s(rt - e.used)],
                                  })
                                : null,
                              o(e.calls)
                                ? (0, r.jsxs)(`span`, {
                                    children: [
                                      Math.max(0, Math.round(e.calls)),
                                      ` calls`,
                                    ],
                                  })
                                : null,
                            ],
                          }),
                        })
                      : null,
                  ],
                }),
              },
              `t-${e.id}`,
            );
          })()
        : null,
      U?.kind === `more` && $ && N.get(U.id)
        ? (() => {
            let e = N.get(U.id),
              t = tt(e);
            return (0, r.jsx)(
              ue,
              {
                anchor: $,
                bounds: w,
                label: `${t.length} more`,
                onClose: G,
                children: (0, r.jsxs)(`div`, {
                  className: `ui-mg__card-in`,
                  children: [
                    (0, r.jsxs)(`div`, {
                      className: `ui-mg__card-top`,
                      children: [
                        (0, r.jsx)(`p`, {
                          className: `ui-mg__card-text ui-mg__card-name`,
                          children:
                            e.kind === `tool` ? `More tools` : `More memories`,
                        }),
                        (0, r.jsx)(`button`, {
                          type: `button`,
                          className: `ui-mg__card-close`,
                          "aria-label": `Close`,
                          onClick: () => G(!0),
                          children: (0, r.jsx)(de, {}),
                        }),
                      ],
                    }),
                    (0, r.jsx)(`ul`, {
                      className: `ui-mg__add-list`,
                      children: t.map((t) => {
                        let n = e.kind === `mem` ? D.get(t) : void 0,
                          i = e.kind === `tool` ? O.get(t) : void 0;
                        return (0, r.jsx)(
                          `li`,
                          {
                            children: (0, r.jsxs)(`button`, {
                              type: `button`,
                              className: `ui-mg__add-tool`,
                              "data-off": V(i ? `t:${t}` : t) ? `` : void 0,
                              onClick: () => (n ? K(n) : Be(i)),
                              children: [
                                (0, r.jsx)(`span`, {
                                  className: `ui-mg__logo`,
                                  children: i
                                    ? (0, r.jsx)(v, { t: i })
                                    : n?.artifact
                                      ? (0, r.jsx)(_, { a: n.artifact })
                                      : g.file,
                                }),
                                (0, r.jsxs)(`span`, {
                                  className: `ui-mg__tool-who`,
                                  children: [
                                    (0, r.jsx)(`span`, {
                                      className: `ui-mg__tool-name`,
                                      dir: `auto`,
                                      "data-old": n?.outdated ? `` : void 0,
                                      children: n ? n.text : i.name,
                                    }),
                                    (0, r.jsx)(`span`, {
                                      className: `ui-mg__tool-what`,
                                      dir: `auto`,
                                      children: n
                                        ? (n.artifact?.name ?? n.source ?? ``)
                                        : [i.access, i.scope]
                                            .filter(Boolean)
                                            .join(` · `),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          },
                          t,
                        );
                      }),
                    }),
                  ],
                }),
              },
              e.key,
            );
          })()
        : null,
      U?.kind === `agent` && $
        ? (0, r.jsx)(
            ue,
            {
              anchor: $,
              bounds: w,
              label: `Add to ${e.name}`,
              onClose: G,
              kind: `add`,
              children: (0, r.jsx)(be, {
                name: e.name,
                catalog: x.filter((e) => !O.has(e.id)),
                onFiles: ge,
                onTool: S,
                onClose: G,
              }),
            },
            `add`,
          )
        : null,
      (0, r.jsx)(`span`, {
        className: `ui-mg__sr`,
        "aria-live": `polite`,
        children: Oe,
      }),
    ],
  });
}
var Se = `/* CSS extracted to .css */`,
  O = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      style: { color: `var(--ui-mg-strong, #181717)` },
      children: (0, r.jsx)(`path`, {
        d: `M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12`,
      }),
    }),
  k = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      style: { color: `var(--ui-mg-strong, #000)` },
      children: (0, r.jsx)(`path`, {
        d: `M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z`,
      }),
    }),
  Ce = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `#5E6AD2`,
      "aria-hidden": `true`,
      children: (0, r.jsx)(`path`, {
        d: `M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z`,
      }),
    }),
  A = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 38 57`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z`,
          fill: `#1ABCFE`,
        }),
        (0, r.jsx)(`path`, {
          d: `M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z`,
          fill: `#0ACF83`,
        }),
        (0, r.jsx)(`path`, {
          d: `M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z`,
          fill: `#FF7262`,
        }),
        (0, r.jsx)(`path`, {
          d: `M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z`,
          fill: `#F24E1E`,
        }),
        (0, r.jsx)(`path`, {
          d: `M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z`,
          fill: `#A259FF`,
        }),
      ],
    }),
  j = () =>
    (0, r.jsx)(`svg`, {
      viewBox: `0 0 24 24`,
      fill: `currentColor`,
      "aria-hidden": `true`,
      style: { color: `var(--ui-mg-strong, #000)` },
      children: (0, r.jsx)(`path`, { d: `M24 22.525H0l12-21.05 12 21.05z` }),
    }),
  M = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 49.883 49.877`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          d: `M18.355 10.478a5.24 5.24 0 1 1 5.239-5.239v5.24zm.003 2.642a5.24 5.24 0 0 1 0 10.478H5.24a5.24 5.24 0 0 1 0-10.478z`,
          fill: `#36C5F0`,
        }),
        (0, r.jsx)(`path`, {
          d: `M39.404 18.359a5.24 5.24 0 1 1 5.24 5.24h-5.24zm-2.646.003a5.24 5.24 0 0 1-10.478 0V5.239a5.24 5.24 0 0 1 10.478 0z`,
          fill: `#2EB67D`,
        }),
        (0, r.jsx)(`path`, {
          d: `M10.478 31.519a5.24 5.24 0 1 1-5.239-5.239h5.24zm2.638.003a5.24 5.24 0 0 1 10.478 0v13.118a5.24 5.24 0 0 1-10.478 0z`,
          fill: `#E01E5A`,
        }),
        (0, r.jsx)(`path`, {
          d: `M31.519 39.396a5.24 5.24 0 1 1-5.239 5.24v-5.24zm0-2.638a5.24 5.24 0 0 1 0-10.478h13.118a5.24 5.24 0 0 1 0 10.478z`,
          fill: `#ECB22E`,
        }),
      ],
    }),
  N = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `52 42 88 66`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          fill: `#4285F4`,
          d: `M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#34A853`,
          d: `M120 108h14c3.32 0 6-2.69 6-6V59l-20 15`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#FBBC04`,
          d: `M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#EA4335`,
          d: `M72 74V48l24 18 24-18v26L96 92`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#C5221F`,
          d: `M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2`,
        }),
      ],
    }),
  we = () =>
    (0, r.jsxs)(`svg`, {
      viewBox: `0 0 87.3 78`,
      "aria-hidden": `true`,
      children: [
        (0, r.jsx)(`path`, {
          fill: `#0066DA`,
          d: `m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#00AC47`,
          d: `m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0-1.2 4.5h27.5z`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#EA4335`,
          d: `m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#00832D`,
          d: `m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#2684FC`,
          d: `m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z`,
        }),
        (0, r.jsx)(`path`, {
          fill: `#FFBA00`,
          d: `m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z`,
        }),
      ],
    }),
  P = Date.now(),
  F = 6e4,
  Te = [
    {
      id: `github`,
      name: `GitHub`,
      logo: (0, r.jsx)(O, {}),
      access: `Read & write`,
      scope: `lumen/web`,
      used: P - 42 * F,
      calls: 318,
      note: `Opened PR #482`,
    },
    {
      id: `linear`,
      name: `Linear`,
      logo: (0, r.jsx)(Ce, {}),
      access: `Read`,
      scope: `Redesign`,
      used: P - 180 * F,
      calls: 96,
      note: `Listed the redesign issues`,
    },
    {
      id: `notion`,
      name: `Notion`,
      logo: (0, r.jsx)(k, {}),
      access: `Read`,
      scope: `Design wiki`,
      used: P - 1560 * F,
      calls: 71,
      note: `Read the standup notes`,
    },
    {
      id: `figma`,
      name: `Figma`,
      logo: (0, r.jsx)(A, {}),
      access: `Read`,
      scope: `Lumen files`,
      used: P - 300 * F,
      calls: 44,
      note: `Looked at the latest drafts`,
    },
    {
      id: `vercel`,
      name: `Vercel`,
      logo: (0, r.jsx)(j, {}),
      access: `Deploy`,
      scope: `Previews`,
      used: P - 3e3 * F,
      calls: 23,
      note: `Deployed a preview`,
    },
  ],
  Ee = [
    {
      id: `slack`,
      name: `Slack`,
      logo: (0, r.jsx)(M, {}),
      access: `Read`,
      scope: `#redesign`,
      note: `Just connected`,
    },
    {
      id: `gmail`,
      name: `Gmail`,
      logo: (0, r.jsx)(N, {}),
      access: `Read`,
      scope: `Inbox`,
      note: `Just connected`,
    },
    {
      id: `drive`,
      name: `Google Drive`,
      logo: (0, r.jsx)(we, {}),
      access: `Read`,
      scope: `Lumen`,
      note: `Just connected`,
    },
  ],
  I = (e, t) => new Date(2026, e - 1, t).getTime(),
  L = [
    {
      id: `f1`,
      tag: `Preference`,
      text: `Prefers short answers`,
      artifact: { name: `Chat · Feedback`, kind: `chat` },
      source: `You asked for it twice`,
      learned: I(9, 5),
      uses: 63,
    },
    {
      id: `y1`,
      tag: `About you`,
      text: `Product designer at Lumen`,
      artifact: { name: `maya-cv.pdf` },
      source: `From your profile`,
      learned: I(9, 2),
      uses: 41,
    },
    {
      id: `p1`,
      tag: `Project`,
      text: `Redesign ships Dec 4`,
      artifact: { name: `kickoff-notes.docx` },
      via: `notion`,
      source: `From the kickoff notes`,
      learned: I(10, 6),
      uses: 17,
    },
    {
      id: `p5`,
      tag: `Project`,
      text: `Q4 design budget €48k`,
      artifact: { name: `budget-q4.xlsx` },
      related: [`p1`],
      source: `From the budget sheet`,
      learned: I(10, 28),
      uses: 5,
    },
  ],
  R = [
    { at: 900, use: [`linear`], recall: [`f1`] },
    { at: 3e3, use: [], recall: [] },
    { at: 3600, use: [`figma`] },
    {
      at: 4700,
      learn: {
        id: `f4`,
        tag: `Preference`,
        text: `Likes dark mockups`,
        artifact: { name: `redesign-drafts.fig` },
        via: `figma`,
        source: `Picked in the last three drafts`,
        learned: I(11, 15),
        uses: 0,
      },
    },
    { at: 5600, use: [] },
    { at: 7200, use: [`notion`] },
    {
      at: 8300,
      learn: {
        id: `p4`,
        tag: `Project`,
        text: `Redesign ships Dec 11`,
        artifact: { name: `standup-nov-14.md` },
        via: `notion`,
        replaces: `p1`,
        related: [`p5`],
        source: `Lea moved it in today's standup`,
        learned: I(11, 15),
        uses: 0,
      },
    },
    { at: 9200, use: [] },
    { at: 11400, use: [`github`], recall: [`p4`, `p5`] },
    { at: 14200, use: [], recall: [] },
  ],
  De = 17500;
function Oe() {
  let [e, t] = (0, n.useState)(L),
    [i, a] = (0, n.useState)([]),
    [o, s] = (0, n.useState)([]),
    [c, l] = (0, n.useState)(Te),
    [u, d] = (0, n.useState)(0),
    [f, p] = (0, n.useState)(!1),
    m = (0, n.useRef)(!1),
    h = (0, n.useRef)(null);
  return (
    (0, n.useEffect)(() => {
      let e = R.map((e) =>
          window.setTimeout(() => {
            (e.use && s(e.use),
              e.recall && a(e.recall),
              e.learn && t((t) => [...t, e.learn]));
          }, e.at),
        ),
        n = () => {
          if (
            m.current ||
            h.current?.contains(document.activeElement) ||
            document.querySelector(`.ui-mg__card:popover-open`)
          ) {
            e.push(window.setTimeout(n, 500));
            return;
          }
          (p(!0),
            e.push(
              window.setTimeout(() => {
                (t(L), a([]), s([]), l(Te), p(!1), d((e) => e + 1));
              }, 400),
            ));
        };
      return (
        e.push(window.setTimeout(n, De)),
        () => e.forEach((e) => window.clearTimeout(e))
      );
    }, [u]),
    (0, r.jsx)(`div`, {
      ref: h,
      className: `mg-demo`,
      "data-fading": f ? `` : void 0,
      onPointerEnter: () => (m.current = !0),
      onPointerLeave: () => (m.current = !1),
      children: (0, r.jsx)(
        D,
        {
          title: `What Assistant knows and can reach`,
          agent: {
            id: `assistant`,
            name: `Assistant`,
            subtitle: `Personal assistant`,
          },
          memories: e,
          tools: c,
          catalog: Ee,
          onAddTool: (e) => l((t) => [...t, e]),
          onAddFiles: (e) =>
            t((t) => [
              ...t,
              ...e.map((e, t) => ({
                id: `file-${Date.now()}-${t}`,
                tag: `File`,
                text: e.name.replace(/\.[^.]+$/, ``).replace(/[-_]+/g, ` `),
                artifact: { name: e.name },
                source: `You added it just now`,
                learned: Date.now(),
                uses: 0,
              })),
            ]),
          recalling: i,
          using: o,
          now: P,
          onForget: (e) => t((t) => t.filter((t) => t.id !== e.id)),
        },
        u,
      ),
    })
  );
}
export { Oe as default };

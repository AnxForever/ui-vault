#!/usr/bin/env node
// Sync the structured documentation shipped in affectUI's public docs chunks.
//
//   node sync-docs.mjs --check    report drift, do not write components/
//   node sync-docs.mjs --apply    add/refresh docs.md and update manifest.json

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("./", import.meta.url));
const ORIGIN = "https://www.affectui.com";
const COMP = path.join(ROOT, "components");
const REG = path.join(ROOT, "registry");
const ASSETS = path.join(ROOT, "assets");
const STATE = path.join(ROOT, ".state.json");
const MANIFEST = path.join(ROOT, "manifest.json");
const UA = { "User-Agent": "Mozilla/5.0 (compatible; affectui-mirror/1.0)" };

const cell = (value) =>
  String(value ?? "")
    .replace(/\|/g, "\\|")
    .replace(/\r?\n/g, "<br>");
const code = (value) => `\`${String(value ?? "").replace(/`/g, "\\`")}\``;

async function get(url) {
  const response = await fetch(url, { headers: UA });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

function readBundle() {
  const match = (text) => text.match(/\/assets\/(index-[A-Za-z0-9_-]+\.js)/);
  return match;
}

function parseDocEntries(src) {
  const hits = [...src.matchAll(/slug:`([a-z0-9-]+)`/g)];
  const entries = new Map();
  for (let i = 0; i < hits.length; i++) {
    const slug = hits[i][1];
    if (entries.has(slug)) continue;
    const start = hits[i].index;
    const end = i + 1 < hits.length ? hits[i + 1].index : start + 6000;
    const seg = src.slice(start, end);
    const docs = seg.match(
      /loadDocs:\(\)=>\w+\(\(\)=>import\(`\.\/(docs-[A-Za-z0-9_.-]+\.js)`\)/,
    )?.[1];
    const cleanDocs = seg.match(
      /clean:\{[\s\S]{0,1800}?loadDocs:\(\)=>\w+\(\(\)=>import\(`\.\/(docs\.clean-[A-Za-z0-9_.-]+\.js)`\)/,
    )?.[1];
    entries.set(slug, {
      slug,
      name: seg.match(/name:`([^`]+)`/)?.[1] || slug,
      description: seg.match(/description:`([^`]*)`/)?.[1] || "",
      category: seg.match(/category:`([^`]*)`/)?.[1] || "",
      pro: /pro:!0/.test(seg),
      docs: docs || null,
      cleanDocs: cleanDocs || null,
    });
  }
  return entries;
}

function parseSitemap(xml) {
  return new Map(
    [
      ...xml.matchAll(
        /<loc>https:\/\/www\.affectui\.com\/(?:screens|components)\/([a-z0-9-]+)<\/loc>/g,
      ),
    ].map((m) => [m[1], m[0].replace(/<\/?loc>/g, "")]),
  );
}

// The module is data, not application code. Parse only its object literal in an
// empty VM realm; never import the downloaded module or expose host globals.
function parseDocsModule(src) {
  const match = src
    .trim()
    .match(
      /^var\s+e\s*=\s*(\{[\s\S]*\})\s*;?\s*export\s*\{\s*e\s+as\s+docs\s*\}\s*;?\s*;?$/,
    );
  if (!match) throw new Error("unexpected docs module shape");
  const data = vm.runInNewContext(`(${match[1]})`, Object.create(null), {
    timeout: 1000,
  });
  if (!data || typeof data !== "object" || Array.isArray(data))
    throw new Error("docs payload is not an object");
  for (const value of Object.values(data)) {
    if (typeof value === "function")
      throw new Error("docs payload contains a function");
  }
  return JSON.parse(JSON.stringify(data));
}

async function downloadDocs(name) {
  const dst = path.join(ASSETS, name);
  if (fs.existsSync(dst) && fs.statSync(dst).size > 0)
    return fs.readFileSync(dst, "utf8");
  const src = await get(`${ORIGIN}/assets/${name}`);
  fs.mkdirSync(ASSETS, { recursive: true });
  fs.writeFileSync(dst, src, "utf8");
  return src;
}

function renderDocs(entry, data, page, previous) {
  const pro = entry.pro || /\(Pro\)/.test(previous?.split("\n")[0] || "");
  const section = entry.category
    ? `Screens · ${entry.category}`
    : previous?.match(/^- Section: (.+)$/m)?.[1];
  const lines = [
    `# ${entry.name} (${pro ? "Pro" : "Free"})`,
    "",
    entry.description || previous?.split("\n")[2] || "",
    "",
    `- Page: ${page || `${ORIGIN}/components/${entry.slug}`}`,
  ];
  if (section) lines.push(`- Section: ${section}`);
  lines.push(
    `- Install: \`npx shadcn@latest add ${ORIGIN}/r/${entry.slug}.json\`${pro ? " (needs the Pro access key)" : ""}`,
    `- Import: \`@/components/ui/${entry.slug}\``,
  );

  const listSection = (title, key) => {
    const values = data[key];
    if (!Array.isArray(values) || !values.length) return;
    lines.push("", `### ${title}`, "");
    for (const value of values) lines.push(`- ${value}`);
  };

  listSection("When to use", "whenToUse");
  listSection("When not to use", "whenNotToUse");

  if (data.usage) lines.push("", "### Usage", "", "```tsx", data.usage, "```");

  if (Array.isArray(data.examples) && data.examples.length) {
    for (const example of data.examples) {
      lines.push(
        "",
        `### Example${example.title ? `: ${example.title}` : ""}`,
        "",
        "```tsx",
        example.code || "",
        "```",
      );
    }
  }

  if (Array.isArray(data.props) && data.props.length) {
    lines.push(
      "",
      "### Props",
      "",
      "| Name | Type | Default | Description |",
      "| --- | --- | --- | --- |",
    );
    for (const prop of data.props) {
      lines.push(
        `| ${cell(prop.name)} | ${cell(prop.type ? code(prop.type) : "")} | ${cell(prop.default ? code(prop.default) : "")} | ${cell(prop.description)} |`,
      );
    }
  }

  if (Array.isArray(data.keyboard) && data.keyboard.length) {
    lines.push("", "### Keyboard", "", "| Keys | Action |", "| --- | --- |");
    for (const item of data.keyboard)
      lines.push(
        `| ${cell((item.keys || []).join(" / "))} | ${cell(item.description)} |`,
      );
  }

  listSection("Accessibility", "accessibility");
  listSection("Motion", "motion");
  listSection("Performance", "performance");
  listSection("Responsive", "responsive");
  listSection("AI notes", "aiNotes");

  if (Array.isArray(data.requirements) && data.requirements.length) {
    lines.push("", "### Requirements", "");
    for (const value of data.requirements) lines.push(`- ${value}`);
  }

  if (Array.isArray(data.related) && data.related.length) {
    lines.push(
      "",
      "### Related",
      "",
      data.related.map((slug) => `\`${slug}\``).join(" · "),
    );
  }

  lines.push("", "---", "");
  return lines.join("\n");
}

function rebuildManifest() {
  const rows = fs
    .readdirSync(COMP, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
    .map((slug) => {
      const dir = path.join(COMP, slug);
      const files = fs.readdirSync(dir).sort();
      let cssBlocks = 0;
      const cssPath = path.join(dir, `${slug}.css`);
      if (fs.existsSync(cssPath))
        cssBlocks = (
          fs.readFileSync(cssPath, "utf8").match(/\.ui-[a-z0-9]+\s*\{/g) || []
        ).length;
      let pro = 0;
      try {
        pro = JSON.parse(
          fs.readFileSync(path.join(REG, `${slug}.json`), "utf8"),
        ).meta?.pro
          ? 1
          : 0;
      } catch {}
      return { slug, pro, cssBlocks, files };
    });
  fs.writeFileSync(MANIFEST, JSON.stringify(rows, null, 1), "utf8");
  return rows.length;
}

export async function syncDocs({
  checkOnly = false,
  src: providedSrc,
  state: providedState,
} = {}) {
  const state = providedState || JSON.parse(fs.readFileSync(STATE, "utf8"));
  const html = await get(`${ORIGIN}/components`);
  const bundle = readBundle(html)(html)?.[1];
  if (!bundle) throw new Error("entry bundle not found");
  const src = providedSrc || (await get(`${ORIGIN}/assets/${bundle}`));
  const entries = parseDocEntries(src);
  const pages = parseSitemap(await get(`${ORIGIN}/sitemap.xml`));
  const dirs = fs
    .readdirSync(COMP, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  const report = {
    at: new Date().toISOString(),
    bundle,
    checked: 0,
    added: [],
    updated: [],
    unchanged: 0,
    failed: [],
    missingDirs: [],
  };
  const nextDocs = { ...(state.docs || {}) };
  const writes = [];

  for (const slug of dirs) {
    let entry = entries.get(slug);
    let docsName = entry?.docs || entry?.cleanDocs;
    // Clean variants are fields on the base component, not separate bundle
    // entries. Reuse the base documentation with variant-specific identifiers.
    if (!docsName && slug.endsWith("-clean")) {
      const base = entries.get(slug.slice(0, -6));
      if (base?.docs) {
        entry = {
          ...base,
          slug,
          name: `${base.name} (Clean)`,
          docs: base.docs,
          cleanDocs: base.cleanDocs,
        };
        docsName = base.docs;
      }
    }
    if (!docsName) continue;
    report.checked++;
    try {
      const moduleSrc = await downloadDocs(docsName);
      const data = parseDocsModule(moduleSrc);
      const docPath = path.join(COMP, slug, "docs.md");
      const previous = fs.existsSync(docPath)
        ? fs.readFileSync(docPath, "utf8")
        : "";
      const rendered = renderDocs(
        entry,
        data,
        pages.get(slug) || pages.get(slug.replace(/-clean$/, "")),
        previous,
      );
      if (previous === rendered) {
        report.unchanged++;
      } else {
        (previous ? report.updated : report.added).push(slug);
        if (!checkOnly) writes.push([docPath, rendered]);
      }
      nextDocs[slug] = entry.docs;
    } catch (error) {
      report.failed.push({ slug, chunk: entry.docs, error: error.message });
    }
  }

  report.missingDirs = [...entries.keys()]
    .filter((slug) => !fs.existsSync(path.join(COMP, slug)))
    .sort();
  report.wrote = !checkOnly && writes.length > 0;

  if (!checkOnly) {
    for (const [file, content] of writes)
      fs.writeFileSync(file, content, "utf8");
    state.docs = nextDocs;
    state.bundle = bundle;
    state.checkedAt = report.at;
    fs.writeFileSync(STATE, JSON.stringify(state, null, 1), "utf8");
    if (writes.length) report.manifestItems = rebuildManifest();
  }

  return report;
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  const apply = process.argv.includes("--apply");
  const report = await syncDocs({ checkOnly: !apply });
  console.log(JSON.stringify(report, null, 2));
  if (report.failed.length) process.exitCode = 1;
}

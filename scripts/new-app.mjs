#!/usr/bin/env node
// Scaffolds a new app from content/apps/_template.
// Usage: npm run new:app -- <slug> ["App Name"]

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const APPS_DIR = path.join(ROOT, "content", "apps");
const TEMPLATE_DIR = path.join(APPS_DIR, "_template");
const ICONS_DIR = path.join(ROOT, "src", "assets", "icons");

const PALETTE = [
  "#3E54D3", "#0F8A7A", "#D9480F", "#7C3AED", "#0B7285",
  "#B4236B", "#2F7D32", "#C2255C", "#1C7ED6", "#5F3DC4",
];

const [slugArg, ...nameParts] = process.argv.slice(2);
const slug = (slugArg || "").trim().toLowerCase();

if (!slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
  console.error(`
Usage: npm run new:app -- <slug> ["App Name"]

  <slug>       lowercase letters, digits and hyphens (becomes the URL: /apps/<slug>/)
  "App Name"   display name shown on the site (optional, derived from slug if omitted)

Example: npm run new:app -- numberflow "NumberFlow"
`);
  process.exit(1);
}

const exists = async (p) => {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
};

const targetDir = path.join(APPS_DIR, slug);
if (await exists(targetDir)) {
  console.error(`\n✖ content/apps/${slug}/ already exists.\n`);
  process.exit(1);
}
if (!(await exists(TEMPLATE_DIR))) {
  console.error("\n✖ Starter template missing: content/apps/_template/\n");
  process.exit(1);
}

const appName =
  nameParts.join(" ").trim() ||
  slug.replace(/[-_]+/g, " ").replace(/\b\p{L}/gu, (c) => c.toLocaleUpperCase("en-US"));

// Order = one after the highest existing order.
let order = 1;
for (const entry of await fs.readdir(APPS_DIR, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name.startsWith("_") || entry.name.startsWith(".")) continue;
  try {
    const meta = JSON.parse(await fs.readFile(path.join(APPS_DIR, entry.name, "app.json"), "utf8"));
    order = Math.max(order, (meta.order ?? 0) + 1);
  } catch {
    /* ignore folders without a valid app.json */
  }
}

// Deterministic accent colour from the slug.
let hash = 0;
for (const ch of slug) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
const accent = PALETTE[hash % PALETTE.length];

const now = new Date();
const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

const vars = { appName, slug, accent, order: String(order), date };
const applyVars = (text) => text.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in vars ? vars[k] : m));

// 1) Copy and fill template files.
await fs.mkdir(targetDir, { recursive: true });
for (const file of await fs.readdir(TEMPLATE_DIR)) {
  const raw = await fs.readFile(path.join(TEMPLATE_DIR, file), "utf8");
  await fs.writeFile(path.join(targetDir, file), applyVars(raw), "utf8");
}

// 2) Starter icon (replace it with real artwork whenever you have it).
const iconName = `${slug}.svg`;
const iconPath = path.join(ICONS_DIR, iconName);
let iconCreated = false;
if (!(await exists(iconPath))) {
  const letter = (appName.match(/[\p{L}\p{N}]/u)?.[0] || "A").toLocaleUpperCase("en-US");
  const darken = (hex, amount) =>
    `#${[1, 3, 5]
      .map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - amount)).toString(16).padStart(2, "0"))
      .join("")}`;
  const accentDark = darken(accent, 0.42);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="${appName}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${accent}"/>
      <stop offset="1" stop-color="${accentDark}"/>
    </linearGradient>
  </defs>
  <rect x="16" y="16" width="480" height="480" rx="112" fill="url(#bg)"/>
  <rect x="18.5" y="18.5" width="475" height="475" rx="109.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="3"/>
  <text x="256" y="268" text-anchor="middle" dominant-baseline="central" font-family="ui-rounded, 'SF Pro Rounded', 'Arial Rounded MT Bold', 'Helvetica Neue', Arial, sans-serif" font-weight="800" font-size="236" fill="#FFFFFF">${letter}</text>
</svg>
`;
  await fs.writeFile(iconPath, svg, "utf8");
  iconCreated = true;
}

console.log(`
✔ Created content/apps/${slug}/
    app.json, en.json, tr.json,
    privacy.en.md, privacy.tr.md, terms.en.md, terms.tr.md
${iconCreated ? `✔ Created starter icon src/assets/icons/${iconName}\n` : ""}
Next steps:
  1. Edit en.json and tr.json (tagline, summary, highlights, chips).
  2. Rewrite privacy.*.md and terms.*.md so they match what ${appName} actually does.
  3. Replace the starter icon with real artwork (keep the same file name, or update "icon" in app.json).
  4. Run: npm run dev
`);

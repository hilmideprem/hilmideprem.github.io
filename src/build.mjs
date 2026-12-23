#!/usr/bin/env node
// Static site generator for the apps' legal pages.
//   content/site.json          → site-wide settings (name, email, languages…)
//   content/apps/<slug>/       → one folder per app (see README)
//   src/assets/                → copied verbatim to dist/assets/
// Output: dist/ (deploy this folder to any static host).

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { UI } from "./i18n.mjs";
import { renderMarkdown, readingMinutes } from "./markdown.mjs";
import { hrefBetween, route } from "./paths.mjs";
import {
  DOCS,
  renderApp,
  renderHome,
  renderLegal,
  renderNotFound,
} from "./templates.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CONTENT_DIR = path.join(ROOT, "content");
const APPS_DIR = path.join(CONTENT_DIR, "apps");
const ASSETS_DIR = path.join(__dirname, "assets");
const DIST_DIR = path.join(ROOT, "dist");

const exists = async (p) => {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
};

const readJson = async (p) => JSON.parse(await fs.readFile(p, "utf8"));

function loc(value, lang, fallback) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value[fallback] ?? Object.values(value)[0] ?? "";
}

async function loadSite() {
  const site = await readJson(path.join(CONTENT_DIR, "site.json"));
  const languages = site.languages ?? ["en"];
  const def = site.defaultLanguage ?? languages[0];

  if (!languages.includes(def)) {
    throw new Error(`site.json: defaultLanguage "${def}" must be one of languages`);
  }
  for (const lang of languages) {
    if (!UI[lang]) {
      throw new Error(`No interface strings for "${lang}" in src/i18n.mjs`);
    }
  }
  if (!site.contactEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.contactEmail)) {
    throw new Error("site.json: contactEmail is missing or invalid");
  }
  if (!site.name || !site.developerName) {
    throw new Error("site.json: name and developerName are required");
  }
  site.languages = languages;
  site.defaultLanguage = def;
  return site;
}

async function loadApps(site) {
  const def = site.defaultLanguage;
  const dirents = await fs.readdir(APPS_DIR, { withFileTypes: true });
  const apps = [];

  for (const d of dirents) {
    if (!d.isDirectory() || d.name.startsWith("_") || d.name.startsWith(".")) continue;
    const dir = path.join(APPS_DIR, d.name);
    const metaPath = path.join(dir, "app.json");
    if (!(await exists(metaPath))) {
      console.warn(`• Skipping ${d.name}: no app.json`);
      continue;
    }
    const meta = await readJson(metaPath);
    if (meta.published === false) continue;

    const slug = meta.slug || d.name;
    if (slug !== d.name) {
      throw new Error(`${d.name}/app.json: slug "${slug}" must match its folder name`);
    }
    meta.slug = slug;
    meta.status = meta.status || "coming-soon";
    meta.platforms = meta.platforms || [];
    meta.accent = meta.accent || "#3E54D3";
    meta.updated = meta.updated || {};
    if (!meta.icon) throw new Error(`${slug}/app.json: icon is required`);
    const iconPath = path.join(ASSETS_DIR, "icons", meta.icon);
    if (!(await exists(iconPath))) {
      throw new Error(`${slug}/app.json: icon not found at src/assets/icons/${meta.icon}`);
    }

    // Localized marketing / overview copy, with fallback to the default language.
    meta.content = {};
    for (const lang of site.languages) {
      const langFile = path.join(dir, `${lang}.json`);
      if (await exists(langFile)) {
        meta.content[lang] = await readJson(langFile);
      } else {
        const fallbackFile = path.join(dir, `${def}.json`);
        if (!(await exists(fallbackFile))) {
          throw new Error(`${slug}: missing ${lang}.json (and no ${def}.json fallback)`);
        }
        console.warn(`• ${slug}: ${lang}.json missing, falling back to ${def}.json`);
        meta.content[lang] = await readJson(fallbackFile);
      }
    }

    // Legal documents: every language must have privacy + terms as Markdown.
    meta.sources = {};
    meta.docMeta = {};
    for (const lang of site.languages) {
      meta.sources[lang] = {};
      meta.docMeta[lang] = {};
      for (const doc of DOCS) {
        const mdPath = path.join(dir, `${doc}.${lang}.md`);
        if (!(await exists(mdPath))) {
          throw new Error(`${slug}: missing required document ${doc}.${lang}.md`);
        }
        if (!meta.updated[doc]) {
          throw new Error(`${slug}/app.json: updated.${doc} date is required (YYYY-MM-DD)`);
        }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.updated[doc])) {
          throw new Error(`${slug}/app.json: updated.${doc} must be YYYY-MM-DD`);
        }
        const raw = await fs.readFile(mdPath, "utf8");
        meta.sources[lang][doc] = raw;
        meta.docMeta[lang][doc] = { minutes: readingMinutes(raw) };
      }
    }

    apps.push(meta);
  }

  apps.sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.name.localeCompare(b.name));
  return apps;
}

function applyVars(markdown, vars, sourceName) {
  return markdown.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    if (!(key in vars)) {
      throw new Error(`${sourceName}: unknown placeholder ${match}`);
    }
    return vars[key];
  });
}

const pages = new Map();
function emit(outFile, html) {
  pages.set(outFile, html);
}

async function build() {
  const started = Date.now();
  const site = await loadSite();
  const def = site.defaultLanguage;
  const apps = await loadApps(site);

  // Fresh output directory.
  await fs.rm(DIST_DIR, { recursive: true, force: true });
  await fs.mkdir(DIST_DIR, { recursive: true });

  // 1) Static assets.
  await fs.cp(ASSETS_DIR, path.join(DIST_DIR, "assets"), { recursive: true });

  // 2) Pages, per language.
  for (const lang of site.languages) {
    emit(route.home(lang, def), renderHome({ lang, site, apps, outFile: route.home(lang, def) }));

    for (const app of apps) {
      const appOut = route.app(lang, def, app.slug);
      emit(appOut, renderApp({ lang, site, apps, app, outFile: appOut }));

      for (const doc of DOCS) {
        const legalOut = route.legal(lang, def, app.slug, doc);
        const vars = {
          email: site.contactEmail,
          developer: loc(site.developerName, lang, def),
          jurisdiction: loc(site.jurisdiction, lang, def),
          appName: app.name,
          siteName: loc(site.name, lang, def),
          siteUrl: (site.siteUrl || "").replace(/\/+$/, ""),
          lang,
          privacy: hrefBetween(legalOut, route.legal(lang, def, app.slug, "privacy")),
          terms: hrefBetween(legalOut, route.legal(lang, def, app.slug, "terms")),
          app: hrefBetween(legalOut, route.app(lang, def, app.slug)),
          home: hrefBetween(legalOut, route.home(lang, def)),
        };
        const sourceName = `content/apps/${app.slug}/${doc}.${lang}.md`;
        const markdown = applyVars(app.sources[lang][doc], vars, sourceName);
        const { html, toc } = renderMarkdown(markdown);
        const minutes = readingMinutes(markdown);
        app.docMeta[lang][doc].minutes = minutes;

        emit(
          legalOut,
          renderLegal({
            lang,
            site,
            apps,
            app,
            doc,
            bodyHtml: html,
            toc,
            minutes,
            outFile: legalOut,
          }),
        );
      }
    }
  }

  // 3) 404 page (default language, served by hosts for missing paths).
  emit("404.html", renderNotFound({ lang: def, site, apps, outFile: "404.html" }));

  // 4) Write all pages.
  for (const [outFile, html] of pages) {
    const target = path.join(DIST_DIR, outFile);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, html, "utf8");
  }

  // 5) robots.txt, sitemap.xml (only when siteUrl is configured), app-ads.txt, .nojekyll.
  const appAdsSrc = path.join(ROOT, "app-ads.txt");
  if (await exists(appAdsSrc)) {
    await fs.copyFile(appAdsSrc, path.join(DIST_DIR, "app-ads.txt"));
  }

  const base = (site.siteUrl || "").replace(/\/+$/, "");
  const robots = ["User-agent: *", "Allow: /"];
  if (base) robots.push("", `Sitemap: ${base}/sitemap.xml`);
  await fs.writeFile(path.join(DIST_DIR, "robots.txt"), `${robots.join("\n")}\n`, "utf8");

  if (base) {
    const urls = [];
    const lastmod = (app) =>
      Object.values(app.updated).filter(Boolean).sort().at(-1) ?? "";
    const latest = apps.map(lastmod).filter(Boolean).sort().at(-1) ?? "";

    const push = (outFile, mod) => {
      const rel = outFile.replace(/index\.html$/, "");
      urls.push({ loc: rel ? `${base}/${rel}` : `${base}/`, mod });
    };
    for (const lang of site.languages) {
      push(route.home(lang, def), latest);
      for (const app of apps) {
        push(route.app(lang, def, app.slug), lastmod(app));
        for (const doc of DOCS) push(route.legal(lang, def, app.slug, doc), app.updated[doc]);
      }
    }
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url><loc>${u.loc}</loc>${u.mod ? `<lastmod>${u.mod}</lastmod>` : ""}</url>`)
  .join("\n")}
</urlset>
`;
    await fs.writeFile(path.join(DIST_DIR, "sitemap.xml"), xml, "utf8");
  }

  await fs.writeFile(path.join(DIST_DIR, ".nojekyll"), "", "utf8");

  // 6) Summary.
  const ms = Date.now() - started;
  console.log(`\nBuilt ${pages.size} pages for ${apps.length} app(s) in ${ms} ms → dist/\n`);
  for (const outFile of [...pages.keys()].sort()) {
    console.log(`  /${outFile.replace(/index\.html$/, "")}`);
  }
  if (!base) {
    console.log(
      "\nℹ  siteUrl is empty in content/site.json — canonical URLs, hreflang links and sitemap.xml are skipped.",
    );
  }
  if (site.contactEmail.endsWith("@example.com")) {
    console.log("ℹ  contactEmail is still the placeholder support@example.com — replace it before publishing.");
  }
  console.log("");
}

build().catch((err) => {
  console.error(`\n✖ Build failed: ${err.message}\n`);
  process.exit(1);
});

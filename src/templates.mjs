import { UI } from "./i18n.mjs";
import { icon } from "./icons.mjs";
import { escapeHtml as esc } from "./markdown.mjs";
import { fileHref, hrefBetween, route } from "./paths.mjs";

const SITE_YEAR = new Date().getFullYear();

export const DOCS = ["privacy", "terms"];

export function formatDate(iso, locale) {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return String(iso);
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

function loc(value, lang, fallback) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value[fallback] ?? Object.values(value)[0] ?? "";
}

function docTitle(ui, doc) {
  return doc === "privacy" ? ui.privacyTitle : ui.termsTitle;
}

function docIcon(doc) {
  return doc === "privacy" ? "shield" : "scale";
}

function absUrl(base, relPath) {
  return relPath ? `${base}/${relPath}` : `${base}/`;
}

const BRAND_MARK = `<svg class="brand-mark" width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
  <rect x="1" y="1" width="30" height="30" rx="9" fill="var(--logo-bg)"/>
  <rect x="7" y="7" width="8" height="8" rx="2.4" fill="#FFFFFF"/>
  <rect x="17" y="7" width="8" height="8" rx="2.4" fill="#FFB74A"/>
  <rect x="7" y="17" width="8" height="8" rx="2.4" fill="#6C7CFF"/>
  <rect x="17" y="17" width="8" height="8" rx="2.4" fill="#FFFFFF" fill-opacity=".72"/>
</svg>`;

const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){}})();`;

// ---------------------------------------------------------------------------
// Shared chrome
// ---------------------------------------------------------------------------

// Relative hrefs work for every regular page. The 404 page is special: hosts
// serve it at arbitrary URL depths, so it can opt into root-based hrefs.
function makeHref(outFile, absoluteBase) {
  if (absoluteBase != null) {
    return (target) => `${absoluteBase}${target.replace(/index\.html$/, "")}`;
  }
  return (target) => hrefBetween(outFile, target);
}

function makeAssetHref(outFile, absoluteBase) {
  if (absoluteBase != null) {
    return (assetPath) => `${absoluteBase}assets/${assetPath}`;
  }
  return (assetPath) => fileHref(outFile, assetPath);
}

function languageLinks({ lang, site, outFile, targetFor, absoluteBase }) {
  return site.languages.map((code) => {
    const target = targetFor(code);
    let href;
    if (absoluteBase != null) {
      href = `${absoluteBase}${target.replace(/index\.html$/, "")}`;
    } else if (code === lang && target === outFile) {
      href = "#";
    } else {
      href = hrefBetween(outFile, target);
    }
    return {
      code,
      current: code === lang,
      href,
      label: code.toUpperCase(),
    };
  });
}

function header({ lang, site, ui, outFile, langLinks, absoluteBase = null }) {
  const def = site.defaultLanguage;
  const href = makeHref(outFile, absoluteBase);
  const homeHref = href(route.home(lang, def));
  const email = esc(site.contactEmail);

  const langItems = langLinks
    .map((l) => {
      if (l.current) {
        return `<span class="lang-switch__item is-active" aria-current="true" lang="${l.code}">${l.label}</span>`;
      }
      return `<a class="lang-switch__item" href="${l.href}" hreflang="${l.code}" lang="${l.code}" aria-label="${esc(UI[l.code]?.switchToAllLabel || l.label)}">${l.label}</a>`;
    })
    .join("");

  return `<header class="site-header">
  <div class="site-header__inner">
    <a class="brand" href="${homeHref}" aria-label="${esc(loc(site.name, lang, def))} — ${esc(ui.home)}">
      ${BRAND_MARK}
      <span class="brand__name">${esc(loc(site.name, lang, def))}</span>
    </a>
    <nav class="nav" aria-label="${esc(ui.navLabel)}">
      <a href="${homeHref}#apps">${esc(ui.navApps)}</a>
      <a href="mailto:${email}">${esc(ui.navContact)}</a>
    </nav>
    <div class="header-actions">
      <div class="lang-switch" role="group" aria-label="${esc(ui.languageLabel)}">${langItems}</div>
      <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="${esc(ui.themeToggle)}" title="${esc(ui.themeToggle)}">
        ${icon("moon", 18, "icon--moon")}
        ${icon("sun", 18, "icon--sun")}
      </button>
    </div>
  </div>
</header>`;
}

function footer({ lang, site, ui, outFile, apps, absoluteBase = null }) {
  const def = site.defaultLanguage;
  const href = makeHref(outFile, absoluteBase);
  const homeHref = href(route.home(lang, def));
  const email = esc(site.contactEmail);

  const appItems = apps
    .map((app) => {
      const appHref = href(route.app(lang, def, app.slug));
      const privacyHref = href(route.legal(lang, def, app.slug, "privacy"));
      const termsHref = href(route.legal(lang, def, app.slug, "terms"));
      return `<li class="footer-app">
        <a class="footer-app__name" href="${appHref}">${esc(app.name)}</a>
        <span class="footer-app__links">
          <a href="${privacyHref}">${esc(ui.privacyShort)}</a>
          <span aria-hidden="true">·</span>
          <a href="${termsHref}">${esc(ui.termsShort)}</a>
        </span>
      </li>`;
    })
    .join("\n        ");

  return `<footer class="site-footer">
  <div class="container site-footer__top">
    <div class="site-footer__brand">
      <a class="brand" href="${homeHref}">
        ${BRAND_MARK}
        <span class="brand__name">${esc(loc(site.name, lang, def))}</span>
      </a>
      <p class="site-footer__blurb">${esc(ui.footerBlurb)}</p>
      <a class="footer-mail" href="mailto:${email}">${icon("mail", 16)}<span>${email}</span></a>
    </div>
    <div class="site-footer__col">
      <h2>${esc(ui.footerAppsTitle)}</h2>
      <ul class="footer-apps">
        ${appItems}
      </ul>
    </div>
    <div class="site-footer__col">
      <h2>${esc(ui.footerContactTitle)}</h2>
      <ul class="footer-links">
        <li><a href="mailto:${email}">${email}</a></li>
      </ul>
    </div>
  </div>
  <div class="container site-footer__bottom">
    <p>${esc(ui.footerRights(SITE_YEAR, loc(site.developerName, lang, def)))}</p>
  </div>
</footer>`;
}

function layout({
  lang,
  site,
  ui,
  outFile,
  title,
  description,
  body,
  langLinks,
  canonicalPath,
  alternatePaths,
  bodyClass = "",
  noindex = false,
  apps,
  absoluteBase = null,
}) {
  const def = site.defaultLanguage;
  const assetHref = makeAssetHref(outFile, absoluteBase);
  const cssHref = assetHref("styles.css");
  const jsHref = assetHref("app.js");
  const faviconHref = assetHref("favicon.svg");
  const base = (site.siteUrl || "").replace(/\/+$/, "");

  const meta = [];
  meta.push(`<meta name="description" content="${esc(description)}">`);
  meta.push(`<meta name="author" content="${esc(loc(site.developerName, lang, def))}">`);
  meta.push(`<meta name="theme-color" content="#F6F4EF" media="(prefers-color-scheme: light)">`);
  meta.push(`<meta name="theme-color" content="#0C0E13" media="(prefers-color-scheme: dark)">`);
  if (noindex) meta.push(`<meta name="robots" content="noindex,follow">`);

  if (base) {
    const canonical = absUrl(base, canonicalPath);
    meta.push(`<link rel="canonical" href="${canonical}">`);
    for (const [code, rel] of Object.entries(alternatePaths)) {
      meta.push(`<link rel="alternate" hreflang="${code}" href="${absUrl(base, rel)}">`);
    }
    meta.push(`<link rel="alternate" hreflang="x-default" href="${absUrl(base, alternatePaths[def] ?? "")}">`);
    meta.push(`<meta property="og:type" content="website">`);
    meta.push(`<meta property="og:site_name" content="${esc(loc(site.name, lang, def))}">`);
    meta.push(`<meta property="og:title" content="${esc(title)}">`);
    meta.push(`<meta property="og:description" content="${esc(description)}">`);
    meta.push(`<meta property="og:url" content="${canonical}">`);
    meta.push(`<meta property="og:locale" content="${lang === "tr" ? "tr_TR" : "en_US"}">`);
  }

  return `<!doctype html>
<html lang="${ui.htmlLang}" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${meta.join("\n")}
<link rel="icon" href="${faviconHref}" type="image/svg+xml">
<link rel="stylesheet" href="${cssHref}">
<script>${THEME_SCRIPT}</script>
</head>
<body class="${esc(bodyClass)}">
<a class="skip-link" href="#main">${esc(ui.skip)}</a>
${header({ lang, site, ui, outFile, langLinks, absoluteBase })}
${body}
${footer({ lang, site, ui, outFile, apps, absoluteBase })}
<script src="${jsHref}" defer></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------------

function appCard({ app, lang, site, ui, outFile }) {
  const def = site.defaultLanguage;
  const c = app.content[lang] ?? app.content[def];
  const href = (target) => hrefBetween(outFile, target);
  const privacyHref = href(route.legal(lang, def, app.slug, "privacy"));
  const termsHref = href(route.legal(lang, def, app.slug, "terms"));
  const appHref = href(route.app(lang, def, app.slug));

  const chips = [
    ...app.platforms.map((p) => `<span class="chip">${esc(p)}</span>`),
    app.status === "available"
      ? app.appStoreUrl
        ? `<span class="chip chip--ok">${esc(ui.onTheAppStore)}</span>`
        : ""
      : `<span class="chip chip--soon">${esc(ui.comingSoon)}</span>`,
  ].join("");

  return `<article class="app-card" style="--app-accent:${esc(app.accent)}">
        <div class="app-card__head">
          <img class="app-icon" src="${fileHref(outFile, `icons/${app.icon}`)}" alt="" width="76" height="76">
          <div class="app-card__id">
            <h3 class="app-card__name">${esc(app.name)}</h3>
            <p class="app-card__tagline">${esc(c.tagline)}</p>
            <div class="chips">${chips}</div>
          </div>
        </div>
        <p class="app-card__summary">${esc(c.summary)}</p>
        <div class="app-card__actions">
          <a class="btn btn--primary" href="${appHref}"><span>${esc(ui.exploreApp(app.name))}</span>${icon("arrowRight", 16)}</a>
        </div>
        <div class="app-card__legal">
          <a href="${privacyHref}">${icon("shield", 14)}<span>${esc(ui.privacyTitle)}</span></a>
          <span class="app-card__dot" aria-hidden="true">·</span>
          <a href="${termsHref}">${icon("scale", 14)}<span>${esc(ui.termsTitle)}</span></a>
        </div>
      </article>`;
}

export function renderHome({ lang, site, apps, outFile }) {
  const ui = UI[lang];
  const def = site.defaultLanguage;
  const email = esc(site.contactEmail);
  const home = route.home(lang, def);

  const cards = apps.map((app) => appCard({ app, lang, site, ui, outFile })).join("\n      ");

  // Hero: features the highlighted app (app.json "featured": true), falling
  // back to the first app and finally to the generic site copy in i18n.
  const featured = apps.find((a) => a.featured) || apps[0] || null;
  const fc = featured ? featured.content[lang] ?? featured.content[def] : null;
  const hero = {
    name: featured ? featured.name : ui.heroEyebrow,
    platform: featured ? (featured.platforms || []).join(" · ") : "",
    icon: featured ? fileHref(outFile, `icons/${featured.icon}`) : "",
    titleHtml: fc?.heroTitle ? esc(fc.heroTitle) : ui.heroTitle,
    lead: fc?.heroLead || fc?.summary || ui.heroLead,
    cta: fc?.heroCta || ui.heroCta,
    href: featured
      ? hrefBetween(outFile, route.app(lang, def, featured.slug))
      : "#apps",
  };

  const body = `<main id="main">
  <section class="hero">
    <div class="container hero__inner">
      <p class="eyebrow eyebrow--pill">
        ${hero.icon ? `<img class="eyebrow__icon" src="${hero.icon}" alt="" width="18" height="18">` : icon("sparkle", 14)}
        <span>${esc(hero.name)}</span>
        ${hero.platform ? `<span class="eyebrow__sep" aria-hidden="true">·</span><span>${esc(hero.platform)}</span>` : ""}
      </p>
      <h1 class="hero__title">${hero.titleHtml}</h1>
      <p class="hero__lead">${esc(hero.lead)}</p>
      <div class="hero__actions">
        <a class="btn btn--primary btn--lg" href="${hero.href}"><span>${esc(hero.cta)}</span>${icon("arrowRight", 17)}</a>
        <a class="btn btn--ghost btn--lg" href="mailto:${email}">${icon("mail", 17)}<span>${esc(ui.heroSecondary)}</span></a>
      </div>
    </div>
  </section>

  <section class="section section--apps" id="apps" aria-labelledby="apps-title">
    <div class="container">
      <div class="section-head">
        <p class="eyebrow">${esc(ui.navApps)}</p>
        <h2 class="section-title" id="apps-title">${esc(ui.appsTitle)}</h2>
        <p class="section-lead">${esc(ui.appsLead)}</p>
      </div>
      <div class="apps-grid">
      ${cards}
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      <div class="contact-band">
        <h2>${esc(ui.contactTitle)}</h2>
        <p>${esc(ui.contactLead)}</p>
        <a class="btn btn--primary" href="mailto:${email}">${icon("mail", 16)}<span>${esc(ui.contactCta)}</span></a>
      </div>
    </div>
  </section>
</main>`;

  const alternatePaths = Object.fromEntries(
    site.languages.map((code) => [
      code,
      route.home(code, def).replace(/index\.html$/, ""),
    ]),
  );

  return layout({
    lang,
    site,
    ui,
    outFile,
    apps,
    title: `${loc(site.name, lang, def)} — ${ui.siteTitle}`,
    description: hero.lead,
    body,
    bodyClass: "page-home",
    langLinks: languageLinks({
      lang,
      site,
      outFile,
      targetFor: (code) => route.home(code, def),
    }),
    canonicalPath: route.home(lang, def).replace(/index\.html$/, ""),
    alternatePaths,
  });
}

// ---------------------------------------------------------------------------
// App overview
// ---------------------------------------------------------------------------

export function renderApp({ lang, site, apps, app, outFile }) {
  const ui = UI[lang];
  const def = site.defaultLanguage;
  const email = esc(site.contactEmail);
  const c = app.content[lang] ?? app.content[def];
  const href = (target) => hrefBetween(outFile, target);

  const homeHref = href(route.home(lang, def));
  const privacyHref = href(route.legal(lang, def, app.slug, "privacy"));
  const termsHref = href(route.legal(lang, def, app.slug, "terms"));

  const chips = (c.chips || app.platforms)
    .map((label) => `<span class="chip">${esc(label)}</span>`)
    .join("");

  const docCard = (doc) => {
    const meta = app.docMeta[lang][doc];
    const title = docTitle(ui, doc);
    const hrefDoc = doc === "privacy" ? privacyHref : termsHref;
    return `<a class="doc-card" href="${hrefDoc}">
        <span class="doc-card__icon">${icon(docIcon(doc), 22)}</span>
        <h3 class="doc-card__title">${esc(title)}</h3>
        <p class="doc-card__text">${esc(c.docs?.[doc] ?? "")}</p>
        <span class="doc-card__foot">
          <span class="doc-card__meta">${icon("clock", 14)}<span>${esc(ui.lastUpdated)}: ${esc(formatDate(app.updated[doc], ui.dateLocale))} · ${esc(ui.minRead(meta.minutes))}</span></span>
          <span class="doc-card__cta"><span>${esc(ui.read)}</span>${icon("arrowRight", 16)}</span>
        </span>
      </a>`;
  };

  const highlights = (c.highlights || [])
    .map(
      (h) => `<li class="highlight">
        <span class="icon-tile">${icon(h.icon, 20)}</span>
        <h3>${esc(h.title)}</h3>
        <p>${esc(h.text)}</p>
      </li>`,
    )
    .join("\n        ");

  const storeButton = app.appStoreUrl
    ? `<a class="btn btn--primary app-hero__store" href="${esc(app.appStoreUrl)}" target="_blank" rel="noopener noreferrer">${icon("arrowUpRight", 16)}<span>${esc(ui.appStoreButton)}</span></a>`
    : "";

  const body = `<main id="main">
  <div class="container">
    <nav class="breadcrumb" aria-label="${esc(ui.breadcrumbLabel)}">
      <a href="${homeHref}">${esc(ui.home)}</a>
      ${icon("chevronRight", 14)}
      <span aria-current="page">${esc(app.name)}</span>
    </nav>

    <header class="app-hero" style="--app-accent:${esc(app.accent)}">
      <img class="app-icon app-icon--xl" src="${fileHref(outFile, `icons/${app.icon}`)}" alt="" width="112" height="112">
      <div class="app-hero__text">
        <h1 class="app-hero__name">${esc(app.name)}</h1>
        <p class="app-hero__tagline">${esc(c.tagline)}</p>
        <div class="chips">${chips}</div>
        ${storeButton}
      </div>
    </header>
    <p class="app-hero__summary">${esc(c.summary)}</p>
  </div>

  <section class="section section--docs" aria-labelledby="docs-title">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title" id="docs-title">${esc(ui.docsTitle)}</h2>
        <p class="section-lead">${esc(ui.docsLead)}</p>
      </div>
      <div class="docs-grid" style="--app-accent:${esc(app.accent)}">
        ${docCard("privacy")}
        ${docCard("terms")}
      </div>
    </div>
  </section>

  <section class="section section--tight" aria-labelledby="glance-title">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title" id="glance-title">${esc(ui.highlightsTitle)}</h2>
      </div>
      <ul class="highlights-grid">
        ${highlights}
      </ul>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      <div class="contact-band contact-band--compact">
        <h2>${esc(ui.supportTitle(app.name))}</h2>
        <p>${esc(ui.supportLead)}</p>
        <a class="btn btn--primary" href="mailto:${email}">${icon("mail", 16)}<span>${esc(ui.supportCta)}</span></a>
      </div>
    </div>
  </section>
</main>`;

  const alternatePaths = Object.fromEntries(
    site.languages.map((code) => [
      code,
      route.app(code, def, app.slug).replace(/index\.html$/, ""),
    ]),
  );

  return layout({
    lang,
    site,
    ui,
    outFile,
    apps,
    title: `${app.name} — ${loc(site.name, lang, def)}`,
    description: c.summary,
    body,
    bodyClass: "page-app",
    langLinks: languageLinks({
      lang,
      site,
      outFile,
      targetFor: (code) => route.app(code, def, app.slug),
    }),
    canonicalPath: route.app(lang, def, app.slug).replace(/index\.html$/, ""),
    alternatePaths,
  });
}

// ---------------------------------------------------------------------------
// Legal document
// ---------------------------------------------------------------------------

export function renderLegal({
  lang,
  site,
  apps,
  app,
  doc,
  bodyHtml,
  toc,
  minutes,
  outFile,
}) {
  const ui = UI[lang];
  const def = site.defaultLanguage;
  const c = app.content[lang] ?? app.content[def];
  const href = (target) => hrefBetween(outFile, target);

  const homeHref = href(route.home(lang, def));
  const appHref = href(route.app(lang, def, app.slug));
  const other = doc === "privacy" ? "terms" : "privacy";
  const otherHref = href(route.legal(lang, def, app.slug, other));
  const iso = app.updated[doc];
  const dateText = formatDate(iso, ui.dateLocale);
  const title = docTitle(ui, doc);
  const otherTitle = docTitle(ui, other);
  const email = esc(site.contactEmail);

  const tocItems = toc
    .map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`)
    .join("\n          ");

  const body = `<main id="main" class="legal-wrap">
  <div class="container">
    <nav class="breadcrumb" aria-label="${esc(ui.breadcrumbLabel)}">
      <a href="${homeHref}">${esc(ui.home)}</a>
      ${icon("chevronRight", 14)}
      <a href="${appHref}">${esc(app.name)}</a>
      ${icon("chevronRight", 14)}
      <span aria-current="page">${esc(title)}</span>
    </nav>
  </div>

  <div class="container legal-grid">
    <aside class="legal-side">
      <a class="back-link" href="${appHref}">${icon("arrowLeft", 15)}<span>${esc(ui.backToApp(app.name))}</span></a>
      <nav class="toc toc--desktop" aria-label="${esc(ui.tocTitle)}">
        <p class="toc__title">${esc(ui.tocTitle)}</p>
        <ol>
          ${tocItems}
        </ol>
      </nav>
    </aside>

    <div class="legal-main">
      <details class="toc-mobile">
        <summary><span class="toc-mobile__label">${icon("list", 16)}<span>${esc(ui.tocTitle)}</span></span>${icon("chevronDown", 16, "toc-mobile__chev")}</summary>
        <ol>
          ${tocItems}
        </ol>
      </details>

      <header class="legal-head" style="--app-accent:${esc(app.accent)}">
        <a class="app-pill" href="${appHref}">
          <img src="${fileHref(outFile, `icons/${app.icon}`)}" alt="" width="24" height="24">
          <span>${esc(app.name)}</span>
        </a>
        <h1 class="legal-title">${esc(app.name)} ${esc(title)}</h1>
        <div class="legal-meta">
          <span class="legal-meta__item">${icon("clock", 15)}<span>${esc(ui.lastUpdated)}: <time datetime="${esc(iso)}">${esc(dateText)}</time></span></span>
          <span class="legal-meta__item">${icon("file", 15)}<span>${esc(ui.minRead(minutes))}</span></span>
          <span class="legal-meta__item">${icon("device", 15)}<span>${esc(ui.appliesTo(app.name))}</span></span>
        </div>
      </header>

      <article class="prose">
${bodyHtml}
      </article>

      <footer class="legal-foot">
        <a class="related-card" href="${otherHref}">
          <span class="related-card__icon">${icon(docIcon(other), 20)}</span>
          <span class="related-card__body">
            <span class="related-card__kicker">${esc(ui.relatedTitle)}</span>
            <span class="related-card__title"><span>${esc(otherTitle)}</span>${icon("arrowRight", 16)}</span>
          </span>
        </a>
        <p class="legal-foot__contact">${esc(ui.footQuestions)} <a href="mailto:${email}">${email}</a></p>
      </footer>
    </div>
  </div>
</main>`;

  const alternatePaths = Object.fromEntries(
    site.languages.map((code) => [
      code,
      route.legal(code, def, app.slug, doc).replace(/index\.html$/, ""),
    ]),
  );

  return layout({
    lang,
    site,
    ui,
    outFile,
    apps,
    title: `${app.name} ${title} — ${loc(site.name, lang, def)}`,
    description: c.docs?.[doc] ?? `${app.name} ${title}`,
    body,
    bodyClass: "page-legal",
    langLinks: languageLinks({
      lang,
      site,
      outFile,
      targetFor: (code) => route.legal(code, def, app.slug, doc),
    }),
    canonicalPath: route.legal(lang, def, app.slug, doc).replace(/index\.html$/, ""),
    alternatePaths,
  });
}

// ---------------------------------------------------------------------------
// 404
// ---------------------------------------------------------------------------

export function renderNotFound({ lang, site, apps, outFile }) {
  const ui = UI[lang];
  const def = site.defaultLanguage;

  // 404.html is served at whatever URL was missing, so its links and assets
  // are root-based. When siteUrl is set, its path prefix is respected
  // (for example "/my-repo/" on GitHub Pages project sites).
  const base = (site.siteUrl || "").replace(/\/+$/, "");
  let absoluteBase = "/";
  if (base) {
    try {
      absoluteBase = new URL(`${base}/`).pathname;
    } catch {
      absoluteBase = "/";
    }
  }
  if (!absoluteBase.endsWith("/")) absoluteBase += "/";
  const homeHref = absoluteBase;

  const body = `<main id="main" class="notfound">
  <div class="container notfound__inner">
    <p class="notfound__code">404</p>
    <h1 class="notfound__title">${esc(ui.notFoundTitle)}</h1>
    <p class="notfound__lead">${esc(ui.notFoundLead)}</p>
    <a class="btn btn--primary" href="${homeHref}">${icon("arrowLeft", 16)}<span>${esc(ui.backHome)}</span></a>
  </div>
</main>`;

  return layout({
    lang,
    site,
    ui,
    outFile,
    apps,
    title: `${ui.notFoundTitle} — ${loc(site.name, lang, def)}`,
    description: ui.notFoundLead,
    body,
    bodyClass: "page-404",
    noindex: true,
    absoluteBase,
    langLinks: languageLinks({
      lang,
      site,
      outFile,
      absoluteBase,
      targetFor: (code) => route.home(code, def),
    }),
    canonicalPath: "",
    alternatePaths: {},
  });
}

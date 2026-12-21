import path from "node:path";

/** "" for the default language, "<lang>/" for the others. */
export function langPrefix(lang, defaultLang) {
  return lang === defaultLang ? "" : `${lang}/`;
}

/** Output file (relative to dist/) for each page type. */
export const route = {
  home: (lang, defaultLang) => `${langPrefix(lang, defaultLang)}index.html`,
  app: (lang, defaultLang, slug) =>
    `${langPrefix(lang, defaultLang)}apps/${slug}/index.html`,
  legal: (lang, defaultLang, slug, doc) =>
    `${langPrefix(lang, defaultLang)}apps/${slug}/${doc}/index.html`,
};

const posix = path.posix;

/**
 * Relative href from one generated page to another page's directory URL.
 * Works on any static host (and under a sub-path such as GitHub Pages project
 * sites) because nothing is root-absolute.
 */
export function hrefBetween(fromFile, toFile) {
  const fromDir = posix.dirname(fromFile);
  const toDir = posix.dirname(toFile);
  let rel = posix.relative(fromDir, toDir);
  if (rel === "" || rel === ".") return "./";
  if (!rel.endsWith("/")) rel += "/";
  return rel;
}

/** Relative href from a generated page to a file inside dist/assets/. */
export function fileHref(fromFile, assetName) {
  const fromDir = posix.dirname(fromFile);
  return posix.relative(fromDir, `assets/${assetName}`);
}

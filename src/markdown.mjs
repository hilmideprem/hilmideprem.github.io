// Small, dependency-free Markdown subset used for legal documents.
// Supports: ## / ### / #### headings, paragraphs, unordered and ordered
// lists, blockquotes (rendered as callouts), horizontal rules, and inline
// **bold**, *italic*, `code`, and [links](url). Raw HTML is always escaped.

const TR_MAP = {
  ç: "c", Ç: "c", ğ: "g", Ğ: "g", ı: "i", İ: "i",
  ö: "o", Ö: "o", ş: "s", Ş: "s", ü: "u", Ü: "u",
};

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[ch]);
}

function safeUrl(raw) {
  const url = raw.trim();
  if (/^(https?:\/\/|mailto:|tel:|#)/i.test(url)) return url;
  if (/^(\.{0,2}\/)/.test(url)) return url;
  return "#";
}

export function stripInline(text) {
  return text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}

export function renderInline(text) {
  // 1) Escape everything first, so no raw HTML can slip through.
  let out = escapeHtml(text);
  // 2) Links: [label](url) — URLs were escaped, undo &amp; inside href only.
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, url) => {
    const href = escapeHtml(safeUrl(url.replace(/&amp;/g, "&")));
    const external = /^https?:\/\//i.test(href);
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${href}"${attrs}>${label}</a>`;
  });
  // 3) Strong before emphasis.
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // 4) Emphasis (single asterisk, not touching other asterisks).
  out = out.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
  // 5) Inline code.
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  return out;
}

export function slugify(text, counts = new Map()) {
  let base = stripInline(text)
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (ch) => TR_MAP[ch])
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!base) base = "section";
  const seen = counts.get(base) || 0;
  counts.set(base, seen + 1);
  return seen === 0 ? base : `${base}-${seen + 1}`;
}

export function renderMarkdown(markdown) {
  const lines = String(markdown).replace(/\r\n?/g, "\n").split("\n");
  const html = [];
  const toc = [];
  const counts = new Map();
  let i = 0;

  const isBlank = (l) => /^\s*$/.test(l);
  const isHeading = (l) => /^#{2,4}\s+/.test(l);
  const isRule = (l) => /^\s*(-{3,}|\*{3,})\s*$/.test(l);
  const isQuote = (l) => /^>\s?/.test(l);
  const isUl = (l) => /^\s*[-*]\s+/.test(l);
  const isOl = (l) => /^\s*\d+\.\s+/.test(l);
  const startsBlock = (l) =>
    isHeading(l) || isRule(l) || isQuote(l) || isUl(l) || isOl(l);

  while (i < lines.length) {
    const line = lines[i];

    if (isBlank(line)) {
      i += 1;
      continue;
    }

    const heading = /^(#{2,4})\s+(.*)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = slugify(text, counts);
      html.push(`<h${level} id="${id}">${renderInline(text)}</h${level}>`);
      if (level === 2) toc.push({ id, text: stripInline(text) });
      i += 1;
      continue;
    }

    if (isRule(line)) {
      html.push("<hr>");
      i += 1;
      continue;
    }

    if (isQuote(line)) {
      const buf = [];
      while (i < lines.length && isQuote(lines[i])) {
        buf.push(lines[i].replace(/^>\s?/, "").trim());
        i += 1;
      }
      html.push(`<blockquote class="callout"><p>${renderInline(buf.join(" "))}</p></blockquote>`);
      continue;
    }

    if (isUl(line)) {
      const items = [];
      while (i < lines.length && isUl(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
        i += 1;
      }
      html.push(`<ul>\n${items.map((t) => `  <li>${renderInline(t)}</li>`).join("\n")}\n</ul>`);
      continue;
    }

    if (isOl(line)) {
      const items = [];
      while (i < lines.length && isOl(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
        i += 1;
      }
      html.push(`<ol>\n${items.map((t) => `  <li>${renderInline(t)}</li>`).join("\n")}\n</ol>`);
      continue;
    }

    // Paragraph: gather lines until a blank line or another block starts.
    const buf = [line.trim()];
    i += 1;
    while (i < lines.length && !isBlank(lines[i]) && !startsBlock(lines[i])) {
      buf.push(lines[i].trim());
      i += 1;
    }
    html.push(`<p>${renderInline(buf.join(" "))}</p>`);
  }

  return { html: html.join("\n"), toc };
}

export function readingMinutes(markdown) {
  const plain = String(markdown)
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/[#>*`_\[\]()-]/g, " ");
  const words = plain.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

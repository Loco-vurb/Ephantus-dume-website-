(function (root, factory) {
  const core = factory();
  if (typeof module === "object" && module.exports) module.exports = core;
  if (root) root.PublisherCore = core;
})(typeof globalThis === "undefined" ? this : globalThis, function () {
  "use strict";

  const SITE_URL = "https://loco-vurb.github.io/Ephantus-dume-website-/";

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function parseArticles(source) {
    const match = source.match(/^\s*(?:\/\*[\s\S]*?\*\/\s*)?const\s+articles\s*=\s*(\[[\s\S]*\])\s*;?\s*$/);
    if (!match) throw new Error("Could not safely read articles.js. Keep its standard JSON array format.");
    const articles = JSON.parse(match[1]);
    if (!Array.isArray(articles) || articles.some((article) =>
      !article || typeof article !== "object" || typeof article.id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.id) ||
      (article.coverImage && !/^images\/[a-z0-9]+(?:-[a-z0-9]+)*\.webp$/.test(article.coverImage))
    )) {
      throw new Error("articles.js must contain articles with safe IDs and repository-managed WebP cover paths.");
    }
    if (new Set(articles.map((article) => article.id)).size !== articles.length) throw new Error("articles.js contains duplicate article IDs.");
    return articles;
  }

  function serializeArticles(articles) {
    return `/* Managed from the Ephantus Dume Publisher Dashboard. */\nconst articles = ${JSON.stringify(articles, null, 2)};\n`;
  }

  function renderArticlePage(article, siteUrl = SITE_URL) {
    const title = `${article.title} | Ephantus Dume`;
    const canonical = new URL(`articles/${encodeURIComponent(article.id)}.html`, siteUrl).href;
    const description = article.excerpt || article.subtitle || article.title;
    const image = article.coverImage ? new URL(article.coverImage, siteUrl).href : "";
    const paragraphs = (article.content || []).filter((paragraph, index) =>
      !(index === 0 && paragraph.trim().toLocaleLowerCase() === article.title.trim().toLocaleLowerCase())
    );
    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: article.title,
      description,
      articleBody: paragraphs.join("\n\n"),
      articleSection: article.category,
      datePublished: article.date,
      dateModified: article.date,
      inLanguage: "en",
      author: { "@type": "Person", name: "Ephantus Dume" },
      publisher: { "@type": "Organization", name: "Ephantus Dume" },
      mainEntityOfPage: { "@type": "WebPage", "@id": canonical }
    };
    if (image) schema.image = image;
    const safeSchema = JSON.stringify(schema).replace(/</g, "\\u003c");
    const cover = article.coverImage
      ? `<img class="article-cover" src="../${escapeHtml(article.coverImage)}" alt="${escapeHtml(article.title)}" loading="eager">`
      : "";

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${escapeHtml(description)}">
<link rel="canonical" href="${escapeHtml(canonical)}">
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
<meta property="og:type" content="article">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="${escapeHtml(canonical)}">
<meta property="og:site_name" content="Ephantus Dume">
${image ? `<meta property="og:image" content="${escapeHtml(image)}">` : ""}
<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}">
<meta name="twitter:title" content="${escapeHtml(title)}">
<meta name="twitter:description" content="${escapeHtml(description)}">
${image ? `<meta name="twitter:image" content="${escapeHtml(image)}">` : ""}
<script type="application/ld+json">${safeSchema}</script>
<title>${escapeHtml(title)}</title>
<link rel="stylesheet" href="../styles.css">
</head>
<body>
<header><div class="wrap"><a class="brand" href="../index.html">Ephantus Dume</a></div></header>
<main class="wrap"><a class="back" href="../index.html#articles">← Back to all articles</a>
<article><div class="label">${escapeHtml(article.category)}</div><h1>${escapeHtml(article.title)}</h1>
${article.subtitle ? `<p class="article-subtitle">${escapeHtml(article.subtitle)}</p>` : ""}
<div class="meta"><time datetime="${escapeHtml(article.date)}">${escapeHtml(article.date)}</time> · Ephantus Dume</div>
${cover}<div class="content">${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n  ")}</div>
</article></main><footer><div class="wrap">© 2026 Ephantus Dume</div></footer>
</body></html>
`;
  }

  function buildSitemap(articles, siteUrl = SITE_URL) {
    const urls = [
      siteUrl,
      ...articles.map((article) => new URL(`articles/${encodeURIComponent(article.id)}.html`, siteUrl).href)
    ];
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`).join("\n")}\n</urlset>\n`;
  }

  function createArticleId(title, date) {
    const slug = title.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!slug) throw new Error("Add letters or numbers to the article title.");
    return `${slug}-${date}`;
  }

  return { SITE_URL, escapeHtml, parseArticles, serializeArticles, renderArticlePage, buildSitemap, createArticleId };
});

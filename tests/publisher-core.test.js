const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../scripts/publisher-core.js");

test("parses and serializes the repository article data without evaluating code", () => {
  const articles = [{ id: "one", title: "A title", content: ["A paragraph"] }];
  assert.deepEqual(core.parseArticles(core.serializeArticles(articles)), articles);
  assert.throws(() => core.parseArticles("const articles = []; process.exit(1);"), /safely read/);
  assert.throws(() => core.parseArticles(core.serializeArticles([{ id: "../unsafe", title: "Unsafe" }])), /safe IDs/);
});

test("generates escaped article pages with canonical, social, and structured metadata", () => {
  const page = core.renderArticlePage({
    id: "a-story-2026-01-01",
    title: 'A <title> "test"',
    subtitle: "A concise subheading",
    category: "Opinion & Analysis",
    date: "2026-01-01",
    excerpt: "A short introduction.",
    coverImage: "images/a-story.webp",
    content: ["A paragraph with <unsafe> text."]
  });
  assert.match(page, /<title>A &lt;title&gt; &quot;test&quot; \| Ephantus Dume<\/title>/);
  assert.match(page, /rel="canonical" href="https:\/\/loco-vurb\.github\.io\/Ephantus-dume-website-\/articles\/a-story-2026-01-01\.html"/);
  assert.match(page, /property="og:image" content="https:\/\/loco-vurb\.github\.io\/Ephantus-dume-website-\/images\/a-story\.webp"/);
  assert.match(page, /"@type":"BlogPosting"/);
  assert.match(page, /A paragraph with &lt;unsafe&gt; text\./);
  assert.match(page, /A concise subheading/);
});

test("omits duplicate title paragraphs and includes only published article URLs in the sitemap", () => {
  const articles = [
    { id: "story", title: "Story", date: "2026-01-01", category: "Life", content: ["Story", "Body"] }
  ];
  const page = core.renderArticlePage(articles[0]);
  assert.equal((page.match(/<p>Story<\/p>/g) || []).length, 0);
  assert.match(page, /<p>Body<\/p>/);
  const sitemap = core.buildSitemap(articles);
  assert.equal((sitemap.match(/<url>/g) || []).length, 2);
  assert.match(sitemap, /articles\/story\.html/);
});

test("creates stable URL-safe IDs for new titles", () => {
  assert.equal(core.createArticleId("Café & community", "2026-12-26"), "cafe-community-2026-12-26");
});

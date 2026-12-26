import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const core = require("./publisher-core.js");
const root = new URL("../", import.meta.url);
const check = process.argv.includes("--check");
const source = await readFile(new URL("articles.js", root), "utf8");
const articles = core.parseArticles(source);
const outputs = new Map([
  ["sitemap.xml", core.buildSitemap(articles)],
  ...articles.map((article) => [`articles/${article.id}.html`, core.renderArticlePage(article)])
]);

let stale = false;
for (const [path, expected] of outputs) {
  const file = new URL(path, root);
  let current = "";
  try {
    current = await readFile(file, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  if (current !== expected) {
    if (check) {
      console.error(`Generated file is missing or stale: ${path}`);
      stale = true;
    } else {
      await writeFile(file, expected);
      console.log(`Generated ${path}`);
    }
  }
}

if (check && stale) process.exitCode = 1;

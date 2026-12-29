import test from "node:test";
import assert from "node:assert/strict";
import { collectHtmlIssues, cspHashFor, extractJsonLd, fileExists, readRoot, SITE_ORIGIN } from "../scripts/lib/site.mjs";

test("homepage exposes crawlable SEO metadata and structured data", () => {
  const html = readRoot("index.html");
  assert.equal(collectHtmlIssues(html).length, 0, collectHtmlIssues(html).join("\n"));
  assert.match(html, new RegExp(`rel="canonical" href="${SITE_ORIGIN}/"`));
  const jsonLd = JSON.parse(extractJsonLd(html));
  const types = jsonLd["@graph"].map((node) => node["@type"]);
  assert.deepEqual(types, ["WebSite", "Organization", "VideoGame", "FAQPage"]);
});

test("robots and sitemap are published for the production origin", () => {
  const robots = readRoot("robots.txt");
  const sitemap = readRoot("sitemap.xml");
  assert.match(robots, /Sitemap: https:\/\/talentscout-website-alpha\.vercel\.app\/sitemap\.xml/);
  assert.match(sitemap, /<loc>https:\/\/talentscout-website-alpha\.vercel\.app\/<\/loc>/);
  assert.equal(fileExists("404.html"), true);
  assert.equal(fileExists("site.webmanifest"), true);
  assert.match(readRoot("404.html"), /href="\/styles\.css"/);
});

test("CSP allows the inline JSON-LD block by hash", () => {
  const hash = cspHashFor(extractJsonLd(readRoot("index.html")));
  assert.equal(readRoot("vercel.json").includes(`'sha256-${hash}'`), true);
});

test("interactive widgets keep keyboard and naming hooks", () => {
  const html = readRoot("index.html");
  assert.match(html, /role="tablist"/);
  assert.match(html, /aria-controls="dossier-stage"/);
  assert.match(html, /aria-modal="true"/);
  assert.match(html, /aria-valuetext="Age 27"/);
  const js = readRoot("app.js");
  assert.match(js, /ArrowRight/);
  assert.match(js, /setPageInert/);
  assert.match(js, /Escape/);
});

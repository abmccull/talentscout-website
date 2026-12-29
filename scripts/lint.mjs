import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { ROOT, collectHtmlIssues, cspHashFor, extractJsonLd, readRoot } from "./lib/site.mjs";

const issues = [];

function checkJs(relPath) {
  const result = spawnSync(process.execPath, ["--check", resolve(ROOT, relPath)], { encoding: "utf8" });
  if (result.status !== 0) {
    issues.push(`${relPath}: ${result.stderr.trim() || "syntax error"}`);
  }
}

checkJs("app.js");
checkJs("api/waitlist.js");
for (const file of readdirSync(resolve(ROOT, "scripts"))) {
  if (file.endsWith(".mjs")) checkJs(`scripts/${file}`);
}
checkJs("scripts/lib/site.mjs");
for (const file of readdirSync(resolve(ROOT, "tests"))) {
  if (file.endsWith(".mjs")) checkJs(`tests/${file}`);
}

const css = readRoot("styles.css");
const open = (css.match(/{/g) || []).length;
const close = (css.match(/}/g) || []).length;
if (open !== close) issues.push(`styles.css: unbalanced braces (${open} vs ${close})`);
if (!css.includes("prefers-reduced-motion")) issues.push("styles.css: missing reduced-motion rules");
if (!css.includes(":focus-visible")) issues.push("styles.css: missing :focus-visible");
if (!css.includes("scroll-padding-top")) issues.push("styles.css: missing scroll-padding-top");

const html = readRoot("index.html");
issues.push(...collectHtmlIssues(html));
issues.push(...collectHtmlIssues(readRoot("404.html"), { file: "404.html" }));

const jsonLd = extractJsonLd(html);
if (!jsonLd) {
  issues.push("index.html: JSON-LD block missing");
} else {
  try {
    const parsed = JSON.parse(jsonLd);
    if (!parsed["@graph"]) issues.push("JSON-LD: expected @graph");
  } catch (err) {
    issues.push(`JSON-LD: invalid JSON (${err instanceof Error ? err.message : "parse error"})`);
  }
  const hash = cspHashFor(jsonLd);
  const vercel = readRoot("vercel.json");
  if (!vercel.includes(`'sha256-${hash}'`)) {
    issues.push(`vercel.json CSP missing JSON-LD hash sha256-${hash}`);
  }
}

const robots = readRoot("robots.txt");
if (!robots.includes("Sitemap:")) issues.push("robots.txt: missing Sitemap directive");
if (!robots.includes("Disallow: /api/")) issues.push("robots.txt: API should stay disallowed");

if (issues.length) {
  console.error("Lint failed:");
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log("Lint passed");

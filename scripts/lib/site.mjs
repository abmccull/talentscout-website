import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

export const ROOT = resolve(new URL("../..", import.meta.url).pathname);
export const SITE_ORIGIN = "https://talentscout-website-alpha.vercel.app";

export function readRoot(relPath) {
  return readFileSync(resolve(ROOT, relPath), "utf8");
}

export function fileExists(relPath) {
  return existsSync(resolve(ROOT, relPath));
}

export function extractJsonLd(html) {
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!match) return null;
  return match[1];
}

export function cspHashFor(scriptBody) {
  return createHash("sha256").update(scriptBody, "utf8").digest("base64");
}

export function collectHtmlIssues(html, { file = "index.html" } = {}) {
  const issues = [];
  const required = [
    ['lang="en"', "html lang"],
    ["<title>", "title"],
    ['name="description"', "meta description"],
    ['rel="canonical"', "canonical"],
    ['property="og:title"', "og:title"],
    ['property="og:url"', "og:url"],
    ['property="og:image"', "og:image"],
    ['property="og:image:alt"', "og:image:alt"],
    ['name="twitter:card"', "twitter card"],
    ['name="twitter:image:alt"', "twitter image alt"],
    ['application/ld+json', "JSON-LD"],
    ['id="main-content"', "main landmark"],
    ['class="skip-link"', "skip link"],
  ];

  if (file === "index.html") {
    for (const [needle, label] of required) {
      if (!html.includes(needle)) issues.push(`${file}: missing ${label}`);
    }
    const h1Count = (html.match(/<h1[\s>]/g) || []).length;
    if (h1Count !== 1) issues.push(`${file}: expected 1 h1, found ${h1Count}`);
    if (!html.includes(`${SITE_ORIGIN}/`)) issues.push(`${file}: canonical/OG origin missing`);
    if (html.includes('content="/assets/og-card')) {
      issues.push(`${file}: OG image must be an absolute URL`);
    }
  }

  const imgs = [...html.matchAll(/<img\b([^>]*)>/g)];
  for (const [, attrs] of imgs) {
    if (!/\balt=/.test(attrs)) issues.push(`${file}: image missing alt`);
    if (!/\bwidth=/.test(attrs) || !/\bheight=/.test(attrs)) {
      issues.push(`${file}: image missing width/height`);
    }
  }

  if (file === "404.html" && !html.includes('href="/styles.css"')) {
    issues.push(`${file}: stylesheet must be root-relative so nested missing URLs stay styled`);
  }

  const emailInputs = [...html.matchAll(/<input\b[^>]*type="email"[^>]*>/g)];
  for (const [tag] of emailInputs) {
    const id = tag.match(/\bid="([^"]+)"/)?.[1];
    if (!id) {
      issues.push(`${file}: email input missing id`);
      continue;
    }
    if (!html.includes(`for="${id}"`)) issues.push(`${file}: email #${id} missing label`);
  }

  return issues;
}

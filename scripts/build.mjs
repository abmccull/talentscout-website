import { mkdirSync, cpSync, writeFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { ROOT, fileExists, readRoot } from "./lib/site.mjs";

const required = [
  "index.html",
  "404.html",
  "styles.css",
  "app.js",
  "robots.txt",
  "sitemap.xml",
  "site.webmanifest",
  "vercel.json",
  "api/waitlist.js",
  "assets/hero-touchline.webp",
  "assets/hero-touchline-800.webp",
  "assets/hero-touchline-1200.webp",
  "assets/og-card.jpg",
  "assets/og-card.png",
  "assets/favicon.svg",
  "assets/favicon-32.png",
  "assets/apple-touch-icon.png",
  "assets/fonts/newsreader.woff2",
  "assets/fonts/plus-jakarta-sans.woff2",
];

const missing = required.filter((file) => !fileExists(file));
if (missing.length) {
  console.error("Build failed; missing files:");
  for (const file of missing) console.error(`- ${file}`);
  process.exit(1);
}

const dist = resolve(ROOT, "dist");
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const file of [
  "index.html",
  "404.html",
  "styles.css",
  "app.js",
  "robots.txt",
  "sitemap.xml",
  "site.webmanifest",
  "vercel.json",
]) {
  cpSync(resolve(ROOT, file), resolve(dist, file));
}
cpSync(resolve(ROOT, "assets"), resolve(dist, "assets"), { recursive: true });
cpSync(resolve(ROOT, "api"), resolve(dist, "api"), { recursive: true });

writeFileSync(
  resolve(dist, "build-meta.json"),
  JSON.stringify(
    {
      builtAt: new Date().toISOString(),
      title: readRoot("index.html").match(/<title>([^<]+)<\/title>/)?.[1] || "",
    },
    null,
    2,
  ),
);

console.log("Build passed: static dist/ ready");

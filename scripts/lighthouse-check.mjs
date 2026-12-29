import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, mkdtempSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import { ROOT, collectHtmlIssues, readRoot } from "./lib/site.mjs";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

function startServer() {
  const server = createServer((req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    let rel = decodeURIComponent(url.pathname);
    if (rel === "/") rel = "/index.html";
    const filePath = resolve(ROOT, `.${rel}`);
    if (!filePath.startsWith(ROOT) || !existsSync(filePath) || !statSync(filePath).isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[extname(filePath)] || "application/octet-stream" });
    res.end(readFileSync(filePath));
  });
  return new Promise((resolveServer) => {
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      resolveServer({ server, port: address.port });
    });
  });
}

function budgetChecks() {
  const issues = [];
  const html = readRoot("index.html");
  issues.push(...collectHtmlIssues(html));

  const hero = statSync(join(ROOT, "assets/hero-touchline.webp")).size;
  const heroMobile = statSync(join(ROOT, "assets/hero-touchline-800.webp")).size;
  const og = statSync(join(ROOT, "assets/og-card.jpg")).size;
  const css = statSync(join(ROOT, "styles.css")).size;
  const js = statSync(join(ROOT, "app.js")).size;

  if (hero > 140_000) issues.push(`hero image too large: ${hero} bytes`);
  if (heroMobile > 50_000) issues.push(`mobile hero too large: ${heroMobile} bytes`);
  if (og > 180_000) issues.push(`OG JPEG too large: ${og} bytes`);
  if (css > 80_000) issues.push(`CSS too large: ${css} bytes`);
  if (js > 90_000) issues.push(`JS too large: ${js} bytes`);
  if (!html.includes('fetchpriority="high"')) issues.push("LCP image missing fetchpriority=high");
  if (!html.includes('rel="preload"') || !html.includes("hero-touchline")) {
    issues.push("missing hero/font preloads");
  }
  if (!html.includes('loading="lazy"')) issues.push("below-fold images should lazy-load");
  return issues;
}

function runLighthouse(url) {
  const chromePath = ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", process.env.CHROME_PATH]
    .filter(Boolean)
    .find((candidate) => existsSync(candidate));
  const outDir = mkdtempSync(join(tmpdir(), "ts-lh-"));
  const outFile = join(outDir, "report.json");
  const args = [
    url,
    "--quiet",
    "--chrome-flags=--headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage",
    "--only-categories=performance,accessibility,best-practices,seo",
    "--preset=desktop",
    "--throttling-method=provided",
    "--max-wait-for-load=20000",
    "--output=json",
    `--output-path=${outFile}`,
  ];
  if (chromePath) args.push(`--chrome-path=${chromePath}`);

  return new Promise((resolveRun) => {
    const child = spawn("npx", ["--yes", "lighthouse", ...args], {
      stdio: ["ignore", "ignore", "pipe"],
      env: process.env,
    });
    let stderr = "";
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      resolveRun({ error: "Lighthouse timed out after 90s" });
    }, 90_000);
    child.on("exit", (code) => {
      clearTimeout(timer);
      if (code !== 0 || !existsSync(outFile)) {
        resolveRun({ error: stderr || `Lighthouse exited ${code}` });
        return;
      }
      const report = JSON.parse(readFileSync(outFile, "utf8"));
      const scores = Object.fromEntries(
        Object.entries(report.categories).map(([key, value]) => [key, Math.round((value.score || 0) * 100)]),
      );
      resolveRun({ scores });
    });
  });
}

const budgetIssues = budgetChecks();
if (budgetIssues.length) {
  console.error("Lighthouse-style budget checks failed:");
  for (const issue of budgetIssues) console.error(`- ${issue}`);
  process.exit(1);
}

const { server, port } = await startServer();
const url = `http://127.0.0.1:${port}/`;

try {
  const lh = await runLighthouse(url);
  if (lh.error) {
    console.warn(`Lighthouse CLI unavailable or failed; budget checks passed.\n${lh.error}`);
    process.exit(process.env.CI ? 1 : 0);
  }

  const thresholds = {
    performance: 70,
    accessibility: 90,
    "best-practices": 90,
    seo: 90,
  };
  const failures = [];
  for (const [category, min] of Object.entries(thresholds)) {
    const score = lh.scores[category] ?? 0;
    console.log(`${category}: ${score}`);
    if (score < min) failures.push(`${category} ${score} < ${min}`);
  }

  if (failures.length) {
    console.error("Lighthouse thresholds failed:");
    for (const failure of failures) console.error(`- ${failure}`);
    process.exit(1);
  }

  console.log("Lighthouse-style checks passed");
} finally {
  server.close();
}

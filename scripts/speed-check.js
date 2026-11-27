#!/usr/bin/env node
/**
 * speed-check.js
 * Lighthouse (mobile) on the built site, one page of each kind (home, a service page,
 * a town page, a blog post, contact...), median of 3 runs. Scores Performance,
 * Accessibility, Best Practices and SEO, and fails if any is under the minimum.
 *
 *   npm run build && npm run speed
 *   npm run speed -- --min 95       (raise the bar, default 90)
 *   npm run speed -- --all          (every page, slower)
 *   npm run speed -- --runs 1       (quick look)
 *   npm run speed -- --pages /,/contact/   (only these pages)
 *   npm run speed -- --block leadconnectorhq.com,challenges.cloudflare.com
 *     (skip third-party widgets such as a CRM form or chat box, to score the site on its own)
 *
 * Needs Google Chrome installed. Serves dist/ itself (with gzip, like the CDN), so
 * scores are close to what the live site gets. Reports go to client/speed/.
 * Adapted from lighthouse-gate.mjs in NicoSKOOL/99-website (MIT).
 */

import fs from "fs";
import path from "path";
import http from "http";
import net from "net";
import zlib from "zlib";
import { execFile } from "child_process";
import { promisify } from "util";

const CATS = ["performance", "accessibility", "best-practices", "seo"];
const LABEL = { performance: "Speed", accessibility: "Accessibility", "best-practices": "Best practices", seo: "SEO" };
const DIST = path.resolve("dist");
const args = process.argv.slice(2);
const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const MIN = +opt("--min", 90);
const RUNS = +opt("--runs", 3);
const ALL = args.includes("--all");
// --pages /,/contact/  -> test only these paths.
const ONLY = (opt("--pages", "") || "").split(",").filter(Boolean);
// --block a.com,b.com -> Lighthouse blocks requests to these hosts.
const BLOCK = (opt("--block", "") || "").split(",").filter(Boolean).map((h) => `--blocked-url-patterns=*${h}*`);

const TYPES = {
  html: "text/html; charset=utf-8", css: "text/css", js: "text/javascript", json: "application/json",
  xml: "application/xml", txt: "text/plain; charset=utf-8", svg: "image/svg+xml", webp: "image/webp",
  avif: "image/avif", png: "image/png", jpg: "image/jpeg", woff2: "font/woff2", ico: "image/x-icon",
};

function serve(port) {
  const srv = http.createServer((req, res) => {
    const rel = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let file = path.join(DIST, rel);
    if (!file.startsWith(DIST)) file = "";
    else {
      // build.format "file" sites serve /about from about.html (and /blog from blog.html even when a blog/ folder exists).
      const asFile = file.replace(/\/$/, "") + ".html";
      const isDir = fs.existsSync(file) && fs.statSync(file).isDirectory();
      if (isDir && fs.existsSync(path.join(file, "index.html"))) file = path.join(file, "index.html");
      else if ((isDir || !fs.existsSync(file)) && fs.existsSync(asFile)) file = asFile;
    }
    const found = file && fs.existsSync(file);
    const send = found ? file : path.join(DIST, "404.html");
    const type = TYPES[path.extname(send).slice(1)] ?? "application/octet-stream";
    let body = fs.readFileSync(send);
    const headers = { "Content-Type": type };
    if (/\/_astro\//.test(rel)) headers["Cache-Control"] = "public, max-age=31536000, immutable";
    if (/html|css|javascript|json|xml|plain|svg/.test(type) && /gzip/.test(req.headers["accept-encoding"] ?? "")) {
      body = zlib.gzipSync(body);
      headers["Content-Encoding"] = "gzip";
    }
    res.writeHead(found ? 200 : 404, headers).end(body);
  });
  return new Promise((r) => srv.listen(port, "127.0.0.1", () => r(srv)));
}

const freePort = async (start = 4400) => {
  for (let p = start; p < start + 50; p++) {
    const ok = await new Promise((r) => {
      const s = net.createServer().once("error", () => r(false));
      s.listen(p, "127.0.0.1", () => s.close(() => r(true)));
    });
    if (ok) return p;
  }
  throw new Error("no free port");
};

// One page per kind, picked from the built sitemap.
function pickPages() {
  if (ONLY.length) return ONLY;
  const files = fs.readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f));
  const urls = files.flatMap((f) =>
    [...fs.readFileSync(path.join(DIST, f), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname),
  );
  if (ALL) return urls;
  const seen = new Set();
  return urls.filter((u) => {
    const parts = u.split("/").filter(Boolean);
    const kind = parts.length === 0 ? "home" : parts.length === 1 ? (["services", "locations", "service-areas", "blog", "tools"].includes(parts[0]) ? `${parts[0]}-hub` : `page:${parts[0]}`) : parts[0];
    // Keep home, every hub, one child of each section, and contact (it carries the form).
    const key = kind.startsWith("page:") && kind !== "page:contact" ? "simple-page" : kind;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

// A page that is noindex on purpose (privacy, survey...) fails Lighthouse's "is-crawlable" audit by
// design. Score SEO without that one audit for those pages, so they do not count as a failure.
function isNoindexPage(url) {
  let f = path.join(DIST, url, "index.html");
  if (!fs.existsSync(f)) f = path.join(DIST, url.replace(/\/$/, "") + ".html");
  return fs.existsSync(f) && /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(fs.readFileSync(f, "utf8"));
}
function categoryScore(lhr, cat, ignore) {
  const c = lhr.categories[cat];
  if (!ignore.length) return Math.round((c.score ?? 0) * 100);
  const refs = c.auditRefs.filter((r) => r.weight > 0 && !ignore.includes(r.id) && typeof lhr.audits[r.id]?.score === "number");
  const w = refs.reduce((sum, r) => sum + r.weight, 0);
  return w ? Math.round((100 * refs.reduce((sum, r) => sum + r.weight * lhr.audits[r.id].score, 0)) / w) : 100;
}

function topIssues(lhr) {
  const out = [];
  for (const c of CATS) {
    for (const ref of lhr.categories[c].auditRefs) {
      const a = lhr.audits[ref.id];
      if (!a || typeof a.score !== "number" || a.score >= 0.9 || ref.weight === 0) continue;
      if (["notApplicable", "manual", "informative"].includes(a.scoreDisplayMode)) continue;
      out.push({ weight: ref.weight, text: `${LABEL[c]}: ${a.title}${a.displayValue ? ` (${a.displayValue})` : ""}` });
    }
  }
  return out.sort((x, y) => y.weight - x.weight).slice(0, 4).map((x) => x.text);
}

if (!fs.existsSync(path.join(DIST, "index.html"))) {
  console.error("No build found. Run `npm run build` first.");
  process.exit(1);
}

const port = await freePort();
const server = await serve(port);
const outDir = path.resolve("client/speed", new Date().toISOString().slice(0, 10));
fs.mkdirSync(outDir, { recursive: true });
const failures = [];
const rows = [];
try {
  const pages = pickPages();
  console.log(`Lighthouse, mobile, ${RUNS} run(s) per page, ${pages.length} pages. This takes a minute or two.\n`);
  console.log(`${"page".padEnd(42)} ${CATS.map((c) => LABEL[c].slice(0, 13).padStart(14)).join("")}`);
  for (const url of pages) {
    const scores = [];
    const lhrs = [];
    const noindex = isNoindexPage(url);
    for (let i = 1; i <= RUNS; i++) {
      const out = path.join(outDir, `${url === "/" ? "home" : url.replace(/^\/|\/$/g, "").replace(/\//g, "-")}-${i}.json`);
      try {
        // Async on purpose: a blocking call would freeze the server in this same process.
        await promisify(execFile)(
          "npx",
          ["-y", "lighthouse@12", `http://127.0.0.1:${port}${url}`, "--quiet", "--chrome-flags=--headless=new --no-sandbox",
            `--only-categories=${CATS.join(",")}`, ...BLOCK, "--output=json", `--output-path=${out}`],
          { maxBuffer: 64 * 1024 * 1024 },
        );
      } catch (e) {
        const msg = String(e.stderr || e.message);
        if (/chrome|chromium/i.test(msg) && /not|find|launch/i.test(msg)) {
          console.error("\nLighthouse could not start Chrome. Install Google Chrome and try again.");
          process.exit(1);
        }
        throw e;
      }
      const lhr = JSON.parse(fs.readFileSync(out, "utf8"));
      lhrs.push(lhr);
      scores.push(Object.fromEntries(CATS.map((c) => [c, categoryScore(lhr, c, c === "seo" && noindex ? ["is-crawlable"] : [])])));
    }
    const med = Object.fromEntries(CATS.map((c) => [c, median(scores.map((s) => s[c]))]));
    const mid = lhrs[scores.findIndex((s) => s.performance === med.performance)];
    rows.push({ url, median: med, runs: scores, issues: topIssues(mid) });
    console.log(`${url.padEnd(42)} ${CATS.map((c) => String(med[c]).padStart(14)).join("")}`);
    if (/NO_LCP/.test(mid.audits["largest-contentful-paint"]?.errorMessage ?? "")) {
      // Lighthouse found nothing to time as the main content, so the Speed score is not real.
      failures.push(`${url}: Speed could not be measured (no main content painted). Usually the hero photo is on another site and did not load, or the hero is hidden by an animation. Self-host the hero image as WebP, or run this on a computer with internet access.`);
      for (const c of CATS.filter((x) => x !== "performance")) if (med[c] < MIN) failures.push(`${url}: ${LABEL[c]} ${med[c]} (need ${MIN})`);
    } else {
      for (const c of CATS) if (med[c] < MIN) failures.push(`${url}: ${LABEL[c]} ${med[c]} (need ${MIN})`);
    }
  }
} finally {
  server.close();
}

fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify({ min: MIN, runs: RUNS, pages: rows }, null, 2));
const weak = rows.filter((r) => CATS.some((c) => r.median[c] < MIN));
if (weak.length) {
  console.log("\nWhat is holding the low pages back:");
  for (const r of weak) for (const i of r.issues) console.log(`  ${r.url}  ${i}`);
}
for (const f of failures) console.log(`FAIL ${f}`);
console.log(failures.length ? `\n${failures.length} score(s) under ${MIN}. Full reports: ${path.relative(process.cwd(), outDir)}` : `\nAll pages score ${MIN}+ on all four. Reports: ${path.relative(process.cwd(), outDir)}`);
process.exit(failures.length ? 1 : 0);

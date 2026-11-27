#!/usr/bin/env node
/**
 * check-live.js
 * Run after a deploy, against the live address:
 *
 *   npm run check-live -- https://www.acmeroofing.com
 *
 * Checks: every page in the live sitemap answers 200 (no redirects or 404s), every
 * canonical points at the live domain (not yourdomain.com or a preview URL), noindex
 * only on the pages meant to have it, robots.txt does not block the site, the sitemap
 * is linked from robots.txt, HTTP goes to HTTPS, and forms are actually set up.
 * Adapted from check-live.mjs in NicoSKOOL/99-website (MIT).
 */

const base = process.argv[2];
if (!base || !/^https?:\/\//.test(base)) {
  console.error("Usage: npm run check-live -- https://your-live-domain.com");
  process.exit(1);
}
const origin = new URL(base).origin;
const host = new URL(base).host;
const NOINDEX_OK = /^\/(survey|links|thank-you)\/?$/;

const failures = [];
const warnings = [];
const fail = (m) => failures.push(m);
const warn = (m) => warnings.push(m);
const get = (u, opts = {}) => fetch(u, { redirect: "manual", headers: { "User-Agent": "Mozilla/5.0 (site launch check)" }, ...opts });

// robots.txt
const robots = await get(`${origin}/robots.txt`);
const robotsText = robots.status === 200 ? await robots.text() : "";
if (robots.status !== 200) fail(`robots.txt answered HTTP ${robots.status}`);
else {
  if (/^\s*Disallow:\s*\/\s*$/im.test(robotsText)) fail("robots.txt blocks the whole site (Disallow: /)");
  if (!/sitemap:/i.test(robotsText)) warn("robots.txt does not list the sitemap");
  const sm = robotsText.match(/sitemap:\s*(\S+)/i)?.[1];
  if (sm && new URL(sm).host !== host) fail(`robots.txt points at a sitemap on ${new URL(sm).host}, not ${host}. Set "site" in astro.config.mjs and rebuild.`);
}

// Sitemap (index -> child sitemaps)
const urls = [];
const idx = await get(`${origin}/sitemap-index.xml`);
if (idx.status !== 200) fail(`sitemap-index.xml answered HTTP ${idx.status}`);
else {
  const children = [...(await idx.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const c of children) {
    if (new URL(c).host !== host) fail(`sitemap index lists ${c}, which is not on ${host}. Set "site" in astro.config.mjs and rebuild.`);
    const r = await get(new URL(new URL(c).pathname, origin).href);
    if (r.status !== 200) { fail(`${c} answered HTTP ${r.status}`); continue; }
    urls.push(...[...(await r.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  }
}

// Every page
let formsMissing = 0;
let placeholderPages = 0;
const wrongHost = { sitemap: new Set(), canonical: new Set() };
for (const u of urls) {
  const pathName = new URL(u).pathname;
  const live = new URL(pathName, origin).href; // check on the host we deployed to, even if the sitemap names another
  if (new URL(u).host !== host) wrongHost.sitemap.add(new URL(u).host);
  const r = await get(live);
  if (r.status !== 200) {
    fail(`${pathName}: HTTP ${r.status}${r.headers.get("location") ? ` -> ${r.headers.get("location")}` : ""}`);
    continue;
  }
  const html = await r.text();
  const canonTag = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i)?.[0] || "";
  const canon = canonTag.match(/href=["']([^"']+)["']/i)?.[1] || "";
  let canonHost = "";
  try { canonHost = new URL(canon).host; } catch {}
  if (!canon) fail(`${pathName}: no canonical link`);
  else if (canonHost !== host) wrongHost.canonical.add(canonHost || canon);
  const noindex = /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html);
  if (noindex && !NOINDEX_OK.test(pathName)) fail(`${pathName}: noindex on a page that should be in Google`);
  if (/data-form-placeholder/.test(html)) formsMissing++;
  if (/yourdomain\.com|yourbusiness\.com|Your Business Name|\(555\) 555-5555/.test(html)) placeholderPages++;
}
if (wrongHost.sitemap.size) fail(`the sitemap lists pages on ${[...wrongHost.sitemap].join(", ")}, not ${host}. Set "site" in astro.config.mjs to https://${host} and rebuild.`);
if (wrongHost.canonical.size) fail(`canonical links point at ${[...wrongHost.canonical].join(", ")}, not ${host}. Set "site" in astro.config.mjs to https://${host} and rebuild.`);
if (placeholderPages) fail(`${placeholderPages} page(s) still show template placeholder text (name, phone or domain). Run npm run check-placeholders.`);
if (formsMissing) fail(`${formsMissing} page(s) show the "call us" fallback instead of a form. Set up forms in src/config/forms.ts.`);

// HTTP -> HTTPS
if (origin.startsWith("https://")) {
  try {
    const r = await get(origin.replace("https://", "http://") + "/");
    const loc = r.headers.get("location") || "";
    if (![301, 302, 307, 308].includes(r.status) || !loc.startsWith("https://")) warn(`http:// does not redirect to https:// (HTTP ${r.status})`);
  } catch {
    warn("could not reach the http:// version to check the HTTPS redirect");
  }
}

// www vs bare domain: the other one should redirect here
const other = host.startsWith("www.") ? host.slice(4) : `www.${host}`;
try {
  const r = await get(`https://${other}/`);
  const loc = r.headers.get("location") || "";
  if (r.status === 200) warn(`https://${other} shows the site too instead of redirecting to ${host} (duplicate site in Google)`);
  else if ([301, 308].includes(r.status) && !loc.includes(host)) warn(`https://${other} redirects somewhere other than ${host}`);
} catch {
  // the other variant not existing at all is fine
}

console.log(`Live check: ${origin}\n${urls.length} pages in the sitemap\n`);
for (const f of failures) console.log(`FAIL ${f}`);
for (const w of warnings) console.log(`WARN ${w}`);
console.log(failures.length ? `\n${failures.length} failure(s), ${warnings.length} warning(s)` : `\nLive site passes (${warnings.length} warning(s)).`);
process.exit(failures.length ? 1 : 0);

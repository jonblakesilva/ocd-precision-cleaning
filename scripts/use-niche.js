#!/usr/bin/env node
/**
 * use-niche.js
 * Switch the site to a niche starter pack:   npm run niche -- hvac
 * Packs: roofing, hvac, plumbing, landscaping, concrete (folders in niches/).
 *
 * What it does:
 *   1. Saves your current src/config/business.ts and src/content/services/*.md into
 *      niche-backup/<date and time>/ so nothing is lost.
 *   2. Copies the pack's business.ts over src/config/business.ts.
 *   3. Replaces the files in src/content/services/ with the pack's service pages.
 * It never touches locations, blog posts, team, forms or colors. Then edit the placeholder
 * business details (name, phone, city) in src/config/business.ts. Notes: docs/NICHE-PACKS.md
 */
import fs from "fs";
import path from "path";

const name = process.argv[2];
const NICHES = path.resolve("niches");
const available = fs.existsSync(NICHES)
  ? fs.readdirSync(NICHES).filter((f) => fs.existsSync(path.join(NICHES, f, "business.ts")))
  : [];

if (!name || !available.includes(name)) {
  console.error(`Usage: npm run niche -- <name>\nAvailable: ${available.join(", ")}`);
  process.exit(1);
}

const pack = path.join(NICHES, name);
const servicesDir = path.resolve("src/content/services");
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const backup = path.resolve("niche-backup", stamp);
fs.mkdirSync(path.join(backup, "services"), { recursive: true });

fs.copyFileSync(path.resolve("src/config/business.ts"), path.join(backup, "business.ts"));
for (const f of fs.readdirSync(servicesDir)) {
  fs.copyFileSync(path.join(servicesDir, f), path.join(backup, "services", f));
  fs.rmSync(path.join(servicesDir, f));
}

fs.copyFileSync(path.join(pack, "business.ts"), path.resolve("src/config/business.ts"));
for (const f of fs.readdirSync(path.join(pack, "services"))) {
  fs.copyFileSync(path.join(pack, "services", f), path.join(servicesDir, f));
}

console.log(`Now using the ${name} pack. Your previous files are saved in niche-backup/${stamp}/.`);
console.log("Next: open src/config/business.ts and replace the placeholder name, phone, city and links.");
console.log("Then run: npm run dev");

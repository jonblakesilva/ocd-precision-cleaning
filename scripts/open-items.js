#!/usr/bin/env node
/**
 * open-items.js
 * Counts the questions still waiting on the business owner:
 *   "> CONFIRM: ..." lines and "[NEEDS INPUT: ...]" markers.
 *
 *   npm run open-items
 *
 * Looks in client/ (intake notes, not deployed, client/notes/ is skipped because
 * it is raw material), src/config/ and src/content/. Exits non-zero while any are open.
 * Adapted from confirm-count.mjs in NicoSKOOL/99-website (MIT).
 */

import fs from "fs";
import path from "path";

const ROOTS = ["client", "src/config", "src/content"];
const SKIP = new Set([path.join("client", "notes")]);
const EXT = /\.(md|mdx|ts|json|csv|txt)$/;

const walk = (d) =>
  !fs.existsSync(d)
    ? []
    : fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
        const p = path.join(d, e.name);
        if (SKIP.has(p)) return [];
        return e.isDirectory() ? walk(p) : EXT.test(e.name) ? [p] : [];
      });

let confirm = 0;
let needs = 0;
for (const file of ROOTS.flatMap(walk)) {
  fs.readFileSync(file, "utf8")
    .split(/\r?\n/)
    .forEach((line, i) => {
      if (/^\s*>\s*CONFIRM:/.test(line)) {
        confirm++;
        console.log(`CONFIRM  ${file}:${i + 1}  ${line.replace(/^\s*>\s*CONFIRM:\s*/, "")}`);
      }
      for (const m of line.matchAll(/\[NEEDS INPUT:([^\]]*)\]/g)) {
        needs++;
        console.log(`NEEDS    ${file}:${i + 1}  ${m[1].trim()}`);
      }
    });
}

const total = confirm + needs;
console.log(total ? `\n${total} open item(s): ${confirm} to confirm, ${needs} needing input` : "No open items.");
process.exit(total ? 1 : 0);

#!/usr/bin/env node
/**
 * generate-images.js
 * AI images for empty image slots, through OpenRouter or fal.ai. Saves PNG masters;
 * convert them to WebP afterwards with `npm run images -- client/images/masters`.
 *
 * Keys (in your shell or a git-ignored .env file). Set either one:
 *   OPENROUTER_API_KEY  openrouter.ai > Keys
 *   FAL_KEY             fal.ai > Dashboard > Keys
 * If both are set, OpenRouter is used unless you pass --provider fal.
 *
 * One image:
 *   npm run gen-images -- "<prompt>" client/images/masters/home-hero.png [--ratio 16:9] [--model flux]
 * A batch (one slot per line, "slot-name|ratio|scene"):
 *   npm run gen-images -- --batch client/images/slots.txt --style "<style block>"
 *
 * Models (short names work on both services):
 *   nano-banana-pro  Google Gemini 3 Pro Image, best quality (default)
 *   nano-banana-2    Google Gemini 3.1 Flash Image, faster and cheaper
 *   flux             FLUX.2 [pro], cheap, good for big batches
 * Any full model id also works, for example --model openai/gpt-image-2 (OpenRouter)
 * or --model fal-ai/flux-2-pro (fal).
 * Ratios: 16:9, 3:2, 4:3, 1:1, 3:4, 9:16. Default 4:3.
 *
 * Adapted from fal-image.mjs in NicoSKOOL/99-website (MIT).
 */

import fs from "fs";
import path from "path";

const MODELS = {
  openrouter: {
    "nano-banana-pro": "google/gemini-3-pro-image",
    "nano-banana-2": "google/gemini-3.1-flash-image",
    flux: "black-forest-labs/flux.2-pro",
  },
  fal: {
    "nano-banana-pro": "fal-ai/nano-banana-pro",
    "nano-banana-2": "fal-ai/nano-banana-2",
    flux: "fal-ai/flux-2-pro",
  },
};
const FLUX_SIZES = {
  "16:9": "landscape_16_9",
  "3:2": "landscape_4_3",
  "4:3": "landscape_4_3",
  "1:1": "square_hd",
  "3:4": "portrait_4_3",
  "9:16": "portrait_16_9",
};

function readEnv(name) {
  if (process.env[name]) return process.env[name];
  for (let dir = process.cwd(); ; dir = path.dirname(dir)) {
    const f = path.join(dir, ".env");
    const m = fs.existsSync(f) && fs.readFileSync(f, "utf8").match(new RegExp(`^${name}=(.*)$`, "m"));
    if (m) {
      // Drop an inline "# comment" and surrounding quotes. An empty value means "not set".
      const v = m[1].replace(/\s+#.*$/, "").trim().replace(/^["']|["']$/g, "");
      if (v) return v;
    }
    if (path.dirname(dir) === dir) return "";
  }
}

export function pickProvider(requested) {
  if (requested) return requested;
  if (readEnv("OPENROUTER_API_KEY")) return "openrouter";
  if (readEnv("FAL_KEY")) return "fal";
  throw new Error(
    "No image key found. Add OPENROUTER_API_KEY=... (openrouter.ai) or FAL_KEY=... (fal.ai) to a .env file in this folder.",
  );
}

export function resolveModel(provider, model) {
  return MODELS[provider]?.[model] || model;
}

// ---------- OpenRouter: one call to the Images API ----------
export async function openrouterImage({ model, prompt, ratio, key, fetchImpl }) {
  const res = await fetchImpl("https://openrouter.ai/api/v1/images", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model, prompt, n: 1, aspect_ratio: ratio, resolution: "2K" }),
  });
  if (!res.ok) throw new Error(`OpenRouter ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const data = await res.json();
  const img = data.data?.[0];
  if (img?.b64_json) return Buffer.from(img.b64_json, "base64");
  if (img?.url) return Buffer.from(await (await fetchImpl(img.url)).arrayBuffer());
  throw new Error(`no image in OpenRouter response: ${JSON.stringify(data).slice(0, 200)}`);
}

// ---------- fal.ai: queue, poll, fetch ----------
export function falInput(model, prompt, ratio) {
  if (/nano-banana|gemini/.test(model)) {
    return { prompt, num_images: 1, aspect_ratio: ratio, resolution: "2K", output_format: "png" };
  }
  return { prompt, num_images: 1, image_size: FLUX_SIZES[ratio] || "landscape_4_3", output_format: "png" };
}

export async function falImage({ model, prompt, ratio, key, fetchImpl, pollMs }) {
  const headers = { Authorization: `Key ${key}`, "Content-Type": "application/json" };
  const sub = await fetchImpl(`https://queue.fal.run/${model}`, { method: "POST", headers, body: JSON.stringify(falInput(model, prompt, ratio)) });
  if (!sub.ok) throw new Error(`fal ${sub.status}: ${(await sub.text()).slice(0, 300)}`);
  const { status_url, response_url } = await sub.json();
  for (const t0 = Date.now(); ;) {
    if (pollMs) await new Promise((r) => setTimeout(r, pollMs));
    const st = await (await fetchImpl(status_url, { headers })).json();
    if (st.status === "COMPLETED") break;
    if (st.status === "FAILED" || st.error) throw new Error(`generation failed: ${JSON.stringify(st).slice(0, 200)}`);
    if (Date.now() - t0 > 600000) throw new Error("generation timed out after 10 minutes");
  }
  const res = await fetchImpl(response_url, { headers });
  if (!res.ok) throw new Error(`fal result ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const data = await res.json();
  const url = data.images?.[0]?.url;
  if (!url) throw new Error(`no image in fal response: ${JSON.stringify(data).slice(0, 200)}`);
  return Buffer.from(await (await fetchImpl(url)).arrayBuffer());
}

export async function generateImage({ prompt, out, ratio = "4:3", model = "nano-banana-pro", provider, key, fetchImpl = fetch, pollMs = 2500 }) {
  const p = pickProvider(provider);
  const id = resolveModel(p, model);
  const k = key || readEnv(p === "openrouter" ? "OPENROUTER_API_KEY" : "FAL_KEY");
  if (!k) throw new Error(`${p === "openrouter" ? "OPENROUTER_API_KEY" : "FAL_KEY"} is not set.`);
  const buf = p === "openrouter"
    ? await openrouterImage({ model: id, prompt, ratio, key: k, fetchImpl })
    : await falImage({ model: id, prompt, ratio, key: k, fetchImpl, pollMs });
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, buf);
  return { file: out, provider: p, model: id, prompt, ratio };
}

// Batch: 4 at a time. The manifest (prompt, model, file per slot) is written once at the end
// so you can redo one slot later with the same prompt.
export async function runBatch({ slotsText, style = "", outDir, manifest, concurrency = 4, ...opts }) {
  const slots = slotsText.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((l) => l.split("|").map((s) => s.trim()));
  const rows = [];
  let failed = 0;
  const queue = [...slots];
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (queue.length) {
        const [slot, ratio, scene] = queue.shift();
        const prompt = style ? `${scene}. ${style}` : scene;
        try {
          const r = await generateImage({ ...opts, prompt, ratio: ratio || "4:3", out: path.join(outDir, `${slot}.png`) });
          rows.push({ slot, ...r, date: new Date().toISOString() });
          console.log(`ok   ${slot}`);
        } catch (e) {
          failed++;
          console.log(`FAIL ${slot}: ${e.message.slice(0, 160)}`);
        }
      }
    }),
  );
  const old = fs.existsSync(manifest) ? JSON.parse(fs.readFileSync(manifest, "utf8")) : [];
  const done = new Set(rows.map((r) => r.slot));
  fs.mkdirSync(path.dirname(manifest), { recursive: true });
  fs.writeFileSync(manifest, JSON.stringify([...old.filter((r) => !done.has(r.slot)), ...rows], null, 2));
  return { ok: rows.length, failed };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const a = process.argv.slice(2);
  const opt = (n, d) => (a.includes(n) ? a[a.indexOf(n) + 1] : d);
  const common = { model: opt("--model", "nano-banana-pro"), provider: opt("--provider") };
  try {
    if (a.includes("--batch")) {
      const r = await runBatch({
        ...common,
        slotsText: fs.readFileSync(opt("--batch"), "utf8"),
        style: opt("--style", ""),
        outDir: opt("--out", "client/images/masters"),
        manifest: opt("--manifest", "client/images/manifest.json"),
      });
      console.log(`\n${r.ok} generated, ${r.failed} failed. Next: npm run images -- client/images/masters`);
      process.exit(r.failed ? 1 : 0);
    }
    const [prompt, out] = a.filter((x, i) => !x.startsWith("--") && !a[i - 1]?.startsWith("--"));
    if (!prompt || !out) {
      console.error('Usage: npm run gen-images -- "<prompt>" client/images/masters/name.png [--ratio 4:3] [--model flux] [--provider openrouter|fal]\n   or: npm run gen-images -- --batch client/images/slots.txt --style "<style block>"');
      process.exit(1);
    }
    const r = await generateImage({ ...common, prompt, out, ratio: opt("--ratio", "4:3") });
    console.log(`saved ${r.file} (${r.provider}: ${r.model})`);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}

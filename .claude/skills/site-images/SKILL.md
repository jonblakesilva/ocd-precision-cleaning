---
name: site-images
description: Use when a client site needs images, after the page plan is approved. Fills every image slot (home hero, service pages, blog heroes, before/after) with real photos first, otherwise generates them with Nano Banana Pro or FLUX through OpenRouter or fal.ai using one consistent style, then converts everything to WebP and wires it into business.ts and the page frontmatter with proper alt text.
---

# Site images

Real photos of the business's own work always win. AI images fill the gaps, and they never pretend to be proof.

Adapted from the site-images skill in NicoSKOOL/99-website (MIT) and the image step in NicoSKOOL/astro-seo-website-builder (MIT).

## Step 0: Preflight

1. An image key must be available, in the shell or in `.env` (git-ignored): `OPENROUTER_API_KEY` (openrouter.ai) or `FAL_KEY` (fal.ai). If both are set, OpenRouter is used unless you pass `--provider fal`. If neither is set, tell the owner to add one to `.env` (see `.env.example`), then stop the AI part. Real photos can still be done.
2. Pick the model with the owner and say the cost out loud before generating. The short names work on both services:
   - `nano-banana-pro` (default): Google Gemini 3 Pro Image, best quality and prompt-following.
   - `nano-banana-2`: Gemini 3.1 Flash Image, faster and cheaper.
   - `flux`: FLUX.2 [pro], the cheapest, good for a large batch.
   - Any full model id also works (for example `--model openai/gpt-image-2` on OpenRouter).
   Check the current price on the model's page (openrouter.ai or fal.ai) before a large batch. Prices change.

## Step 1: List the slots

Write `client/images/slots.md` with every place an image goes:

| Slot | Where it is used |
|---|---|
| `home-hero` | `heroImage` in `business.ts` (wide, 16:9) |
| `<service-slug>-hero` | `image:` in each `src/content/services/<slug>.md` (4:3) |
| `<post-slug>-hero` | `image:` in each blog post (16:9) |
| `before`, `after` | `src/components/beforeafter.astro` (real photos ONLY, never AI) |
| `og` | `public/opengraph.jpg` social share image (1200x630, can stay JPG) |

Gallery and proof pages: real job photos only. If there are none yet, leave the template's sample images out of the live site rather than show AI images as past work.

## Step 2: Real photos first

Ask the owner for photos of their own work, crew and trucks, and put them in `client/photos/`. Anything that fits a slot is used for it (mark `source: real` in `slots.md`). Real photos are the only images allowed to show the team, branded vehicles, finished jobs or before/after results.

## Step 3: Write one style block

One short paragraph describing light, lens, season and mood, so the whole set looks like one shoot. Example: "Natural daylight photo, 35mm lens, early autumn in the Midwest, soft overcast light, realistic colors, residential neighborhood setting, no text, no logos, no watermarks, no people's faces."

Rules:
- The style block never names specific objects, or the model puts them in every image. Objects go in each slot's scene and vary.
- Never ask for text in the image.
- Never a scene that looks like proof: no crew posing, no branded vans or shirts, no "a job we did", no before/after.
- Process and tool shots read as real and useful: materials, tools and the work in progress, with people out of frame.

## Step 4: Generate

Write `client/images/slots.txt`, one line per slot: `slot-name|ratio|scene`. Lines starting with `#` are skipped. Example:

```
home-hero|16:9|A freshly installed architectural shingle roof on a two-story brick home, viewed from the street
roof-repair-hero|4:3|Close-up of new shingles being nailed beside an old weathered section, roofing nail gun resting on the roof
```

Run the batch (4 at a time):

```
npm run gen-images -- --batch client/images/slots.txt --style "<style block>" --model nano-banana-pro
```

Redo one slot: `npm run gen-images -- "<scene>. <style block>" client/images/masters/<slot>.png --ratio 4:3`

Look at every image. Regenerate (2 retries max per slot) anything with warped buildings or tools, text, logos, extra limbs, or a style that does not match the set.

## Step 5: Convert and wire in

1. `npm run images -- client/images/masters` converts to WebP (max 1200px, quality 82) into `public/images/`. Do the same for `client/photos/`.
2. Rename each file to `{business}-{subject}-{city}.webp`.
3. Set `heroImage` and `heroImageAlt` in `business.ts`, and `image: { src: "/images/x.webp", alt: "..." }` in each service and blog post's frontmatter.
4. Alt text names the subject, the service and the city, 5 to 15 words, never "image of" or "photo of". AI images get an honest description of what is shown, never "our team" or "a recent job".
5. Run `npm run build` and `npm run audit`. Fix any image warnings.

## Step 6: Checkpoint

Show the owner every image with its slot name, whether it is real or AI, and the total cost. Redo any they reject.

## House rules

- No em dashes.
- Real beats AI. AI never poses as proof of work, the team or results.
- Do not mention the image tools in visitor-facing copy.

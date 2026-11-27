---
name: seo-copy
description: Use when writing or rewriting visitor-facing copy on a client site: home page text, service pages, town (service-area) pages, about, contact, FAQs, titles and meta descriptions. Gives title and meta formulas, hero heading length, page structure, how to make sibling service and town pages genuinely different, and the truth rules that keep every claim real.
---

# SEO copy for local service pages

Every sentence should inform, persuade or build trust. Anything else gets cut. Write for a homeowner skimming on a phone, and for Google trying to understand what the page is about.

Adapted from the seo-writer agent in NicoSKOOL/astro-seo-website-builder (MIT), with this template's truth rules on top.

## Truth rules (these win over everything below)

- Only use facts from `client/intake.md` and `business.ts`. Never invent stats, response times, years, warranties, licences, review counts or testimonials. If a strong line needs a fact you do not have, write `[NEEDS INPUT: ...]` and ask.
- Town pages: never invent local history ("serving Maumee for 8 years") or guess at neighborhoods. Use what the owner confirmed, or public facts you looked up (real neighborhoods, housing age, weather that affects the trade).
- No guarantees of results. No "best" or "#1" unless the owner can back it up.
- No em dashes. Simple words, short sentences, about a 5th to 7th grade reading level.
- Do not mention internal tools, platforms or vendors.

## Titles and meta descriptions

The layout adds ` | <business name>` to titles, so write the part before it and keep the whole title at 60 characters or fewer. `npm run audit` checks this after a build.

| Page | Title (before the brand) |
|---|---|
| Home | `<Main trade> in <City>, <ST>` |
| Service | `<Service> in <City>, <ST>` |
| Town | `<Main trade> in <Town>, <ST>` |
| About | `About Us: <City> <Trade> Since <Year>` (only if the year is real) |
| Contact | `Contact Us for a Free <Trade> Estimate` |

Meta descriptions: 140 to 160 characters. Keyword near the start, then a real differentiator, then a call to action ("Call for a free estimate."). Unique on every page.

## Hero headings

- One h1 per page, with the page's target keyword in it, near the start.
- 4 to 8 words. Big type collapses long headings. The line under it carries the detail.
- Bad: "Professional Roofing Services for Residential and Commercial Properties in Toledo". Good: "Toledo Roof Repair, Done Right" with the subheading "Leaks, missing shingles and storm damage fixed fast, with photos of the problem and the fix."

## Page structure

- Paragraphs of 2 to 3 sentences. Start key paragraphs with a short **bold lead-in** that makes the point even if the rest is skipped.
- Card and grid items: 3 to 8 word titles, 1 to 2 sentence descriptions that stand on their own.
- Stats as number plus label pairs (`500+` / `Jobs completed`), and only real numbers.
- One clear call to action per page plus the phone link (this template's rule). Repeat that same action lower on long pages rather than adding competing buttons.

### Service page

1. **The problem** (80 to 150 words, second person): what the customer is dealing with and why it matters.
2. **What's included**: the exact scope this business does, as a specific list ("Replacing pipe boots and flashing", not "Quality repairs").
3. **When people call us**: the real triggers (a stain on the ceiling, granules in the gutter).
4. **What to expect**: 3 to 5 steps from first call to finished job.
5. **FAQs**: 4 to 6 questions unique to this service. Never reuse an FAQ from another service page.

### Town page

- 150 to 250 words of genuinely local copy: the town name at least twice, real neighborhoods or areas served, what is common there (housing age, trees, soil, storms) and how that affects the work.
- Which services are offered there, each linking to its service page.
- A local review only if a real customer from that town gave one.

### Home page

- Hero: trade plus city in the h1, a subheading that names the visitor's worry and how it gets solved.
- 3 to 6 reasons to choose them, each with a specific, true claim ("Every quote is written and fixed before work starts", not "Quality service").
- 4 to 6 FAQs in `business.ts` `faqs`, answered with the owner's facts.

## Make sibling pages different

Before finishing, compare every pair of service pages and every pair of town pages. The problem section, scope list, steps and FAQs must differ. If two pages share a sentence, rewrite one. If two pages cannot be made at least half different with real facts, they should be one page (tell the owner and update the page plan).

## Alt text

Name what is actually in the image, plus the service and city: "New architectural shingle roof on a brick home in Sylvania, Ohio". 5 to 15 words. Never "image", "photo of" or an empty alt on a meaningful image.

## Finish

Run `npm run build`, `npm run check-placeholders`, `npm run audit` and `npm run open-items`. Explain what you changed in plain English.

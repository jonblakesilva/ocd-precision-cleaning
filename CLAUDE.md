# Local Service Website (Astro)

A lead-generation website for a local service business (contractor, HVAC, lawn care, roofing, plumbing and so on). Built with Astro and Tailwind CSS v4. Hosted as a static site (Cloudflare Pages, Netlify or Vercel).

The owner may not be technical. Explain what you changed in plain English.

## The files you edit

- `src/config/business.ts`: the ONE file for business details (name, phone, city, services list, hours, booking and review links, socials, trust claims). Pages, schema and `llms.txt` all read from it.
- `src/config/forms.ts`: how every form works. Two options, pick ONE with `formProvider`:
  - **Option A, `"web3forms"`:** free, no CRM, submissions are emailed to the owner. Needs `web3formsAccessKey` (free key from web3forms.com). The key is public by design, it is fine in client code. Contact, quote (home hero), survey, quiz and link-in-bio render as native forms (`src/components/web3form.astro`, posting to `https://api.web3forms.com/submit` with a `botcheck` honeypot and an unticked `sms_consent` checkbox).
  - **Option B, `"embed"` (default):** CRM plus done-for-you snapshot. Owner signs up for HighLevel via `crmSnapshotLink` (affiliate link, keep the disclosure), then pastes embed codes into `contactEmbed`, `surveyEmbed`, `quizEmbed`, `linksContactEmbed`. The home hero quote form uses the `PUBLIC_GHL_WEBHOOK_URL` webhook in this mode.
  - Unconfigured forms show a "Call us" box live and a "Form not set up yet" box in dev (`data-form-placeholder`), never a broken form. SMS consent text must never include "Reply STOP". Details and comparison table: `SETUP-FORMS-AND-MARKETING.md`.
- `src/content/services/*.md`, `src/content/locations/*.md`, `src/content/blog/*.md`: service pages, service-area pages and blog posts.
- `niches/<trade>/` and `docs/NICHE-PACKS.md`: starter packs (business.ts plus service pages) for roofing, hvac, plumbing, landscaping and concrete. `npm run niche -- <trade>` switches to one and backs up the current files in `niche-backup/`.
- Optional pages `/emergency`, `/offers` and `/financing`: switch each on or off with `optionalPages` in `business.ts`. Off means the page is not built and its footer link disappears. Content lives in `src/optional-pages/`.
- `src/styles/global.css`: colors (`--color-primary-*`, `--color-accent-*`) and fonts.
- Full list of settings: `SETUP-CHECKLIST.md`. Forms and marketing: `SETUP-FORMS-AND-MARKETING.md`.
- Marketing guides (plain English, templates use `{{business}}`, `{{city}}`, `{{trade}}` placeholders): `marketing/GROWTH-PLAYBOOK.md` (Facebook groups, Nextdoor, Google Business Profile, review and phone scripts), `marketing/RANK-AND-RENT.md` (selling or renting leads to contractors, switching phone and form routing to a renter), `marketing/LAUNCH-CHECKLIST.md`. No guaranteed rankings or income claims in these docs.
- Call tracking: if `phone` is a tracking number, put the real main line in `schemaPhone` (used for search-engine data).

## Commands

- `npm install`: install once.
- `npm run dev`: preview at http://localhost:4321 (use `astro dev --background` when starting it yourself).
- `npm run build`: build the site into `dist/`.
- `npm run check-placeholders`: run after a build. Lists any template text still on the pages. Must be clean before launch.
- `npm run audit`: run after a build. Checks every page for SEO basics (one h1, title and description length, canonical, alt text, image sizes, broken internal links, orphan pages, schema that parses and matches the page). FAIL lines must be fixed. WARN lines should be fixed before launch. `npm run audit -- --strict` fails on warnings too.
- `npm run open-items`: lists every question still waiting on the owner (`> CONFIRM:` and `[NEEDS INPUT: ...]` in `client/`, `src/config/`, `src/content/`).
- `npm run gen-images`: AI images through OpenRouter or fal.ai, whichever key is in `.env` (see the `site-images` skill). Saves PNG masters to `client/images/masters/`, then convert with `npm run images`.
- `npm run images -- <photo-folder>`: converts JPG/PNG photos to WebP into `public/images/`.
- `npm run speed`: run after a build. Lighthouse (mobile) on one page of each kind, median of 3 runs. Fails if Speed, Accessibility, Best Practices or SEO is under 90 (`-- --min 95` to raise it, `-- --all` for every page, `-- --block leadconnectorhq.com,challenges.cloudflare.com` to score the site without a third-party form or chat widget). Needs Chrome.
- `npm run check-live -- https://<domain>`: run after a deploy. Every live page answers 200, canonicals and sitemap use the live domain, no stray noindex, robots.txt allows the site, forms set up, https and www redirects work.

## Conventions

- All images are WebP, max about 1200px wide, quality about 82. No JPEG or PNG committed. Use `npm run images`.
- Descriptive file names: `{business}-{subject}-{context}.webp`.
- Every image has meaningful alt text that names the subject, the service and the city.
- No em dashes in any copy. Use a comma, a period or a colon.
- Never leave placeholder text on a live page (run the placeholder check).
- Mobile first. Check every change at phone width.
- Every page has one clear call to action plus a phone link. Do not stack several competing buttons.
- Only show claims the business owner has said are true (licensed, insured, guarantees, review counts).
- Star ratings only go into schema when `showRatingInSchema: true` in `business.ts`. Turn it on only once `rating` and `reviewCount` are the real Google numbers.
- Do not mention internal tools or vendors in visitor-facing copy.
- Keep business details in `business.ts`, not hard-coded in pages.

## Building a client site with Claude

Skills in `.claude/skills/` walk through a new client build in order. Each ends with a checkpoint the owner approves.

1. `business-intake`: learns the business (interview, or reading their old site), writes every fact with its source to `client/intake.md`, then fills `business.ts` and the service pages with confirmed facts only.
2. `keyword-sitemap`: turns keyword data and live search results into a page plan (`client/site-map.csv`), then creates the service, town and blog pages to match. Rebuilds get a redirect map.
3. `seo-copy`: rules for writing every page (title and meta formulas, short hero headings, unique FAQs per service, genuinely local town pages). Use it for any visitor-facing copy.
4. `site-images`: real photos first, then AI images (Nano Banana Pro or FLUX via OpenRouter or fal.ai, `npm run gen-images`) in one consistent style, converted to WebP with alt text. AI images never pose as proof of work. Needs `OPENROUTER_API_KEY` or `FAL_KEY` in `.env`.
5. `deploy`: pre-launch checks (open items, placeholders, audit, speed, claims), sets the live domain in `astro.config.mjs`, deploys to Cloudflare Pages (Netlify and Vercel covered), environment variables, custom domain, `npm run check-live`, then Search Console.
6. `gbp-sync`: after launch, compares the Google Business Profile with the site and lists every difference (or writes a profile starter sheet).

`client/` holds research and open questions. It is not deployed. `npm run open-items` lists every `> CONFIRM:` and `[NEEDS INPUT: ...]` still waiting on the owner.

## Design

Use the `design-taste-frontend` skill (in `.claude/skills/design-taste-frontend/`) for any UI work, so new sections match the template's look and do not feel generic.

## Page notes

- Service pages: optional `image: { src: "/images/x.webp", alt: "..." }` in the frontmatter.
- Blog posts: `image.src` must be a local `/images/*.webp` path, not an external URL. Hero images about 1200px wide.
- Before/after section (`src/components/beforeafter.astro`): set `before` / `after` to `/images/*.webp` paths, or leave `""` for the gradient placeholder.
- `/survey` and `/links` are noindex on purpose. `/quiz` is indexable.

## Astro docs

Full documentation: https://docs.astro.build

- [Routing](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [Styling and Tailwind](https://docs.astro.build/en/guides/styling/)

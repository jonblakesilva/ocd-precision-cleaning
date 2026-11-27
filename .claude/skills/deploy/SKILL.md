---
name: deploy
description: Use when a client site is ready to go live, or to put up a preview. Runs every pre-launch check (placeholders, SEO audit, open questions, speed), sets the live domain, deploys to Cloudflare Pages (Netlify or Vercel also covered), sets the environment variables, connects the domain, checks the live site, and submits it to Google Search Console. Never deploys without the owner's OK and never guesses the domain.
---

# Deploy and launch

Nothing here happens without the owner saying yes. The most common launch mistake is the wrong domain, so never guess it.

Adapted from the deploy-and-connect skill in NicoSKOOL/99-website (MIT), reworked for this template.

## Step 0: Ask two things

1. **Preview or real launch?** A preview (a `*.pages.dev` address to show the owner) can skip Steps 1.3 and 6.
2. **The exact live domain**, including whether it is `www.` or not (for example `https://www.acmeroofing.com`). Ask, do not guess.

## Step 1: Pre-launch checks (all must pass)

1. `npm run open-items`: 0 open items, or the owner has said which to leave open on purpose.
2. `npm run build`, then `npm run check-placeholders`: no template text left.
3. `npm run audit`: no FAIL lines. Fix WARN lines too, or tell the owner which are left and why.
4. `npm run speed`: every page 90+ on all four scores (aim for 95+). It names what is holding a low page back. Usual causes: big photos (run `npm run images`), a heavy embed above the fold.
5. Forms: `src/config/forms.ts` is set up (Web3Forms key or CRM embeds). Submit one test lead in `npm run dev` and confirm it arrives.
6. Claims: `showRatingInSchema` is only `true` if the rating and review count match Google today. `licenseNumber`, `guaranteeText`, `stats` are all true for this business. In `optionalPages`, `emergency`, `offers` and `financing` are only on if the business really offers them, and their pages have been edited to match.

Show the owner the results and get a yes before going on.

## Step 2: Set the live domain

In `astro.config.mjs`, set `site:` to the exact live domain from Step 0 (no trailing slash). Every canonical link, the sitemap, robots.txt and the schema read from it. A site left on `https://yourdomain.com` tells Google every page lives somewhere else. Rebuild and re-run `npm run audit`.

For a preview, set it to the `pages.dev` address instead, and set it to the real domain before the real launch.

## Step 3: Deploy

**Cloudflare Pages, connected to GitHub (recommended: every push redeploys):**
1. Push the client's repo to GitHub.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git > pick the repo.
3. Build command `npm run build`, output folder `dist`, and add the variable `NODE_VERSION` with the version in `.nvmrc`.

**Cloudflare Pages, direct upload (no GitHub):**
1. `npx wrangler login` (the owner clicks through in the browser).
2. First time only: `npx wrangler pages project create <project-name> --production-branch main`
3. `npx wrangler pages deploy dist --project-name <project-name> --branch main`

**Netlify:** build `npm run build`, publish `dist`. `public/_headers` and `public/_redirects` work as is.
**Vercel:** framework preset Astro. Vercel ignores `public/_headers` and `public/_redirects`; put any redirects in `vercel.json`.

## Step 4: Environment variables

Set these in the host's dashboard (Cloudflare: the project > Settings > Variables and Secrets) for the production build, only the ones this site uses. The owner types secret values in, never into chat or a committed file. Redeploy after adding them, because they are read at build time.

| Variable | Needed for |
|---|---|
| `PUBLIC_GHL_WEBHOOK_URL` | Home page quote form in CRM mode |
| `GOOGLE_PLACES_API_KEY` | Live Google reviews in the testimonials section |
| `PUBLIC_GOOGLE_MAPS_KEY` | Map embeds |
| `CF_ANALYTICS_TOKEN` | Cloudflare Web Analytics |
| `PUBLIC_POSTHOG_KEY`, `PUBLIC_POSTHOG_HOST` | Call and form tracking (optional) |

## Step 5: Connect the domain (real launch)

Cloudflare: the project > Custom domains > Set up a domain. Add BOTH the bare domain and `www.`, then make the one that is not in `site:` redirect to the one that is (Cloudflare: Rules > Redirect Rules, 301). If the domain's DNS is not on Cloudflare, the owner adds the CNAME record the dashboard shows at their registrar. Pause here until the owner has done it and HTTPS shows as active.

## Step 6: Check the live site

1. `npm run check-live -- https://<live domain>`: every page answers 200, canonicals and the sitemap use the live domain, nothing important is noindex, robots.txt allows the site, forms are set up, http goes to https and www/bare redirect. Fix and redeploy until it passes.
2. Open the live site on a phone. Tap the phone number, submit a test lead, and confirm it arrives.

## Step 7: Tell Google (real launch)

1. Google Search Console: add a Domain property for the domain (verify with the DNS record it gives), then Sitemaps > submit `sitemap-index.xml`.
2. Google Business Profile: the website field points to the live home page. Then run the `gbp-sync` skill.
3. Rebuilds of an old site: open 5 to 10 of the old URLs and confirm each redirects in one hop to the right new page (`public/_redirects`).

## Step 8: Report

Tell the owner in plain English: the live address, what was checked and passed, what they still need to do (Search Console verification, profile link), and where leads go. Log it at the bottom of `client/intake.md`: `Launched <YYYY-MM-DD> at <domain>. check-live passed.`

## House rules

- No em dashes. Never deploy or connect a domain without a yes.
- Never put secret keys in a committed file or the chat.
- Never mention internal tools or vendors in visitor-facing copy.

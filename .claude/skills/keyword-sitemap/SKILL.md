---
name: keyword-sitemap
description: Use after business-intake is approved, to turn real keyword data into this site's page plan. Researches keywords (DataForSEO if connected, otherwise live search results or pasted keywords), checks what Google actually ranks, decides how many service, town and blog pages the business needs, maps old URLs for rebuilds, writes client/site-map.csv, then creates, renames or drafts the matching content files. Ends at Checkpoint 2 (page plan approved).
---

# Keyword research that becomes the site map

The page plan is the most important decision in the build. Every page must earn its place with real demand, a real service and something unique to say. Fewer, stronger pages beat many thin ones.

Adapted from the keyword-sitemap skill in NicoSKOOL/99-website (MIT), reworked for this template's routes.

## This template's routes

| Page type | URL | File |
|---|---|---|
| Home | `/` | `src/pages/index.astro` (copy from `business.ts`) |
| Service | `/services/<urlSlug>/` | `src/content/services/<slug>.md` |
| Town | `/service-areas/<urlSlug>/` | `src/content/locations/<slug>.md` |
| Blog post | `/blog/<file-name>/` | `src/content/blog/<file-name>.md` |
| Fixed pages | `/about/`, `/contact/`, `/financing/`, `/emergency/`, `/gallery/`, `/proof/`, `/offers/`, `/quiz/`, `/tools/...` | `src/pages/` |

The `urlSlug` in the frontmatter decides the service and town URLs, not the file name.

## Step 0: Preflight

1. `client/intake.md` must contain "Checkpoint 1 approved". If not, say "Run the business-intake skill first" and stop.
2. Read `client/intake.md`, `src/config/business.ts` and the current files in `src/content/services/` and `src/content/locations/`.
3. Pick the keyword source, in this order: a connected DataForSEO MCP tool (names end in `keyword_ideas`, `search_volume`, `serp_organic_live_advanced` and so on), then a connected Search Console tool for rebuilds, otherwise the WebSearch tool plus keywords the owner pastes (from Google Keyword Planner, Search Console or their own list). Say which one you are using. Never estimate volumes. Blank stays blank, 0 stays 0.

## Step 1: Seeds

From the confirmed services and towns: each service in the customer's words, each service plus the home city, and obvious phrasings ("<service> cost", "<service> near me", "emergency <service>"). 50 seeds or fewer. Never seed a phrase for a service the business does not do.

Rebuild mode: the site's own Search Console queries are the best seeds, because they show what Google already tests the site for.

## Step 2: Expand and measure

- With DataForSEO: keyword ideas or suggestions from the seeds, then one volume and difficulty pass in batches. Stop at about 300 keywords. Location must be the business's country and state, never a default.
- Without it: use the owner's pasted list and the "People also ask" and "Related searches" from live results. Volumes stay blank.
- Save everything to `client/keywords.csv` with `keyword,volume,cpc,kd,intent,seed,source`.
- Small towns often show 0 volume. That is normal, not a reason to drop a money-maker service.
- "<service> near me" volumes are national totals. Record them, but never make one a page's target keyword.

## Step 3: Cluster

Group keywords that describe the same job and would be answered by the same page. Name each cluster by the phrasing customers use most. Plurals, word order and "near me" variations are one cluster, never separate pages.

## Step 4: Read the live results

For the top 15 clusters, search as a customer in the business's city and note in `client/serp-notes.md`: do the top results show dedicated service pages from local businesses (a separate page is justified), directories (Angi, Yelp, HomeAdvisor), or articles (a blog post, not a service page)? Always check any keyword that might mean something other than what the business does.

## Step 5: Publication gate

A cluster gets its own page only if ALL are true:
1. **Demand:** volume above 0, OR it is a money-maker service and the results show local service pages ranking.
2. **Results support it:** the live results show pages about exactly this.
3. **They do it:** confirmed in `client/intake.md`.
4. **Unique content:** there is enough real, different information (scope, process, price signal, proof) to make it at least half different from sibling pages.

Otherwise it becomes a section on another page, an FAQ, or is dropped. Record each decision in the `notes` column.

## Step 6: Intent to page type

- Transactional: service page. Informational: blog post, or an FAQ on the related service page when the answer is short. Question variations: one FAQ block, never a page per variation.
- Home page targets "<main trade> <home city>" (for example "roofing toledo oh"). There is no town page for the home city. If a service page owns that phrase, the home page takes the umbrella term.
- Town pages only when the business really serves at least two towns beyond the home city AND there is demand or the results show local pages. Each town page needs real local detail (neighborhoods, common jobs there, drive time). No service times town matrix.
- Blog: 3 to 5 posts, each answering a real question from Step 2 and linking to one service page. The first 2 are `phase=now`, the rest `later`.
- Rebuild mode: pages that already rank keep their URL where possible. Anything that moves gets a redirect (Step 8).

## Step 7: Write client/site-map.csv

Header, exactly: `url,file,page_name,title_tag,page_type,target_keyword,volume,kd,intent,phase,data_source,notes`

- `title_tag`: 60 characters or fewer, keyword first, then a differentiator, then the brand. Unique per page.
- `target_keyword`: one per page, never repeated. Blank for about, contact and legal pages.
- `volume`, `kd`: straight from the tool, or blank.
- URLs lowercase, hyphens, trailing slash, no filler words or dates. Quote any field containing a comma.

## Step 8 (rebuild mode): Redirects

Every old URL from `client/intake.md` gets a row in `client/redirects.csv` (`old_url,new_url,status,notes`): `keep` (same URL), `301` (straight to the closest new page, no chains) or `410` (gone, say why). A page that gets clicks is never `410` without the owner's OK. After approval, write the 301s into `public/_redirects` (Cloudflare Pages and Netlify format: `/old-path/ /new-path/ 301`). On Vercel, add them to `vercel.json` instead.

## Step 9: Checkpoint 2 (page plan)

Show the owner:
1. A table: url, target keyword, volume, phase.
2. Page count by type, and one paragraph on why this many service pages (which clusters passed, which were merged, turned into FAQs or dropped).
3. The blog titles.
4. Rebuild: redirect counts (keep, 301, 410).
5. "Keyword data: <source>, <country/state>".

Wait for approval. Apply changes and show again if needed. Log at the bottom of `client/intake.md`: `Checkpoint 2 approved <YYYY-MM-DD> by <who>: <n> pages (<n> service, <n> town, <n> blog now).`

## Step 10: Apply the plan to the site

1. Services: create, rename (`urlSlug`) or set `draft: true` so `src/content/services/` matches the plan exactly. Set `order` so money-makers list first.
2. Towns: replace the three sample files in `src/content/locations/` with one file per planned town (`city`, `state`, `urlSlug`, `shortDesc`, unique body copy). Delete the samples you do not use.
3. Blog: write only the `phase=now` posts. Delete the template's sample posts unless they fit this business. Each post links to its service page.
4. Put each page's target keyword in its title and its one h1, near the start.
5. Run `npm run build`, `npm run check-placeholders` and `npm run audit`. Fix every FAIL. Explain what changed in plain English.

## House rules

- No em dashes.
- Never estimate a number. Never plan a page for a service they do not offer.
- Fewer, stronger pages beat many thin ones.

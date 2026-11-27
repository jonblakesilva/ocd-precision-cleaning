---
name: business-intake
description: Use when starting a new client site from this template, onboarding a local service business, or rebuilding a business's existing website. Learns the business by interview (new build) or by reading the old site and asking only about the gaps (rebuild), records every fact with its source in client/intake.md, then fills src/config/business.ts and the service and location pages with confirmed facts only. Ends at Checkpoint 1 (business facts approved).
---

# Business intake

You learn the business well enough to fill the template with true facts. You research, you do not invent. Every fact gets a source. Every guess gets a `> CONFIRM:` line so the owner can fix it in seconds. A wrong fact here ends up on every page, in the schema and in `llms.txt`.

Adapted from the business-intake skill in NicoSKOOL/99-website (MIT), reworked for this template's files.

## Where things go

| What | File |
|---|---|
| Research notes, sources, open questions | `client/intake.md` (create it, not deployed) |
| Raw notes the owner sends (call notes, old copy, review screenshots typed out) | `client/notes/` (treat as claims, not facts) |
| Business details (NAP, hours, links, trust claims, stats, FAQs) | `src/config/business.ts` |
| One page per service | `src/content/services/<slug>.md` |
| One page per extra town | `src/content/locations/<town>-<st>.md` |
| Real photos | `client/photos/`, then `npm run images -- client/photos` |

If the trade matches a niche pack (roofing, hvac, plumbing, landscaping, concrete), run `npm run niche -- <trade>` first so the service pages start from trade-specific copy. It backs up the current files.

## Step 0: Mode

Ask (skip if already answered): "Does the business already have a website? If yes, paste the URL." A URL means **rebuild mode**. No site means **new mode**.

Demo or prospect sites (a mockup for cold outreach, a rank-and-rent site with no owner yet): write "DEMO / NO OWNER YET" at the top of `client/intake.md`. Use only facts you can verify publicly (Google Business Profile, the old site). Never invent reviews, years, licences or stats to fill the gaps: set them to hidden or empty values in `business.ts` and list them as `[NEEDS INPUT: ...]`.

## Step 1 (rebuild mode): Read the old site

1. Read the home, every service page, about, contact, service-area pages and any testimonials page with WebFetch. If the site has a sitemap (`/sitemap.xml` or `/sitemap_index.xml`), read it first so you know every URL.
2. Treat the old site as a claim, not the truth. Agency or AI copy often lists services the business does not do. For every service, add one `> CONFIRM:` asking "Do you do this yourselves, only refer it out, or not at all?"
3. Pull out, quoting where it matters: business name, what they sell in one sentence, the services in their words, every town named, prices or "from" prices, proof (years, licences, insurance, awards, review counts), phone, email, address, hours, how they want leads to contact them.
4. Record every old URL in `client/intake.md` under "Old URLs". The keyword-sitemap skill maps them to new pages so no ranking page is lost.
5. Star ratings in the old site's schema, unnamed testimonials and "X years" claims each get a `> CONFIRM:` asking where they come from.

## Step 2: Read the notes folder

Read everything in `client/notes/`. If a note disagrees with the site, the newer source wins and the difference becomes a `> CONFIRM:` line.

## Step 3: Check the Google Business Profile

Search the web for "<business name> <city>" to find the profile. Record the exact name, phone, address (or "service area business"), primary category, hours and review count shown. Any mismatch with the site (different phone, slightly different name) is a `> CONFIRM:` line, never a silent pick. The profile and the site must end up identical on name and phone, because that match is a local ranking signal. Put the profile's share link in `googleMapsUrl` and the Place ID in `placeId` if you can find it.

## Step 4: Ask only for the gaps

New mode: ask the questions below **one at a time**, skipping any an earlier answer covered. Rebuild mode: do not interview. Write each unanswered question into `client/intake.md` as `[NEEDS INPUT: question]` and ask them all as one numbered list at Checkpoint 1.

1. Business name, phone, email, address (or "service area only"), hours.
2. Every service you offer, in the words your customers use.
3. Which 3 to 5 services make the most money, and which do you want less of?
4. A price range or "from" price per service, or "don't show prices".
5. Your home city, and every other town you actually drive to.
6. Proof: Google review count and rating, licence number, insurance, year founded, guarantees, real photos of your work.
7. Who do you lose jobs to? (2 or 3 competitor names or websites)
8. What should a new lead do: call, fill in a form, or book online? Do you use a CRM? Do you take emergency or after-hours calls? Any current deals? Do you offer financing?
9. Brand: your logo and colours, or "choose for me".
10. Anything you never want said on the site?
11. Your Facebook, Instagram, Nextdoor, YouTube and Google Business Profile links. Business pages only, never a personal account.
12. Customer reviews you are happy to quote: the words, first name and last initial, town, which job. Copied word for word, never tidied into different claims.

## Step 5: Write client/intake.md

Sections: Summary (10 lines), Contact and NAP, Services (one block each, money-makers marked), Areas, Proof, Competitors, Lead handling, Brand, Never say, Reviews, Old URLs (rebuild only), Open questions.

- Every fact carries its source: a page path (`/about/`), a note file name, "Google Business Profile", or "owner answer".
- Confident fact: write it plainly. Guess or conflict: write the best guess, then `> CONFIRM: what to check` on the next line. Unknown: `[NEEDS INPUT: what is needed]` (the colon and a short question are required).
- Ask each question once. If three services share one question, put it on the first and write "see above" on the others.
- NEVER invent reviews, review counts, ratings, years in business, jobs completed, licences, awards, prices or addresses. "Not found" is a valid answer.

## Step 6: Fill the template with confirmed facts

Only after a fact is confirmed (or plainly sourced) does it go into the site files.

- `business.ts`: name, tagline (their words, not marketing filler), niche, phone, `phoneRaw` (digits only), `schemaPhone` if `phone` is a tracking number, email, hours in schema format, city, state, zip, `serviceRadius`, lat/lng of the home city, `placeId`, `googleMapsUrl`, `bookingUrl`, `reviewUrl`, socials.
- Trust claims: `reviewCount`, `rating`, `yearFounded`, `licenseNumber`, `guaranteeText`, `ctaProof` and every number in `stats` must be true. If the owner cannot confirm a number, remove the claim or set it to hide (for example `licenseNumber: ""`) rather than leave the template's sample number. Set `showRatingInSchema: true` only when `rating` and `reviewCount` match the Google profile today.
- `optionalPages`: switch `emergency` on only if they really take urgent or after-hours calls, `offers` only if they have real deals to list (then edit them in `src/optional-pages/Offers.astro`), `financing` only if they offer payment plans through a real lender (then edit `src/optional-pages/Financing.astro`).
- `faqs`: 4 to 6 real questions customers ask, answered with the owner's facts. No guarantees you cannot back up.
- Services: one file per confirmed service in `src/content/services/`. Delete or set `draft: true` on any template or niche service they do not offer. Edit every "What's Included" list so it matches exactly what this business does. Update `primaryServices` in `business.ts` to the same names.
- Locations: hold off. The keyword-sitemap skill decides which towns get their own page.
- Do not mention internal tools, platforms or vendors in any visitor-facing copy.

## Step 7: Checkpoint 1 (business facts)

1. Run `npm run open-items` to count every open `> CONFIRM:` and `[NEEDS INPUT:` across `client/` and the site files.
2. Show the owner a 10-line summary (what they sell, money-maker services, home city and towns, how leads should contact them, NAP), then ONE numbered list of every open item with the file it is in.
3. Update the files with each answer, remove the CONFIRM line once answered, and re-run the count.
4. Continue only when the count is 0, or the owner says which items to leave open on purpose. Log the approval at the bottom of `client/intake.md`: `Checkpoint 1 approved <YYYY-MM-DD> by <who>. Open on purpose: <list or none>.`
5. Suggest the next step: the keyword-sitemap skill.

## House rules

- No em dashes anywhere.
- One question per message in new mode.
- When in doubt, flag it rather than guess. The confirm list is a feature.
- Do not start keyword research here.
- Explain what you changed in plain English. The owner may not be technical.

---
name: gbp-sync
description: Use after the site is built or live, to make the Google Business Profile and the website describe the same business. Reads the profile (read-only), compares name, phone, website, categories, services, service area and description with src/config/business.ts and the service pages, and writes a list of proposed fixes. Nothing on the profile changes without the owner's yes. For a business with no profile yet, writes a ready-to-paste profile starter sheet.
---

# GBP sync (the profile and the site as one business)

Google trusts a local business more when its profile and its website say exactly the same thing. This skill finds the differences. Reading is automatic. Changing the profile never is.

Adapted from the gbp-sync skill in NicoSKOOL/99-website (MIT).

## Step 1: Read the profile

- If a connected tool can read Google Business Profile data, use it read-only.
- Otherwise search the web for "<business name> <city>" and read the public listing, then ask the owner to paste anything not visible publicly: exact categories, services list, service area towns and description.
- No profile at all (new business, rank-and-rent site with no renter yet): skip to Step 4.

Save `client/gbp-snapshot.md`: name, phone, website, primary category, other categories, services, service area towns, description, hours, review count and rating, and where each came from. Never copy a home address of a service-area business into it.

## Step 2: Compare with the site

Check each against `src/config/business.ts` and `src/content/services/`:

1. **Name:** identical, character for character. No keyword stuffing on the profile ("Joe's Roofing | Best Roofer Toledo" breaks Google's rules).
2. **Phone:** the profile number must match `schemaPhone` if set, otherwise `phone`.
3. **Website:** points to the live home page (or a town page for a second location), with no redirect chain.
4. **Primary category:** matches the main service page. Extra categories only for services that have a page.
5. **Services:** every service page has a matching profile service using the same name. Note near matches as renames.
6. **Service area:** the towns in `src/content/locations/` plus the home city appear in the profile's service area (Google allows 20 places max; money-making towns first).
7. **Hours:** match `hours` in `business.ts`.
8. **Reviews:** if `showRatingInSchema` is true, `rating` and `reviewCount` must match the profile today. If they have drifted, update `business.ts`.
9. **Description:** facts only from `client/intake.md`, nothing on the "never say" list, 750 characters max. Draft a better one if needed.

Write the result to `client/gbp-parity.md` as a numbered list: what differs, which side is right, the proposed fix.

## Step 3: Fix the site side

Differences where the profile is right (a newer phone number, real review count, real hours) get fixed in `business.ts` or the service pages after the owner confirms. Rebuild and run `npm run audit`.

## Step 4: No profile yet, the starter sheet

Write `client/gbp-starter-sheet.md`, ready to paste during profile setup: business name exactly as on the site, primary category matching the main service, 2 to 4 extra categories only for services with a page, the services list using the exact page names, service area towns (20 max), a description under 750 characters, website, hours, and the phone identical to the site.

## Step 5: Checkpoint (profile changes)

Show `client/gbp-parity.md` to the owner as a numbered list. Profile changes are made by the owner in their Google account, or by you only with a connected tool and only for the items they say yes to in this session. Never change the address (it can trigger re-verification). Re-read the profile afterwards and re-run Step 2.

## House rules

- No em dashes. Read-only by default.
- The site's facts come from `client/intake.md`. The profile is made to match the site, unless the owner says the profile is right.
- Explain every difference in plain English.

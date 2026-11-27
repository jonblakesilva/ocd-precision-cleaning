# Niche starter packs: pick a trade and launch fast

A niche pack is a finished starting point for one trade. Each pack lives in `niches/<trade>/` and holds:

| File | What it is |
|---|---|
| `business.ts` | A full `src/config/business.ts` for the trade: trade name, tagline, footer service list, trust claims (honest ones only), price hint and **home page FAQs**. The top comment lists the words people use for the trade and the seasonal angles. |
| `services/*.md` | Eight service pages with a short, honest description of the usual scope, what to expect and questions to ask any contractor. Example price ranges are labeled as examples. |

Ready packs: **roofing, hvac, plumbing, landscaping, concrete**.

## Switch trades in one command

```
npm run niche -- plumbing
npm run dev
```

What the command does:

1. Saves your current `src/config/business.ts` and `src/content/services/*.md` in `niche-backup/<date and time>/` (that folder is ignored by git), so nothing is lost.
2. Copies the pack's `business.ts` over `src/config/business.ts`.
3. Replaces the files in `src/content/services/` with the pack's service pages.

It does not touch service areas, blog posts, team pages, forms or colors.

## After you switch

1. Open `src/config/business.ts` and replace the placeholders: business name, phone, email, city, state, ZIP, booking link, review link, socials. Keep the honest trust claims or change them to match the truth for your business.
2. Replace the example prices in each service page with ranges you checked, or delete the pricing sentence.
3. Edit the home page FAQs in `faqs` so every answer is true for you. Leave `faqs: []` to use the template's default questions.
4. Replace the sample service areas in `src/content/locations/` with your own cities. Write only true local facts.
5. Replace the sample blog posts in `src/content/blog/` or delete them. They are general local-marketing posts, not trade specific.
6. Run `npm run build`, then `npm run check-placeholders`.

## House rules for every pack

- Example prices are **examples**, not prices for any market.
- No guaranteed results, no made-up reviews, no invented years in business or license numbers.
- No em dashes in copy. Use a comma, a period or a colon.
- The packs use "Written estimate before work starts" instead of a satisfaction guarantee. Only add a guarantee you will honor in writing.

## Photos

Use your own job photos, or free-license photos you have the right to use. Never copy photos from other contractors or from a Google image search. Convert to WebP with `npm run images`, and write alt text that names the subject, the service and the city. Photo ideas are listed per trade below.

## Things the packs do not switch (copy and paste instead)

- **Quote quiz.** The quiz is a form you build in your CRM (or the native form if you use Web3Forms). Use the questions listed per trade below.
- **Cost estimator.** `src/pages/tools/cost-estimator.astro` has one size slider and a service type menu. The values listed per trade below are example settings to type into the `CUSTOMIZE` comments at the top and the script at the bottom of that file. Replace them with numbers you have checked.

---

## Roofing (`niches/roofing`)

**Names and synonyms:** roofing, roofer, roof replacement, roof repair, re-roof, shingles, storm damage.

**Services (8):** roof replacement, roof repair, storm damage inspection and repair, roof inspection, gutters and downspouts, metal roofing, commercial and flat roofing, soffit, fascia and siding.

**Seasonal angles:** spring and summer storm season, a fall push to finish before winter, winter leaks and ice dams.

**Keywords to target:** roof replacement [city], roofers near me, roof repair cost, hail damage roof inspection, metal roof cost, gutter installation [city], storm damage roof repair, commercial roofing [city].

**Quiz questions:** What does your roof need (replacement, leak or repair, storm damage, inspection, gutters)? What is on the roof now? About how old is it? Is an insurance claim involved? When do you want it done?

**Example cost estimator settings:** slider label "Roof size (sq ft)", range 800 to 6,000, base rate 7,000 per 1,000 sq ft (about $7 per sq ft, example only), service type menu: Shingle replacement 1.0, Metal roof 1.8, Repair only 0.1.

**Photo ideas:** your crew on a roof, a close-up of new shingles, a clean gutter line, a before and after of a finished roof. Alt text example: "Roofer installing architectural shingles on a two-story home in [city]".

## HVAC (`niches/hvac`)

**Names and synonyms:** HVAC, heating and cooling, air conditioning, AC repair, furnace, heat pump, climate control.

**Services (8):** AC installation and replacement, furnace installation and replacement, heat pump installation, HVAC repair, tune-ups and maintenance, duct repair and sealing, thermostats and indoor air quality, commercial HVAC.

**Seasonal angles:** first heat wave (AC tune-ups, book early), fall furnace checks, winter no-heat calls, spring air quality.

**Keywords to target:** HVAC [city], AC repair near me, furnace replacement cost, AC installation cost, heat pump vs furnace, AC tune-up, what size air conditioner do I need, commercial HVAC [city].

**Quiz questions:** What does your system need (new AC, new furnace or heat pump, repair, tune-up, duct work)? What do you have now? About how old is it? About how big is the home? When do you want it done?

**Example cost estimator settings:** slider label "Home size (sq ft)", range 800 to 5,000, base rate 3,000 per 1,000 sq ft (example only), service type menu: AC replacement 1.0, Furnace replacement 0.9, AC and furnace together 1.8, Tune-up only 0.05.

**Photo ideas:** an outdoor-unit install, a technician checking a thermostat, a clean furnace closet, a filter being swapped. Alt text example: "Technician servicing a central air conditioner outside a home in [city]".

## Plumbing (`niches/plumbing`)

**Names and synonyms:** plumbing, plumber, water heater, drain cleaning, repipe, leak repair, sewer line.

**Services (8):** water heater replacement, drain cleaning, leak detection and repair, whole-house repiping, faucets, toilets and fixture installation, sewer line inspection and repair, sump pumps and backflow, commercial plumbing.

**Seasonal angles:** first hard freeze (frozen pipes), spring heavy rain and sump pump checks, holiday guests and drain clogs, winter water heater failures.

**Keywords to target:** plumber [city], water heater replacement cost, tankless vs tank, drain cleaning near me, burst pipe repair, repipe cost, sewer line repair [city], emergency plumber [city].

**Quiz questions:** What do you need a plumber for (water heater, clogged drain, leak, fixture install, repipe)? Where is the problem? About how old is the home? What fuel does the water heater use? When do you want it done?

**Example cost estimator settings:** slider label "Number of fixtures or rooms affected", range 1 to 10, base rate 400 per unit (example only), service type menu: Fixture install 1.0, Leak repair 1.2, Water heater 3.0, Repipe 8.0.

**Photo ideas:** a water heater install, a plumber under a sink, copper and PEX pipe runs, a labeled main shutoff valve. Alt text example: "Plumber installing a tank water heater in a basement in [city]".

## Landscaping (`niches/landscaping`)

**Names and synonyms:** landscaping, landscaper, lawn care, landscape design, hardscape, sod, mulch, patio, retaining wall.

**Services (8):** lawn care and mowing, sod and seeding, planting and mulching, paver patios and walkways, retaining walls, drainage and grading, spring and fall cleanup, commercial grounds care.

**Seasonal angles:** spring cleanup and mulch, early summer planting, early fall seeding and sodding in cool climates, late fall leaf cleanup, winter planning and booking.

**Keywords to target:** landscaper [city], lawn care [city], paver patio cost, retaining wall cost, sod installation cost, drainage problems yard [city], spring cleanup, commercial landscaping [city].

**Quiz questions:** What does your yard need (lawn care, planting or mulch, patio or walkway, retaining wall, drainage fix)? About how big is the area? What is the main goal? Do you have a budget in mind? When do you want it done?

**Example cost estimator settings:** slider label "Area (sq ft)", range 500 to 10,000, base rate 1,500 per 1,000 sq ft (example only), service type menu: Sod or planting 1.0, Paver patio 12.0, Retaining wall 25.0, Mowing only 0.05.

**Photo ideas:** a before and after of a bed, fresh sod being laid, a finished paver patio, a mulch bed with clean edges. Alt text example: "Fresh mulch spread around young shrubs along a front walkway in [city]".

## Concrete (`niches/concrete`)

**Names and synonyms:** concrete, concrete contractor, flatwork, driveway, patio, slab, stamped concrete, sidewalk.

**Services (8):** concrete driveways, patios and walkways, garage and shed slabs, stamped and decorative concrete, removal and replacement, repair and leveling, steps and stoops, commercial concrete.

**Seasonal angles:** spring and summer pour season, a fall push before the first freeze, cold-weather limits in winter, early-spring booking for patio season.

**Keywords to target:** concrete contractor [city], concrete driveway cost, concrete patio cost, stamped concrete cost, driveway replacement [city], concrete slab cost, concrete repair near me, commercial concrete [city].

**Quiz questions:** What does your project need (new driveway, patio or walkway, garage or shed slab, stamped or decorative, repair or leveling)? About how big is the area? Is there old concrete to remove? What finish do you want? When do you want it done?

**Example cost estimator settings:** slider label "Area (sq ft)", range 100 to 2,000, base rate 8,000 per 1,000 sq ft (about $8 per sq ft, example only), service type menu: Broom finish 1.0, Colored or stained 1.3, Stamped 1.8, Removal only 0.5.

**Photo ideas:** a finished broom-finish driveway, a crew screeding a slab, forms and rebar before a pour, a stamped patio. Alt text example: "Finished broom-finish concrete driveway with clean control joints in [city]".

---

## Adding another trade

Copy the closest pack folder to `niches/<new-trade>/`, change `business.ts` and the service pages, and `npm run niche -- <new-trade>` works for it too.

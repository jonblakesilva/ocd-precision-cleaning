# Rank and Rent: Making Money With This Site Without Doing the Work

Rank and rent means you build a local website, get it found on Google, and then let a local contractor pay you for the phone calls and requests it brings in. You do not do the plumbing, roofing or lawn care. The contractor does. You own the website.

This guide is plain English and written for people who are not technical. It is a set of ideas and ready-to-use scripts, not a promise. Results depend on your city, your trade, how much competition there is, and how long you let the site build up. Rankings take time and are never guaranteed, and nothing here is a promise of income. All dollar figures below are examples only, so check what is real in your own market before you quote anyone.

Related guides: `marketing/GROWTH-PLAYBOOK.md` (free ways to get more calls) and `SETUP-CHECKLIST.md` (setting up the site).

---

## The basic idea in four steps

1. **Pick a trade and a city.** For example "roof repair in Toledo". Choose a trade where one job is worth a few hundred dollars or more.
2. **Set the site up** with this template: fill in `src/config/business.ts` with a trade, a city, and a phone number you control (see "Switching the site to the renter" below).
3. **Get calls and form requests.** Use the playbook, the social content kit and a Google Business Profile if you are allowed to have one (see the note on Google below).
4. **Sell or rent the calls** to one contractor in that area, and keep the site.

A word of honesty on step 3: some sites take many months to bring in calls, and some never do. Test small and spend little until a site proves it can bring calls.

**Note on Google Business Profile:** Google requires a real business that really serves customers. Do not create a profile for a business that does not exist or use a fake address. Doing so can get the profile suspended. Many owners use only the website, and add a profile later in the renter's name once a real business is attached.

---

## Four ways to make money

### 1. Sell leads (pay per lead)

The contractor pays you a set price for each qualified lead (a real call or form request from a homeowner in their area).

**Example price ranges (illustrations only, not quotes or guarantees):**

| Trade | Example price per lead |
| --- | --- |
| Roofing | $50 to $150 |
| Tree service | $30 to $90 |
| HVAC | $40 to $120 |
| Plumbing | $30 to $100 |
| Electrical | $25 to $80 |
| Lawn care | $10 to $40 |
| Pressure washing | $10 to $35 |
| Junk removal | $15 to $50 |

Prices differ a lot by city and by lead quality. A good way to set yours: ask the contractor what one new customer is worth to them, and what they pay today (ads, lead services). Then price below that.

**Exclusive or shared**

- **Exclusive:** only one contractor gets the leads in that area. They pay more per lead, and they are happier. This is the best option for a rank and rent site.
- **Shared:** the same lead goes to two or three contractors. Cheaper for each, but the homeowner gets many calls and the contractors get annoyed. Not recommended unless the volume is high.

**Define a lead in writing.** A "lead" should mean: a real person, in the service area, asking for the service the contractor does, who gave a working phone number or called for at least 60 seconds. Spam, wrong numbers, existing customers and jobs outside the area do not count.

**Bad-lead credit policy.** Be fair and write it down. A simple version:

- The contractor tells you within 3 days (by text or email) about a lead they think is bad, with the reason.
- You credit the next invoice for leads that are clearly spam, wrong number, outside the area, or not the service.
- No credit for "they did not answer when I called back," "they chose someone else," or "the price was too high."

**Tracking calls and forms.** You need proof of every lead, so there is never an argument.

- **Calls:** use a call-tracking phone number (many phone and CRM tools sell these for a few dollars a month). It records the date, caller, duration, and often the call itself. Put that number in `phone` and `phoneRaw` in `src/config/business.ts`. If the contractor also has a main line, put it in `schemaPhone` so Google's business data stays correct.
- **Forms:** with Web3Forms every request is emailed to the address tied to your key. With a CRM, each request lands in your contact list with a date. Either way, keep a simple spreadsheet: date, name, phone, source (call or form), service, and status.
- **Every month** send the contractor a short report: a count of qualified leads and the invoice.
- Check your local and state rules about recording calls. Many places require telling the caller. Add a short line such as "calls may be recorded" to the voicemail or the call tracking greeting.

### 2. Rent the whole site monthly

The contractor pays a flat monthly fee, and the site (and all leads) is theirs to use for as long as they rent.

- **Example price ranges (illustrations only):** many sites rent for a few hundred dollars a month, with higher rates in big cities or high-value trades (roofing, HVAC, tree service) and lower in small towns.
- **Benefits:** steady income, less bookkeeping, and the contractor has no reason to argue about lead quality.
- **How to price:** price it so the contractor's cost per lead stays lower than what they pay today. Use real call numbers from the last 2 or 3 months of the site as your proof.
- **Start with a trial month** at a lower price, then move to the full price.
- You still own the site. If the contractor leaves, you rent it to the next one.

### 3. Memberships and retainers

Add services on top of the lead flow, billed monthly:

- **Reputation help:** you run review requests and respond to reviews for them (use the scripts in the playbook).
- **Missed-call text back and follow-up:** with the CRM snapshot (see `SETUP-FORMS-AND-MARKETING.md`) these can run automatically.
- **Social posting:** use `marketing/social-content/` to make a month of posts.
- **Extra pages or blog posts** for more cities and services.

A common way to package it is "site rental + a monthly retainer". Only sell what you will actually deliver.

### 4. Sell the site outright (optional)

Some contractors prefer to buy the site. Price it on the leads it has proven, not on the effort it took. Put in the agreement who gets the domain, the Google Business Profile, the content and the phone numbers.

---

## Territories and radiuses

Be clear about the area the contractor is buying.

- **Exclusive by city:** the cleanest. "You are the only contractor we send {{city}} leads to."
- **Exclusive by ZIP codes:** list the ZIPs. Good for big cities.
- **Exclusive by radius:** for example "within 15 miles of the city center". Use the same radius as `serviceRadius` in `src/config/business.ts`. Check it on a map before you promise it.
- **Pricing by size:** bigger cities and busier trades are worth more. As a rough guide, use population and the search volume for terms like "{{trade}} {{city}}" (free tools such as Google Keyword Planner or your SEO tool will tell you). More searches generally means more leads, and a higher price.
- **Waitlist:** if a second contractor wants the same area, take their name. If the first contractor leaves or does not pay, you can offer the area to the waitlist. Tell the first contractor you keep a waitlist, since it keeps them paying on time.
- Never sell the same area exclusively to two people.

---

## Finding contractors to buy

Start with the contractors who already show up on Google for your city and trade. They are advertising or already ranking, so they already care about calls.

**Where to find them:** Google Maps results for "{{trade}} {{city}}", Facebook ads from local contractors, Nextdoor businesses, local Facebook groups, and trucks you see around town.

**Always lead with proof:** a screenshot of the call log and form requests from the last 30 days (hide the callers' phone numbers and last names). Real numbers are your best pitch.

**Email script**

> Subject: {{city}} {{trade}} leads, quick question
>
> Hi [name],
>
> I run a local website that gets {{trade}} requests in {{city}}. Last month it received [number] calls and [number] form requests. I only work with one {{trade}} company in {{city}}, so I am reaching out to a few to see who is a fit.
>
> Would you want to see the numbers? I can send a one-page summary, no obligation.
>
> Thanks,
> [your name], [phone]

**DM script (Facebook or Instagram)**

> Hi [name], I'm [your name], a local web guy. I have a site that gets {{trade}} calls in {{city}} and I am looking for one company to work with. Can I send you last month's numbers? No pressure.

**Cold call script**

> "Hi [name], this is [your name]. I'm not selling ads. I own a local website that gets {{trade}} calls in {{city}} and I am choosing one company to send them to. Do you have 5 minutes to hear how it works?"
>
> If yes: "Last month it got [number] calls and [number] requests. If you want, I can send them to you for [price] per lead, or you can rent the whole site for [price] a month. Can I send you the numbers and a one-page offer?"
>
> If no: "No problem. Who else do you know in town that might want more work?"

**Handling the most common answers**

- **"I get enough work."** "Great. This is for the slow weeks. You can pause any time."
- **"How do I know the leads are real?"** "Every call is recorded and logged. You get a report, and we credit bad leads. Try the first 2 weeks."
- **"Too expensive."** "What does a new customer pay you? If one in ten leads becomes a job, what does that cost per job?"
- **"I will think about it."** "Of course. I will check in on [date]. In the meantime, the area stays open until then."

**Follow up at day 2, day 5 and day 10.** Most deals close on a later contact.

---

## One-page offer sheet (copy, fill in, send as a PDF)

> **{{city}} {{trade}} leads: exclusive offer for [contractor name]**
>
> **What it is:** a local website that receives calls and form requests from homeowners looking for {{trade}} in {{city}}.
>
> **Last 30 days (real numbers):** [number] calls, [number] form requests, [number] qualified leads.
>
> **Your options**
>
> 1. **Pay per lead:** [price] per qualified lead, billed monthly. No minimum.
> 2. **Rent the site:** [price] per month. Every call and request is yours.
>
> **Exclusive:** you are the only contractor receiving leads from {{city}} [and the ZIP codes or radius].
>
> **Credit policy:** spam, wrong numbers, and jobs outside the area are credited if you tell us within 3 days.
>
> **Month to month.** Cancel any time with 30 days notice. No contract lock-in.
>
> **How it starts:** we switch the phone number and form to your business, send you a log of every lead, and check in after the first 2 weeks.
>
> **Contact:** [your name], [phone], [email]

Do not guarantee results. Say what the site has done, not what it will do.

---

## Simple agreement terms

Keep it short and plain. This is not legal advice, and you should have a local attorney review your final version.

- **Term:** month to month. Either side can end it with 30 days written notice (email is fine).
- **What is provided:** the lead flow, or the rented site, for the agreed area (city, ZIP codes or radius).
- **Lead definition:** copy the definition above, so there is no argument later.
- **Price and billing:** the price, the billing date (for example the 1st of each month), how to pay, and the late fee, if any. Many owners bill in advance for rentals and in arrears for per-lead.
- **Bad-lead credit:** the policy above.
- **Exclusivity:** the area and the trade. Say that you will not send the same leads to anyone else.
- **Who owns the site:** you do. This includes the domain, the content, the design and the tracking numbers. The contractor gets the right to use them while they are paying. If they leave, the site, the domain and the numbers stay with you.
- **Who owns the contractor's business details:** the contractor owns their name, logo, license number and reviews.
- **No guarantees:** you do not promise any number of leads or any ranking.
- **License and insurance:** the contractor confirms they are licensed and insured where the law requires it, and handles their own estimates, quotes and work. You are not responsible for the work they do.
- **Pausing or ending:** if payments stop, you can pause the routing (the phone number and forms) right away.

---

## How to switch the site to the renter

Everything that sends a call or a request to someone comes from two files in the site, so switching a renter in or out is a short edit. Hand the edits to your AI helper, or do them yourself, then rebuild and publish.

**Phone (calls)** in `src/config/business.ts`:

- `phone` and `phoneRaw`: the number shown on the site, and the digits only used in tap-to-call and text links. Use a tracking number that forwards to the renter's real phone. Change where it forwards in your tracking tool, and you do not need to change the site at all.
- `schemaPhone`: optional. If `phone` is a tracking number and the contractor also has a real main number, put the real number here. It is what search engines see.
- `email`: shown on the site and in its search data. Change it to the renter's email if they want it shown.

**Forms (requests)** in `src/config/forms.ts` (and your hosting settings):

- **Option A, Web3Forms:** `web3formsAccessKey`. Each key sends email to one address. Make a new key at web3forms.com for the renter's email and paste it here. Leads then go straight to them.
- **Option B, CRM embeds:** `contactEmbed`, `surveyEmbed`, `quizEmbed` and `linksContactEmbed`. Paste the renter's own form embed codes, or keep them in your own CRM (so you keep a record of every lead) and forward leads to them.
- **Home page quote form:** the `PUBLIC_GHL_WEBHOOK_URL` setting in your hosting environment variables. Point it at the renter's CRM or your own, then redeploy.

**Business details** in `src/config/business.ts`: `name`, `tagline`, `niche`, `licenseNumber`, `bookingUrl`, `reviewUrl` and `socials` should be the real renter's, once they take over. Only show claims (license, insurance, reviews, years in business) that are true for that business. Never copy a renter's reviews onto a site for another business.

**Steps to hand over**

1. Change the values above.
2. Run `npm run build` and `npm run check-placeholders` and fix anything listed.
3. Publish the site.
4. Place a test call and send a test form from your phone, and make sure the renter received both.
5. Tell the renter where to see the lead log or the report.

**If a renter leaves:** switch the phone forwarding (and the form key) to the next renter, or to your own number, the same day.

Note on honesty: a rented site should not claim to be the renter's company until it is. If the renter is not yet in place, show only true statements about the services and the area.

---

## Checklist

- [ ] Pick the trade and city, and check search volume.
- [ ] Set up the site with a tracking number you control.
- [ ] Test calls and forms end to end.
- [ ] Run the growth playbook for 60 to 90 days and keep the lead log.
- [ ] Build the one-page offer with real numbers.
- [ ] Contact 10 contractors and follow up 3 times each.
- [ ] Sign a simple month to month agreement.
- [ ] Switch phone and form routing to the renter and test.
- [ ] Send the first monthly report.

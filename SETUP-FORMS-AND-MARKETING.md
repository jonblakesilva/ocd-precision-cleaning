# Setup: Survey, Quiz, Link-in-Bio and Social Content

This guide sets up four extras that come with the template:

| Page or tool | Address | What it does |
| --- | --- | --- |
| Satisfaction survey | `/survey` | Asks customers how you did, then shows a big "Leave us a Google review" button to everyone |
| Service quiz | `/quiz` | A short "Find the right service" quiz, with booking and call buttons underneath |
| Link in bio | `/links` | A simple mobile page of buttons for your Instagram, Facebook, TikTok and Google profiles |
| Social content kit | `marketing/social-content/` | 30 everyday posts plus holidays, as a file you upload to your social planner |

## Choose how your forms work

Every form on the site (the quote forms on the home and contact pages, plus survey, quiz and link in bio) uses ONE of two options. You pick in `src/config/forms.ts` with the `formProvider` setting.

| | Option A: Web3Forms | Option B: CRM plus snapshot |
| --- | --- | --- |
| Setting | `formProvider = "web3forms"` | `formProvider = "embed"` |
| Cost | Free plan | Free trial, then a monthly CRM plan |
| Setup time | About 5 minutes | A few hours the first time |
| What happens to a lead | An email lands in your inbox | The lead is saved in your CRM, and follow-up starts on its own |
| Texting and automation | None. You follow up by hand | Missed-call text back, instant text replies, appointment reminders, review requests and more |
| Who it is for | You just want leads in your email and nothing else to manage | You want leads followed up fast, automatically, with everything in one place |

You can start with A and move to B later. Nothing else on the site changes.

Until the option you picked is set up, visitors see a friendly "Call us" box in place of each form. While developing (`npm run dev`) you see a dashed "Form not set up yet" box that says what is missing.

### Option A: Web3Forms (free, no CRM)

1. Go to [web3forms.com](https://web3forms.com) and enter your email. They email you an **access key**.
2. Open `src/config/forms.ts`. Set `formProvider = "web3forms"` and paste the key between the quotes of `web3formsAccessKey`.
3. Run `npm run dev` and send a test from `/contact`, `/survey`, `/quiz` and `/links`. Confirm each test arrives in your email. Each email subject names the form it came from.

Good to know:

- **The access key is public on purpose.** Web3Forms designed it to sit in the page code. It can only send email to you, nothing else. You do not need to hide it.
- Spam is blocked by a hidden "botcheck" field that people never see, plus Web3Forms' own filters. Their free plan has monthly limits, so check their current plan page.
- Each form has an optional, unticked text-message consent box with plain wording and no "Reply STOP" line. Web3Forms does not send texts for you. The box only records that the person agreed, in your email.
- It works on any static host (Cloudflare Pages, Netlify, Vercel). No server needed.
- With Option A, the `*Embed` slots below are ignored.

### Option B: CRM plus done-for-you snapshot ("everything together")

HighLevel is the CRM this template recommends. [Sign up through this link](https://affiliates.gohighlevel.com/?fp_ref=jonathan-blake-llc64&share=kJiKrOhBkfUYhybyo9JL). Signing up through it gives you the extended free trial and loads a ready-made local service **snapshot**, which is a copy of a finished setup. It comes with:

- **Missed-call text back:** if you cannot pick up, the caller gets a text right away.
- **Speed to lead:** a new inquiry gets a text and email within seconds.
- **Appointment reminders:** fewer no-shows.
- **Review requests:** happy customers are asked for a Google review.
- **Referrals, estimates and more.**

*(Affiliate link: the template's creator may earn a commission, at no extra cost to you.)*

Steps:

1. Sign up through the link above. The snapshot loads into your account.
2. Fill in the snapshot's **custom values**: business name, phone number, booking link and review link.
3. Build or copy the forms (survey, quiz, link in bio contact, and a contact or quote form) using the field names in Part 2 below.
4. For each form, copy its **embed code** ("Embed", "Share" or "Website code").
5. Paste each code between the backticks of its slot in `src/config/forms.ts`: `contactEmbed`, `surveyEmbed`, `quizEmbed`, `linksContactEmbed`. Keep `formProvider = "embed"`.
6. Before you send any texts, connect a phone number and register for **A2P** (the carrier approval US businesses need to text customers). Texting will not work well until that is approved.

Any other form tool (Jotform, Typeform, Tally, Google Forms) also works with Option B. Just paste its embed code.

## Part 1: Fill in your links

1. Open `src/config/business.ts`.
2. Set `bookingUrl` (your booking calendar), `reviewUrl` (your direct Google review link), and `storeUrl` (your store, or `""` to hide the button).
3. Fill in `socials` with the full address of each profile you have. Blank ones are hidden.
4. Run `npm run build` then `npm run check-placeholders`. It warns you if a sample link is still in place.

## Part 2: Connect each form (Option B)

For each form, do these four steps. (With Option A, skip this part. The forms are already built in.)

1. In your form tool, build a form with the questions listed below.
2. Copy its embed code (look for "Embed", "Share" or "Website code"). An iframe or a script snippet both work.
3. Paste it between the backticks of the matching slot in `src/config/forms.ts` (the quote form on `/contact` is `contactEmbed`).
4. Run `npm run dev` and check the page.

Until a slot is filled, you will see a dashed setup box while developing. On the live site, visitors see a simple "Call us" button instead, never setup text.

### Survey: `surveyEmbed`, page `/survey`

Form name: **Satisfaction Survey**. Suggested questions and field names:

| Question | Type | Suggested field name |
| --- | --- | --- |
| First name | Short text, required | `first_name` |
| Email or phone (ask for at least one) | Email and phone | `email`, `phone` |
| How likely are you to recommend us? | Rating buttons 0 to 10, required | `satisfaction_score` |
| What went well? | Long text | `survey_went_well` |
| What could be better? | Long text | `survey_could_be_better` |
| Would you recommend us? | Choice: Yes, Maybe, No | `would_recommend` |
| You may share my feedback publicly | Checkbox | `feedback_share_ok` |
| Know someone who could use our help? (optional) | Name and phone | `referral_name`, `referral_phone` |

The "Leave us a Google review" button sits below the form on the page and shows to everyone, whatever their score. You do not need to add it to the form.

### Quiz: `quizEmbed`, page `/quiz`

Form name: **Service Quiz**. One question per screen with a progress bar works best (most form tools have a "multi-step" or "quiz" mode):

| Step | Question | Choices | Suggested field name |
| --- | --- | --- | --- |
| 1 | What do you need? | Your services, plus "Other" | `service_requested` |
| 2 | What type of property? | Home, Business, Rental | `property_type` |
| 3 | When do you need it? | ASAP, Within 2 weeks, Within a month, 1 to 3 months, Just researching | `project_timeline` |
| 4 | Budget range | Under $1,000, $1,000 to $5,000, $5,000 to $15,000, $15,000+, Not sure yet | `budget_range` |
| 5 | Address or zip code | Short text | `project_address` |
| 6 | Contact details | First name, last name, phone, email | `first_name`, `last_name`, `phone`, `email` |

On the last step, add an optional, unticked checkbox (`sms_consent`) with this wording:

> I agree to receive text messages from [your business name] about my request. Message and data rates may apply.

Do not add a "Reply STOP" line. Most CRMs and texting tools add opt-out wording on their own. If your tool does not, add what the law requires for your area.

After the quiz, the page already shows "Book a free estimate" and "Call" buttons, so you can keep your form's own thank-you message short.

### Link in bio contact box: `linksContactEmbed`, page `/links`

Form name: **Link in Bio Contact**. Keep it short:

| Question | Type | Suggested field name |
| --- | --- | --- |
| First name and last name | Short text, required | `first_name`, `last_name` |
| Phone | Phone, required | `phone` |
| Email | Email | `email` |
| Message | Long text | `message` |
| Text message consent (optional, unticked) | Checkbox, same wording as the quiz | `sms_consent` |

### If you use a CRM

Create a custom field for each suggested field name above (type: text, choice or checkbox as listed), and map each form question to it. Then point each form at the follow-up you want:

- **Satisfaction Survey**: your review or feedback follow-up, so low scores reach you quickly.
- **Service Quiz**: tag the contact as a new lead so your instant follow-up (text or call) starts right away.
- **Link in Bio Contact**: tag as a new lead as well.

If a choice value in your form matches a dropdown option in your CRM exactly, the CRM may copy it into that dropdown field. That is helpful when it is intended. For consent boxes, use values like "Consented" and "Declined" rather than Yes and No.

## Part 3: Test every form

1. Run `npm run dev` and open `/survey`, `/quiz` and `/links`.
2. Submit each form once with test details (use your own phone and email).
3. Confirm the test lead shows up in your email (Option A) or your form tool or CRM (Option B), with every answer in the right field.
4. Confirm the thank-you message works and that the "Leave us a Google review" button on `/survey` opens your real review page.
5. Delete your test leads.

## Part 4: Use the link-in-bio page

Set the link in your profile (the "website" or "link" box) to `https://your-domain.com/links` on:

- Instagram (Edit profile, Links)
- Facebook (Page, Edit page info, Website)
- TikTok (Edit profile, Website)
- Google Business Profile (Edit profile, Business information, Website, or add it as a link)

`/survey` and `/links` are hidden from search engines on purpose. `/quiz` is indexed so people can find it.

Handy extras: text or email `/survey` to customers after each job, and add `/quiz` to ads and social posts.

## Part 5: Make the social content calendar

1. Install [Python 3](https://www.python.org/downloads/) if you do not have it.
2. In a terminal, go into the `marketing/social-content` folder.
3. Run the one command shown in `marketing/social-content/README.md` with your own business name, city, trade, three main services, booking link, phone and a start date.
4. You get `<business>-social.csv` (the upload file, 30 everyday posts plus about 24 holidays and season starts, dates worked out automatically each year) and `<business>-photo-list.csv` (which photo goes with each post).
5. In your CRM's Social Planner, upload the CSV, pick your connected accounts and attach photos.
6. Review the calendar and approve it.

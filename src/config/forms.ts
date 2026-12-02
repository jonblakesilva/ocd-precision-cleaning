// ─── Forms ────────────────────────────────────────────────────────────────────
// Pick ONE way to handle every form on the site (contact, quote, survey, quiz, link in bio).
// Full walkthrough, with a comparison table: SETUP-FORMS-AND-MARKETING.md
//
//  "web3forms"  Option A. Free. No CRM. Every submission is emailed to you.
//               Needs a free access key from https://web3forms.com (paste it below).
//  "embed"      Option B. CRM plus done-for-you snapshot (HighLevel recommended).
//               Build each form in your CRM, then paste its embed code in the slots below.
//
// Until the chosen option is set up, visitors see a friendly "Call us" box instead of a broken form.

export const formProvider = "native" as "web3forms" | "embed" | "native";

// Option A: your Web3Forms access key. It is safe to leave in the site code. Web3Forms designed
// access keys to be public, and they only let people send email to YOU. Leave "" until you have it.
export const web3formsAccessKey = "";

// Option B: the HighLevel sign-up link that loads the ready-made local service snapshot.
// Used in the docs and setup notes. (Affiliate link: the template creator may earn a commission.)
export const crmSnapshotLink =
  "https://affiliates.gohighlevel.com/?fp_ref=jonathan-blake-llc64&share=kJiKrOhBkfUYhybyo9JL";

// ─── Option B embed slots ─────────────────────────────────────────────────────
// Paste the embed code from ANY form tool (your CRM, HubSpot, Jotform, Typeform, Google Forms, Tally...)
// between the backticks below. It can be an <iframe> or a <script> snippet; both work.
// Leave a slot empty ("") until you have the code. While it is empty, the page shows a setup box in
// development and a simple "Call us" box on the live site, so visitors never see setup text.
//
// Tip: if the code contains a backtick (`) or ${, ask your form tool for the iframe version instead.

export const forms = {
  // /contact ("Request a free quote" form).
  contactEmbed: `<iframe src="https://links.ocdprecisioncleaning.com/widget/form/qBsPk2JqJZDTolMKysO7" style="width:100%;min-height:760px;border:none;border-radius:8px" id="inline-qBsPk2JqJZDTolMKysO7" data-layout="{'id':'INLINE'}" data-trigger-type="alwaysShow" data-trigger-value="" data-activation-type="alwaysActivated" data-activation-value="" data-deactivation-type="neverDeactivate" data-deactivation-value="" data-form-name="Free Quote Request" data-height="1037" data-layout-iframe-id="inline-qBsPk2JqJZDTolMKysO7" data-form-id="qBsPk2JqJZDTolMKysO7" title="Free quote request form"></iframe><script src="https://links.ocdprecisioncleaning.com/js/form_embed.js" async></script>`,

  // /survey ("How did we do?"). Questions to build are listed in SETUP-FORMS-AND-MARKETING.md.
  surveyEmbed: ``,

  // /quiz ("Find the right service"). Build it as a multi-step form or quiz in your form tool.
  quizEmbed: ``,

  // /links ("Send us a message" box on the link-in-bio page).
  linksContactEmbed: `<iframe src="https://links.ocdprecisioncleaning.com/widget/form/qBsPk2JqJZDTolMKysO7" style="width:100%;min-height:760px;border:none;border-radius:8px" id="inline-qBsPk2JqJZDTolMKysO7" data-layout="{'id':'INLINE'}" data-trigger-type="alwaysShow" data-trigger-value="" data-activation-type="alwaysActivated" data-activation-value="" data-deactivation-type="neverDeactivate" data-deactivation-value="" data-form-name="Free Quote Request" data-height="1037" data-layout-iframe-id="inline-qBsPk2JqJZDTolMKysO7" data-form-id="qBsPk2JqJZDTolMKysO7" title="Free quote request form"></iframe><script src="https://links.ocdprecisioncleaning.com/js/form_embed.js" async></script>`,
};

/** True when Option A is chosen and a real access key has been pasted in. */
export const web3formsReady =
  formProvider === "web3forms" &&
  web3formsAccessKey.trim() !== "" &&
  !web3formsAccessKey.includes("YOUR_");

import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { business } from "@/config/business";

// Generated from src/config/business.ts and your service/location files, so it never goes stale.
export const GET: APIRoute = async ({ site }) => {
  const siteUrl = site?.toString().replace(/\/$/, "") ?? "";
  const services = (await getCollection("services", (s) => !s.data.draft)).sort((a, b) => a.data.order - b.data.order);
  const locations = (await getCollection("locations", (l) => !l.data.draft)).sort((a, b) => a.data.order - b.data.order);
  const posts = (await getCollection("blog", (b) => !b.data.draft && b.data.publishDate <= new Date())).sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());

  const lastUpdated = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Detroit",
  });

  const lines = [
    `# ${business.name}: ${business.niche}`,
    "",
    `> ${business.tagline}`,
    `Last updated: ${lastUpdated}`,
    "",
    "## About",
    `${business.name} (${business.legalName}) is a locally owned residential and commercial cleaning company based in ${business.city}, ${business.state}, serving Northwest Ohio. Owned by Chelsey, Olivia and Donovan. Fully insured. ${business.guaranteeText}: contact us within 24 hours and we reclean the area at no extra cost.`,
    "",
    "## Services",
    ...services.map((s) => `- ${s.data.title}${s.data.priceRange ? ` (${s.data.priceRange})` : ""}: ${s.data.shortDesc} (${siteUrl}/services/${s.data.urlSlug})`),
    "",
    "## Service Area",
    `Based in ${business.city}, ${business.state}. Towns served:`,
    ...locations.map((l: any) => `- ${l.data.city}, ${l.data.state} (${siteUrl}/locations/${l.data.urlSlug})`),
    "",
    "## Contact",
    `- Phone: ${business.phone}`,
    `- Email: ${business.email}`,
    `- Free quote: ${siteUrl}/contact`,
    `- Book online: ${business.bookingUrl}`,
    "",
    "## Key Pages",
    `- AI & search reference page: ${siteUrl}/ai-info`,
    `- Cleaning prices: ${siteUrl}/cleaning-prices`,
    `- Cleaning cost calculator: ${siteUrl}/cleaning-cost-calculator`,
    `- Move-out checklist builder: ${siteUrl}/move-out-checklist-generator`,
    `- Recurring cleaning plans: ${siteUrl}/recurring-cleaning-plans`,
    `- Standard vs. deep vs. move-out cleaning: ${siteUrl}/standard-vs-deep-cleaning`,
    `- Satisfaction promise: ${siteUrl}/warranty`,
    `- Who we serve: ${siteUrl}/who-we-serve`,
    `- Reviews: ${siteUrl}/reviews`,
    `- About the owners: ${siteUrl}/about`,
    `- Accessibility statement: ${siteUrl}/accessibility`,
    ...(posts.length ? ["", "## Blog", ...posts.map((p) => `- ${p.data.title}: ${p.data.snippet} (${siteUrl}/blog/${p.id})`)] : []),
    ...(business.hours.length ? ["", "## Hours", ...business.hours.map((h) => `- ${h}`)] : []),
    "",
    "## Trust Signals",
    `- ${business.reviewSummary}`,
    `- ${business.guaranteeText}`,
    ...business.ctaProof.map((c) => `- ${c}`),
    "",
  ];

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};

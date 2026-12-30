import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { business } from "@/config/business";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function stripPhoneNumbers(text: string): string {
  return text.replace(/\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g, "").replace(/\s{2,}/g, " ").trim();
}

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() || "https://ocdprecisioncleaning.com").replace(/\/$/, "");

  const posts = (
    await getCollection("blog", ({ data }) => !data.draft && data.publishDate <= new Date())
  ).sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());

  const itemsXml = posts
    .map((post) => {
      const postUrl = `${baseUrl}/blog/${post.id}`;
      const imageUrl = post.data.image?.src
        ? post.data.image.src.startsWith("http")
          ? post.data.image.src
          : `${baseUrl}${post.data.image.src.startsWith("/") ? "" : "/"}${post.data.image.src}`
        : "";

      // Build clean, GBP-compliant description (no phone numbers, short separated paragraphs)
      const parts: string[] = [];
      if (post.data.snippet) {
        parts.push(stripPhoneNumbers(post.data.snippet));
      }
      if (Array.isArray(post.data.tldr) && post.data.tldr.length > 0) {
        const bullets = post.data.tldr
          .slice(0, 3)
          .map((item) => `- ${stripPhoneNumbers(item)}`)
          .join("\n");
        parts.push(`Key takeaways:\n\n${bullets}`);
      }
      parts.push(
        `${business.name} is locally owned, fully insured, and serves ${business.city} and Northwest Ohio.`,
      );
      const description = parts.join("\n\n");

      const imageTags = imageUrl
        ? `
      <enclosure url="${escapeXml(imageUrl)}" type="image/webp" length="0" />
      <media:content url="${escapeXml(imageUrl)}" medium="image" type="image/webp" />`
        : "";

      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${escapeXml(postUrl)}</link>
      <guid isPermaLink="true">${escapeXml(postUrl)}</guid>
      <pubDate>${post.data.publishDate.toUTCString()}</pubDate>
      <category>${escapeXml(post.data.category || "Cleaning Tips")}</category>
      <description>${escapeXml(description)}</description>${imageTags}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escapeXml(business.name)} Blog</title>
    <link>${escapeXml(baseUrl)}/blog</link>
    <description>${escapeXml(`Practical house and commercial cleaning tips for homeowners and businesses in ${business.city}, ${business.state} and Northwest Ohio.`)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${escapeXml(baseUrl)}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};

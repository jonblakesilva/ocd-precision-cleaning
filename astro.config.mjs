import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://ocdprecisioncleaning.com",
  // Old site URLs had no trailing slash (/about), so keep them that way: pages build as about.html.
  trailingSlash: "never",
  build: { format: "file" },
  // /survey and /links are noindex, so keep them out of the sitemap too.
  integrations: [mdx(), sitemap({ filter: (page) => !/\/(survey|links|thank-you)\/?$/.test(page) }), icon()],
  vite: {
    plugins: [tailwindcss()],
  },
});

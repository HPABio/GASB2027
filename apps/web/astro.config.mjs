// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

import { readFileSync } from "node:fs";

const site = process.env.PUBLIC_SITE_URL ?? "https://gasb.de";

/** Slugs of pages marked "hide from search engines": left out of the sitemap. */
async function hiddenPageSlugs() {
  const slugs = new Set();
  try {
    const pages = JSON.parse(readFileSync(new URL("../../packages/content/data/pages.json", import.meta.url), "utf8"));
    for (const p of pages) if (p.noindex) slugs.add(p.slug);
  } catch {}
  if (process.env.CMS_URL) {
    try {
      const r = await fetch(`${process.env.CMS_URL.replace(/\/$/, "")}/api/pages?where[noindex][equals]=true&limit=500&depth=0`);
      if (r.ok) for (const p of (await r.json()).docs ?? []) slugs.add(p.slug);
    } catch {}
  }
  return slugs;
}
const hidden = await hiddenPageSlugs();

export default defineConfig({
  site,
  trailingSlash: "always",
  i18n: {
    locales: ["en", "de"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en-US", de: "de-DE" } },
      filter: (url) => {
        // only the page itself (/<slug>/ or /de/<slug>/), not deeper routes
        const parts = new URL(url).pathname.replace(/^\/de(?=\/)/, "").split("/");
        return !(parts.length === 3 && hidden.has(parts[1]));
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    remotePatterns: [{ protocol: "https" }, { protocol: "http", hostname: "localhost" }],
  },
});

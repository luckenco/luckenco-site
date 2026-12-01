import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

const EXCLUDED_SITEMAP_PATHS = new Set([
  "/404/",
  "/agb/",
  "/datenschutz/",
  "/impressum/",
  "/terms/",
]);

// https://astro.build/config
export default defineConfig({
  site: "https://luckenbach.io",
  integrations: [
    sitemap({
      filter: (page) => !EXCLUDED_SITEMAP_PATHS.has(new URL(page).pathname),
    }),
  ],
});

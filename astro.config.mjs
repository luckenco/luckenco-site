import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

const EXCLUDED_SITEMAP_PATHS = new Set([
  "/404",
  "/agb",
  "/datenschutz",
  "/impressum",
  "/legal-notice",
  "/privacy",
  "/terms",
]);

function normalizeSitemapPath(pageUrl) {
  const pathname = new URL(pageUrl).pathname;
  return pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
}

// https://astro.build/config
export default defineConfig({
  site: "https://luckenbach.io",
  trailingSlash: "never",
  build: {
    format: "file",
    inlineStylesheets: "always",
  },
  integrations: [
    {
      name: "local-design-gallery",
      hooks: {
        "astro:config:setup": ({ command, injectRoute }) => {
          if (command !== "dev") return;
          injectRoute({
            pattern: "/design",
            entrypoint: new URL("./src/design.astro", import.meta.url),
          });
        },
      },
    },
    sitemap({
      filter: (page) => !EXCLUDED_SITEMAP_PATHS.has(normalizeSitemapPath(page)),
    }),
  ],
});

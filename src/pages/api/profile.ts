import type { APIRoute } from "astro";
import { SITE_NAME } from "../../consts";
import { venturesAndPartners } from "../../data/work";
import { canonicalUrl, SITE_URL } from "../../lib/seo/schema";

export const prerender = true;

export const GET: APIRoute = () => {
  const payload = {
    name: SITE_NAME,
    job_title: "Principal Systems & AI Engineer",
    description:
      "Principal systems and AI engineer, Fractional Head of AI, and co-founder of Sicher KI and Luckenbach Parzer. Helps founders, CTOs, and managing directors scope, architect, and ship production AI and software systems.",
    location: {
      city: "Tübingen",
      region: "Baden-Württemberg",
      country: "DE",
      remote: true,
      onsite: "on request",
    },
    languages: ["en", "de"],
    email: "c@luckenbach.io",
    highlights: [
      "Reduced 3D Gaussian Splatting training time by 20x for Vertex GmbH",
      "Cut manually reviewed invoices by 52% for VisualRetail Group",
      "Built live voice AI, multi-tenant retrieval, cloud infrastructure, and legacy-system bridges for automotive dealerships (LISA)",
      "93.2% combined benchmark pass rate (~3s per extraction) on a sales-notes-to-CRM extraction pipeline",
      "Co-founder of Sicher KI and Luckenbach Parzer",
    ],
    ventures: venturesAndPartners
      .filter((item) => item.category?.startsWith("Co-founded"))
      .map((item) => ({
        name: item.title,
        role: item.category,
        url: item.href,
        description: item.description,
      })),
    links: {
      website: `${SITE_URL}/`,
      hire_me: canonicalUrl("/hire-me"),
      fractional_head_of_ai: canonicalUrl("/fractional-head-of-ai"),
      work: canonicalUrl("/work"),
      writing: canonicalUrl("/writing"),
      rss: `${SITE_URL}/rss.xml`,
      llms_txt: `${SITE_URL}/llms.txt`,
      sicher_ki: "https://sicher-ki.de/",
      luckenbach_parzer: "https://luckenbachparzer.com/",
      wieland_manifesto: "https://luckenbachparzer.com/wieland-manifesto",
      calendar: "https://cal.com/luckenbach/quick-chat",
      github: "https://github.com/luckenco",
      linkedin: "https://linkedin.com/in/luckenco",
      x: "https://x.com/luckenco",
      youtube: "https://www.youtube.com/@cluckenbach",
    },
  };

  return new Response(`${JSON.stringify(payload, null, 2)}\n`, {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};

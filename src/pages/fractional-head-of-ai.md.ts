import type { APIRoute } from "astro";
import { fractionalFaq } from "../data/faq";
import { SITE_URL } from "../lib/seo/schema";

export const prerender = true;

export const GET: APIRoute = () => {
  const lines = [
    "---",
    'title: "Fractional Head of AI | Constantin Luckenbach"',
    `canonical: "${SITE_URL}/fractional-head-of-ai"`,
    "---",
    "",
    "# Fractional Head of AI",
    "",
    "Part-time AI leadership and hands-on systems engineering for founders, CTOs, and digital agencies—owning roadmap, architecture, build-vs-buy, talent evaluation, and production delivery without hiring a full-time executive too early.",
    "",
    "## Summary",
    "",
    "- **Entry:** Scoped 40-hour starting block.",
    "- **Ongoing:** Monthly retainer when ongoing leadership makes sense.",
    "- **Ownership:** Roadmap, architecture, build-vs-buy, talent evaluation, client scoping, and hands-on production code.",
    "- **Format:** Remote internationally; on-site available across Europe.",
    "- **First step:** Free introductory conversation (https://cal.com/luckenbach/quick-chat or c@luckenbach.io).",
    "",
    `See my [selected production work](${SITE_URL}/work) for examples.`,
    "",
    "Just have a one-off technical question? [Start with a quick call](https://cal.com/luckenbach/quick-chat).",
    "",
    "## Frequently asked questions",
    "",
    ...fractionalFaq.flatMap((entry) => [
      `### ${entry.question}`,
      "",
      entry.answer,
      "",
    ]),
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
};

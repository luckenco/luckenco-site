import type { APIRoute } from "astro";
import { homepageFaq } from "../data/faq";
import { clientSystems, openSourceAndProducts } from "../data/work";
import { SITE_URL } from "../lib/seo/schema";

export const prerender = true;

const selectedIds = new Set([
  "vienna-ai-company",
  "vertex",
  "visualretail-invoice-automation",
  "shapeid",
  "wieland",
]);

export const GET: APIRoute = () => {
  const selected = clientSystems.filter((item) => selectedIds.has(item.id));

  const lines = [
    "---",
    'title: "Constantin Luckenbach — Principal Systems & AI Engineer"',
    `canonical: "${SITE_URL}/"`,
    "---",
    "",
    "# Constantin Luckenbach",
    "",
    "Principal Systems & AI Engineer · Co-founder, Sicher KI.",
    "",
    "Demos are easy. Production systems aren't.",
    "",
    "I help founders, technical leaders, and digital agencies scope, architect, and ship consequential AI and software systems—from the first client meeting to reliable operation in production.",
    "",
    "Recent work includes cutting 3D ML training time **20x** at Vertex GmbH, reducing manual invoice review by **52%** at VisualRetail, and shipping live voice AI, retrieval, and legacy-system bridges for automotive dealerships.",
    "",
    "## When teams bring me in",
    "",
    `1. **Technical Leadership & Partnering** — Fractional Head of AI ([details](${SITE_URL}/fractional-head-of-ai)), architecture reviews, build-vs-buy decisions, engineering-talent evaluation, and joining client/scoping meetings alongside founders and digital agencies.`,
    "2. **Production AI & Operational Data** — Moving voice agents, document workflows, and multi-tenant retrieval past the prototype stage with real evaluation harnesses, deterministic guardrails, and clear data boundaries.",
    "3. **Hard Real-World Integrations** — Connecting modern software to legacy enterprise systems without usable APIs, closed hardware, and on-premises or European hosting requirements.",
    "",
    "## Sicher KI",
    "",
    "Most full consulting, assessment, and implementation engagements happen through [Sicher KI](https://sicher-ki.de/), the two-founder consultancy I run with Philipp Parzer—working directly with leadership and technical teams from scoping to production handover, remotely and on-site.",
    "",
    "## Selected systems",
    "",
    ...selected.flatMap((item) => [
      `### ${item.title}`,
      "",
      ...(item.outcome ? [`**${item.outcome}**`, ""] : []),
      item.description,
      "",
      ...(item.href && item.linkLabel
        ? [`[${item.linkLabel}](${item.href})`, ""]
        : []),
    ]),
    "## Open source & craft",
    "",
    "B.Sc. Computer Science, University of Tübingen (1.0 thesis on Physics-Aware Neural Networks). Bilingual German & English.",
    "",
    ...openSourceAndProducts.map((item) => {
      const label = item.href ? `[${item.title}](${item.href})` : item.title;
      return `- ${label}: ${item.description}`;
    }),
    "",
    "## FAQ",
    "",
    ...homepageFaq.flatMap((entry) => [
      `### ${entry.question}`,
      "",
      entry.answer,
      "",
    ]),
    "## Contact",
    "",
    "- Email: c@luckenbach.io",
    "- [Start a conversation](https://cal.com/luckenbach/quick-chat)",
    "- [Sicher KI](https://sicher-ki.de/)",
    "- [Luckenbach Parzer](https://luckenbachparzer.com/)",
    `- [All work](${SITE_URL}/work)`,
    `- [Writing](${SITE_URL}/writing)`,
    `- [llms.txt](${SITE_URL}/llms.txt)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
};

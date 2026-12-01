import type { APIRoute } from "astro";
import { homepageFaq } from "../data/faq";
import { openSourceAndProducts, projects } from "../data/work";
import { SITE_URL } from "../lib/seo/schema";

export const prerender = true;

const selectedIds = [
  "wieland",
  "vertex",
  "visualretail-invoice-automation",
  "shapeid",
  "vienna-ai-company",
] as const;

export const GET: APIRoute = () => {
  const systemById = new Map(projects.map((item) => [item.id, item]));
  const selected = selectedIds.flatMap((id) => {
    const item = systemById.get(id);
    return item ? [item] : [];
  });

  const lines = [
    "---",
    'title: "Constantin Luckenbach — Principal Systems & AI Engineer"',
    `canonical: "${SITE_URL}/"`,
    "---",
    "",
    "# Constantin Luckenbach",
    "",
    "Principal Systems & AI Engineer.",
    "",
    "Hands-on AI and systems engineering, from first call to handover.",
    "",
    "Engineering with business experience. I help founders, CTOs, and agencies scope, build, and ship reliable AI systems.",
    "",
    "Recent work: speeding up 3D ML training **20x** at Vertex GmbH, cutting manual invoice review by **52%** at VisualRetail, and shipping live voice AI and legacy-system bridges for automotive dealerships.",
    "",
    "## Sicher KI",
    "",
    "For AI assessments, consulting, and full builds, I work with Philipp Parzer through [Sicher KI](https://sicher-ki.de/). You get systems and AI engineering alongside Philipp's product, design, and software skills. When a project needs extra capacity or niche expertise, we pull in specialists from our network.",
    "",
    "## Selected projects",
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
    "## When teams bring me in",
    "",
    `- **Technical Leadership & Partnering**: Fractional Head of AI ([details](${SITE_URL}/fractional-head-of-ai)), architecture reviews, build-vs-buy calls, technical hiring, and joining client and scoping meetings with founders and digital agencies to check feasibility before anyone writes code.`,
    "- **Production AI & Operational Data**: Taking voice agents, document pipelines, and multi-tenant search past the prototype. Proper evals, plain code where rules belong, and strict data and access boundaries.",
    "- **Hard Real-World Integrations**: Connecting modern software to legacy systems without usable APIs, closed hardware, and strict on-premises or European hosting rules.",
    "",
    "## How I work",
    "",
    "- **I build what I advise**: I don't just review plans from the sidelines. I help make the key technical decisions, write the production code, and stay involved until the system is live.",
    "- **The right tool, not just AI**: AI only goes where it genuinely helps. I handle everything else, including permissions and data security, with reliable, standard software.",
    "- **Built so you can replace me**: Open tools, clear docs, and training your engineers along the way. The goal is for your own team to run and extend the system without depending on me.",
    "",
    "## Open source & craft",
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
    "- [See times for a free call](https://cal.com/luckenbach/quick-chat) (10 minutes, no prep needed)",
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

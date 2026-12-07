import type { APIRoute } from "astro";
import { projects } from "../data/work";
import { SITE_URL } from "../lib/seo/schema";

export const prerender = true;

const selectedIds = [
  "vertex",
  "visualretail-invoice-automation",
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
    'title: "Constantin Luckenbach | Principal Systems & AI Engineer"',
    `canonical: "${SITE_URL}/"`,
    "---",
    "",
    "# Constantin Luckenbach",
    "",
    "Principal Systems & AI Engineer · Remote worldwide.",
    "",
    "Production systems, built and hardened.",
    "",
    "I help founders and engineering teams take cloud, data, and AI systems from working prototype to fast, secure production.",
    "",
    "Recent work: accelerating 3D ML training **20x** at Vertex GmbH, cutting manual invoice review by **52%** at VisualRetail, and shipping live voice AI and legacy-system bridges for car dealerships.",
    "",
    "## Selected work",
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
    `[All work & open source](${SITE_URL}/work)`,
    "",
    "## Writing",
    "",
    "- [The Wieland Manifesto](https://luckenbachparzer.com/wieland-manifesto): Why software engineering is shifting toward verifiers, system architecture, and operators working with agents in the field.",
    `- [Fighting forward head posture (kill your nerd neck)](${SITE_URL}/writing/fighting-forward-head-posture): The Great Unshrimpening: a work-in-progress guide to fixing desk posture.`,
    "",
    `[All writing](${SITE_URL}/writing)`,
    "",
    "## Working together",
    "",
    `I take on fixed-scope architecture and hardening reviews, production systems builds, and ongoing engagements. See [Hire me](${SITE_URL}/hire-me) for engagement models, principles, and FAQ.`,
    "",
    "## Implementing AI into your business?",
    "",
    "For end-to-end AI implementation in businesses and full-project delivery, we handle consulting, design, and engineering through [Sicher KI](https://sicher-ki.de/en).",
    "",
    "## Contact",
    "",
    "- Email: c@luckenbach.io",
    `- [Hire me](${SITE_URL}/hire-me)`,
    "- [Book a 10-min call](https://cal.com/luckenbach/quick-chat)",
    "- [Sicher KI](https://sicher-ki.de/en)",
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

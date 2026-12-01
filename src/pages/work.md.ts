import type { APIRoute } from "astro";
import { clientSystems, openSourceAndProducts, partners } from "../data/work";
import { SITE_URL } from "../lib/seo/schema";

export const prerender = true;

export const GET: APIRoute = () => {
  const renderItems = (items: typeof clientSystems) =>
    items.flatMap((item) => [
      `### ${item.title}`,
      "",
      ...(item.category ? [`*${item.category}*`, ""] : []),
      ...(item.outcome ? [`**${item.outcome}**`, ""] : []),
      item.description,
      "",
      ...(item.href && item.linkLabel
        ? [`[${item.linkLabel}](${item.href})`, ""]
        : []),
    ]);

  const lines = [
    "---",
    'title: "Work | Constantin Luckenbach"',
    `canonical: "${SITE_URL}/work"`,
    "---",
    "",
    "# Work — Constantin Luckenbach",
    "",
    "I partner with founders, engineering leaders, and digital agencies on consequential AI and software systems—from technical scoping and architecture through production delivery. For full team engagements, I work through [Sicher KI](https://sicher-ki.de/).",
    "",
    "## Client & Production Systems",
    "",
    ...renderItems(clientSystems),
    "## Open Source & Products",
    "",
    ...renderItems(openSourceAndProducts),
    "## Ventures & Partners",
    "",
    ...renderItems(partners),
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
};

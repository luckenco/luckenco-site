import type { APIRoute } from "astro";
import {
  clientSystems,
  network,
  openSourceAndProducts,
  venturesAndPartners,
} from "../data/work";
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
    "# Work | Constantin Luckenbach",
    "",
    "Taking on select projects in AI systems, automation, and software built for real production constraints. For larger team builds, I work with Philipp Parzer through [Sicher KI](https://sicher-ki.de/en).",
    "",
    "## Client & Production Systems",
    "",
    ...renderItems(clientSystems),
    "## Open Source & Products",
    "",
    ...renderItems(openSourceAndProducts),
    "## Ventures & Partners",
    "",
    ...renderItems(venturesAndPartners),
    "## Network",
    "",
    ...network.map(
      ({ name, href, description }) => `- [${name}](${href}): ${description}`,
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
};

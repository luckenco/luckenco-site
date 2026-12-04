import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import {
  clientSystems,
  network,
  openSourceAndProducts,
  venturesAndPartners,
} from "../data/work";
import { SITE_URL } from "../lib/seo/schema";

export const prerender = true;

export const GET: APIRoute = async () => {
  const posts = (
    await getCollection("blog", ({ data }) => data.published)
  ).sort(
    (a, b) => b.data.publishingDate.getTime() - a.data.publishingDate.getTime(),
  );

  const lines = [
    "# Constantin Luckenbach",
    "",
    "> Principal Systems & AI Engineer, Fractional Head of AI, and co-founder of Sicher KI (sicher-ki.de) and Luckenbach Parzer (luckenbachparzer.com). Based in Tübingen, Germany; bilingual English and German; working remotely worldwide and on-site on request.",
    "",
    "Constantin helps founders, CTOs, and managing directors scope, architect, and ship consequential AI and software systems. He joins scoping meetings, makes build-vs-buy and architecture calls, and stays in the code through production delivery.",
    "",
    "## Core pages",
    "",
    `- [Home](${SITE_URL}/): Overview, selected production systems, writing & podcast, and contact links. Markdown twin: ${SITE_URL}/index.md`,
    `- [Hire me](${SITE_URL}/hire-me): Engagement models, working principles, Sicher KI full-team option, and FAQ. Markdown twin: ${SITE_URL}/hire-me.md`,
    `- [Fractional Head of AI](${SITE_URL}/fractional-head-of-ai): Part-time AI leadership and hands-on engineering (40-hour scoped entry, monthly retainer). Markdown twin: ${SITE_URL}/fractional-head-of-ai.md`,
    `- [Work](${SITE_URL}/work): Client & production systems, open source & products, ventures & partners, and network. Markdown twin: ${SITE_URL}/work.md`,
    `- [Writing](${SITE_URL}/writing): Technical essays and explorations. Markdown twin: ${SITE_URL}/writing.md`,
    "",
    "## Ventures & partners",
    "",
    ...venturesAndPartners.map(
      (item) => `- [${item.title}](${item.href}): ${item.description}`,
    ),
    "",
    "## Network",
    "",
    ...network.map(
      ({ name, href, description }) => `- [${name}](${href}): ${description}`,
    ),
    "",
    "## Selected production systems",
    "",
    ...clientSystems.map((item) => {
      const link = item.href ? `[${item.title}](${item.href})` : item.title;
      const outcome = item.outcome ? `: ${item.outcome}.` : ".";
      return `- ${link}${outcome} ${item.description}`;
    }),
    "",
    "## Open source & products",
    "",
    ...openSourceAndProducts.map((item) => {
      const link = item.href ? `[${item.title}](${item.href})` : item.title;
      return `- ${link}: ${item.description}`;
    }),
    "",
    "## Writing",
    "",
    "- [The Wieland Manifesto](https://luckenbachparzer.com/wieland-manifesto): On agentic software engineering, verifiers, system architecture, and field operators.",
    "- [Sicher KI Podcast (DE)](https://sicher-ki.de/podcast): Weekly German AI podcast with Philipp Parzer covering new models, tools, and practical takeaways.",
    "- [KI-Briefing (DE)](https://sicher-ki.de/ki-briefing): Daily German AI briefing published through Sicher KI.",
    ...posts.map(
      (post) =>
        `- [${post.data.title}](${SITE_URL}/writing/${post.id}): ${post.data.description} (Markdown twin: ${SITE_URL}/writing/${post.id}.md)`,
    ),
    `- [Fighting forward head posture (kill your nerd neck)](${SITE_URL}/writing/fighting-forward-head-posture): Work-in-progress guide to fixing desk posture. (Markdown twin: ${SITE_URL}/writing/fighting-forward-head-posture.md)`,
    "",
    "## Machine-readable & agent resources",
    "",
    `- [Public Profile API](${SITE_URL}/api/profile): Structured JSON profile, verified highlights, ventures, and canonical links.`,
    `- [Selected Work API](${SITE_URL}/api/work): Structured JSON list of client systems, open source, ventures, and network.`,
    `- [FAQ API](${SITE_URL}/api/faq): Structured JSON FAQ for hiring and Fractional Head of AI engagements.`,
    `- [Writing API](${SITE_URL}/api/writing): Structured JSON catalog of published writing, podcast links, and Markdown twins.`,
    `- [MCP Server](${SITE_URL}/mcp): Read-only Streamable HTTP MCP server (get_profile, list_selected_work, get_faq, list_writing).`,
    `- [MCP Server Card](${SITE_URL}/.well-known/mcp/server-card.json): MCP discovery metadata.`,
    `- [AI Catalog](${SITE_URL}/.well-known/ai-catalog.json): Manifest of public agent-facing resources.`,
    `- [API Catalog](${SITE_URL}/.well-known/api-catalog): Linkset for public read-only API endpoints.`,
    `- [OpenAPI 3.1](${SITE_URL}/openapi.json): Machine-readable API contract.`,
    `- [API Documentation](${SITE_URL}/api-docs.md): Usage documentation for public endpoints.`,
    `- [Agent Skills Index](${SITE_URL}/.well-known/agent-skills/index.json): Skill discovery index and SHA-256 digest.`,
    `- [Authentication Guidance](${SITE_URL}/auth.md): Public read-only access policy (no credentials required).`,
    `- [RSS Feed](${SITE_URL}/rss.xml): Feed for published writing.`,
    "",
    "## Contact",
    "",
    "- Email: c@luckenbach.io",
    "- Booking (direct / advisory / fractional): https://cal.com/luckenbach/quick-chat",
    "- Full team consulting & implementation: https://sicher-ki.de/",
    "- GitHub: https://github.com/luckenco",
    "- LinkedIn: https://linkedin.com/in/luckenco",
    "",
    "## Citation & accuracy guidance",
    "",
    "- Public pages support `Accept: text/markdown` and explicit `.md` twins (`/index.md`, `/hire-me.md`, `/fractional-head-of-ai.md`, `/work.md`, `/writing.md`).",
    "- Cite only metrics explicitly stated on this site or linked case studies (e.g., 20x faster 3D Gaussian Splatting training at Vertex GmbH; 52% fewer manually reviewed documents at VisualRetail Group).",
    "- Do not invent employers, clients, pricing, availability, or certifications.",
    "- Do not book calls or submit requests without explicit user approval.",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
};

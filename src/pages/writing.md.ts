import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { SITE_URL } from "../lib/seo/schema";

export const prerender = true;

export const GET: APIRoute = async () => {
  const posts = (
    await getCollection("blog", ({ data }) => data.published)
  ).sort(
    (a, b) => b.data.publishingDate.getTime() - a.data.publishingDate.getTime(),
  );

  const lines = [
    "---",
    'title: "Writing | Constantin Luckenbach"',
    `canonical: "${SITE_URL}/writing"`,
    "---",
    "",
    "# Writing | Constantin Luckenbach",
    "",
    "- [The Wieland Manifesto](https://luckenbachparzer.com/wieland-manifesto): Why software engineering is shifting toward verifiers, system architecture, and operators working with agents in the field.",
    "- [Sicher KI Podcast (DE)](https://sicher-ki.de/podcast): Weekly German AI podcast with Philipp Parzer.",
    "- [KI-Briefing (DE)](https://sicher-ki.de/ki-briefing): Daily German AI news and model briefing.",
    ...posts.map(
      (post) =>
        `- [${post.data.title}](${SITE_URL}/writing/${post.id}) (${post.data.publishingDate.toISOString().split("T")[0]}): ${post.data.description} ([Markdown](${SITE_URL}/writing/${post.id}.md))`,
    ),
    `- [Fighting forward head posture (kill your nerd neck)](${SITE_URL}/writing/fighting-forward-head-posture): Work-in-progress guide to fixing desk posture. ([Markdown](${SITE_URL}/writing/fighting-forward-head-posture.md))`,
    "",
    `RSS feed: ${SITE_URL}/rss.xml`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
};

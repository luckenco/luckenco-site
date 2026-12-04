import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { canonicalUrl, SITE_URL } from "../../lib/seo/schema";

export const prerender = true;

export const GET: APIRoute = async () => {
  const posts = (
    await getCollection("blog", ({ data }) => data.published)
  ).sort(
    (a, b) => b.data.publishingDate.getTime() - a.data.publishingDate.getTime(),
  );

  const payload = {
    rss: `${SITE_URL}/rss.xml`,
    featured: [
      {
        title: "The Wieland Manifesto",
        kind: "manifesto",
        language: "en",
        description:
          "Why software engineering is shifting toward verifiers, system architecture, and operators working with agents in the field.",
        url: "https://luckenbachparzer.com/wieland-manifesto",
      },
      {
        title: "Sicher KI Podcast",
        kind: "podcast",
        language: "de",
        description:
          "Weekly German AI podcast with Philipp Parzer covering new models, tools, and engineering lessons.",
        url: "https://sicher-ki.de/podcast",
      },
      {
        title: "KI-Briefing",
        kind: "briefing",
        language: "de",
        description:
          "Daily German AI news and model briefing published through Sicher KI.",
        url: "https://sicher-ki.de/ki-briefing",
      },
    ],
    articles: [
      ...posts.map((post) => ({
        id: post.id,
        title: post.data.title,
        description: post.data.description,
        published: post.data.publishingDate.toISOString().split("T")[0],
        ...(post.data.updateDate
          ? { updated: post.data.updateDate.toISOString().split("T")[0] }
          : {}),
        url: canonicalUrl(`/writing/${post.id}`),
        markdown_url: `${SITE_URL}/writing/${post.id}.md`,
      })),
      {
        id: "fighting-forward-head-posture",
        title: "Fighting forward head posture (kill your nerd neck)",
        description: "Notes on fixing forward head posture and nerd neck.",
        status: "work in progress",
        published: "2026-06-23",
        updated: "2026-12-01",
        url: canonicalUrl("/writing/fighting-forward-head-posture"),
        markdown_url: `${SITE_URL}/writing/fighting-forward-head-posture.md`,
      },
    ],
  };

  return new Response(`${JSON.stringify(payload, null, 2)}\n`, {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};

import type { APIRoute } from "astro";
import { canonicalUrl } from "../../lib/seo/schema";

export const prerender = true;

export const GET: APIRoute = () => {
  const canonical = canonicalUrl("/writing/fighting-forward-head-posture");
  const lines = [
    "---",
    'title: "Fighting forward head posture (kill your nerd neck)"',
    'description: "Notes on fixing forward head posture and nerd neck."',
    'author: "Constantin Luckenbach"',
    'status: "work in progress"',
    'published: "2026-06-23"',
    'updated: "2026-12-01"',
    `canonical: "${canonical}"`,
    "---",
    "",
    "# Fighting forward head posture (kill your nerd neck)",
    "",
    "Due to spending a lot of time at my desk, I look like an unhealthy shrimp. I want to fix my posture. After scavenging the web for a comprehensive guide and not finding one, I decided to write my own.",
    "",
    "*Status: work in progress.*",
    "",
    "I'll add to this whenever I have the time or feel like it.",
    "",
    "- Video reference: [Huberman on forward head posture](https://www.youtube.com/watch?v=syJYZm5OZhE)",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
};

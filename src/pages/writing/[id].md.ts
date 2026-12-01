import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { SITE_URL } from "../../lib/seo/schema";

export const prerender = true;

export async function getStaticPaths() {
  const posts = await getCollection("blog", ({ data }) => data.published);
  return posts.map((post) => ({
    params: { id: post.id },
    props: { post },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const { post } = props as {
    post: Awaited<ReturnType<typeof getCollection<"blog">>>[number];
  };
  const canonical = `${SITE_URL}/writing/${post.id}`;
  const published = post.data.publishingDate.toISOString().split("T")[0];
  const updated = post.data.updateDate?.toISOString().split("T")[0];

  const frontmatter = [
    "---",
    `title: ${JSON.stringify(post.data.title)}`,
    `description: ${JSON.stringify(post.data.description)}`,
    'author: "Constantin Luckenbach"',
    `published: "${published}"`,
    ...(updated ? [`updated: "${updated}"`] : []),
    `canonical: "${canonical}"`,
    "---",
    "",
  ].join("\n");

  const markdown = `${frontmatter}# ${post.data.title}\n\n${(post.body ?? "").trim()}\n`;

  return new Response(markdown, {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
};

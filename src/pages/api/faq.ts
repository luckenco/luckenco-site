import type { APIRoute } from "astro";
import { homepageFaq } from "../../data/faq";
import { canonicalUrl } from "../../lib/seo/schema";

export const prerender = true;

export const GET: APIRoute = () => {
  const payload = {
    hire_me: homepageFaq.map((entry) => ({
      id: entry.id,
      question: entry.question,
      answer: entry.answer,
      url: `${canonicalUrl("/hire-me")}#${entry.id}`,
    })),
  };

  return new Response(`${JSON.stringify(payload, null, 2)}\n`, {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};

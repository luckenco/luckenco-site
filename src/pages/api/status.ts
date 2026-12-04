import type { APIRoute } from "astro";

export const prerender = true;

export const GET: APIRoute = () => {
  const payload = {
    status: "ok",
    service: "luckenbach-public-api",
    version: "1.1.0",
  };

  return new Response(`${JSON.stringify(payload, null, 2)}\n`, {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};

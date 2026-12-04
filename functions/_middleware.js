const LINK_HEADER = [
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/ai-catalog+json"',
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
  '</openapi.json>; rel="service-desc"; type="application/openapi+json"',
  '</api-docs.md>; rel="service-doc"; type="text/markdown"',
  '</.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"',
].join(", ");

const MARKDOWN_TWINS = new Map([
  ["/", "/index.md"],
  ["/hire-me", "/hire-me.md"],
  ["/work", "/work.md"],
  ["/writing", "/writing.md"],
  ["/fractional-head-of-ai", "/fractional-head-of-ai.md"],
]);

function resolveMarkdownTwin(normalized) {
  const direct = MARKDOWN_TWINS.get(normalized);
  if (direct) return direct;
  if (/^\/writing\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalized)) {
    return `${normalized}.md`;
  }
  return null;
}

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

function quality(accept, type) {
  let best = 0;
  let specificity = -1;
  const [wantedType] = type.split(";");
  const [wantedGroup] = wantedType.split("/");

  for (const part of accept.split(",")) {
    const [range, ...parameters] = part.trim().toLowerCase().split(";");
    let matchSpecificity = -1;

    if (range === wantedType) matchSpecificity = 2;
    if (range === `${wantedGroup}/*`) matchSpecificity = 1;
    if (range === "*/*") matchSpecificity = 0;
    if (matchSpecificity < 0 || matchSpecificity < specificity) continue;

    const q = parameters.find((parameter) => parameter.trim().startsWith("q="));
    const value = q ? Number(q.trim().slice(2)) : 1;
    if (!Number.isFinite(value) || value < 0 || value > 1) continue;

    if (matchSpecificity > specificity || value > best) {
      best = value;
      specificity = matchSpecificity;
    }
  }

  return best;
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (context.request.method !== "GET") {
    return context.next();
  }

  const normalized = normalizePath(url.pathname);
  const twinPath = resolveMarkdownTwin(normalized);
  if (!twinPath) {
    return context.next();
  }

  const isStaticTwin = MARKDOWN_TWINS.has(normalized);
  const accept = context.request.headers.get("accept") ?? "*/*";
  const wantsMarkdown =
    quality(accept, "text/markdown") > quality(accept, "text/html");

  if (wantsMarkdown && context.env?.ASSETS) {
    const twinUrl = new URL(twinPath, url.origin);
    const assetResponse = await context.env.ASSETS.fetch(
      new Request(twinUrl, { method: "GET" }),
    );
    if (assetResponse.ok) {
      const markdown = await assetResponse.text();
      const linkValue = `${LINK_HEADER}, <${twinPath}>; rel="alternate"; type="text/markdown"`;
      return new Response(markdown, {
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          Link: linkValue,
          Vary: "Accept",
          "x-markdown-tokens": String(Math.ceil(markdown.length / 4)),
        },
      });
    }
  }

  const response = await context.next();
  if (!response.ok) {
    return response;
  }

  let hasTwin = isStaticTwin;
  if (!hasTwin && context.env?.ASSETS) {
    const twinUrl = new URL(twinPath, url.origin);
    const probe = await context.env.ASSETS.fetch(
      new Request(twinUrl, { method: "HEAD" }),
    );
    hasTwin = probe.ok;
  }

  const linkValue = hasTwin
    ? `${LINK_HEADER}, <${twinPath}>; rel="alternate"; type="text/markdown"`
    : LINK_HEADER;

  const headers = new Headers(response.headers);
  headers.set("Link", linkValue);
  headers.set("Vary", "Accept");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

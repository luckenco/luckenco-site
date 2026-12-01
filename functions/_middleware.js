const LINK_HEADER = [
  '</.well-known/api-catalog>; rel="api-catalog"',
  '</openapi.json>; rel="service-desc"; type="application/openapi+json"',
  '</api-docs.md>; rel="service-doc"; type="text/markdown"',
  '</.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"',
].join(", ");

const MARKDOWN = `# Constantin Luckenbach

Principal Systems & AI Engineer · Co-founder, Sicher KI.

Demos are easy. Production systems aren't.

I help founders, technical leaders, and digital agencies scope, architect, and ship consequential AI and software systems—from the first client meeting to reliable operation in production.

Recent work includes cutting 3D ML training time **20x** at Vertex GmbH, reducing manual invoice review by **52%** at VisualRetail, and shipping live voice AI, retrieval, and legacy-system bridges for automotive dealerships.

## When teams bring me in

1. **Technical Leadership & Partnering** — Fractional Head of AI, architecture reviews, build-vs-buy decisions, engineering-talent evaluation, and joining client/scoping meetings alongside founders and digital agencies.
2. **Production AI & Operational Data** — Moving voice agents, document workflows, and multi-tenant retrieval past the prototype stage with real evaluation harnesses, deterministic guardrails, and clear data boundaries.
3. **Hard Real-World Integrations** — Connecting modern software to legacy enterprise systems without usable APIs, closed hardware, and on-premises or European hosting requirements.

## Sicher KI

Most full consulting, assessment, and implementation engagements happen through [Sicher KI](https://sicher-ki.de/), the two-founder consultancy I run with Philipp Parzer.

## Selected systems

### LISA

Live German phone reception, multi-tenant retrieval, document ingestion, cloud infrastructure, and zero-trust bridges into legacy dealership software.

[Visit LISA](https://lisa.aicompany.at/)

### Vertex GmbH

Cut 3D Gaussian Splatting training time 20x, built an instant 3D print quoting and containerized slicing backend, and delivered an AI-assisted event system.

[Read case study](https://sicher-ki.de/projekte/vertex-gmbh-3d-und-event-optimierung)

### VisualRetail Group

Stateless invoice automation embedded directly inside Email and SharePoint, cutting manually reviewed documents by 52%.

[Read case study](https://sicher-ki.de/projekte/visualretail-group-hong-kong-rechnungsautomatisierung)

### shapeID

Reverse-engineered a multi-camera 3D body scanner workflow and built capture, cloud GPU reconstruction, and backend infrastructure for private interactive 3D models.

[Visit shapeID](https://shapeid.io/?ref=luckenco)

### WIELAND-1

Mobile-first coding agent environment built with Philipp Parzer for security-conscious teams and operators in the field.

[Read the Wieland Manifesto](https://luckenbachparzer.com/wieland-manifesto)

## Open source & craft

- [rsai.dev](https://rsai.dev?ref=luckenco): Published Rust LLM library with compile-time schema and tool safety.
- [StackScout](https://github.com/luckenco/stackscout): Rust & Tree-sitter semantic call-graph diff daemon for coding-agent review.
- [ttrs](https://github.com/luckenco/ttrs): Local-first time & retainer tracker with one Rust core running natively on SQLite and in Cloudflare Durable Objects.

## Writing

- [The Wieland Manifesto](https://luckenbachparzer.com/wieland-manifesto)
- [Fighting forward head posture (kill your nerd neck)](/writing/fighting-forward-head-posture)
- [All writing](/writing)

## Contact

- Email: c@luckenbach.io
- [Start a conversation](https://cal.com/luckenbach/quick-chat)
- [Sicher KI](https://sicher-ki.de/)
- [Luckenbach Parzer](https://luckenbachparzer.com/)
- [GitHub](https://github.com/luckenco)
- [LinkedIn](https://linkedin.com/in/luckenco)
- [YouTube](https://www.youtube.com/@cluckenbach)
- [Instagram](https://www.instagram.com/constantin.luckenbach)
- [X](https://x.com/luckenco)

## Agent resources

- [API catalog](/.well-known/api-catalog)
- [API documentation](/api-docs.md)
- [OpenAPI description](/openapi.json)
- [Agent skills](/.well-known/agent-skills/index.json)
- [Authentication guidance](/auth.md)
`;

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
  if (url.pathname !== "/" || context.request.method !== "GET") {
    return context.next();
  }

  const accept = context.request.headers.get("accept") ?? "*/*";
  const wantsMarkdown =
    quality(accept, "text/markdown") > quality(accept, "text/html");

  if (wantsMarkdown) {
    return new Response(MARKDOWN, {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Link: LINK_HEADER,
        Vary: "Accept",
        "x-markdown-tokens": String(Math.ceil(MARKDOWN.length / 4)),
      },
    });
  }

  const response = await context.next();
  const headers = new Headers(response.headers);
  headers.set("Link", LINK_HEADER);
  headers.set("Vary", "Accept");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

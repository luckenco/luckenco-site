import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { onRequest as middlewareOnRequest } from "../functions/_middleware.js";
import { onRequest as mcpOnRequest } from "../functions/mcp.js";

const distDir = path.resolve("dist");

function readDist(relativePath) {
  return fs.readFileSync(path.join(distDir, relativePath), "utf8");
}

function createDistAssets() {
  return {
    async fetch(request) {
      const url = new URL(request.url);
      const candidates = [
        path.join(distDir, url.pathname),
        path.join(distDir, `${url.pathname}.html`),
        path.join(distDir, url.pathname, "index.html"),
      ];
      for (const file of candidates) {
        if (fs.existsSync(file) && fs.statSync(file).isFile()) {
          return new Response(
            request.method === "HEAD" ? null : fs.readFileSync(file),
            { status: 200 },
          );
        }
      }
      return new Response("Not Found", { status: 404 });
    },
  };
}

function parseHeadersFile(contents) {
  const rules = [];
  let current = null;
  for (const rawLine of contents.split(/\r?\n/)) {
    const line = rawLine.trimEnd();
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (!rawLine.startsWith(" ") && !rawLine.startsWith("\t")) {
      current = { pattern: line.trim(), headers: [] };
      rules.push(current);
    } else if (current) {
      const colon = line.indexOf(":");
      if (colon > 0) {
        current.headers.push({
          name: line.slice(0, colon).trim().toLowerCase(),
          value: line.slice(colon + 1).trim(),
        });
      }
    }
  }
  return rules;
}

function headersPatternMatches(pattern, pathname) {
  const escaped = pattern
    .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*");
  return new RegExp(`^${escaped}$`).test(pathname);
}

describe("built sitemap, canonicals, and JSON-LD", () => {
  it("emits slashless canonical URLs in sitemap-0.xml without excluded routes", () => {
    const sitemap = readDist("sitemap-0.xml");
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

    assert.deepEqual(
      locs.sort(),
      [
        "https://luckenbach.io/",
        "https://luckenbach.io/fractional-head-of-ai",
        "https://luckenbach.io/hire-me",
        "https://luckenbach.io/work",
        "https://luckenbach.io/writing",
        "https://luckenbach.io/writing/fighting-forward-head-posture",
        "https://luckenbach.io/writing/macos-escape-hatch",
      ].sort(),
    );
  });

  it("emits a single valid JSON-LD @graph and matching canonicals on all indexable pages", () => {
    const pages = [
      [
        "index.html",
        "https://luckenbach.io/",
        ["Person", "Organization", "WebSite", "Service", "ProfilePage"],
      ],
      [
        "hire-me.html",
        "https://luckenbach.io/hire-me",
        ["ContactPage", "Service", "FAQPage", "BreadcrumbList"],
      ],
      [
        "work.html",
        "https://luckenbach.io/work",
        ["CollectionPage", "BreadcrumbList"],
      ],
      [
        "fractional-head-of-ai.html",
        "https://luckenbach.io/fractional-head-of-ai",
        ["WebPage", "Service", "FAQPage", "BreadcrumbList"],
      ],
      [
        "writing.html",
        "https://luckenbach.io/writing",
        ["CollectionPage", "Blog", "BreadcrumbList"],
      ],
      [
        "writing/macos-escape-hatch.html",
        "https://luckenbach.io/writing/macos-escape-hatch",
        ["BlogPosting", "BreadcrumbList"],
      ],
      [
        "writing/fighting-forward-head-posture.html",
        "https://luckenbach.io/writing/fighting-forward-head-posture",
        ["BlogPosting", "BreadcrumbList"],
      ],
    ];

    const introOffers = [];

    for (const [file, expectedCanonical, expectedTypes] of pages) {
      const html = readDist(file);

      const canonicalMatch = html.match(
        /<link rel="canonical" href="([^"]+)">/,
      );
      assert.equal(canonicalMatch?.[1], expectedCanonical, `${file} canonical`);

      const ogUrlMatch = html.match(
        /<meta property="og:url" content="([^"]+)">/,
      );
      assert.equal(ogUrlMatch?.[1], expectedCanonical, `${file} og:url`);

      assert.ok(
        html.includes("modelContext.registerTool"),
        `${file} missing WebMCP`,
      );
      assert.ok(
        html.includes('"hire-me"'),
        `${file} missing hire-me in WebMCP`,
      );

      const scripts = [
        ...html.matchAll(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
        ),
      ];
      assert.equal(scripts.length, 1, `${file} should have 1 JSON-LD script`);

      const graphDoc = JSON.parse(scripts[0][1]);
      assert.equal(graphDoc["@context"], "https://schema.org");
      assert.ok(Array.isArray(graphDoc["@graph"]));

      const types = graphDoc["@graph"].flatMap((node) =>
        Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]],
      );
      for (const expectedType of expectedTypes) {
        assert.ok(
          types.includes(expectedType),
          `${file} missing @type ${expectedType}`,
        );
      }
      assert.ok(
        !types.includes("ProfessionalService"),
        `${file} must not emit ProfessionalService`,
      );

      const person = graphDoc["@graph"].find(
        (node) => node["@id"] === "https://luckenbach.io/#person",
      );
      assert.ok(person, `${file} missing Person node`);
      assert.equal(person.knows.length, 2);
      assert.ok(
        !person.sameAs.some(
          (url) =>
            url.includes("luckenbachparzer.com") ||
            url.includes("sicher-ki.de"),
        ),
        `${file} Person.sameAs must not contain organization URLs`,
      );

      for (const node of graphDoc["@graph"]) {
        if (node["@type"] === "Service") {
          assert.ok(
            !Object.hasOwn(node, "availableLanguage"),
            `${file} Service must not define availableLanguage directly`,
          );
          assert.equal(node.availableChannel?.["@type"], "ServiceChannel");
          assert.deepEqual(node.availableChannel.availableLanguage, [
            "en",
            "de",
          ]);
          for (const offer of node.hasOfferCatalog?.itemListElement ?? []) {
            if (offer.url === "https://cal.com/luckenbach/quick-chat") {
              introOffers.push({ file, offer });
            }
          }
        }
      }

      if (file.startsWith("writing/")) {
        const post = graphDoc["@graph"].find(
          (node) => node["@type"] === "BlogPosting",
        );
        assert.equal(post.mainEntityOfPage?.["@type"], "WebPage");
        assert.equal(post.mainEntityOfPage?.["@id"], expectedCanonical);
        assert.ok(post.datePublished, `${file} missing datePublished`);
        assert.ok(post.dateModified, `${file} missing dateModified`);
        assert.ok(html.includes('property="article:author"'));
      }
    }

    assert.equal(introOffers.length, 2);
    assert.deepEqual(introOffers[0].offer, introOffers[1].offer);
    assert.match(introOffers[0].offer.name, /10-Minute/);
  });

  it("sets de_DE og:locale and omits JSON-LD on noindex German legal pages", () => {
    const html = readDist("impressum.html");
    assert.ok(html.includes('<meta property="og:locale" content="de_DE">'));
    assert.ok(!html.includes("application/ld+json"));
  });

  it("includes lastBuildDate in rss.xml", () => {
    const rss = readDist("rss.xml");
    assert.match(rss, /<lastBuildDate>[^<]+<\/lastBuildDate>/);
  });
});

describe("discovery manifests, _headers, and SKILL.md digest", () => {
  it("matches SKILL.md SHA-256 digest in agent-skills/index.json", () => {
    const skillBytes = fs.readFileSync(
      path.join(
        distDir,
        ".well-known/agent-skills/constantin-profile/SKILL.md",
      ),
    );
    const actualDigest = `sha256:${crypto.createHash("sha256").update(skillBytes).digest("hex")}`;
    const index = JSON.parse(readDist(".well-known/agent-skills/index.json"));
    assert.equal(index.skills[0].digest, actualDigest);
  });

  it("has valid JSON across all built API and discovery files", () => {
    for (const relPath of [
      "api/profile",
      "api/work",
      "api/faq",
      "api/writing",
      "api/status",
      "openapi.json",
      ".well-known/ai-catalog.json",
      ".well-known/api-catalog",
      ".well-known/mcp/server-card.json",
      "_routes.json",
    ]) {
      assert.doesNotThrow(() => JSON.parse(readDist(relPath)), relPath);
    }
  });

  it("never produces duplicate headers from overlapping _headers rules", () => {
    const rules = parseHeadersFile(readDist("_headers"));
    const pathsToCheck = [
      "/",
      "/llms.txt",
      "/rss.xml",
      "/openapi.json",
      "/api/profile",
      "/api/work",
      "/api/faq",
      "/api/writing",
      "/api/status",
      "/index.md",
      "/hire-me.md",
      "/work.md",
      "/writing.md",
      "/fractional-head-of-ai.md",
      "/api-docs.md",
      "/auth.md",
      "/writing/macos-escape-hatch.md",
      "/writing/fighting-forward-head-posture.md",
      "/.well-known/ai-catalog.json",
      "/.well-known/api-catalog",
      "/.well-known/mcp/server-card.json",
      "/.well-known/agent-skills/index.json",
      "/.well-known/agent-skills/constantin-profile/SKILL.md",
    ];

    for (const pathname of pathsToCheck) {
      const counts = new Map();
      for (const rule of rules) {
        if (!headersPatternMatches(rule.pattern, pathname)) continue;
        for (const header of rule.headers) {
          counts.set(header.name, (counts.get(header.name) ?? 0) + 1);
        }
      }
      for (const [headerName, count] of counts.entries()) {
        assert.equal(
          count,
          1,
          `${pathname} matched header "${headerName}" ${count} times in _headers`,
        );
      }
    }
  });
});

describe("MCP server (functions/mcp.js)", () => {
  const env = { ASSETS: createDistAssets() };

  const callMcp = (body, method = "POST") =>
    mcpOnRequest({
      request: new Request("https://luckenbach.io/mcp", {
        method,
        headers: { "Content-Type": "application/json" },
        body:
          method === "POST"
            ? typeof body === "string"
              ? body
              : JSON.stringify(body)
            : undefined,
      }),
      env,
    });

  it("handles OPTIONS CORS and rejects non-POST methods", async () => {
    const optRes = await callMcp(undefined, "OPTIONS");
    assert.equal(optRes.status, 204);
    const allowHeaders = optRes.headers.get("Access-Control-Allow-Headers");
    assert.ok(allowHeaders?.includes("Accept"));
    assert.ok(allowHeaders?.includes("MCP-Session-Id"));

    const getRes = await callMcp(undefined, "GET");
    assert.equal(getRes.status, 405);
  });

  it("validates JSON-RPC 2.0 envelopes and never throws on malformed input", async () => {
    const badJson = await callMcp("{not json");
    assert.equal(badJson.status, 400);
    assert.equal((await badJson.json()).error.code, -32700);

    const numMethod = await callMcp({ jsonrpc: "2.0", id: 3, method: 1 });
    assert.equal(numMethod.status, 400);
    const numMethodBody = await numMethod.json();
    assert.equal(numMethodBody.id, 3);
    assert.equal(numMethodBody.error.code, -32600);

    const emptyObj = await callMcp({});
    assert.equal(emptyObj.status, 400);
    assert.equal((await emptyObj.json()).error.code, -32600);

    const reqWithNotifPrefix = await callMcp({
      jsonrpc: "2.0",
      id: 7,
      method: "notifications/initialized",
    });
    assert.equal(reqWithNotifPrefix.status, 200);
    const notifReqBody = await reqWithNotifPrefix.json();
    assert.equal(notifReqBody.id, 7);
    assert.equal(notifReqBody.error.code, -32601);

    const trueNotif = await callMcp({
      jsonrpc: "2.0",
      method: "notifications/initialized",
    });
    assert.equal(trueNotif.status, 202);
    assert.equal(await trueNotif.text(), "");
  });

  it("matches server-card.json on initialize and returns structuredContent on tools/call", async () => {
    const card = JSON.parse(readDist(".well-known/mcp/server-card.json"));
    const initRes = await callMcp({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
    });
    const initBody = await initRes.json();
    assert.equal(initBody.result.protocolVersion, card.protocolVersion);
    assert.deepEqual(initBody.result.serverInfo, card.serverInfo);
    assert.deepEqual(initBody.result.capabilities, card.capabilities);

    const listRes = await callMcp({
      jsonrpc: "2.0",
      id: 2,
      method: "tools/list",
    });
    const listBody = await listRes.json();
    assert.equal(listBody.result.tools.length, 4);
    for (const tool of listBody.result.tools) {
      assert.equal(tool.annotations.readOnlyHint, true);
      assert.ok(tool.outputSchema);
    }

    for (const name of [
      "get_profile",
      "list_selected_work",
      "get_faq",
      "list_writing",
    ]) {
      const res = await callMcp({
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: { name },
      });
      const body = await res.json();
      assert.ok(!body.result.isError, name);
      assert.equal(typeof body.result.structuredContent, "object");
      assert.equal(
        body.result.content[0].text,
        JSON.stringify(body.result.structuredContent, null, 2),
      );
    }

    const badParams = await callMcp({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: 123 },
    });
    assert.equal(badParams.status, 400);
    assert.equal((await badParams.json()).error.code, -32602);
  });
});

describe("Markdown middleware (functions/_middleware.js)", () => {
  const env = { ASSETS: createDistAssets() };

  it("negotiates text/markdown and emits discovery Link headers for all supported pages", async () => {
    for (const [route, expectedTwin] of [
      ["/", "/index.md"],
      ["/hire-me", "/hire-me.md"],
      ["/work", "/work.md"],
      ["/writing", "/writing.md"],
      ["/fractional-head-of-ai", "/fractional-head-of-ai.md"],
      ["/writing/macos-escape-hatch", "/writing/macos-escape-hatch.md"],
      [
        "/writing/fighting-forward-head-posture",
        "/writing/fighting-forward-head-posture.md",
      ],
    ]) {
      const res = await middlewareOnRequest({
        request: new Request(`https://luckenbach.io${route}`, {
          headers: { Accept: "text/markdown" },
        }),
        env,
        next: () => new Response("<html></html>", { status: 200 }),
      });

      assert.equal(res.status, 200, route);
      assert.equal(
        res.headers.get("content-type"),
        "text/markdown; charset=utf-8",
      );
      assert.equal(res.headers.get("vary"), "Accept");
      assert.ok(res.headers.get("link")?.includes(`<${expectedTwin}>`));
      assert.ok(
        res.headers
          .get("link")
          ?.includes('rel="api-catalog"; type="application/linkset+json"'),
      );
    }
  });

  it("does not emit Link headers on 404 or redirect responses", async () => {
    const notFound = await middlewareOnRequest({
      request: new Request("https://luckenbach.io/writing/does-not-exist", {
        headers: { Accept: "text/html" },
      }),
      env,
      next: () => new Response("Not Found", { status: 404 }),
    });
    assert.equal(notFound.status, 404);
    assert.equal(notFound.headers.get("link"), null);

    const redirect = await middlewareOnRequest({
      request: new Request("https://luckenbach.io/hire-me/", {
        headers: { Accept: "text/html" },
      }),
      env,
      next: () =>
        new Response(null, { status: 308, headers: { Location: "/hire-me" } }),
    });
    assert.equal(redirect.status, 308);
    assert.equal(redirect.headers.get("location"), "/hire-me");
  });
});

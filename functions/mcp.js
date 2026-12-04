const CORS_HEADERS = {
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, MCP-Protocol-Version, MCP-Session-Id",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Origin": "*",
};

const JSON_HEADERS = {
  ...CORS_HEADERS,
  "Content-Type": "application/json; charset=utf-8",
};

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};

const WORK_ITEM_SCHEMA = {
  type: "object",
  required: ["id", "title", "description"],
  properties: {
    id: { type: "string" },
    title: { type: "string" },
    category: { type: "string" },
    outcome: { type: "string" },
    description: { type: "string" },
    url: { type: "string", format: "uri" },
  },
};

const FAQ_ENTRY_SCHEMA = {
  type: "object",
  required: ["id", "question", "answer", "url"],
  properties: {
    id: { type: "string" },
    question: { type: "string" },
    answer: { type: "string" },
    url: { type: "string", format: "uri" },
  },
};

const TOOLS = [
  {
    name: "get_profile",
    title: "Get Constantin Luckenbach Profile",
    description:
      "Get Constantin Luckenbach's public professional profile, location, languages, selected results, ventures, and canonical contact links.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    outputSchema: {
      type: "object",
      required: ["name", "job_title", "description", "highlights", "links"],
      properties: {
        name: { type: "string" },
        job_title: { type: "string" },
        description: { type: "string" },
        location: { type: "object" },
        languages: { type: "array", items: { type: "string" } },
        email: { type: "string", format: "email" },
        highlights: { type: "array", items: { type: "string" } },
        ventures: { type: "array", items: { type: "object" } },
        links: {
          type: "object",
          additionalProperties: { type: "string", format: "uri" },
        },
      },
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_selected_work",
    title: "List Selected Work & Ventures",
    description:
      "List Constantin Luckenbach's client and production systems, open-source projects, ventures, and professional network.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    outputSchema: {
      type: "object",
      required: [
        "client_systems",
        "open_source_and_products",
        "ventures_and_partners",
        "network",
      ],
      properties: {
        client_systems: { type: "array", items: WORK_ITEM_SCHEMA },
        open_source_and_products: { type: "array", items: WORK_ITEM_SCHEMA },
        ventures_and_partners: { type: "array", items: WORK_ITEM_SCHEMA },
        network: {
          type: "array",
          items: {
            type: "object",
            required: ["name", "url", "description"],
            properties: {
              name: { type: "string" },
              url: { type: "string", format: "uri" },
              person_id: { type: "string", format: "uri" },
              description: { type: "string" },
            },
          },
        },
      },
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_faq",
    title: "Get Engagement & Fractional AI FAQ",
    description:
      "Get answers to common questions about working with Constantin directly vs. Sicher KI, Fractional Head of AI scope, pricing/structure, and data compliance.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    outputSchema: {
      type: "object",
      required: ["hire_me", "fractional_head_of_ai"],
      properties: {
        hire_me: { type: "array", items: FAQ_ENTRY_SCHEMA },
        fractional_head_of_ai: { type: "array", items: FAQ_ENTRY_SCHEMA },
      },
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_writing",
    title: "List Writing, Podcast & RSS",
    description:
      "List Constantin Luckenbach's published essays, featured manifesto/podcast/briefing links, Markdown twin URLs, and RSS feed.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    outputSchema: {
      type: "object",
      required: ["rss", "featured", "articles"],
      properties: {
        rss: { type: "string", format: "uri" },
        featured: { type: "array", items: { type: "object" } },
        articles: { type: "array", items: { type: "object" } },
      },
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
];

const TOOL_ENDPOINTS = {
  get_profile: "/api/profile",
  list_selected_work: "/api/work",
  get_faq: "/api/faq",
  list_writing: "/api/writing",
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

function result(id, value) {
  return json({ jsonrpc: "2.0", id, result: value });
}

async function fetchAssetJson(context, path) {
  const origin = new URL(context.request.url).origin;
  const assetUrl = new URL(path, origin);
  const response = await context.env.ASSETS.fetch(
    new Request(assetUrl, { method: "GET" }),
  );
  if (!response.ok) {
    throw new Error(`Failed to load ${path}: ${response.status}`);
  }
  return response.json();
}

export async function onRequest(context) {
  if (context.request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (context.request.method !== "POST") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: { ...JSON_HEADERS, Allow: "POST, OPTIONS" },
    });
  }

  let message;
  try {
    message = await context.request.json();
  } catch {
    return json(
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" },
      },
      400,
    );
  }

  if (!message || typeof message !== "object" || Array.isArray(message)) {
    return json(
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32600, message: "Invalid Request" },
      },
      400,
    );
  }

  const hasId = Object.hasOwn(message, "id");
  const validId =
    !hasId ||
    message.id === null ||
    typeof message.id === "string" ||
    (typeof message.id === "number" && Number.isFinite(message.id));
  const validMethod =
    typeof message.method === "string" && message.method.length > 0;
  const validParams =
    !Object.hasOwn(message, "params") ||
    message.params === undefined ||
    (typeof message.params === "object" && message.params !== null);

  if (message.jsonrpc !== "2.0" || !validId || !validMethod || !validParams) {
    return json(
      {
        jsonrpc: "2.0",
        id: validId && hasId ? message.id : null,
        error: { code: -32600, message: "Invalid Request" },
      },
      400,
    );
  }

  // Per JSON-RPC 2.0, notifications are valid requests that omit `id`.
  if (!hasId) {
    return new Response(null, { status: 202, headers: CORS_HEADERS });
  }

  const { id, method, params } = message;

  if (method === "initialize") {
    return result(id, {
      protocolVersion: "2025-06-18",
      capabilities: {
        tools: {
          listChanged: false,
        },
      },
      serverInfo: {
        name: "luckenbach-public-profile",
        title: "Constantin Luckenbach Public Profile",
        version: "1.1.0",
      },
      instructions:
        "Use these read-only tools for accurate public information about Constantin Luckenbach.",
    });
  }

  if (method === "ping") return result(id, {});
  if (method === "tools/list") return result(id, { tools: TOOLS });

  if (method === "tools/call") {
    if (
      !params ||
      Array.isArray(params) ||
      typeof params.name !== "string" ||
      params.name.length === 0
    ) {
      return json(
        {
          jsonrpc: "2.0",
          id,
          error: { code: -32602, message: "Invalid params" },
        },
        400,
      );
    }

    const endpoint = TOOL_ENDPOINTS[params.name];
    if (!endpoint) {
      return result(id, {
        content: [{ type: "text", text: `Unknown tool: ${params.name}` }],
        isError: true,
      });
    }

    try {
      const data = await fetchAssetJson(context, endpoint);
      return result(id, {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        structuredContent: data,
      });
    } catch (error) {
      return result(id, {
        content: [
          {
            type: "text",
            text: `Failed to load ${params.name}: ${error instanceof Error ? error.message : "unknown error"}`,
          },
        ],
        isError: true,
      });
    }
  }

  return json({
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: "Method not found" },
  });
}

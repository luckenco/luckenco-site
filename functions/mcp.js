const HEADERS = {
  "Access-Control-Allow-Headers": "Content-Type, MCP-Protocol-Version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Origin": "*",
  "Content-Type": "application/json; charset=utf-8",
};

const PROFILE = {
  name: "Constantin Luckenbach",
  description:
    "Principal systems & AI engineer and co-founder of Sicher KI. Helps founders, technical leaders, and digital agencies scope, architect, and ship consequential AI and software systems.",
  highlights: [
    "Reduced 3D Gaussian Splatting training time by 20x for Vertex GmbH",
    "Cut manually reviewed invoices by 52% for VisualRetail Group",
    "Built live voice AI, multi-tenant retrieval, cloud infrastructure, and legacy-system bridges for automotive dealerships (LISA)",
    "Co-founder of Sicher KI and co-creator of WIELAND-1",
  ],
  links: {
    website: "https://luckenbach.io/",
    fractional_head_of_ai: "https://luckenbach.io/fractional-head-of-ai",
    work: "https://luckenbach.io/work",
    writing: "https://luckenbach.io/writing",
    llms_txt: "https://luckenbach.io/llms.txt",
    sicher_ki: "https://sicher-ki.de/",
    luckenbach_parzer: "https://luckenbachparzer.com/",
    wieland_manifesto: "https://luckenbachparzer.com/wieland-manifesto",
    calendar: "https://cal.com/luckenbach/quick-chat",
    github: "https://github.com/luckenco",
    linkedin: "https://linkedin.com/in/luckenco",
  },
};

const WORK = [
  {
    name: "LISA",
    result:
      "Built live German voice reception, multi-tenant retrieval, document ingestion, cloud infrastructure, and zero-trust bridges to legacy dealership software.",
  },
  {
    name: "Vertex GmbH",
    result:
      "Cut 3D Gaussian Splatting training time 20x, built an instant 3D print quoting and containerized slicing backend, and delivered an AI-assisted event system.",
  },
  {
    name: "VisualRetail Group",
    result:
      "Automated invoice processing inside Email and SharePoint, cutting manually reviewed documents by 52%.",
  },
  {
    name: "shapeID",
    result:
      "Reverse-engineered a multi-camera 3D scanner workflow and built capture, GPU reconstruction, and backend infrastructure for private interactive 3D models.",
  },
  {
    name: "WIELAND-1",
    result:
      "Mobile-first coding agent environment built with Philipp Parzer for security-conscious teams (https://luckenbachparzer.com/wieland-manifesto).",
  },
];

const FAQ = [
  {
    topic: "solo-vs-sicher-ki",
    question: "Should I reach out to you directly or through Sicher KI?",
    answer:
      "Reach out directly for Principal Systems & AI Engineering, Fractional Head of AI, technical advisory, or a senior partner joining client scoping and architecture calls. For full end-to-end consulting, assessments, and implementation with a two-founder delivery team, Constantin works with Philipp Parzer through Sicher KI (https://sicher-ki.de/).",
  },
  {
    topic: "agency-partnering",
    question: "Do you work with digital agencies and product studios?",
    answer:
      "Yes. Constantin regularly joins client pitch and feasibility meetings, scopes complex AI or backend work honestly, evaluates options or engineering talent, and delivers the hard systems layer as a technical partner.",
  },
  {
    topic: "how-engagements-start",
    question: "How does a typical engagement start?",
    answer:
      "Every engagement starts with a free introductory call, followed by either a scoped Fractional Head of AI / advisory block (typically 40 hours), an assessment workshop via Sicher KI, or a clearly scoped production implementation.",
  },
  {
    topic: "fractional-head-of-ai",
    question: "What does a Fractional Head of AI actually own?",
    answer:
      "Roadmap, architecture, build-vs-buy decisions (SaaS vs. custom vs. local/EU models), evaluation standards, vendor and engineering-talent assessment, and hands-on production delivery—starting with a scoped 40-hour block and continuing monthly as needed.",
  },
  {
    topic: "remote-and-onsite",
    question: "Where are you based, and do you work internationally?",
    answer:
      "Based in Tübingen, Germany; bilingual in English and German; working remotely internationally and on-site across Europe.",
  },
];

const TOOLS = [
  {
    name: "get_profile",
    description:
      "Get Constantin Luckenbach's public professional profile, selected results, and canonical contact links.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "list_selected_work",
    description:
      "List selected systems projects and concise descriptions of their outcomes.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "get_faq",
    description:
      "Get answers to common questions about working with Constantin directly vs. Sicher KI, agency partnering, Fractional Head of AI scope, and availability.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
];

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: HEADERS });
}

function result(id, value) {
  return json({ jsonrpc: "2.0", id, result: value });
}

export async function onRequest(context) {
  if (context.request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: HEADERS });
  }

  if (context.request.method !== "POST") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: { ...HEADERS, Allow: "POST, OPTIONS" },
    });
  }

  let message;
  try {
    message = await context.request.json();
  } catch {
    return json({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error" },
    });
  }

  const { id = null, method, params } = message;

  if (method === "notifications/initialized") {
    return new Response(null, { status: 202, headers: HEADERS });
  }

  if (method === "initialize") {
    return result(id, {
      protocolVersion: "2025-06-18",
      capabilities: { tools: {} },
      serverInfo: {
        name: "luckenbach-public-profile",
        version: "1.0.0",
      },
      instructions:
        "Use these read-only tools for accurate public information about Constantin Luckenbach.",
    });
  }

  if (method === "ping") return result(id, {});
  if (method === "tools/list") return result(id, { tools: TOOLS });

  if (method === "tools/call") {
    if (params?.name === "get_profile") {
      return result(id, {
        content: [{ type: "text", text: JSON.stringify(PROFILE, null, 2) }],
      });
    }

    if (params?.name === "list_selected_work") {
      return result(id, {
        content: [{ type: "text", text: JSON.stringify(WORK, null, 2) }],
      });
    }

    if (params?.name === "get_faq") {
      return result(id, {
        content: [{ type: "text", text: JSON.stringify(FAQ, null, 2) }],
      });
    }

    return result(id, {
      content: [{ type: "text", text: `Unknown tool: ${params?.name ?? ""}` }],
      isError: true,
    });
  }

  return json({
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: "Method not found" },
  });
}

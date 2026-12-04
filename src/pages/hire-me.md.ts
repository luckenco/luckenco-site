import type { APIRoute } from "astro";
import {
  INTRO_CALL_DURATION_MINUTES,
  INTRO_CALL_TITLE,
  INTRO_CALL_URL,
} from "../consts";
import { homepageFaq } from "../data/faq";
import { SITE_URL } from "../lib/seo/schema";

export const prerender = true;

export const GET: APIRoute = () => {
  const lines = [
    "---",
    'title: "Hire me | Constantin Luckenbach"',
    `canonical: "${SITE_URL}/hire-me"`,
    "---",
    "",
    "# Work with me",
    "",
    "I help founders, CTOs, and managing directors scope, architect, and ship production AI and software systems, either solo, as [Fractional Head of AI](https://luckenbach.io/fractional-head-of-ai), or with a full team through [Sicher KI](https://sicher-ki.de/en).",
    "",
    "## Overview",
    "",
    "- **Base**: Tübingen, Germany",
    "- **Format**: Remote worldwide, on-site on request",
    "- **Who I work with**: Founders, CTOs, and managing directors",
    `- **First step**: ${INTRO_CALL_TITLE}`,
    "",
    "## When teams bring me in",
    "",
    `- **Technical Leadership & Advisory**: Fractional Head of AI ([details](${SITE_URL}/fractional-head-of-ai)), architecture reviews, build-vs-buy calls, and technical hiring. I join customer, board, and scoping meetings with founders and leadership teams to check feasibility before anyone writes code.`,
    "- **Production AI & Operational Data**: Taking voice agents, document pipelines, and multi-tenant search past the prototype. That means proper evals, plain code where rules belong, and strict data and access boundaries.",
    "- **Difficult Real-World Integrations**: Connecting modern software to legacy systems without usable APIs, closed hardware, and strict on-premises or European hosting rules.",
    "",
    "## How I work",
    "",
    "- **I build what I advise**: I don't just review plans from the sidelines. I help make the key technical decisions, write the production code, and stay involved until the system is live.",
    "- **The right tool, not just AI**: AI only goes where it genuinely helps. I handle everything else, including permissions and data security, with reliable, standard software.",
    "- **Built so you can replace me**: Open tools, clear docs, and training your engineers along the way. The goal is for your own team to run and extend the system without depending on me.",
    "",
    "## Need a team to build the whole thing?",
    "",
    "For AI assessments, consulting, and full builds, I work with Philipp Parzer through [Sicher KI](https://sicher-ki.de/en). You get systems and AI engineering alongside Philipp's product, design, and software skills.",
    "",
    "## FAQ",
    "",
    ...homepageFaq.flatMap((entry) => [
      `### ${entry.question}`,
      "",
      entry.answer,
      "",
    ]),
    "## Contact",
    "",
    "- Email: c@luckenbach.io",
    `- [See times for a free call](${INTRO_CALL_URL}) (${INTRO_CALL_DURATION_MINUTES} minutes, no prep needed)`,
    `- [Selected work](${SITE_URL}/work)`,
    `- [Fractional Head of AI](${SITE_URL}/fractional-head-of-ai)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
};

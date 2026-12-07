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
    "I help founders and engineering teams turn cloud, data, and AI prototypes into fast, hardened production systems through fixed-scope reviews, hands-on builds, and ongoing engagements.",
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
    "- **Production & Security Hardening**: Taking working cloud, data, and AI prototypes and hardening them for real traffic or enterprise security reviews. That covers threat modeling, tightening AWS and cloud IAM boundaries, isolating credentials and tenant data, fixing bottlenecks, and opening reference PRs your team can merge directly.",
    "- **Critical Systems & Data Builds**: Shipping production backends, operational data and retrieval pipelines, and GPU or private-hosting workloads with explicit state machines, deterministic tests, and observability built in from day one.",
    "- **Codebase & Coding Environments**: Optimizing repositories, invariants, verification harnesses, and sandboxed coding environments for security and speed, so engineers and coding tools ship faster without leaking credentials or breaking production ([Read the Wieland Manifesto](https://luckenbachparzer.com/wieland-manifesto)).",
    "",
    "## How engagements work",
    "",
    "- **01 · 2-week fixed scope (Architecture & Hardening Review)**: I tear down one real system or engineering setup: architecture, data and credential boundaries, coding and verification harnesses, bottlenecks, and failure modes. You get a concrete plan plus hardened reference PRs, with no obligation to continue.",
    "- **02 · Fixed-scope sprint (Production Build)**: I build and ship one well-defined system inside your infrastructure, backed by deterministic tests, hard code boundaries, and clear acceptance criteria agreed up front. Everything lands directly in your repositories.",
    "- **03 · Monthly (Ongoing Engagement)**: Embedded part-time ownership across architecture, security hardening, coding environments, and critical builds. Regular syncs with your engineers, honest pushback on risky assumptions, and steady knowledge transfer so your team owns the stack long-term.",
    "",
    "## How I work",
    "",
    "- **I build what I advise**: I don't hand over slide decks from the sidelines. I help make the hard technical decisions, push back when assumptions don't hold, write the production code, and stay involved until the system is live.",
    "- **Boundaries in code, not prompts**: AI goes where it genuinely helps. Permissions, secret isolation, data boundaries, and critical business rules live in standard, testable software and infrastructure.",
    "- **Zero lock-in, full ownership**: Open tools, clean repositories, and clear docs from day one. Your engineers understand and own everything I ship, whether I work with you for two weeks or two years.",
    "",
    "## Implementing AI into your business?",
    "",
    "For end-to-end AI implementation in businesses and full-project delivery, we handle consulting, design, and engineering through [Sicher KI](https://sicher-ki.de/en).",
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
    "Send a quick email with your current setup, what's blocked, and what a good outcome looks like (reply within two business days), or book a call:",
    "",
    "- Email: c@luckenbach.io",
    `- [See times for a free call](${INTRO_CALL_URL}) (${INTRO_CALL_DURATION_MINUTES} minutes, no prep needed)`,
    `- [Selected work](${SITE_URL}/work)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
};

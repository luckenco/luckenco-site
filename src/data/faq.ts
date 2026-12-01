export type FaqEntry = {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
};

export const homepageFaq: readonly FaqEntry[] = [
  {
    id: "solo-vs-sicher-ki",
    question: "Should I reach out to you directly or through Sicher KI?",
    answer:
      "Reach out directly if you are looking for a Principal Systems & AI Engineer, a Fractional Head of AI, technical advisory, or a senior partner to join client scoping and architecture calls. For full end-to-end consulting, assessments, and implementation with a two-founder delivery team, I work with Philipp Parzer through Sicher KI (sicher-ki.de). If you are unsure, book a quick call here and we will pick the right setup.",
  },
  {
    id: "agency-partnering",
    question: "Do you work with digital agencies and product studios?",
    answer:
      "Yes. I regularly partner with agencies and product studios—joining client pitch and feasibility meetings, scoping complex AI or backend requirements honestly, evaluating technical options or engineering talent, and building the hard systems layer as a trusted technical partner.",
  },
  {
    id: "how-engagements-start",
    question: "How does a typical engagement start?",
    answer:
      "Every engagement starts with a free introductory conversation to understand your problem, constraints, and existing systems. From there, we either start with a scoped advisory or Fractional Head of AI block (typically 40 hours), an assessment workshop via Sicher KI, or a clearly scoped production implementation.",
  },
  {
    id: "remote-and-onsite",
    question: "Where are you based, and do you work internationally?",
    answer:
      "I am based in Tübingen, Germany, bilingual in English and German, and work with founders and engineering teams internationally as well as across Europe. Most engineering and advisory work runs remotely, with on-site workshops and integration work available when it adds real value.",
  },
] as const;

export const fractionalFaq: readonly FaqEntry[] = [
  {
    id: "what-is-fractional-head-of-ai",
    question: "What does a Fractional Head of AI actually own?",
    answer:
      "Roadmap, architecture, build-vs-buy decisions (SaaS vs. custom implementation vs. local/EU models), evaluation standards, vendor and engineering-talent assessment, and hands-on production delivery—without committing to a full-time executive hire too early.",
  },
  {
    id: "hands-on-code",
    question: "Do you only advise, or do you also write production code?",
    answer:
      "I stay in the code. Architecture diagrams and slide decks are the easy part; I make the consequential technical decisions and build or ship alongside your engineers so the architecture holds up under real traffic and constraints.",
  },
  {
    id: "minimum-scope",
    question: "How is a fractional engagement structured?",
    answer:
      "Most fractional engagements start with a scoped 40-hour block to establish architecture, priorities, and an initial production milestone. If ongoing leadership makes sense after that, we continue on a monthly retainer—and I design handover and documentation from day one so your team is never locked in.",
  },
  {
    id: "data-and-privacy",
    question: "How do you handle sensitive data and compliance constraints?",
    answer:
      "Security and data boundaries are engineered into the system rather than left to prompts. Depending on your requirements, we deploy on your own infrastructure, in European cloud environments, or with vetted model providers under strict access control and PII handling.",
  },
] as const;

export type FaqEntry = {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
};

export const homepageFaq: readonly FaqEntry[] = [
  {
    id: "agency-partnering",
    question: "Do you work with digital agencies and product studios?",
    answer:
      "Yes. I regularly work with agencies and product studios: joining client pitch and feasibility calls, scoping AI and backend requirements honestly, evaluating technical options or candidates, and building the systems layer.",
  },
  {
    id: "how-engagements-start",
    question: "How does a typical engagement start?",
    answer:
      "Every project starts with a free intro call to go through your problem, constraints, and existing systems. From there, we pick either a scoped advisory or Fractional Head of AI block (typically 40 hours), an assessment workshop, or a scoped production build.",
  },
  {
    id: "remote-and-onsite",
    question: "Where are you based, and do you work internationally?",
    answer:
      "I am based in Tübingen, Germany, bilingual in English and German, and work with teams across Europe and internationally. Most work runs remotely, with on-site workshops and integration work when being in the room helps.",
  },
] as const;

export const fractionalFaq: readonly FaqEntry[] = [
  {
    id: "what-is-fractional-head-of-ai",
    question: "What does a Fractional Head of AI actually own?",
    answer:
      "Roadmap, architecture, build-vs-buy decisions (SaaS, custom code, or local/EU models), evaluation standards, vendor and hiring reviews, and hands-on production delivery, without hiring a full-time executive too early.",
  },
  {
    id: "hands-on-code",
    question: "Do you only advise, or do you also write production code?",
    answer:
      "I stay in the code. Slides and architecture diagrams are the easy part. I make the hard technical calls and ship alongside your engineers so the system holds up under real traffic.",
  },
  {
    id: "minimum-scope",
    question: "How is a fractional engagement structured?",
    answer:
      "Most fractional work starts with a scoped 40-hour block to set architecture, priorities, and a first production milestone. If ongoing leadership makes sense after that, we move to a monthly retainer. Handover and docs are built in from day one so your team is never locked in.",
  },
  {
    id: "data-and-privacy",
    question: "How do you handle sensitive data and compliance constraints?",
    answer:
      "Security and data boundaries live in code, not prompts. Depending on your requirements, we deploy on your own infrastructure, in European cloud environments, or with vetted model providers under strict access control and PII handling.",
  },
] as const;

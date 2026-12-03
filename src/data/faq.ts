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
      "Reach out to me directly first. We’ll look at what you’re building together, and if the project needs product, design, or a full delivery team, I’ll suggest bringing in Philipp Parzer and our team at Sicher KI.",
  },
  {
    id: "how-engagements-start",
    question: "How does a typical engagement start?",
    answer:
      "We start with a free call about what you want to get done and how your systems work today. Then we decide what would help most: a workshop to assess your options, part-time technical leadership, or a project to build a specific system.",
  },
  {
    id: "remote-and-onsite",
    question: "Where are you based, and do you work internationally?",
    answer:
      "I’m based in Tübingen, Germany, and work in English and German. I work remotely with teams worldwide and can come on-site on request for workshops or work that’s easier in person.",
  },
] as const;

export const fractionalFaq: readonly FaqEntry[] = [
  {
    id: "what-is-fractional-head-of-ai",
    question: "What does a Fractional Head of AI actually own?",
    answer:
      "I lead the technical work on AI part-time. I help decide what to build first, how it fits your existing systems, and when it makes more sense to buy a tool. I also help you assess vendors and candidates and decide how to test whether the system works.",
  },
  {
    id: "hands-on-code",
    question: "Do you only advise, or do you also write production code?",
    answer:
      "I write production code alongside your engineers. That can mean building a missing piece, fixing what’s blocking a release, or making a prototype reliable enough for real users.",
  },
  {
    id: "working-with-your-team",
    question:
      "Can you work with our existing CTO or engineers? What if we don’t have an AI lead yet?",
    answer:
      "Yes. I lead the AI work we agree on, while your CTO keeps responsibility for the rest of engineering. If you don’t have an AI lead, I can set priorities and lead the first build. Either way, I need a point of contact who knows your systems and can arrange access.",
  },
  {
    id: "minimum-scope",
    question: "How is a fractional engagement structured?",
    answer:
      "Most engagements start with a 40-hour block. Before we begin, we agree on what those hours should accomplish, such as choosing a design for your first AI feature or getting a stalled integration ready to test. You can stop there or continue month to month. Your team keeps the code and documentation.",
  },
  {
    id: "data-and-privacy",
    question: "How do you handle sensitive data and compliance constraints?",
    answer:
      "We decide where your data can go and what the AI needs to see. I enforce those rules in code, rather than asking the AI to follow them. Depending on those rules, we can run the system on your own servers, in a European cloud, or with a model provider that meets your requirements.",
  },
] as const;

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
      "Reach out to me directly for architecture and hardening reviews, critical systems or data builds, or ongoing engagements. For end-to-end AI implementation in businesses and full-project delivery, we handle consulting, design, and engineering through Sicher KI.",
  },
  {
    id: "how-engagements-start",
    question: "How does a typical engagement start?",
    answer:
      "Every engagement starts with a free 10-minute call about your current system, what’s blocked, and what a good outcome looks like. From there I recommend the right container: a fixed-scope 2-week architecture and hardening review (with reference PRs), a fixed-scope production build sprint, or a monthly ongoing engagement.",
  },
  {
    id: "remote-and-onsite",
    question: "Where are you based, and do you work internationally?",
    answer:
      "I’m based in Tübingen, Germany, and work in English and German. I work remotely with teams worldwide and can come on-site on request for workshops or work that’s easier in person.",
  },
] as const;

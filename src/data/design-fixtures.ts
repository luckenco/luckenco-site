import type { FaqEntry } from "./faq";
import type { WorkCardItem } from "./work";

export const worstEmail =
  "bartholomew.fitzgerald@northwind-industries-holdings.example.com";
export const worstAction = "Benachrichtigungseinstellungen";

export const worstWork: WorkCardItem[] = [
  {
    id: "design-reporting",
    title: "Grenzüberschreitende Mehrwertsteuerabrechnung",
    category: "Unternehmensanwendungsintegration",
    outcome: "1,284 invoices reconciled across 18 business units",
    description: "Reconciled invoice data across legacy accounting systems.",
    href: "https://example.com/reporting",
    linkLabel: `${worstAction} ↗`,
  },
  {
    id: "design-review",
    title:
      "Contract review with Đặng Thị Ngọc Hân and Aleksandra Wiśniewska-Kowalczyk",
    description: "Preserved the names and diacritics on every signed contract.",
    inactive: true,
  },
  {
    id: "design-handoff",
    title: "多言語ドキュメントの引き継ぎ 👩🏽‍💻",
    category: "Documentation",
    description: "Moved the handoff notes into one shared repository.",
  },
];

export const missingImageWork: WorkCardItem = {
  ...worstWork[0],
  image: { src: "/missing-design-fixture.webp", width: 2000, height: 400 },
  imageAlt:
    "Invoice reconciliation dashboard showing unmatched supplier records",
};

export const worstFacts = [
  { label: worstAction, value: "Managed by the client’s platform team." },
  { label: "Contact", value: worstEmail },
  { label: "Invoices reconciled", value: "1,284" },
];

export const worstFaq: FaqEntry[] = [
  {
    id: "design-faq-integration",
    question:
      "Can we bring our existing integrations into a phased rollout across all European business units?",
    answer: `Yes. Start with one region and send questions to ${worstEmail}.`,
  },
];

export const worstWriting = [
  {
    href: "/writing/macos-escape-hatch",
    title: "Grenzüberschreitende Mehrwertsteuerabrechnung in Legacy-Systemen",
  },
  { href: "/writing/fighting-forward-head-posture", title: "R" },
  { href: "/writing", title: "引き継ぎガイド: 障害からの復旧 👩🏽‍💻" },
  { href: "/writing", title: "" },
];

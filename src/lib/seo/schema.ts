import type { FaqEntry } from "../../data/faq";
import { network, type WorkCardItem } from "../../data/work";

export const SITE_URL = "https://luckenbach.io";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#service`;
export const SICHER_KI_ORG_ID = "https://sicher-ki.de/#organization";
export const LUCKENBACH_PARZER_ORG_ID =
  "https://luckenbachparzer.com/#organization";
export const PHILIPP_PARZER_URL = "https://www.parzerp.com/";

export type Schema = Record<string, unknown>;

export function serializeSchema(value: Schema | readonly Schema[]): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function canonicalUrl(path: string): string {
  const url = new URL(path, SITE_URL);
  if (url.pathname.endsWith("/index.html")) {
    url.pathname = url.pathname.slice(0, -"/index.html".length) || "/";
  } else if (url.pathname.endsWith(".html")) {
    url.pathname = url.pathname.slice(0, -".html".length) || "/";
  }
  if (url.pathname !== "/" && url.pathname.endsWith("/")) {
    url.pathname = url.pathname.replace(/\/+$/, "");
  }
  return url.href;
}

function siteGraphNodes(): Schema[] {
  const philippParzerRef: Schema = {
    "@type": "Person",
    name: "Philipp Parzer",
    url: PHILIPP_PARZER_URL,
  };

  return [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Constantin Luckenbach",
      url: `${SITE_URL}/`,
      image: {
        "@type": "ImageObject",
        url: `${SITE_URL}/sicher-ki/constantin-luckenbach.webp`,
      },
      email: "mailto:c@luckenbach.io",
      jobTitle: "Principal Systems & AI Engineer",
      description:
        "Principal systems and AI engineer, Fractional Head of AI, and co-founder of Sicher KI and Luckenbach Parzer. Helps founders, CTOs, and managing directors scope, architect, and ship production AI and software systems.",
      knowsLanguage: ["en", "de"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tübingen",
        addressRegion: "Baden-Württemberg",
        addressCountry: "DE",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Eberhard Karls Universität Tübingen",
        url: "https://uni-tuebingen.de/",
      },
      worksFor: { "@id": SICHER_KI_ORG_ID },
      affiliation: [
        { "@id": SICHER_KI_ORG_ID },
        { "@id": LUCKENBACH_PARZER_ORG_ID },
      ],
      knowsAbout: [
        "Production AI Systems",
        "Fractional Head of AI",
        "Forward-Deployed Software Engineering",
        "Voice AI & Real-Time Telephony",
        "Retrieval-Augmented Generation (RAG)",
        "Rust Systems Engineering",
        "Legacy Enterprise Integration",
        "3D Gaussian Splatting & GPU Pipelines",
        "Cloud & Edge Infrastructure",
        "Local and Private AI Deployment",
      ],
      knows: network.map((person) => ({
        ...(person.personId ? { "@id": person.personId } : {}),
        "@type": "Person",
        name: person.name,
        url: person.href,
      })),
      sameAs: [
        "https://github.com/luckenco",
        "https://linkedin.com/in/luckenco",
        "https://x.com/luckenco",
        "https://www.youtube.com/@cluckenbach",
        "https://www.instagram.com/constantin.luckenbach",
      ],
    },
    {
      "@type": "Organization",
      "@id": SICHER_KI_ORG_ID,
      name: "Sicher KI",
      url: "https://sicher-ki.de/",
      description:
        "Two-founder AI and software consultancy by Constantin Luckenbach and Philipp Parzer. AI assessments, custom production systems, local or EU deployments, and Fractional Head of AI.",
      founder: [{ "@id": PERSON_ID }, philippParzerRef],
    },
    {
      "@type": "Organization",
      "@id": LUCKENBACH_PARZER_ORG_ID,
      name: "Luckenbach Parzer",
      url: "https://luckenbachparzer.com/",
      description:
        "Technology venture co-founded by Constantin Luckenbach and Philipp Parzer.",
      founder: [{ "@id": PERSON_ID }, philippParzerRef],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: "Constantin Luckenbach",
      url: `${SITE_URL}/`,
      inLanguage: "en",
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "Service",
      "@id": SERVICE_ID,
      name: "Constantin Luckenbach | Principal Systems & AI Engineering",
      serviceType: "Principal Systems & AI Engineering",
      url: canonicalUrl("/hire-me"),
      description:
        "Fractional Head of AI, technical scoping and architecture, production AI and operational data systems, and difficult legacy or hardware integrations.",
      provider: { "@id": PERSON_ID },
      areaServed: "Worldwide",
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: canonicalUrl("/hire-me"),
        availableLanguage: ["en", "de"],
      },
    },
  ];
}

function stripContext(node: Schema): Schema[] {
  if (Array.isArray(node["@graph"])) {
    return (node["@graph"] as Schema[]).flatMap(stripContext);
  }
  const { "@context": _ignored, ...rest } = node;
  return [rest];
}

export function pageGraphSchema(
  extraSchemas?: Schema | readonly Schema[],
): Schema {
  const extraList = extraSchemas
    ? Array.isArray(extraSchemas)
      ? extraSchemas
      : [extraSchemas]
    : [];
  const extraNodes = extraList.flatMap(stripContext);

  return {
    "@context": "https://schema.org",
    "@graph": [...siteGraphNodes(), ...extraNodes],
  };
}

export function profilePageSchema(): Schema {
  return {
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profile-page`,
    url: `${SITE_URL}/`,
    name: "Constantin Luckenbach | Principal Systems & AI Engineer",
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
}

export interface HireMeEngagement {
  readonly title: string;
  readonly summary: string;
  readonly href?: string;
}

export function hireMePageSchema(
  engagements: readonly HireMeEngagement[],
): Schema[] {
  const url = canonicalUrl("/hire-me");
  const serviceId = `${url}#service`;
  return [
    {
      "@type": "ContactPage",
      "@id": `${url}#page`,
      url,
      name: "Hire me | Constantin Luckenbach",
      description:
        "Work with Constantin Luckenbach on Fractional Head of AI leadership, production AI and systems engineering, or full-team builds through Sicher KI.",
      inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: { "@id": serviceId },
    },
    {
      "@type": "Service",
      "@id": serviceId,
      name: "Consulting, Advisory & Engineering Engagements",
      serviceType: "AI & Systems Engineering Consulting",
      url,
      provider: { "@id": PERSON_ID },
      areaServed: "Worldwide",
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: url,
        availableLanguage: ["en", "de"],
      },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Founders, CTOs, and Managing Directors",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Engagement Options",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Free 10-Minute Intro Call",
            description:
              "Free introductory conversation with Constantin Luckenbach to discuss goals, constraints, and fit.",
            price: "0",
            priceCurrency: "EUR",
            url: "https://cal.com/luckenbach/quick-chat",
          },
          ...engagements.map((engagement) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: engagement.title,
              description: engagement.summary,
              provider: { "@id": PERSON_ID },
              ...(engagement.href
                ? { url: canonicalUrl(engagement.href) }
                : {}),
            },
          })),
        ],
      },
    },
  ];
}

function workItemEntity(
  item: WorkCardItem,
  kind: "client" | "product" | "venture",
): Schema {
  if (kind === "venture") {
    const orgId =
      item.id === "partner-sicher-ki"
        ? SICHER_KI_ORG_ID
        : item.id === "partner-luckenbach-parzer"
          ? LUCKENBACH_PARZER_ORG_ID
          : undefined;
    return {
      "@type": "Organization",
      ...(orgId ? { "@id": orgId } : {}),
      name: item.title,
      description: item.description,
      ...(item.href ? { url: item.href } : {}),
    };
  }

  if (kind === "product") {
    if (item.category === "iOS App") {
      return {
        "@type": "MobileApplication",
        name: item.title,
        operatingSystem: "iOS",
        applicationCategory: "HealthApplication",
        description: item.description,
        creator: { "@id": PERSON_ID },
        ...(item.href ? { url: item.href } : {}),
      };
    }

    const isOpenSource = Boolean(
      item.href?.includes("github.com") ||
        item.category === "Open Source Library",
    );
    return {
      "@type": isOpenSource ? "SoftwareSourceCode" : "SoftwareApplication",
      name: item.title,
      description: item.description,
      author: { "@id": PERSON_ID },
      ...(item.href ? { url: item.href } : {}),
      ...(item.href?.includes("github.com")
        ? { codeRepository: item.href }
        : {}),
    };
  }

  return {
    "@type": "CreativeWork",
    name: item.title,
    description: item.outcome
      ? `${item.outcome}. ${item.description}`
      : item.description,
    creator: { "@id": PERSON_ID },
    ...(item.href ? { url: item.href } : {}),
  };
}

export interface WorkCollectionInput {
  readonly clientSystems: readonly WorkCardItem[];
  readonly openSourceAndProducts: readonly WorkCardItem[];
  readonly venturesAndPartners: readonly WorkCardItem[];
}

export function workCollectionSchema(input: WorkCollectionInput): Schema {
  const url = canonicalUrl("/work");
  const allEntries: {
    item: WorkCardItem;
    kind: "client" | "product" | "venture";
  }[] = [
    ...input.clientSystems.map((item) => ({ item, kind: "client" as const })),
    ...input.openSourceAndProducts.map((item) => ({
      item,
      kind: "product" as const,
    })),
    ...input.venturesAndPartners.map((item) => ({
      item,
      kind: "venture" as const,
    })),
  ];

  return {
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    url,
    name: "Work | Constantin Luckenbach",
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: allEntries.length,
      itemListElement: allEntries.map(({ item, kind }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: workItemEntity(item, kind),
      })),
    },
  };
}

export interface WritingCollectionEntry {
  readonly path: string;
  readonly title: string;
  readonly description?: string;
  readonly publishedTime?: string;
}

export function writingCollectionSchema(
  entries: readonly WritingCollectionEntry[],
): Schema {
  const url = canonicalUrl("/writing");
  return {
    "@type": ["CollectionPage", "Blog"],
    "@id": `${url}#page`,
    url,
    name: "Writing | Constantin Luckenbach",
    description: "Writing and explorations by Constantin Luckenbach.",
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: entries.length,
      itemListElement: entries.map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "BlogPosting",
          "@id": `${canonicalUrl(entry.path)}#article`,
          headline: entry.title,
          url: canonicalUrl(entry.path),
          author: { "@id": PERSON_ID },
          ...(entry.description ? { description: entry.description } : {}),
          ...(entry.publishedTime
            ? { datePublished: entry.publishedTime }
            : {}),
        },
      })),
    },
  };
}

export function fractionalServiceSchema(): Schema[] {
  const url = canonicalUrl("/fractional-head-of-ai");
  const serviceId = `${url}#service`;
  return [
    {
      "@type": "WebPage",
      "@id": `${url}#page`,
      url,
      name: "Fractional Head of AI | Constantin Luckenbach",
      description:
        "Part-time AI leadership and hands-on systems engineering for founders, CTOs, and managing directors: roadmap, architecture, build-vs-buy, talent evaluation, and production delivery.",
      inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": serviceId },
    },
    {
      "@type": "Service",
      "@id": serviceId,
      name: "Fractional Head of AI",
      url,
      serviceType: "Fractional Head of AI & Principal AI Architecture",
      description:
        "Part-time AI leadership and hands-on systems engineering for founders, CTOs, and managing directors: roadmap, architecture, build-vs-buy, evaluation standards, talent assessment, and production implementation.",
      provider: { "@id": PERSON_ID },
      areaServed: "Worldwide",
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: url,
        availableLanguage: ["en", "de"],
      },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Founders, CTOs, and Managing Directors",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Fractional Head of AI Engagement Structure",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Free Introductory Call",
            description:
              "Free 30-minute conversation to understand goals, systems, and constraints, and confirm whether a fractional role is the right fit.",
            price: "0",
            priceCurrency: "EUR",
            url: "https://cal.com/luckenbach/quick-chat",
          },
          {
            "@type": "Offer",
            name: "40-Hour Scoped Starting Block",
            description:
              "Scoped initial block covering architecture alignment, highest-leverage use cases, build-vs-buy decisions, and an initial production milestone or technical unblock.",
          },
          {
            "@type": "Offer",
            name: "Monthly Fractional Retainer",
            description:
              "Ongoing part-time AI leadership and hands-on engineering with clean handover and no lock-in.",
          },
        ],
      },
    },
  ];
}

export function faqSchema(path: string, entries: readonly FaqEntry[]): Schema {
  const url = canonicalUrl(path);
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      "@id": `${url}#${entry.id}`,
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };
}

export function breadcrumbSchema(
  items: readonly { readonly name: string; readonly path: string }[],
): Schema {
  const lastPath = items.at(-1)?.path ?? "/";
  return {
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl(lastPath)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export interface ArticleSchemaInput {
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly image?: string;
  readonly wordCount?: number;
  readonly publishedTime?: string;
  readonly modifiedTime?: string;
}

export function articleSchema(input: ArticleSchemaInput): Schema {
  const url = canonicalUrl(input.path);
  const imageUrl = input.image
    ? new URL(input.image, SITE_URL).href
    : `${SITE_URL}/brand/og-default.png`;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: input.title,
    description: input.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
    image: imageUrl,
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    ...(input.wordCount ? { wordCount: input.wordCount } : {}),
    ...(input.publishedTime ? { datePublished: input.publishedTime } : {}),
    ...(input.modifiedTime || input.publishedTime
      ? { dateModified: input.modifiedTime ?? input.publishedTime }
      : {}),
  };
}

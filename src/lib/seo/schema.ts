import type { FaqEntry } from "../../data/faq";
import { network, type WorkCardItem } from "../../data/work";

export const SITE_URL = "https://luckenbach.io";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#service`;
export const SICHER_KI_ORG_ID = "https://sicher-ki.de/#organization";

export type Schema = Record<string, unknown>;

export function serializeSchema(value: Schema | readonly Schema[]): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function canonicalUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

export function siteSchema(): Schema {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Constantin Luckenbach",
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/sicher-ki/constantin-luckenbach.webp`,
        email: "mailto:c@luckenbach.io",
        jobTitle: "Principal Systems & AI Engineer",
        description:
          "Principal systems and AI engineer, Fractional Head of AI, and co-founder of Sicher KI and Luckenbach Parzer. Helps founders, technical leaders, and digital agencies scope, architect, and ship production AI and software systems.",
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
        worksFor: {
          "@type": "Organization",
          "@id": SICHER_KI_ORG_ID,
          name: "Sicher KI",
          url: "https://sicher-ki.de/",
        },
        affiliation: [
          {
            "@type": "Organization",
            "@id": SICHER_KI_ORG_ID,
            name: "Sicher KI",
            url: "https://sicher-ki.de/",
          },
          {
            "@type": "Organization",
            name: "Luckenbach Parzer",
            url: "https://luckenbachparzer.com/",
          },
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
        sameAs: [
          "https://github.com/luckenco",
          "https://linkedin.com/in/luckenco",
          "https://x.com/luckenco",
          "https://www.youtube.com/@cluckenbach",
          "https://www.instagram.com/constantin.luckenbach",
          "https://sicher-ki.de/about",
          "https://luckenbachparzer.com/",
        ],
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
        "@type": "ProfessionalService",
        "@id": SERVICE_ID,
        name: "Constantin Luckenbach — Principal Systems & AI Engineering",
        url: `${SITE_URL}/`,
        description:
          "Fractional Head of AI, technical scoping and architecture, production AI and operational data systems, and hard legacy or hardware integrations.",
        provider: { "@id": PERSON_ID },
        areaServed: ["Europe", "International"],
        availableLanguage: ["English", "German"],
      },
    ],
  };
}

export function profilePageSchema(): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profile-page`,
    url: `${SITE_URL}/`,
    name: "Constantin Luckenbach — Principal Systems & AI Engineer",
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@id": PERSON_ID,
      "@type": "Person",
      knows: network.map(({ name, href, personId }) => ({
        "@id": personId,
        "@type": "Person",
        name,
        url: href,
      })),
    },
  };
}

export function workCollectionSchema(items: readonly WorkCardItem[]): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/work#page`,
    url: `${SITE_URL}/work`,
    name: "Work | Constantin Luckenbach",
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        description: item.description,
        ...(item.href ? { url: item.href } : {}),
      })),
    },
  };
}

export function fractionalServiceSchema(): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/fractional-head-of-ai#service`,
    name: "Fractional Head of AI",
    url: `${SITE_URL}/fractional-head-of-ai`,
    serviceType: "Fractional Head of AI & Principal AI Architecture",
    description:
      "Part-time AI leadership and hands-on systems engineering for founders, CTOs, and digital agencies: roadmap, architecture, build-vs-buy, evaluation standards, talent assessment, and production implementation.",
    provider: { "@id": PERSON_ID },
    areaServed: ["Europe", "International"],
    availableLanguage: ["English", "German"],
  };
}

export function faqSchema(path: string, entries: readonly FaqEntry[]): Schema {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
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
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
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
  readonly publishedTime?: string;
  readonly modifiedTime?: string;
}

export function articleSchema(input: ArticleSchemaInput): Schema {
  const url = canonicalUrl(input.path);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: input.title,
    description: input.description,
    inLanguage: "en",
    mainEntityOfPage: url,
    url,
    image: `${SITE_URL}/brand/og-default.png`,
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    ...(input.publishedTime ? { datePublished: input.publishedTime } : {}),
    ...(input.modifiedTime || input.publishedTime
      ? { dateModified: input.modifiedTime ?? input.publishedTime }
      : {}),
  };
}

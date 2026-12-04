import type { ImageMetadata } from "astro";
import adlerImage from "../assets/work/adler.png";
import lisaImage from "../assets/work/lisa.png";
import luckenbachParzerImage from "../assets/work/luckenbach-parzer.png";
import rsaiImage from "../assets/work/rsai.png";
import shapeImage from "../assets/work/shape.png";
import sicherImage from "../assets/work/sicher.png";

export type WorkCardItem = {
  id: string;
  title: string;
  category?: string;
  outcome?: string;
  description: string;
  href?: string;
  linkLabel?: string;
  inactive?: boolean;
  image?:
    | ImageMetadata
    | { src: string; width: number; height: number; format?: never };
  imageAlt?: string;
};

export const clientSystems: WorkCardItem[] = [
  {
    id: "vertex",
    title: "Vertex GmbH",
    category: "3D Scanning & Printing",
    outcome: "3D model training in 1/20 of the original time",
    description:
      "Vertex’s scanner processed 3D captures locally, and training was slow. I connected the closed scanner system to cloud GPUs and sped up Gaussian Splatting training. I also built instant 3D print quotes and an AI-assisted event operations system.",
    href: "https://sicher-ki.de/projekte/vertex-gmbh-3d-und-event-optimierung",
    linkLabel: "Read case study →",
  },
  {
    id: "visualretail-invoice-automation",
    title: "VisualRetail Group",
    category: "Operations Automation",
    outcome: "52% fewer documents requiring manual review",
    description:
      "The team spent time manually checking trade invoices. I built a pipeline that checks invoice prices against the company’s price lists and sends exceptions to the team, inside the email and SharePoint workflow they already used.",
    href: "https://sicher-ki.de/projekte/visualretail-group-hong-kong-rechnungsautomatisierung",
    linkLabel: "Read case study →",
  },
  {
    id: "vienna-ai-company",
    title: "LISA",
    category: "Automotive AI Platform",
    outcome:
      "Live phone reception, multi-tenant retrieval, and legacy DMS bridges",
    description:
      "Backed by automotive-industry investors, LISA moved from demos into live dealership pilots. I built the German voice call system and eval harness, knowledge retrieval and document ingestion, AWS infrastructure, and a zero-trust bridge to legacy dealership software without a usable API.",
    image: lisaImage,
    imageAlt: "LISA logo",
    href: "https://lisa.aicompany.at/",
    linkLabel: "Visit LISA →",
  },
  {
    id: "shapeid",
    title: "shapeID",
    category: "Hardware-to-Cloud 3D",
    outcome: "View a private, interactive 3D body scan on your phone",
    description:
      "I connected a multi-camera body scanner to the mobile app by building the desktop capture controller, cloud GPU reconstruction pipeline, and backend that delivers the finished model.",
    image: shapeImage,
    imageAlt: "shapeID logo",
    href: "https://shapeid.io/?ref=luckenco",
    linkLabel: "Visit shapeID →",
  },
  {
    id: "steriscan",
    title: "SteriScan & Local Clinical AI",
    category: "On-Premises Healthcare",
    outcome: "Track sterilization tasks on the clinic’s own infrastructure",
    description:
      "I extended the clinic’s tracking system so staff can scan a station’s QR code, identify themselves with a tap, and record completed tasks. I also helped set up an AI research tool that processes documents on-site rather than sending them to an external AI service.",
    href: "https://sicher-ki.de/projekte/zahnarztpraxis-im-businesspark-qm-automatisierung-und-lokale-ki",
    linkLabel: "Read case study →",
  },
  {
    id: "swiss-proptech",
    title: "Swiss PropTech Systems",
    category: "Real Estate Data & Platform",
    outcome: "Rent analysis, natural-hazard data, and fewer duplicate listings",
    description:
      "As tech lead, I built workflows for analyzing rents, a client library for accessing natural-hazard data, and a system to identify duplicate property listings across Switzerland.",
  },
  {
    id: "sales-to-crm-ai-agent",
    title: "Sales Notes to CRM",
    category: "AI Extraction & Evaluation",
    outcome: "93.2% combined benchmark pass rate, about 3s per extraction",
    description:
      "I built a pipeline that turns free-form sales notes into structured CRM records, with automated tests to compare models and check whether the extracted records were complete.",
  },
];

export const openSourceAndProducts: WorkCardItem[] = [
  {
    id: "repsquid",
    title: "Repsquid",
    category: "iOS App",
    outcome: "Fast, distraction-free workout tracking on iPhone",
    description:
      "An iPhone workout tracker built to stay out of your way at the gym. Log sets and rest timers straight from the Lock Screen, with your training history synced across devices.",
    href: "https://repsquid.com/",
    linkLabel: "Visit Repsquid →",
  },
  {
    id: "stackscout",
    title: "StackScout",
    category: "Developer Tool",
    outcome: "See what AI-written changes touch beyond the diff",
    description:
      "StackScout compares which functions call one another before and after a code change, so reviewers can spot changes a line-by-line diff doesn’t make obvious.",
    href: "https://github.com/luckenco/stackscout",
    linkLabel: "View on GitHub →",
  },
  {
    id: "ttrs",
    title: "ttrs",
    category: "Productivity Tool",
    outcome: "Offline-first time and retainer tracking",
    description:
      "Log hours and track retainers without an internet connection. ttrs syncs across devices and keeps automatic backups.",
    href: "https://github.com/luckenco/ttrs",
    linkLabel: "View on GitHub →",
  },
  {
    id: "rsai",
    title: "rsai.dev",
    category: "Open Source Library",
    outcome: "Safer, more predictable AI integrations in Rust",
    description:
      "An open-source Rust library that makes AI model outputs and tool calls predictable. Catches mismatched data shapes before code ships and keeps agent loops from running away.",
    image: rsaiImage,
    imageAlt: "rsai.dev logo",
    href: "https://rsai.dev?ref=luckenco",
    linkLabel: "View rsai.dev →",
  },
];

const wieland: WorkCardItem = {
  id: "wieland",
  title: "WIELAND-1",
  category: "Venture Project · Developer Tools",
  outcome: "Run cloud coding agents from a phone",
  description:
    "I co-created WIELAND-1 with Philipp Parzer for developers working away from their desks. Agents run in isolated cloud environments with limited credentials, and the mobile interface supports dictation.",
  href: "https://luckenbachparzer.com/wieland-manifesto",
  linkLabel: "Read the Wieland Manifesto →",
};

export const venturesAndPartners: WorkCardItem[] = [
  {
    id: "partner-sicher-ki",
    title: "Sicher KI",
    category: "Co-founded Consultancy",
    description:
      "Two-founder AI and software consultancy with Philipp Parzer. AI assessments, custom production systems, local or EU deployments, and Fractional Head of AI.",
    image: sicherImage,
    imageAlt: "Sicher KI logo",
    href: "https://www.sicher-ki.de/",
    linkLabel: "Visit sicher-ki.de →",
  },
  {
    id: "partner-luckenbach-parzer",
    title: "Luckenbach Parzer",
    category: "Co-founded Venture",
    description:
      "I co-founded this venture with Philipp Parzer. Our projects include MIMIR-1, a system for terrain reconstruction and training simulation.",
    image: luckenbachParzerImage,
    imageAlt: "Luckenbach Parzer website screenshot",
    href: "https://luckenbachparzer.com/",
    linkLabel: "Visit luckenbachparzer.com →",
  },
  {
    id: "partner-adler-studio",
    title: "adler.studio",
    category: "Partner Studio",
    description:
      "Vienna-based product and design studio founded by Philipp Parzer. Long-term partner across client platforms, 3D products, and Sicher KI.",
    image: adlerImage,
    imageAlt: "adler.studio logo",
    href: "https://www.adler.studio/?ref=luckenbach",
    linkLabel: "Visit adler.studio →",
  },
];

export const network = [
  {
    name: "Philipp Parzer",
    href: "https://www.parzerp.com/",
    description:
      "Software engineer and designer. Co-founder of Sicher KI and Luckenbach Parzer.",
  },
  {
    name: "Phil Filippak",
    href: "https://blisstweeting.xyz",
    personId: "https://blisstweeting.xyz/#person",
    description:
      "Engineer, writer, philosopher. Turns vague ideas into buildable plans.",
  },
];

export const projects: WorkCardItem[] = [
  ...clientSystems,
  ...openSourceAndProducts,
  wieland,
];

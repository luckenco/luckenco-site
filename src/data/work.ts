export type WorkCardItem = {
  id: string;
  title: string;
  category?: string;
  outcome?: string;
  description: string;
  href?: string;
  linkLabel?: string;
  inactive?: boolean;
  image?: string;
  imageAlt?: string;
};

export const clientSystems: WorkCardItem[] = [
  {
    id: "vienna-ai-company",
    title: "LISA",
    category: "Automotive AI Platform",
    outcome:
      "Live phone reception, multi-tenant retrieval, and legacy DMS bridges",
    description:
      "Helped move an investor-backed automotive AI platform from demos into live dealership pilots—owning the German voice call system and evaluation harness, core knowledge retrieval and document ingestion, cloud infrastructure, and zero-trust bridges into legacy dealership software without usable APIs.",
    image: "/img/lisa.png",
    imageAlt: "LISA logo",
    href: "https://lisa.aicompany.at/",
    linkLabel: "Visit LISA →",
  },
  {
    id: "vertex",
    title: "Vertex GmbH",
    category: "3D ML & Print Commerce",
    outcome: "20× faster 3D training · ~41% faster container slicing benchmark",
    description:
      "Cut 3D Gaussian Splatting training time by a factor of 20 by connecting a closed 3D scanner workflow to cloud GPU pipelines, built an instant 3D print quoting and containerized slicing backend, and delivered an AI-assisted event operations system.",
    href: "https://sicher-ki.de/projekte/vertex-gmbh-3d-und-event-optimierung",
    linkLabel: "Read case study →",
  },
  {
    id: "visualretail-invoice-automation",
    title: "VisualRetail Group",
    category: "Operations Automation",
    outcome: "52% fewer documents requiring manual review",
    description:
      "Built a stateless Rust and Azure Document Intelligence invoice pipeline embedded directly inside Email and SharePoint—reconciling international trade documents against ERP price lists and routing only edge cases to the team.",
    href: "https://sicher-ki.de/projekte/visualretail-group-hong-kong-rechnungsautomatisierung",
    linkLabel: "Read case study →",
  },
  {
    id: "shapeid",
    title: "shapeID",
    category: "Hardware-to-Cloud 3D",
    outcome: "End-to-end capture, GPU reconstruction, and mobile platform",
    description:
      "Reverse-engineered a multi-camera 3D body scanner protocol and built the native desktop capture controller, cloud GPU Gaussian splatting pipeline, and Rust/Cloudflare backend serving private interactive 3D models to a mobile app.",
    image: "/img/shape.png",
    imageAlt: "shapeID logo",
    href: "https://shapeid.io/?ref=luckenco",
    linkLabel: "Visit shapeID →",
  },
  {
    id: "wieland",
    title: "WIELAND-1",
    category: "Agentic Software Engineering",
    outcome: "Mobile-first coding agent environment for high-trust teams",
    description:
      "Built with Philipp Parzer: a security-focused coding agent environment designed for operators working in the field—combining sandboxed cloud execution, strict credential scoping, and native mobile dictation.",
    href: "https://luckenbachparzer.com/wieland-manifesto",
    linkLabel: "Read the Wieland Manifesto →",
  },
  {
    id: "steriscan",
    title: "SteriScan & Local Clinical AI",
    category: "On-Premises Healthcare",
    outcome: "Clinic-hosted sterilization workflows and private on-site AI",
    description:
      "Extended an on-premises Go and PostgreSQL sterilization-tracking system with an NFC/QR mobile check-in app and transactional idempotency, alongside locally hosted AI tooling for confidential medical research.",
    href: "https://sicher-ki.de/projekte/zahnarztpraxis-im-businesspark-qm-automatisierung-und-lokale-ki",
    linkLabel: "Read case study →",
  },
  {
    id: "swiss-proptech",
    title: "Swiss PropTech Systems",
    category: "Real Estate Data & Platform",
    outcome: "Typed public SDK, geospatial SaaS, and listing deduplication",
    description:
      "Served as Tech Lead at a Swiss PropTech company—building rent-analysis SaaS flows, a typed natural-hazards client SDK, cloud infrastructure, and property-listing deduplication experiments across nationwide data.",
  },
  {
    id: "sales-to-crm-ai-agent",
    title: "Field-Notes-to-CRM Extraction",
    category: "Applied AI & Evaluation",
    outcome: "93.2% combined benchmark pass rate · ~3s extraction latency",
    description:
      "Engineered a structured extraction pipeline turning unstructured sales notes into CRM entities, paired with an automated multi-model benchmark and LLM-as-a-judge completeness harness.",
  },
];

export const openSourceAndProducts: WorkCardItem[] = [
  {
    id: "rsai",
    title: "rsai.dev",
    category: "Open Source · Rust",
    outcome: "Compile-time type safety for LLM outputs and tool loops",
    description:
      "Published Rust LLM library (crates.io) using procedural macros, strict JSON Schema normalization across providers, dependency-injected tools, and bounded execution guarantees.",
    image: "/img/rsai.png",
    imageAlt: "rsai.dev logo",
    href: "https://rsai.dev?ref=luckenco",
    linkLabel: "View rsai.dev →",
  },
  {
    id: "stackscout",
    title: "StackScout",
    category: "Developer Tooling · Rust",
    outcome: "Semantic call-graph diffs for coding-agent review",
    description:
      "Resident Rust and Tree-sitter call-graph diff daemon over Unix sockets with OS peer authentication, immutable snapshots, and bounded traversal built specifically for reviewing agent-authored changes.",
    href: "https://github.com/luckenco/stackscout",
    linkLabel: "View on GitHub →",
  },
  {
    id: "ttrs",
    title: "ttrs",
    category: "Distributed Systems · Rust / Wasm",
    outcome:
      "One Rust core running natively on SQLite and in Cloudflare Durable Objects",
    description:
      "Local-first time and retainer tracker whose shared Rust domain core compiles to WebAssembly inside Cloudflare SQLite Durable Objects, with fsync’d write journals, idempotency receipts, and verified R2 backups.",
    href: "https://github.com/luckenco/ttrs",
    linkLabel: "View on GitHub →",
  },
  {
    id: "repsquid",
    title: "Repsquid",
    category: "Native iOS · Swift 6",
    outcome: "Shipped consumer App Store product",
    description:
      "Solo-built native iOS workout tracker featuring SwiftData/CloudKit sync with automated schema-drift checks, interactive Lock Screen Live Activities, StoreKit 2, and visual-regression CI.",
  },
];

export const partners: WorkCardItem[] = [
  {
    id: "partner-sicher-ki",
    title: "Sicher KI",
    category: "Co-founded Consultancy",
    description:
      "Two-founder AI and software consultancy run with Philipp Parzer—delivering AI assessments, custom production systems, local/EU deployments, and Fractional Head of AI leadership.",
    image: "/img/sicher.png",
    imageAlt: "Sicher KI logo",
    href: "https://www.sicher-ki.de/",
    linkLabel: "Visit sicher-ki.de →",
  },
  {
    id: "partner-luckenbach-parzer",
    title: "Luckenbach Parzer",
    category: "Co-founded Venture",
    description:
      "Joint venture with Philipp Parzer building MIMIR-1 (terrain reconstruction and realistic training simulation) and WIELAND-1 (mobile-first coding agent environment for security-conscious teams).",
    href: "https://luckenbachparzer.com/",
    linkLabel: "Visit luckenbachparzer.com →",
  },
  {
    id: "partner-adler-studio",
    title: "adler.studio",
    category: "Partner Studio",
    description:
      "Vienna-based product and design studio founded by Philipp Parzer—long-term partner across client platforms, 3D products, and Sicher KI.",
    image: "/img/adler.png",
    imageAlt: "adler.studio logo",
    href: "https://www.adler.studio/?ref=luckenbach",
    linkLabel: "Visit adler.studio →",
  },
];

export const projects: WorkCardItem[] = [
  ...clientSystems,
  ...openSourceAndProducts,
];

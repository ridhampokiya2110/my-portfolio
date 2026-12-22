/**
 * Text shared by the home page sections and their own pages, so both always
 * say the same thing. Plain data: safe to import from server and client code.
 */
import { personalInfo } from "./data";

export interface ProductItem {
  id: string;
  number: string;
  category: string;
  title: string;
  problem: string;
  bullets: string[];
  stack: string[];
  statusMetric: string;
  visitUrl: string;
  storyUrl: string;
  theme: "off-white" | "ink";
  diagramType: "heeratrack" | "validexio";
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "heeratrack",
    number: "01",
    category: "Diamond ERP / Multi-Tenant SaaS",
    title: "Heeratrack",
    problem:
      "Eliminates spreadsheet chaos, manual calculations, and untracked parcel loss across diamond cutting, valuation, and wholesale export operations.",
    bullets: [
      "**Live parcel tracking** from rough intake to polished international export",
      "**Sub-5ms multi-tenant ledger** calculating lot margins & brokerage instantly",
      "**Automated barcodes & digital vault** preventing inventory loss and audit leaks",
    ],
    stack: ["Next.js 16", "AWS ECS", "PostgreSQL", "Docker", "Redis"],
    statusMetric: "Live • Production ERP",
    visitUrl: "https://heeratrack.com",
    storyUrl: "#contact",
    theme: "off-white",
    diagramType: "heeratrack",
  },
  {
    id: "validexio",
    number: "02",
    category: "Startup Intelligence / Validation Engine",
    title: "Validexio",
    problem:
      "Stops founders and operators from spending months building unvalidated software without objective market demand signals.",
    bullets: [
      "**Competitor density mapping** & instant market saturation scoring",
      "**Vector AI similarity search** across tech startups & venture outcomes",
      "**Fast 60-second intelligence reports** replacing manual market research",
    ],
    stack: ["TypeScript", "FastAPI", "AWS Lambda", "Vector Search", "DynamoDB"],
    statusMetric: "Live • Founder Intelligence",
    visitUrl: "https://validexio.com",
    storyUrl: "#contact",
    theme: "off-white",
    diagramType: "validexio",
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  outcome: string;
  description: string;
  tags: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Cloud & DevOps",
    outcome: "Infrastructure that stays up and costs less.",
    description:
      "Architecting zero-downtime AWS topologies, containerised Kubernetes workloads, and declarative Terraform IaC. Slashing cloud waste while guaranteeing sub-minute auto-recovery.",
    tags: ["AWS", "CI/CD", "IaC", "Monitoring"],
  },
  {
    number: "02",
    title: "Custom Software",
    outcome: "Web and mobile products built around your process.",
    description:
      "Engineering resilient web and API backbones custom-crafted for business operations that off-the-shelf software fails to handle. Clean contracts and long-term maintainability.",
    tags: ["Web Apps", "APIs", "Mobile"],
  },
  {
    number: "03",
    title: "SaaS Development",
    outcome: "From validated idea to multi-tenant product.",
    description:
      "Translating architectural models into full-scale multi-tenant applications. Complete with organisation tenant-isolation, automated Stripe billing, and high-concurrency event queues.",
    tags: ["Auth", "Billing", "Multi-Tenancy"],
  },
  {
    number: "04",
    title: "Automation & AI",
    outcome: "Remove repetitive work. Add AI only where it pays.",
    description:
      "Eliminating manual data wrangling with event-driven pipelines and pragmatic LLM integrations. We implement AI strictly where measurable ROI and speed advantages exist.",
    tags: ["Workflows", "Integrations", "AI"],
  },
  {
    number: "05",
    title: "Maintenance & Support",
    outcome: "Someone accountable after launch.",
    description:
      "Direct founder accountability following production release. Proactive 24/7 uptime monitoring, zero-downtime patch upgrades, database backups, and contracted SLA turnarounds.",
    tags: ["Monitoring", "Updates", "SLAs"],
  },
  {
    number: "06",
    title: "Consulting",
    outcome: "Architecture, cost and security reviews.",
    description:
      "Independent architectural audits, cloud spend teardowns, and security posture reviews for founders and CTOs preparing for high-scale growth or investor due diligence.",
    tags: ["Audits", "Roadmaps", "Second Opinions"],
  },
];

export interface StepItem {
  number: string;
  title: string;
  phaseTag: string;
  description: string;
  youGet: string;
  deliverables: string[];
  checkpoint: string;
}

export const STEPS: StepItem[] = [
  {
    number: "01",
    title: "Discover",
    phaseTag: "Scope Alignment & Risk Mitigation",
    description:
      "We define the problem, users, constraints and success metrics before any code. I challenge scope that doesn't earn its cost.",
    youGet: "scope document, risk list, fixed estimate.",
    deliverables: [
      "Scope Definition Document",
      "Risk Mitigation Matrix",
      "Fixed-Estimate Investment Plan",
    ],
    checkpoint: "Alignment signoff & fixed-cost contract before repository initialization.",
  },
  {
    number: "02",
    title: "Design",
    phaseTag: "Infrastructure Blueprint & Data Flow",
    description:
      "Architecture, data model and interface decisions are made early and written down. Managed services are chosen over custom builds wherever sensible.",
    youGet: "architecture diagram, wireframes, cost forecast.",
    deliverables: [
      "AWS Architecture Topology",
      "Interface Wireframes & Schemas",
      "Operational Cloud Cost Forecast",
    ],
    checkpoint: "AWS infrastructure review & sub-50ms data flow verified before implementation.",
  },
  {
    number: "03",
    title: "Build",
    phaseTag: "Iterative Sprints & CI/CD Gates",
    description:
      "Short cycles with a working demo at every checkpoint. Automated tests and CI/CD from the first week.",
    youGet: "weekly demos, staging environment, clean repository.",
    deliverables: [
      "Weekly Working Demos",
      "Ephemeral Staging Previews",
      "Immutable CI/CD & Automated Tests",
    ],
    checkpoint: "Continuous automated test gates with working demo at every merge checkpoint.",
  },
  {
    number: "04",
    title: "Support",
    phaseTag: "Production Cutover & Founder SLA",
    description:
      "Launch is monitored, documented and handed over properly. Ongoing support is optional and priced clearly.",
    youGet: "runbook, monitoring, support plan.",
    deliverables: [
      "Zero-Downtime Runbook",
      "24/7 Health & Uptime Monitoring",
      "Direct Founder SLA Support Plan",
    ],
    checkpoint: "Documented handover, disaster recovery verified, and direct SLA active.",
  },
];

export interface ArticleItem {
  id: number;
  number: string;
  title: string;
  description: string;
  url: string;
  platform: "Dev.to" | "Medium" | "AWS Builders";
  reading_time_minutes: number;
  date: string;
}

export const ARTICLES: ArticleItem[] = [
  {
    id: 1,
    number: "01",
    title: "Growth isn’t accidental. It comes from making the right decisions.",
    description:
      "How the right digital foundation helps a business solve real problems and move forward with purpose.",
    url: "https://dev.to/tesconix_technologies/growth-isnt-accidental-it-comes-from-making-the-right-decisions-solving-real-problems-and-using-1coo",
    platform: "Dev.to",
    reading_time_minutes: 1,
    date: "2026",
  },
  {
    id: 2,
    number: "02",
    title: "Engineering the digital future isn’t about chasing hype. It’s about operational leverage.",
    description:
      "Judging every technical decision by its potential to drive revenue and improve margins.",
    url: "https://dev.to/tesconix_technologies/engineering-the-digital-future-isnt-about-chasing-hype-its-about-creating-operational-leverage-1p5k",
    platform: "Dev.to",
    reading_time_minutes: 1,
    date: "2026",
  },
  {
    id: 3,
    number: "03",
    title: "Poor software traps your operations in a cycle of costly bottlenecks",
    description:
      "Why slow systems and manual workarounds cost more than they seem to, and what to replace them with.",
    url: "https://dev.to/tesconix_technologies/poor-software-doesnt-just-slow-you-down-it-traps-your-operations-in-a-cycle-of-costly-bottlenecks-21p5",
    platform: "Dev.to",
    reading_time_minutes: 1,
    date: "2026",
  },
  {
    id: 4,
    number: "04",
    title: "Architecting Heeratrack: Multi-Tenant Diamond ERP on AWS Serverless",
    description:
      "A technical walkthrough of database tenant isolation, event-driven inventory tracking, and slashing operational costs by 40%.",
    url: "https://dev.to/ridhampokiya2110",
    platform: "Dev.to",
    reading_time_minutes: 6,
    date: "2024",
  },
  {
    id: 5,
    number: "05",
    title: "Zero-Downtime Infrastructure: Surviving High-Throughput Traffic Spikes",
    description:
      "Patterns for resilient Kubernetes topologies, auto-scaling ECS clusters, and proactive CloudWatch anomaly detection.",
    url: personalInfo.medium,
    platform: "Medium",
    reading_time_minutes: 5,
    date: "2024",
  },
  {
    id: 6,
    number: "06",
    title: "Engineering Validexio: Automated Data Pipelines & Verification Engine",
    description:
      "Building high-throughput verification pipelines handling 100K+ records with sub-second latency and zero data leakage.",
    url: personalInfo.awsBuilder,
    platform: "AWS Builders",
    reading_time_minutes: 7,
    date: "2024",
  },
  {
    id: 7,
    number: "07",
    title: "Pragmatic DevOps: CI/CD Pipelines That Actually Prevent Outages",
    description:
      "Why automated rollback strategies, ephemeral preview environments, and immutable containers beat manual deploy checklists.",
    url: "https://dev.to/ridhampokiya2110",
    platform: "Dev.to",
    reading_time_minutes: 4,
    date: "2024",
  },
];

export interface BookData {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  quote: string;
  highlights: string[];
  tags: string[];
  amazonUs: string;
  amazonIn: string;
  publisher: string;
  year: string;
  pages: string;
  category: string;
}

export const BOOK: BookData = {
  id: "millionaires-mindset",
  number: "01",
  title: "Millionaire's Mindset",
  subtitle: "Transforming Dreams into Reality",
  quote: "Your mindset is either your greatest asset or your greatest liability.",
  highlights: [
    "**Core psychological frameworks** separating high-achievers from average operators.",
    "**Decision-making under extreme pressure**, financial intelligence, and strategic risk management.",
    "**Discipline & mental models** engineered to turn ambitious visions into extraordinary tangible reality.",
  ],
  tags: ["Mindset", "Wealth", "Entrepreneurship", "Self-Mastery", "Success"],
  amazonUs: "https://www.amazon.com/dp/B0DXZZJYHM",
  amazonIn: "https://www.amazon.in/Millionaires-Mindset-Transforming-Dreams-Reality-ebook/dp/B0DY96N314",
  publisher: "Kindle Direct Publishing",
  year: "2025",
  pages: "Kindle Edition Worldwide",
  category: "Business & Personal Development",
};


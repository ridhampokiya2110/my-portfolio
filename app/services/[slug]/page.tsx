import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SubpageShell from "../../components/SubpageShell";
import styles from "../../components/subpage.module.css";
import { Crumbs, Hire, LinkList, Tags } from "../../components/PageParts";
import { STEPS } from "../../lib/content";
import { PROJECTS, SERVICE_PAGES, pageMetadata } from "../../lib/pages";
import { PERSON_ID, SITE_URL, jsonLd } from "../../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);

/** Work already done that shows each service in practice. */
const EXAMPLES: Record<string, { href: string; title: string; text: string }[]> = {
  "cloud-devops": [
    { href: "/case-studies/enterprise-cloud-backbone", title: "Enterprise Multi-Region Backbone", text: "Active-active AWS across two regions with latency failover." },
    { href: "/case-studies/serverless-event-core", title: "Serverless Event-Driven Core", text: "Lambda, S3 and DynamoDB pipeline that cut cloud cost." },
  ],
  "custom-software": [
    { href: "/products/heeratrack", title: "Heeratrack", text: "Operations software for diamond businesses." },
    { href: "/projects/testygrid-os", title: "Testygrid OS", text: "An operating system for restaurants and hospitality." },
  ],
  "saas-development": [
    { href: "/products/heeratrack", title: "Heeratrack", text: "Multi-tenant ERP for diamond merchants." },
    { href: "/products/validexio", title: "Validexio", text: "Startup idea validation platform." },
  ],
  "automation-ai": [
    { href: "/projects/cloudlens-ai-image-auditor", title: "CloudLens: AI Image Auditor", text: "Automated image analysis with Amazon Rekognition." },
    { href: "/products/validexio", title: "Validexio", text: "Vector AI search across startups and outcomes." },
  ],
  "maintenance-support": [
    { href: "/approach", title: "How projects run", text: "The support stage: runbook, monitoring and a support plan." },
    { href: "/products/heeratrack", title: "Heeratrack", text: "A product kept live in production." },
  ],
  consulting: [
    { href: "/case-studies/serverless-event-core", title: "Serverless Event-Driven Core", text: "A re-architecture that cut operational cloud cost by 92%." },
    { href: "/case-studies/enterprise-cloud-backbone", title: "Enterprise Multi-Region Backbone", text: "Architecture for uptime and failover." },
  ],
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = find((await params).slug);
  if (!s) return {};
  return pageMetadata(
    `/services/${s.slug}`,
    `${s.title} Services in Surat, India | Ridham Pokiya`,
    `${s.outcome} ${s.description}`.slice(0, 300)
  );
}

export default async function ServicePage({ params }: Props) {
  const s = find((await params).slug);
  if (!s) notFound();

  const examples = EXAMPLES[s.slug] ?? [];
  const others = SERVICE_PAGES.filter((o) => o.slug !== s.slug);
  const lab = PROJECTS.length;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.description,
    serviceType: s.title,
    url: `${SITE_URL}/services/${s.slug}`,
    provider: { "@id": PERSON_ID },
    areaServed: ["Surat", "India", "Worldwide"],
  };

  return (
    <SubpageShell current="/services">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Crumbs
        trail={[
          { name: "Services", path: "/services" },
          { name: s.title, path: `/services/${s.slug}` },
        ]}
      />
      <div className={styles.intro}>
        <div>
          <h1>{s.title}</h1>
          <p className={styles.lead}>{s.outcome}</p>
          <Tags items={s.tags} label="Covers" />
          <a className={styles.cta} href="https://calendly.com/ridhampokiya10">
            Book a 30-minute call
          </a>
        </div>
      </div>

      <section className={styles.section}>
        <h2>What this covers</h2>
        <p>{s.description}</p>
        <p>
          Delivered by <Link href="/about">Ridham Pokiya</Link> through Tesconix Technologies in
          Surat, India, for clients there and remote teams worldwide.
        </p>
      </section>

      <section className={styles.section}>
        <h2>How the work runs</h2>
        <ol>
          {STEPS.map((step) => (
            <li key={step.number}>
              <strong>{step.title}.</strong> {step.description} You get: {step.youGet}
            </li>
          ))}
        </ol>
        <p>
          <Link href="/approach">More on how projects run</Link>
        </p>
      </section>

      {examples.length > 0 && (
        <section className={styles.section}>
          <h2>Work that shows it</h2>
          <LinkList items={examples} />
          <p>
            <Link href="/projects">All projects</Link>, including {lab} live lab experiments.
          </p>
        </section>
      )}

      <section className={styles.section}>
        <h2>Other services</h2>
        <LinkList items={others.map((o) => ({ href: `/services/${o.slug}`, title: o.title, text: o.outcome }))} />
      </section>

      <Hire topic={s.title.toLowerCase()} />
    </SubpageShell>
  );
}

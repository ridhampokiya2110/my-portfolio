import type { Metadata } from "next";
import Link from "next/link";
import SubpageShell from "../components/SubpageShell";
import { Crumbs, LinkList } from "../components/PageParts";
import { SERVICE_PAGES } from "../lib/pages";
import styles from "../components/subpage.module.css";
import { PERSON_ID, SITE_URL, jsonLd } from "../lib/site";

const title = "AWS & DevOps Consultant in Surat, India";
const description =
  "Hire an AWS and DevOps consultant in Surat, India: cloud architecture, CI/CD pipelines, Docker, Kubernetes, Terraform and SaaS development. Remote or local.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "/services",
    siteName: "Ridham Pokiya",
    locale: "en_IN",
    title,
    description,
    images: [{ url: "/images/ridham-pokiya-og.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/ridham-pokiya-og.jpg"],
  },
};

const SERVICES = [
  {
    name: "AWS cloud architecture",
    text: "Design and setup of AWS environments: networking, IAM, compute, storage and databases, sized to what your product needs. Serverless with Lambda, API Gateway and DynamoDB where it fits; containers where it does not.",
  },
  {
    name: "CI/CD pipelines and DevOps automation",
    text: "Build, test and deploy pipelines with GitHub Actions or Jenkins, so a release is a merge and a rollback is one step.",
  },
  {
    name: "Docker, Kubernetes and Terraform",
    text: "Containerised applications and infrastructure written as code, so environments can be reviewed, repeated and rebuilt.",
  },
  {
    name: "SaaS and web application development",
    text: "Multi-tenant products built with React, Next.js and Node.js, including authentication, tenant isolation and billing.",
  },
  {
    name: "Cloud cost and security reviews",
    text: "A review of your AWS account covering spend, access permissions and monitoring, with a list of fixes in priority order.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": SERVICES.map((s) => ({
    "@type": "Service",
    name: s.name,
    description: s.text,
    url: `${SITE_URL}/services`,
    provider: { "@id": PERSON_ID },
    areaServed: ["Surat", "India", "Worldwide"],
  })),
};

export default function ServicesPage() {
  return (
    <SubpageShell current="/services">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Crumbs trail={[{ name: "Services", path: "/services" }]} />

      <div className={styles.intro}>
        <div>
          <h1>AWS and DevOps consultant in Surat, India</h1>
          <p>
            <Link href="/about">Ridham Pokiya</Link> sets up AWS infrastructure, automates
            deployments and builds SaaS products for startups and businesses. He is based in Surat,
            Gujarat, and works with local clients and remote teams through{" "}
            <a href="https://www.tesconix.com">Tesconix Technologies</a>.
          </p>
          <p>
            <a href="https://calendly.com/ridhampokiya10">Book a call</a> or email{" "}
            <a href="mailto:ridhampokiya10@gmail.com">ridhampokiya10@gmail.com</a>.
          </p>
        </div>
      </div>

      <section className={styles.section}>
        <h2>Services</h2>
        {SERVICES.map((s) => (
          <div key={s.name} className={styles.item}>
            <h3>{s.name}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <h2>Each service in detail</h2>
        <LinkList
          items={SERVICE_PAGES.map((s) => ({ href: `/services/${s.slug}`, title: s.title, text: s.outcome }))}
        />
        <p>
          Every project follows the same four stages: <Link href="/approach">how projects run</Link>.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Things already built</h2>
        <div className={styles.item}>
          <h3><a href="https://www.heeratrack.com">Heeratrack, diamond ERP software</a></h3>
          <p>Multi-tenant software for diamond businesses to track workers, salaries, chalans, production and stock.</p>
        </div>
        <div className={styles.item}>
          <h3><a href="https://validexio.com">Validexio, startup idea validation</a></h3>
          <p>Competitor data and market sizing for founders deciding what to build.</p>
        </div>
        <div className={styles.item}>
          <h3><a href="https://d6rq0nk83y8qw.cloudfront.net/">CloudLens, AI image auditor on AWS</a></h3>
          <p>Event-driven image analysis using S3, Lambda and Amazon Rekognition.</p>
        </div>
        <div className={styles.item}>
          <h3><a href="https://d3s7gaidpnlw9m.cloudfront.net/">CloudQuest, serverless trivia game</a></h3>
          <p>API Gateway, Lambda and DynamoDB, deployed by GitHub Actions.</p>
        </div>
      </section>
    </SubpageShell>
  );
}

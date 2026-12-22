import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SubpageShell from "../../components/SubpageShell";
import styles from "../../components/subpage.module.css";
import { Crumbs, Hire, LinkList, Rich, Tags } from "../../components/PageParts";
import { ARTICLES, PRODUCTS } from "../../lib/content";
import { featuredProject, secondFeaturedProject } from "../../lib/data";
import { hostOf, pageMetadata } from "../../lib/pages";
import { FAQS, PERSON_ID, SITE_URL, jsonLd } from "../../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.id }));
}

type Props = { params: Promise<{ slug: string }> };

/** The longer write-up of each product, kept in data.ts for the home page. */
const STORY: Record<string, { desc: string; tech: string[] }> = {
  heeratrack: featuredProject,
  validexio: secondFeaturedProject,
};

const find = (slug: string) => PRODUCTS.find((p) => p.id === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  return pageMetadata(`/products/${p.id}`, `${p.title}: ${p.category}`, `${p.problem} Built and run by Ridham Pokiya.`);
}

export default async function ProductPage({ params }: Props) {
  const p = find((await params).slug);
  if (!p) notFound();

  const story = STORY[p.id];
  const faq = FAQS.find((f) => f.q === `What is ${p.title}?`);
  const writing = ARTICLES.filter((a) => a.title.includes(p.title));
  const other = PRODUCTS.find((o) => o.id !== p.id)!;
  const plain = (s: string) => s.replace(/\*\*/g, "");

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.title,
    description: story?.desc ?? p.problem,
    url: p.visitUrl,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
    creator: { "@id": PERSON_ID },
    mainEntityOfPage: `${SITE_URL}/products/${p.id}`,
    featureList: p.bullets.map(plain),
  };

  return (
    <SubpageShell current="/projects">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Crumbs
        trail={[
          { name: "Products", path: "/products" },
          { name: p.title, path: `/products/${p.id}` },
        ]}
      />
      <div className={styles.intro}>
        <div>
          <h1>{p.title}</h1>
          <p className={styles.lead}>{p.problem}</p>
          <Tags items={p.stack} label="Built with" />
          <a className={styles.cta} href={p.visitUrl} target="_blank" rel="noopener noreferrer">
            Visit {hostOf(p.visitUrl)}
          </a>
        </div>
      </div>

      {story && (
        <section className={styles.section}>
          <h2>What {p.title} is</h2>
          <p>{story.desc}</p>
          {faq && <p>{faq.a}</p>}
        </section>
      )}

      <section className={styles.section}>
        <h2>What it does</h2>
        <ul>
          {p.bullets.map((b) => (
            <li key={b}>
              <Rich text={b} />
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Facts</h2>
        <dl className={styles.facts}>
          <dt>Type</dt>
          <dd>{p.category}</dd>
          <dt>Status</dt>
          <dd>{p.statusMetric.replace(" • ", ", ")}</dd>
          <dt>Founder</dt>
          <dd>
            <Link href="/about">Ridham Pokiya</Link>
          </dd>
          <dt>Stack</dt>
          <dd>{[...new Set([...p.stack, ...(story?.tech ?? [])])].join(", ")}</dd>
          <dt>Website</dt>
          <dd>
            <a href={p.visitUrl} target="_blank" rel="noopener noreferrer">
              {hostOf(p.visitUrl)}
            </a>
          </dd>
        </dl>
      </section>

      {writing.length > 0 && (
        <section className={styles.section}>
          <h2>Writing about {p.title}</h2>
          <LinkList
            items={writing.map((a) => ({ href: a.url, title: a.title, text: a.description, external: true }))}
          />
        </section>
      )}

      <section className={styles.section}>
        <h2>The other product</h2>
        <LinkList items={[{ href: `/products/${other.id}`, title: other.title, text: other.problem }]} />
      </section>

      <Hire topic="a SaaS product of your own" />
    </SubpageShell>
  );
}

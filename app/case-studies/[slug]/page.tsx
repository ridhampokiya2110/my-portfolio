import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SubpageShell from "../../components/SubpageShell";
import styles from "../../components/subpage.module.css";
import { Crumbs, Hire, LinkList, Rich, Tags } from "../../components/PageParts";
import { selectedWorkData } from "../../data/work";
import { pageMetadata } from "../../lib/pages";
import { PERSON_ID, SITE_URL, jsonLd } from "../../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return selectedWorkData.map((c) => ({ slug: c.id }));
}

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => selectedWorkData.find((c) => c.id === slug);
const plain = (s: string) => s.replace(/\*\*/g, "");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return {};
  return pageMetadata(
    `/case-studies/${c.id}`,
    `${c.title}: AWS Case Study`,
    `${plain(c.result)} ${plain(c.whatIBuilt)}`.slice(0, 300)
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const c = find((await params).slug);
  if (!c) notFound();
  const other = selectedWorkData.find((o) => o.id !== c.id)!;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    about: c.category,
    description: plain(c.result),
    author: { "@id": PERSON_ID },
    mainEntityOfPage: `${SITE_URL}/case-studies/${c.id}`,
    keywords: c.stack.join(", "),
  };

  return (
    <SubpageShell current="/projects">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Crumbs
        trail={[
          { name: "Case studies", path: "/case-studies" },
          { name: c.title, path: `/case-studies/${c.id}` },
        ]}
      />
      <div className={styles.intro}>
        <div>
          <h1>{c.title}</h1>
          <p className={styles.lead}>{c.category}, {c.year.replace(" — ", " to ")}.</p>
          <Tags items={c.stack} label="Stack" />
        </div>
      </div>

      <section className={styles.section}>
        <h2>The problem</h2>
        <p>
          <Rich text={c.problem} />
        </p>
      </section>
      <section className={styles.section}>
        <h2>What was built</h2>
        <p>
          <Rich text={c.whatIBuilt} />
        </p>
        <p>{c.visual.caption}.</p>
      </section>
      <section className={styles.section}>
        <h2>The result</h2>
        <p>
          <Rich text={c.result} />
        </p>
        <p>
          The way this work was run, from scope to handover, is described on{" "}
          <Link href="/approach">how projects run</Link>.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Another case study</h2>
        <LinkList items={[{ href: `/case-studies/${other.id}`, title: other.title, text: plain(other.problem) }]} />
      </section>

      <Hire topic="a build like this" />
    </SubpageShell>
  );
}

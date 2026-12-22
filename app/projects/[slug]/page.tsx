import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SubpageShell from "../../components/SubpageShell";
import styles from "../../components/subpage.module.css";
import { Crumbs, Hire, LinkList, Tags } from "../../components/PageParts";
import { PROJECTS, hostOf, pageMetadata } from "../../lib/pages";
import { PERSON_ID, SITE_URL, jsonLd } from "../../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => PROJECTS.find((p) => p.slug === slug);

/** AWS-built experiments sit under cloud work; the rest under custom software. */
const AWS_WORDS = /aws|lambda|s3|dynamodb|api gateway|cloudfront|rekognition/i;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  return pageMetadata(
    `/projects/${p.slug}`,
    `${p.title}: a project by Ridham Pokiya`,
    `${p.desc} Built by Ridham Pokiya with ${p.tech.join(", ")}.`
  );
}

export default async function ProjectPage({ params }: Props) {
  const p = find((await params).slug);
  if (!p) notFound();

  const onAws = p.tech.some((t) => AWS_WORDS.test(t));
  const index = PROJECTS.indexOf(p);
  const others = [1, 2, 3].map((k) => PROJECTS[(index + k) % PROJECTS.length]);

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: p.title,
    description: p.desc,
    url: p.link,
    applicationCategory: onAws ? "DeveloperApplication" : "WebApplication",
    operatingSystem: "Web browser",
    author: { "@id": PERSON_ID },
    mainEntityOfPage: `${SITE_URL}/projects/${p.slug}`,
  };

  return (
    <SubpageShell current="/projects">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Crumbs
        trail={[
          { name: "Projects", path: "/projects" },
          { name: p.title, path: `/projects/${p.slug}` },
        ]}
      />
      <div className={styles.intro}>
        <div>
          <h1>{p.title}</h1>
          <p className={styles.lead}>{p.desc}</p>
          <Tags items={p.tech} label="Built with" />
          <a className={styles.cta} href={p.link} target="_blank" rel="noopener noreferrer">
            {hostOf(p.link).includes("cloudfront") ? "Open the live app" : `Open ${hostOf(p.link)}`}
          </a>
        </div>
      </div>

      <section className={styles.section}>
        <h2>About this project</h2>
        <dl className={styles.facts}>
          <dt>Built by</dt>
          <dd>
            <Link href="/about">Ridham Pokiya</Link>
          </dd>
          <dt>Built with</dt>
          <dd>{p.tech.join(", ")}</dd>
          <dt>Live at</dt>
          <dd>
            <a href={p.link} target="_blank" rel="noopener noreferrer">
              {hostOf(p.link)}
            </a>
          </dd>
          <dt>Kind of work</dt>
          <dd>
            {onAws ? (
              <Link href="/services/cloud-devops">Cloud and DevOps on AWS</Link>
            ) : (
              <Link href="/services/custom-software">Custom web software</Link>
            )}
          </dd>
        </dl>
        <p>
          {p.title}{" "}is one of the experiments in Ridham&apos;s lab: small, complete builds that are
          live on the web, where he tries an idea or a part of the {onAws ? "AWS" : "web"} stack end
          to end. You can open it at the address above.
        </p>
      </section>

      <section className={styles.section}>
        <h2>More from the lab</h2>
        <LinkList items={others.map((o) => ({ href: `/projects/${o.slug}`, title: o.title, text: o.desc }))} />
        <p>
          <Link href="/projects">See all projects</Link>
        </p>
      </section>

      <Hire topic={onAws ? "an AWS build like this" : "a web app like this"} />
    </SubpageShell>
  );
}

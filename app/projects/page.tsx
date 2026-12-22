import SubpageShell from "../components/SubpageShell";
import styles from "../components/subpage.module.css";
import { Crumbs, Hire, LinkList } from "../components/PageParts";
import { PRODUCTS } from "../lib/content";
import { selectedWorkData } from "../data/work";
import { PROJECTS, pageMetadata } from "../lib/pages";

const title = "Projects by Ridham Pokiya: SaaS, AWS and Web Apps";
const description =
  "Every project Ridham Pokiya has built: the Heeratrack and Validexio SaaS products, AWS case studies, and ten live web apps and serverless experiments.";

export const metadata = pageMetadata("/projects", title, description);

export default function ProjectsPage() {
  return (
    <SubpageShell current="/projects">
      <Crumbs trail={[{ name: "Projects", path: "/projects" }]} />
      <div className={styles.intro}>
        <div>
          <h1>Projects</h1>
          <p className={styles.lead}>
            Two products Ridham owns and runs, two cloud case studies, and ten smaller apps and
            experiments, each live on the web.
          </p>
        </div>
      </div>

      <section className={styles.section}>
        <h2>Products</h2>
        <LinkList
          items={PRODUCTS.map((p) => ({ href: `/products/${p.id}`, title: p.title, text: p.problem }))}
        />
      </section>

      <section className={styles.section}>
        <h2>Case studies</h2>
        <LinkList
          items={selectedWorkData.map((c) => ({
            href: `/case-studies/${c.id}`,
            title: c.title,
            text: c.category,
          }))}
        />
      </section>

      <section className={styles.section}>
        <h2>Lab: apps and experiments</h2>
        <LinkList items={PROJECTS.map((p) => ({ href: `/projects/${p.slug}`, title: p.title, text: p.desc }))} />
      </section>

      <Hire />
    </SubpageShell>
  );
}

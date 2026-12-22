import SubpageShell from "../components/SubpageShell";
import styles from "../components/subpage.module.css";
import { Crumbs, Hire, LinkList } from "../components/PageParts";
import { selectedWorkData } from "../data/work";
import { pageMetadata } from "../lib/pages";

const title = "AWS Case Studies by Ridham Pokiya";
const description =
  "Cloud architecture case studies by Ridham Pokiya: a multi-region AWS backbone and a serverless event-driven core, with the problem, the build and the result.";

export const metadata = pageMetadata("/case-studies", title, description);

export default function CaseStudiesPage() {
  return (
    <SubpageShell current="/projects">
      <Crumbs trail={[{ name: "Case studies", path: "/case-studies" }]} />
      <div className={styles.intro}>
        <div>
          <h1>Case studies</h1>
          <p className={styles.lead}>Real problems, what was built, and what changed.</p>
        </div>
      </div>
      <section className={styles.section}>
        <LinkList
          items={selectedWorkData.map((c) => ({
            href: `/case-studies/${c.id}`,
            title: c.title,
            text: c.problem.replace(/\*\*/g, ""),
          }))}
        />
      </section>
      <Hire topic="your cloud architecture" />
    </SubpageShell>
  );
}

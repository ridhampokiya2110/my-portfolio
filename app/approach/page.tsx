import SubpageShell from "../components/SubpageShell";
import styles from "../components/subpage.module.css";
import { Crumbs, Hire, LinkList } from "../components/PageParts";
import { STEPS } from "../lib/content";
import { SERVICE_PAGES, pageMetadata } from "../lib/pages";
import { SITE_URL, jsonLd } from "../lib/site";

const title = "How Projects Run: Discover, Design, Build, Support | Ridham Pokiya";
const description =
  "The four stages of every project Ridham Pokiya runs, with what you get and the checkpoint at the end of each: discover, design, build and support.";

export const metadata = pageMetadata("/approach", title, description);

const schema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How a software or cloud project runs with Ridham Pokiya",
  url: `${SITE_URL}/approach`,
  step: STEPS.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.title,
    text: `${s.description} You get: ${s.youGet}`,
  })),
};

export default function ApproachPage() {
  return (
    <SubpageShell current="/services">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Crumbs trail={[{ name: "How projects run", path: "/approach" }]} />
      <div className={styles.intro}>
        <div>
          <h1>How projects run</h1>
          <p className={styles.lead}>A clear process, fixed checkpoints and no surprises on scope or cost.</p>
        </div>
      </div>

      {STEPS.map((s) => (
        <section key={s.number} className={styles.section}>
          <h2>
            {s.number}. {s.title}
          </h2>
          <p>
            <strong>{s.phaseTag}.</strong> {s.description}
          </p>
          <ul>
            {s.deliverables.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p>
            <strong>Checkpoint:</strong> {s.checkpoint}
          </p>
        </section>
      ))}

      <section className={styles.section}>
        <h2>Services that follow this process</h2>
        <LinkList items={SERVICE_PAGES.map((s) => ({ href: `/services/${s.slug}`, title: s.title, text: s.outcome }))} />
      </section>

      <Hire />
    </SubpageShell>
  );
}

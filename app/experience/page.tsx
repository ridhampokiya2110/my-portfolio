import Link from "next/link";
import SubpageShell from "../components/SubpageShell";
import styles from "../components/subpage.module.css";
import { Crumbs, Hire } from "../components/PageParts";
import { experience } from "../lib/data";
import { pageMetadata } from "../lib/pages";
import { PERSON_ID, SITE_URL, jsonLd } from "../lib/site";

const title = "Ridham Pokiya's Experience: Founder, DevOps and Data Roles";
const description =
  "Where Ridham Pokiya has worked: founder and CEO of Tesconix Technologies, DevOps intern at Deskcode Solution, AWS Student Builder Group core member and data analyst intern at Unified Mentor.";

export const metadata = pageMetadata("/experience", title, description);

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/experience`,
  mainEntity: {
    "@id": PERSON_ID,
    "@type": "Person",
    name: "Ridham Pokiya",
    hasOccupation: experience.map((e) => ({ "@type": "Occupation", name: e.role, description: e.desc })),
  },
};

export default function ExperiencePage() {
  return (
    <SubpageShell current="/about">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Crumbs trail={[{ name: "Experience", path: "/experience" }]} />
      <div className={styles.intro}>
        <div>
          <h1>Where Ridham has worked</h1>
          <p className={styles.lead}>
            From founding Tesconix Technologies to engineering automated CI/CD pipelines and
            leading cloud initiatives.
          </p>
        </div>
      </div>

      {experience.map((e) => (
        <section key={e.role} className={styles.section}>
          <h2>{e.role}</h2>
          <dl className={styles.facts}>
            <dt>Organisation</dt>
            <dd>{e.org}</dd>
            <dt>When</dt>
            <dd>{e.date}</dd>
          </dl>
          <p>{e.desc}</p>
        </section>
      ))}

      <section className={styles.section}>
        <h2>Also see</h2>
        <p>
          <Link href="/skills">Skills</Link>, <Link href="/certificates">certificates</Link> and{" "}
          <Link href="/projects">projects</Link>.
        </p>
      </section>
      <Hire />
    </SubpageShell>
  );
}

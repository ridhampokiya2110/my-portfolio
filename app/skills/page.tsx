import Link from "next/link";
import SubpageShell from "../components/SubpageShell";
import styles from "../components/subpage.module.css";
import { Crumbs, Hire } from "../components/PageParts";
import { skills } from "../lib/data";
import { pageMetadata } from "../lib/pages";

const title = "Ridham Pokiya's Skills: AWS, DevOps, Python and More";
const description =
  "The technologies Ridham Pokiya uses daily: AWS, S3, CloudFront, Docker, Kubernetes, Terraform, Jenkins, CI/CD, Python, SQL, Java, Bash, GitHub and IAM, with his level in each.";

export const metadata = pageMetadata("/skills", title, description);

const LEVEL = ["", "Beginner", "Working knowledge", "Comfortable", "Strong", "Expert"];

export default function SkillsPage() {
  return (
    <SubpageShell current="/about">
      <Crumbs trail={[{ name: "Skills", path: "/skills" }]} />
      <div className={styles.intro}>
        <div>
          <h1>Technical skills</h1>
          <p className={styles.lead}>
            Technologies and infrastructure tools Ridham uses to build, ship and scale production
            systems, each with his own level out of five.
          </p>
        </div>
      </div>

      {skills.map((group) => (
        <section key={group.category} className={styles.section}>
          <h2>{group.category}</h2>
          <dl className={styles.facts}>
            {group.items.map((s) => (
              <div key={s.name} style={{ display: "contents" }}>
                <dt>{s.name}</dt>
                <dd>
                  {LEVEL[s.level]} ({s.level} of 5)
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <section className={styles.section}>
        <h2>Where these were learned and used</h2>
        <p>
          See the <Link href="/certificates">certificates</Link> behind them, the{" "}
          <Link href="/experience">roles</Link> where they were used, and the{" "}
          <Link href="/projects">projects</Link> built with them.
        </p>
      </section>
      <Hire />
    </SubpageShell>
  );
}

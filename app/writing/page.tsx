import SubpageShell from "../components/SubpageShell";
import styles from "../components/subpage.module.css";
import { Crumbs, Hire, LinkList } from "../components/PageParts";
import { ARTICLES } from "../lib/content";
import { personalInfo } from "../lib/data";
import { pageMetadata } from "../lib/pages";
import { PERSON_ID, SITE_URL, jsonLd } from "../lib/site";

const title = "Articles by Ridham Pokiya: AWS, DevOps and SaaS";
const description =
  "Articles by Ridham Pokiya on Dev.to, Medium and AWS Builders: AWS architecture, zero-downtime infrastructure, CI/CD, Heeratrack and Validexio.";

export const metadata = pageMetadata("/writing", title, description);

const schema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Articles by Ridham Pokiya",
  url: `${SITE_URL}/writing`,
  itemListElement: ARTICLES.map((a, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@type": "Article", headline: a.title, description: a.description, url: a.url, author: { "@id": PERSON_ID } },
  })),
};

export default function WritingPage() {
  return (
    <SubpageShell current="/writing">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Crumbs trail={[{ name: "Writing", path: "/writing" }]} />
      <div className={styles.intro}>
        <div>
          <h1>Writing</h1>
          <p className={styles.lead}>
            Engineering deep-dives, AWS architectures and operational notes on building resilient
            software.
          </p>
        </div>
      </div>

      <section className={styles.section}>
        <h2>Articles</h2>
        <LinkList
          items={ARTICLES.map((a) => ({
            href: a.url,
            title: a.title,
            text: `${a.description} ${a.platform}, ${a.reading_time_minutes} min read.`,
            external: true,
          }))}
        />
      </section>

      <section className={styles.section}>
        <h2>Where to read more</h2>
        <ul>
          <li><a href={personalInfo.devto}>Dev.to, @ridhampokiya2110</a></li>
          <li><a href={personalInfo.devtoTesconix}>Dev.to, @tesconix_technologies</a></li>
          <li><a href={personalInfo.medium}>Medium, @ridhampokiya10</a></li>
          <li><a href={personalInfo.awsBuilder}>AWS Builder Center</a></li>
        </ul>
      </section>
      <Hire />
    </SubpageShell>
  );
}

import SubpageShell from "../components/SubpageShell";
import styles from "../components/subpage.module.css";
import { Crumbs, Hire, LinkList } from "../components/PageParts";
import { PRODUCTS } from "../lib/content";
import { pageMetadata } from "../lib/pages";

const title = "Heeratrack and Validexio: SaaS Products by Ridham Pokiya";
const description =
  "The software Ridham Pokiya owns and runs: Heeratrack, a multi-tenant ERP for diamond businesses, and Validexio, a startup idea validation platform.";

export const metadata = pageMetadata("/products", title, description);

export default function ProductsPage() {
  return (
    <SubpageShell current="/projects">
      <Crumbs trail={[{ name: "Products", path: "/products" }]} />
      <div className={styles.intro}>
        <div>
          <h1>Software Ridham owns</h1>
          <p className={styles.lead}>
            Two SaaS products built from real operational problems and run on cloud
            infrastructure.
          </p>
        </div>
      </div>
      <section className={styles.section}>
        <LinkList
          items={PRODUCTS.map((p) => ({
            href: `/products/${p.id}`,
            title: `${p.title}: ${p.category}`,
            text: p.problem,
          }))}
        />
      </section>
      <Hire topic="a SaaS product" />
    </SubpageShell>
  );
}

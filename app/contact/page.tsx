import Link from "next/link";
import SubpageShell from "../components/SubpageShell";
import styles from "../components/subpage.module.css";
import { Crumbs } from "../components/PageParts";
import { personalInfo } from "../lib/data";
import { pageMetadata } from "../lib/pages";
import { PERSON_ID, SITE_URL, jsonLd } from "../lib/site";

const title = "Contact Ridham Pokiya: Email, WhatsApp, Call";
const description =
  "Contact Ridham Pokiya, AWS cloud and DevOps engineer in Surat, India: email, WhatsApp, phone, a 30-minute call, LinkedIn, GitHub, Upwork and Fiverr.";

export const metadata = pageMetadata("/contact", title, description);

const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${SITE_URL}/contact`,
  mainEntity: {
    "@id": PERSON_ID,
    "@type": "Person",
    name: "Ridham Pokiya",
    email: `mailto:${personalInfo.email}`,
    telephone: personalInfo.phone.replace(/\s/g, ""),
    address: { "@type": "PostalAddress", addressLocality: "Surat", addressRegion: "Gujarat", addressCountry: "IN" },
  },
};

const PROFILES = [
  { name: "LinkedIn", href: personalInfo.linkedin },
  { name: "GitHub", href: personalInfo.github },
  { name: "Upwork", href: personalInfo.upwork },
  { name: "Fiverr", href: personalInfo.fiverr },
  { name: "Dev.to", href: personalInfo.devto },
  { name: "Medium", href: personalInfo.medium },
];

export default function ContactPage() {
  return (
    <SubpageShell current="/contact">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Crumbs trail={[{ name: "Contact", path: "/contact" }]} />
      <div className={styles.intro}>
        <div>
          <h1>Contact Ridham</h1>
          <p className={styles.lead}>
            Open to custom software, cloud infrastructure and SaaS work, remotely or in Surat,
            India (IST).
          </p>
          <a className={styles.cta} href={personalInfo.calendly}>Book a 30-minute call</a>
        </div>
      </div>

      <section className={styles.section}>
        <h2>Direct</h2>
        <dl className={styles.facts}>
          <dt>Email</dt>
          <dd><a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></dd>
          <dt>WhatsApp</dt>
          <dd><a href={personalInfo.whatsapp}>Chat on WhatsApp</a></dd>
          <dt>Phone</dt>
          <dd><a href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}>{personalInfo.phone}</a></dd>
          <dt>Based in</dt>
          <dd>{personalInfo.location}</dd>
        </dl>
      </section>

      <section className={styles.section}>
        <h2>Profiles</h2>
        <ul>
          {PROFILES.map((p) => (
            <li key={p.name}><a href={p.href} rel="noopener noreferrer">{p.name}</a></li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Before you write</h2>
        <p>
          See the <Link href="/services">services</Link>, <Link href="/approach">how projects run</Link>{" "}
          and <Link href="/projects">past work</Link>.
        </p>
      </section>
    </SubpageShell>
  );
}

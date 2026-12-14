import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SubpageShell from "../components/SubpageShell";
import styles from "../components/subpage.module.css";
import { FAQS, LAST_MODIFIED, PERSON_ID, PHOTOS, SITE_URL, jsonLd } from "../lib/site";

const title = "About Ridham Pokiya: Cloud Engineer and Founder in Surat";
const description =
  "Who is Ridham Pokiya? Biography, photos, education, work and contact details of the AWS cloud engineer and Tesconix Technologies founder from Surat, India.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    url: "/about",
    siteName: "Ridham Pokiya",
    locale: "en_IN",
    title,
    description,
    firstName: "Ridham",
    lastName: "Pokiya",
    images: [{ url: "/images/ridham-pokiya-og.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/ridham-pokiya-og.jpg"],
  },
};

const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/about#profilepage`,
  url: `${SITE_URL}/about`,
  name: title,
  dateModified: LAST_MODIFIED.toISOString(),
  mainEntity: { "@type": "Person", "@id": PERSON_ID, name: "Ridham Pokiya" },
};

const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function AboutPage() {
  const [lead, ...rest] = PHOTOS;
  return (
    <SubpageShell current="/about">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(profilePage)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqPage)} />

      <div className={styles.intro}>
        <div>
          <h1>Ridham Pokiya</h1>
          <p>
            Ridham Pokiya is an AWS cloud and DevOps engineer based in Surat, Gujarat, India. He is
            the founder of <a href="https://www.tesconix.com">Tesconix Technologies</a>, a software
            and cloud engineering studio, and the builder of{" "}
            <a href="https://www.heeratrack.com">Heeratrack</a>, an ERP for diamond businesses, and{" "}
            <a href="https://validexio.com">Validexio</a>, a startup idea validation platform.
          </p>
          <p>
            His work covers AWS infrastructure, CI/CD pipelines, containers, infrastructure as code
            and full SaaS products. See the{" "}
            <Link href="/services">AWS and DevOps services</Link> he offers.
          </p>
        </div>
        <div className={styles.portrait}>
          <Image
            src={lead.src}
            alt={lead.alt}
            width={lead.width}
            height={lead.height}
            priority
            unoptimized
          />
        </div>
      </div>

      <section className={styles.section}>
        <h2>Work and education</h2>
        <div className={styles.item}>
          <h3>Founder, Tesconix Technologies</h3>
          <p>Cloud infrastructure, custom software and SaaS development from Surat, India.</p>
        </div>
        <div className={styles.item}>
          <h3>DevOps Intern, Deskcode Solution Pvt. Ltd.</h3>
          <p>Infrastructure operations, system configuration and task automation.</p>
        </div>
        <div className={styles.item}>
          <h3>Data Analyst Intern, Unified Mentor Pvt. Ltd.</h3>
          <p>Data cleaning, analysis and visualisation with SQL and Python.</p>
        </div>
        <div className={styles.item}>
          <h3>Core Member, AWS Student Builder Group at PPSU</h3>
          <p>Workshops on AWS services and serverless deployments for students.</p>
        </div>
        <div className={styles.item}>
          <h3>BSc in Information Technology, P P Savani University</h3>
          <p>2024 to 2028, Surat, Gujarat.</p>
        </div>
        <div className={styles.item}>
          <h3>Author, Millionaire&apos;s Mindset</h3>
          <p>
            <a href="https://www.amazon.com/dp/B0DXZZJYHM">
              Millionaire&apos;s Mindset: Transforming Dreams into Reality
            </a>
            , published on Amazon Kindle in 2025.
          </p>
        </div>
        <p>
          <a href="/Resume.pdf">Download the résumé of Ridham Pokiya (PDF)</a>
        </p>
      </section>

      <section className={styles.section}>
        <h2>Photos of Ridham Pokiya</h2>
        <div className={styles.photos}>
          {rest.map((p) => (
            <figure key={p.src}>
              <Image src={p.src} alt={p.alt} width={p.width} height={p.height} unoptimized />
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Common questions</h2>
        {FAQS.map(({ q, a }) => (
          <div key={q} className={styles.item}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <h2>Find Ridham Pokiya online</h2>
        <ul>
          <li><a href="https://www.linkedin.com/in/ridham-pokiya-b7974a249" rel="me">LinkedIn</a></li>
          <li><a href="https://github.com/ridhampokiya2110" rel="me">GitHub</a></li>
          <li><a href="https://medium.com/@ridhampokiya10" rel="me">Medium</a></li>
          <li><a href="https://dev.to/tesconix_technologies">Dev.to (Tesconix Technologies)</a></li>
          <li><a href="https://www.instagram.com/___r._.p___" rel="me">Instagram</a></li>
          <li><a href="mailto:ridhampokiya10@gmail.com">ridhampokiya10@gmail.com</a></li>
        </ul>
      </section>
    </SubpageShell>
  );
}

import Link from "next/link";
import SubpageShell from "../components/SubpageShell";
import styles from "../components/subpage.module.css";
import { Crumbs, Hire } from "../components/PageParts";
import { CERTIFICATE_COUNT, CERTIFICATE_PDF, ISSUERS } from "../lib/certificates";
import { ISSUER_PAGES, pageMetadata } from "../lib/pages";
import { PERSON_ID, SITE_URL, jsonLd } from "../lib/site";
import { CertificateList } from "./CertificateList";

const title = `Ridham Pokiya's ${CERTIFICATE_COUNT} Certificates: AWS, IBM, UPenn`;
const description = `All ${CERTIFICATE_COUNT} course certificates Ridham Pokiya holds, from Amazon Web Services, IBM, the University of Pennsylvania, Board Infinity and Coursera, with links to check them.`;

export const metadata = pageMetadata("/certificates", title, description);

const schema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Certificates held by Ridham Pokiya",
  url: `${SITE_URL}/certificates`,
  numberOfItems: CERTIFICATE_COUNT,
  itemListElement: ISSUERS.flatMap((i) => i.certificates.map((c) => ({ issuer: i.name, ...c }))).map((c, n) => ({
    "@type": "ListItem",
    position: n + 1,
    item: {
      "@type": "EducationalOccupationalCredential",
      name: c.title,
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: c.issuer },
      dateCreated: c.date,
      ...(c.verify ? { url: c.verify } : {}),
      about: { "@id": PERSON_ID },
    },
  })),
};

export default function CertificatesPage() {
  return (
    <SubpageShell current="/certificates">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Crumbs trail={[{ name: "Certificates", path: "/certificates" }]} />
      <div className={styles.intro}>
        <div>
          <h1>Certificates</h1>
          <p className={styles.lead}>
            {CERTIFICATE_COUNT} course certificates. Each opens the original in{" "}
            <a href={CERTIFICATE_PDF}>the certificates PDF</a>, and most can be checked with the
            issuer.
          </p>
        </div>
      </div>

      {ISSUERS.map((issuer) => {
        const page = ISSUER_PAGES.find((p) => p.name === issuer.name);
        return (
          <section key={issuer.name} className={styles.section}>
            <h2>
              {issuer.name} ({issuer.certificates.length})
            </h2>
            <CertificateList certificates={issuer.certificates} />
            {page && (
              <p>
                <Link href={`/certificates/${page.slug}`}>
                  All {issuer.name} certificates on one page
                </Link>
              </p>
            )}
          </section>
        );
      })}
      <Hire />
    </SubpageShell>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SubpageShell from "../../components/SubpageShell";
import styles from "../../components/subpage.module.css";
import { Crumbs, Hire } from "../../components/PageParts";
import { ISSUER_PAGES, pageMetadata } from "../../lib/pages";
import { CertificateList } from "../CertificateList";

export const dynamicParams = false;

export function generateStaticParams() {
  return ISSUER_PAGES.map((i) => ({ issuer: i.slug }));
}

type Props = { params: Promise<{ issuer: string }> };

const find = (slug: string) => ISSUER_PAGES.find((i) => i.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = find((await params).issuer);
  if (!i) return {};
  const n = i.certificates.length;
  const verifiable = i.certificates.filter((c) => c.verify).length;
  return pageMetadata(
    `/certificates/${i.slug}`,
    `Ridham Pokiya's ${n} ${i.name} Certificates`,
    `${n} ${i.name} course certificates held by Ridham Pokiya, ${verifiable} of them checkable with the issuer: ${i.certificates
      .slice(0, 3)
      .map((c) => c.title)
      .join("; ")} and more.`
  );
}

export default async function IssuerPage({ params }: Props) {
  const i = find((await params).issuer);
  if (!i) notFound();
  const verifiable = i.certificates.filter((c) => c.verify).length;
  const years = [...new Set(i.certificates.map((c) => c.date.slice(0, 4)))].sort();

  return (
    <SubpageShell current="/certificates">
      <Crumbs
        trail={[
          { name: "Certificates", path: "/certificates" },
          { name: i.name, path: `/certificates/${i.slug}` },
        ]}
      />
      <div className={styles.intro}>
        <div>
          <h1>{i.name} certificates</h1>
          <p className={styles.lead}>
            {i.certificates.length} certificates earned{" "}
            {years[0] === years[years.length - 1] ? `in ${years[0]}` : `from ${years[0]} to ${years[years.length - 1]}`},{" "}
            {verifiable} of them checkable with the issuer.
          </p>
        </div>
      </div>
      <section className={styles.section}>
        <CertificateList certificates={i.certificates} />
      </section>
      <section className={styles.section}>
        <p>
          See <Link href="/certificates">all certificates</Link>, the <Link href="/skills">skills</Link>{" "}
          they back up, and <Link href="/experience">experience</Link>.
        </p>
      </section>
      <Hire />
    </SubpageShell>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SubpageShell from "../../components/SubpageShell";
import styles from "../../components/subpage.module.css";
import { Crumbs, Rich, Tags } from "../../components/PageParts";
import { BOOK } from "../../lib/content";
import { BOOK_SLUG, pageMetadata } from "../../lib/pages";
import { PERSON_ID, SITE_URL, jsonLd } from "../../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: BOOK_SLUG }];
}

type Props = { params: Promise<{ slug: string }> };


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).slug !== BOOK_SLUG) return {};
  return pageMetadata(
    `/books/${BOOK_SLUG}`,
    `${BOOK.title}: ${BOOK.subtitle} by Ridham Pokiya`,
    `${BOOK.title} by Ridham Pokiya, a ${BOOK.year} Kindle book on mindset, wealth and entrepreneurship. "${BOOK.quote}"`
  );
}

export default async function BookPage({ params }: Props) {
  if ((await params).slug !== BOOK_SLUG) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: BOOK.title,
    alternativeHeadline: BOOK.subtitle,
    author: { "@id": PERSON_ID, "@type": "Person", name: "Ridham Pokiya" },
    bookFormat: "https://schema.org/EBook",
    datePublished: BOOK.year,
    genre: BOOK.category,
    publisher: { "@type": "Organization", name: BOOK.publisher },
    keywords: BOOK.tags.join(", "),
    url: `${SITE_URL}/books/${BOOK_SLUG}`,
    sameAs: [BOOK.amazonUs, BOOK.amazonIn],
  };

  return (
    <SubpageShell current="/about">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Crumbs trail={[{ name: BOOK.title, path: `/books/${BOOK_SLUG}` }]} />
      <div className={styles.intro}>
        <div>
          <h1>{BOOK.title}</h1>
          <p className={styles.lead}>{BOOK.subtitle}. A book by <Link href="/about">Ridham Pokiya</Link>.</p>
          <Tags items={BOOK.tags} label="Topics" />
          <a className={styles.cta} href={BOOK.amazonIn} target="_blank" rel="noopener noreferrer">
            Buy on Amazon India
          </a>
          <a className={styles.cta} href={BOOK.amazonUs} target="_blank" rel="noopener noreferrer">
            Buy on Amazon.com
          </a>
        </div>
      </div>

      <section className={styles.section}>
        <h2>What the book covers</h2>
        <p>
          <em>&ldquo;{BOOK.quote}&rdquo;</em>
        </p>
        <ul>
          {BOOK.highlights.map((h) => (
            <li key={h}>
              <Rich text={h} />
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Details</h2>
        <dl className={styles.facts}>
          <dt>Author</dt>
          <dd>Ridham Pokiya</dd>
          <dt>Category</dt>
          <dd>{BOOK.category}</dd>
          <dt>Published</dt>
          <dd>{BOOK.year}, {BOOK.publisher}</dd>
          <dt>Format</dt>
          <dd>{BOOK.pages}</dd>
        </dl>
      </section>
    </SubpageShell>
  );
}

import Link from "next/link";
import { Fragment } from "react";
import { breadcrumbs } from "../lib/pages";
import { jsonLd } from "../lib/site";
import styles from "./subpage.module.css";

/** Text with **bold** runs, as the home page writes it. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>
      )}
    </>
  );
}

/** "Home / Projects / Skillnova LMS", shown on the page and given to search engines. */
export function Crumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbs(trail))} />
      <nav aria-label="Breadcrumb" className={styles.crumbs}>
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          {trail.map((step, i) => (
            <li key={step.path}>
              {i === trail.length - 1 ? (
                <span aria-current="page">{step.name}</span>
              ) : (
                <Link href={step.path}>{step.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** A plain list of words, such as a tech stack. */
export function Tags({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className={styles.tags} aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** Links to other pages, each with a line saying what is there. */
export function LinkList({ items }: { items: { href: string; title: string; text: string; external?: boolean }[] }) {
  return (
    <ul className={styles.cards}>
      {items.map((it) => (
        <li key={it.href + it.title}>
          {it.external ? (
            <a href={it.href} target="_blank" rel="noopener noreferrer">
              {it.title}
            </a>
          ) : (
            <Link href={it.href}>{it.title}</Link>
          )}
          <p>{it.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** The closing call to action every page ends with. */
export function Hire({ topic }: { topic?: string }) {
  return (
    <section className={styles.section}>
      <h2>Work with Ridham</h2>
      <p>
        {topic ? `Need help with ${topic}? ` : ""}Email{" "}
        <a href="mailto:ridhampokiya10@gmail.com">ridhampokiya10@gmail.com</a>,{" "}
        <a href="https://calendly.com/ridhampokiya10">book a 30-minute call</a>, or see{" "}
        <Link href="/contact">every way to get in touch</Link>.
      </p>
    </section>
  );
}

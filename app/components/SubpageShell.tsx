import Link from "next/link";
import Footer from "./Footer";
import ThemeSync from "./ThemeSync";
import styles from "./subpage.module.css";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Certificates", href: "/certificates" },
  { label: "Writing", href: "/writing" },
  { label: "Contact", href: "/contact" },
];

export default function SubpageShell({
  current,
  children,
}: {
  current: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <ThemeSync />
      <div className={styles.page}>
        <div className={styles.inner}>
          <header className={styles.bar}>
            <Link href="/" className={styles.brand}>
              Ridham Pokiya
            </Link>
            <nav className={styles.links} aria-label="Main">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={l.href === current ? "page" : undefined}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </header>
          <main className={styles.text}>{children}</main>
        </div>
      </div>
      <Footer />
    </>
  );
}

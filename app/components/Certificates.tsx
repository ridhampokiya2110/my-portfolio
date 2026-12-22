"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CERTIFICATE_COUNT, CERTIFICATE_PDF, ISSUERS } from "../lib/certificates";
import styles from "./Certificates.module.css";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** Above this many, a list opens on request (fewer still show on phones, see the CSS). */
const SHOWN_ON_PHONES = 6;
/** One gem colour per issuer, so each shelf reads as its own set. */
const HUES = [62, 250, 15, 300, 205];

const slug = (name: string) => name.toLowerCase().replace(/\W+/g, "-");

const monthYear = (iso: string) => {
  const [year, month] = iso.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
};

export default function Certificates() {
  const shouldReduceMotion = useReducedMotion();
  const [openIssuers, setOpenIssuers] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const choose = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.scrollIntoView?.({ block: "nearest", inline: "center", behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  // Arrow keys move between issuers, as in any tab list.
  const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = ISSUERS.length - 1;
    const next =
      event.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : event.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    choose(next);
    tabRefs.current[next]?.focus();
  };

  const maskTransition = {
    duration: shouldReduceMotion ? 0 : 0.8,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <section
      id="certificates"
      style={{
        position: "relative",
        background: "var(--canvas)",
        color: "var(--ink)",
        paddingTop: "clamp(64px, 8vw, 120px)",
        paddingBottom: "clamp(64px, 8vw, 120px)",
        borderBottom: "1px solid var(--border-hairline)",
      }}
    >
      <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "0 clamp(20px, 4vw, 56px)" }}>
        {/* Section header: same structure as the other sections */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "24px",
            alignItems: "end",
            paddingBottom: "clamp(32px, 4.5vw, 56px)",
            borderBottom: "1px solid var(--border-hairline)",
            marginBottom: "clamp(36px, 5vw, 64px)",
          }}
        >
          <div style={{ gridColumn: "span 12" }} className="header-left-col certificates-head">
            <p
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "clamp(12px, 0.95vw, 13.5px)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--ink-muted)",
                marginBottom: "16px",
                fontWeight: 600,
              }}
            >
              Certificates / Training record
            </p>

            <h2
              style={{
                fontFamily: "var(--font-serif, 'Instrument Serif', Georgia, serif)",
                fontSize: "clamp(2.75rem, 6vw, 5.5rem)",
                lineHeight: 1.02,
                fontWeight: 400,
                letterSpacing: "-0.025em",
                color: "var(--ink)",
                margin: 0,
              }}
            >
              <motion.div
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.2 }}
                style={{ overflow: "hidden", paddingBottom: "0.05em" }}
              >
                <motion.div
                  variants={{ hidden: { y: "105%" }, shown: { y: 0 } }}
                  transition={maskTransition}
                >
                  Learning, on the{" "}
                  <span style={{ fontStyle: "italic", color: "var(--accent)" }}>record</span>.
                </motion.div>
              </motion.div>
            </h2>
          </div>

          <div style={{ gridColumn: "span 12" }} className="header-right-col certificates-sub">
            <p
              style={{
                fontFamily: "var(--font-body, -apple-system, sans-serif)",
                fontSize: "clamp(18px, 1.35vw, 22px)",
                lineHeight: 1.55,
                color: "var(--ink-secondary)",
                margin: 0,
                maxWidth: "520px",
              }}
            >
              {CERTIFICATE_COUNT} course certificates from Amazon Web Services, IBM, the University of
              Pennsylvania and others. Each one opens the original, and most can be checked with the issuer.
            </p>
          </div>
        </div>

        <div className={styles.shelf} style={{ "--h": HUES[active % HUES.length] } as CSSProperties}>
          <div
            role="tablist"
            aria-label="Certificates by issuer"
            className={styles.tabs}
            onKeyDown={onTabKey}
          >
            {ISSUERS.map((issuer, index) => {
              const id = slug(issuer.name);
              const on = index === active;
              return (
                <button
                  key={issuer.name}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${id}`}
                  aria-selected={on}
                  aria-label={`${issuer.name}, ${issuer.certificates.length} ${issuer.certificates.length === 1 ? "certificate" : "certificates"}`}
                  aria-controls={`panel-${id}`}
                  tabIndex={on ? 0 : -1}
                  className={`${styles.tab} ${on ? styles.tabOn : ""}`}
                  style={{ "--h": HUES[index % HUES.length] } as CSSProperties}
                  onClick={() => choose(index)}
                >
                  <span className={styles.tabGem} aria-hidden="true" />
                  <span className={styles.tabName}>{issuer.name}</span>
                  <span className={styles.tabCount}>{issuer.certificates.length}</span>
                </button>
              );
            })}
          </div>

          {ISSUERS.map((issuer, index) => {
            const id = slug(issuer.name);
            const total = issuer.certificates.length;
            const long = total > SHOWN_ON_PHONES;
            const open = openIssuers.includes(issuer.name);
            const listId = `certificates-${id}`;
            const on = index === active;

            return (
              <div
                key={issuer.name}
                role="tabpanel"
                id={`panel-${id}`}
                aria-labelledby={`tab-${id}`}
                hidden={!on}
                className={styles.panel}
                style={{ "--h": HUES[index % HUES.length] } as CSSProperties}
              >
                <h3 className={styles.issuer}>
                  {issuer.name}
                  <span className={styles.count}>
                    {total} {total === 1 ? "certificate" : "certificates"}
                    {", "}
                    {issuer.certificates.filter((c) => c.verify).length} checkable with the issuer
                  </span>
                </h3>

                <ul id={listId} className={`${styles.list} ${long && !open ? styles.collapsed : ""}`}>
                  {issuer.certificates.map((c, i) => (
                    <motion.li
                      key={`${c.title}-${c.page}`}
                      className={styles.item}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className={styles.date}>
                        <time dateTime={c.date}>{monthYear(c.date)}</time>
                      </span>
                      <a
                        className={styles.title}
                        href={`${CERTIFICATE_PDF}#page=${c.page}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {c.title}
                      </a>
                      <span className={styles.meta}>{c.via}</span>
                      <span className={styles.foot}>
                        <span className={styles.page}>PDF page {c.page}</span>
                        {c.verify && (
                          <a
                            className={styles.verify}
                            href={c.verify}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Verify ${c.title}`}
                          >
                            Verify
                          </a>
                        )}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                {long && (
                  <button
                    type="button"
                    className={styles.more}
                    aria-expanded={open}
                    aria-controls={listId}
                    onClick={() =>
                      setOpenIssuers((list) =>
                        open ? list.filter((n) => n !== issuer.name) : [...list, issuer.name]
                      )
                    }
                  >
                    {open ? "Show fewer" : `Show all ${total} from ${issuer.name}`}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <a className={styles.pdf} href={CERTIFICATE_PDF} target="_blank" rel="noopener noreferrer">
          Open all certificates (PDF)
        </a>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .certificates-head { grid-column: span 7 !important; }
          .certificates-sub { grid-column: span 5 !important; display: flex; justify-content: flex-end; text-align: right; }
        }
      `}</style>
    </section>
  );
}

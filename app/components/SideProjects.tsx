"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";
import { projects } from "../lib/data";
import PinnedTrack from "./PinnedTrack";
import styles from "./SideProjects.module.css";

type Project = (typeof projects)[number];

/** Each experiment takes the next colour round the wheel. */
const hueOf = (i: number) => (205 + i * 37) % 360;

/** The address, as a browser shows it. */
const hostOf = (link: string) => {
  try {
    return new URL(link).host;
  } catch {
    return link;
  }
};

/** A small, repeatable random sequence, so each piece of art is its own and never changes. */
function seeded(seed: number) {
  let t = seed * 2654435761;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** A strip of crystal facets in the experiment's colour. */
function Lattice({ index, hue }: { index: number; hue: number }) {
  const rnd = seeded(index + 7);
  const cols = 9;
  const rows = 2;
  const w = 360 / cols;
  const h = 80 / rows;
  const tris: { d: string; fill: string }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * w;
      const y = r * h;
      const flip = (c + r + index) % 2 === 0;
      const halves = flip
        ? [`M${x} ${y}L${x + w} ${y}L${x} ${y + h}Z`, `M${x + w} ${y}L${x + w} ${y + h}L${x} ${y + h}Z`]
        : [`M${x} ${y}L${x + w} ${y + h}L${x} ${y + h}Z`, `M${x} ${y}L${x + w} ${y}L${x + w} ${y + h}Z`];
      for (const d of halves) {
        const l = (0.52 + rnd() * 0.4).toFixed(3);
        const ch = (0.06 + rnd() * 0.12).toFixed(3);
        const hh = Math.round(hue - 28 + rnd() * 56);
        tris.push({ d, fill: `oklch(${l} ${ch} ${hh})` });
      }
    }
  }
  return (
    <svg className={styles.lattice} viewBox="0 0 360 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {tris.map((t, k) => (
        <path key={k} d={t.d} fill={t.fill} />
      ))}
    </svg>
  );
}

function Specimen({ project, index }: { project: Project; index: number }) {
  const hue = hueOf(index);
  return (
    <article className={`${styles.card} lab-specimen`} style={{ "--h": hue } as CSSProperties}>
      <div className={styles.window}>
        <Lattice index={index} hue={hue} />
        <span className={styles.bar}>
          <i aria-hidden="true" />
          <span className={styles.host}>{hostOf(project.link)}</span>
        </span>
        <span className={styles.no} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>
          <a href={project.link} target="_blank" rel="noopener noreferrer" data-cursor="open">
            {project.title}
            <span className="sr-only"> (opens the live site)</span>
          </a>
        </h3>
        <p className={styles.desc}>{project.desc}</p>
        <ul className={styles.tech} aria-label="Built with">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** Pairs of experiments: each panel of the bench holds two, one above the other. */
const pairs = projects.reduce<{ p: Project; i: number }[][]>((acc, p, i) => {
  if (i % 2 === 0) acc.push([]);
  acc[acc.length - 1].push({ p, i });
  return acc;
}, []);

export default function SideProjects() {
  const shouldReduceMotion = useReducedMotion();

  const maskTransition = {
    duration: shouldReduceMotion ? 0 : 0.8,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <section
      id="side-projects"
      style={{
        position: "relative",
        background: "var(--canvas, #FFFFFF)",
        color: "var(--ink, #0B0F19)",
        paddingTop: "clamp(64px, 8vw, 120px)",
        paddingBottom: "clamp(64px, 8vw, 120px)",
        borderBottom: "1px solid var(--border-hairline, #CBD5E1)",
      }}
    >
      {/* Anchor alias for #lab */}
      <div id="lab" style={{ position: "absolute", top: 0, left: 0 }} aria-hidden="true" />

      <div
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "0 clamp(20px, 4vw, 56px)",
        }}
      >
        {/* Section Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "24px",
            alignItems: "end",
            paddingBottom: "clamp(32px, 4.5vw, 56px)",
            borderBottom: "1px solid var(--border-hairline, #CBD5E1)",
            marginBottom: "clamp(32px, 4.5vw, 56px)",
          }}
        >
          {/* Left Title Column (Cols 1-7) */}
          <div style={{ gridColumn: "span 12" }} className="header-left-col">
            <p
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "clamp(12px, 0.95vw, 13.5px)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--ink-muted, #64748B)",
                marginBottom: "16px",
                fontWeight: 600,
              }}
            >
              (09) Lab / Experiments
            </p>

            <h2
              style={{
                fontFamily: "var(--font-serif, 'Instrument Serif', Georgia, serif)",
                fontSize: "clamp(2.75rem, 6vw, 5.5rem)",
                lineHeight: 1.02,
                fontWeight: 400,
                letterSpacing: "-0.025em",
                color: "var(--ink, #0F0F0E)",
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
                  Experiments and{" "}
                  <span
                    style={{
                      fontStyle: "italic",
                      fontWeight: 400,
                      color: "var(--accent, #2438FF)",
                    }}
                  >
                    tools
                  </span>
                  .
                  <span className="sr-only">Open Source &amp; Tools</span>
                </motion.div>
              </motion.div>
            </h2>
          </div>

          {/* Right Subline Column (Cols 8-12) */}
          <div style={{ gridColumn: "span 12" }} className="header-right-col">
            <p
              style={{
                fontFamily: "var(--font-body, -apple-system, sans-serif)",
                fontSize: "clamp(18px, 1.35vw, 22px)",
                lineHeight: 1.55,
                color: "var(--ink-secondary, #383733)",
                margin: 0,
                maxWidth: "500px",
                fontWeight: 400,
              }}
            >
              A collapsed index of open-source utilities, cloud prototypes, and architectural tools.
            </p>
          </div>
        </div>

        {/* Two shelves of specimens that slide across as the page scrolls. */}
        <PinnedTrack label="Lab experiments" className="lab-bench">
          {pairs.map((pair, n) => (
            <div key={n} className={styles.pair} data-panel>
              {pair.map(({ p, i }) => (
                <Specimen key={p.title} project={p} index={i} />
              ))}
            </div>
          ))}
        </PinnedTrack>
      </div>

      <style jsx>{`
        @media (min-width: 1024px) {
          .header-left-col {
            grid-column: span 7 !important;
          }
          .header-right-col {
            grid-column: span 5 !important;
          }
        }
      `}</style>
    </section>
  );
}

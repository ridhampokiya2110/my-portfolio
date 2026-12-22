"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { FACETS, facetFill, stonePoints } from "../lib/brilliant";

interface StepItem {
  number: string;
  title: string;
  phaseTag: string;
  description: string;
  youGet: string;
  deliverables: string[];
  checkpoint: string;
}

const STEPS: StepItem[] = [
  {
    number: "01",
    title: "Discover",
    phaseTag: "Scope Alignment & Risk Mitigation",
    description:
      "We define the problem, users, constraints and success metrics before any code. I challenge scope that doesn't earn its cost.",
    youGet: "scope document, risk list, fixed estimate.",
    deliverables: [
      "Scope Definition Document",
      "Risk Mitigation Matrix",
      "Fixed-Estimate Investment Plan",
    ],
    checkpoint: "Alignment signoff & fixed-cost contract before repository initialization.",
  },
  {
    number: "02",
    title: "Design",
    phaseTag: "Infrastructure Blueprint & Data Flow",
    description:
      "Architecture, data model and interface decisions are made early and written down. Managed services are chosen over custom builds wherever sensible.",
    youGet: "architecture diagram, wireframes, cost forecast.",
    deliverables: [
      "AWS Architecture Topology",
      "Interface Wireframes & Schemas",
      "Operational Cloud Cost Forecast",
    ],
    checkpoint: "AWS infrastructure review & sub-50ms data flow verified before implementation.",
  },
  {
    number: "03",
    title: "Build",
    phaseTag: "Iterative Sprints & CI/CD Gates",
    description:
      "Short cycles with a working demo at every checkpoint. Automated tests and CI/CD from the first week.",
    youGet: "weekly demos, staging environment, clean repository.",
    deliverables: [
      "Weekly Working Demos",
      "Ephemeral Staging Previews",
      "Immutable CI/CD & Automated Tests",
    ],
    checkpoint: "Continuous automated test gates with working demo at every merge checkpoint.",
  },
  {
    number: "04",
    title: "Support",
    phaseTag: "Production Cutover & Founder SLA",
    description:
      "Launch is monitored, documented and handed over properly. Ongoing support is optional and priced clearly.",
    youGet: "runbook, monitoring, support plan.",
    deliverables: [
      "Zero-Downtime Runbook",
      "24/7 Health & Uptime Monitoring",
      "Direct Founder SLA Support Plan",
    ],
    checkpoint: "Documented handover, disaster recovery verified, and direct SLA active.",
  },
];

/** Where the stone is in its cutting, 0 (rough) to 1 (finished), drawn as SVG. */
function Stone({ progress, hue }: { progress: number; hue: number }) {
  const turn = progress * Math.PI * 0.75;
  const cut = Math.max(1, Math.round(progress * FACETS.length));
  const points = stonePoints(Math.min(1, progress * 1.15), turn);
  return (
    <svg viewBox="-50 -50 100 100" className="cut-svg" aria-hidden="true">
      <defs>
        <radialGradient id="cut-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={`oklch(0.8 0.14 ${hue})`} stopOpacity={0.15 + progress * 0.45} />
          <stop offset="1" stopColor={`oklch(0.8 0.14 ${hue})`} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="50" fill="url(#cut-glow)" />
      {FACETS.map((facet, i) => (
        <polygon
          key={i}
          points={facet.corners.map((c) => points[c].join(",")).join(" ")}
          fill={facetFill(i, i < cut, turn, hue)}
          stroke={i < cut ? "rgba(255,255,255,0.55)" : "rgba(40,44,56,0.35)"}
          strokeWidth="0.35"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

export default function Approach() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [hue, setHue] = useState(40);
  const [pinned, setPinned] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const maskTransition = {
    duration: shouldReduceMotion ? 0 : 0.75,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  // Pin only where a stage fits on the screen and motion is welcome.
  useEffect(() => {
    const check = () => setPinned(!shouldReduceMotion && window.innerHeight >= 640);
    check();
    const section = document.getElementById("approach");
    const h = section ? parseFloat(getComputedStyle(section).getPropertyValue("--hue")) : NaN;
    if (!Number.isNaN(h)) setHue(h);
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [shouldReduceMotion]);

  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (pinned) setProgress(v);
  });

  const total = STEPS.length;
  const active = pinned ? Math.min(total - 1, Math.floor(progress * total)) : total - 1;
  const shown = pinned ? progress : 1;

  const goTo = useCallback(
    (i: number) => {
      const scene = sceneRef.current;
      if (!scene || !pinned) {
        document.getElementById(`step-${STEPS[i].number}`)?.scrollIntoView({ block: "center" });
        return;
      }
      const top = scene.getBoundingClientRect().top + window.scrollY;
      const range = scene.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + ((i + 0.5) / total) * range, behavior: shouldReduceMotion ? "auto" : "smooth" });
    },
    [pinned, shouldReduceMotion, total]
  );

  return (
    <section
      id="approach"
      style={{
        position: "relative",
        background: "var(--canvas, #F4F1EA)",
        color: "var(--ink, #0F0F0E)",
        paddingTop: "clamp(80px, 9vw, 136px)",
        paddingBottom: "clamp(80px, 9vw, 136px)",
        borderBottom: "1px solid var(--border-hairline, #DAD6CC)",
      }}
    >
      <div
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "0 clamp(20px, 4vw, 56px)",
        }}
      >
        {/* Section Header: Label, Title & Subline */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "24px",
            alignItems: "end",
            paddingBottom: "clamp(36px, 5vw, 64px)",
            borderBottom: "1px solid var(--border-hairline, #DAD6CC)",
            marginBottom: "clamp(48px, 6vw, 80px)",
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
                color: "var(--ink-muted, #5E5D58)",
                marginBottom: "16px",
                fontWeight: 600,
              }}
            >
              (04) Approach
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
                  How projects{" "}
                  <span
                    style={{
                      fontStyle: "italic",
                      fontWeight: 400,
                      color: "var(--accent, #2438FF)",
                    }}
                  >
                    run
                  </span>
                  .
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
              A clear process, fixed checkpoints and no surprises on scope or cost.
            </p>
          </div>
        </div>

        {/* The stone is cut a little more with each stage */}
        <div
          ref={sceneRef}
          className={`cut-scene ${pinned ? "is-pinned" : "is-flat"}`}
          style={pinned ? { height: `${total * 75 + 25}svh` } : undefined}
        >
          <div className="cut-stage">
            <div className="cut-visual">
              <div className="cut-stone">
                <Stone progress={shown} hue={hue} />
              </div>
              <p className="cut-count" aria-hidden="true">
                <span>{STEPS[active].number}</span> / 0{total}
              </p>
              <p className="cut-caption" aria-hidden="true">
                {shown < 0.98 ? "Rough to brilliant, one stage at a time." : "Finished, checked and handed over."}
              </p>
            </div>

            <div className="cut-copy">
              <ol className="cut-steps" aria-label="Project stages">
                {STEPS.map((step, i) => (
                  <li key={step.number}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      className={i === active ? "is-on" : i < active ? "is-done" : undefined}
                      aria-current={pinned && i === active ? "step" : undefined}
                    >
                      <i aria-hidden="true" />
                      {step.title}
                    </button>
                  </li>
                ))}
              </ol>

              <div className="cut-cards">
                {STEPS.map((step, i) => {
                  const on = !pinned || i === active;
                  return (
                    <article
                      key={step.number}
                      id={`step-${step.number}`}
                      className={`approach-step-card ${on ? "card-active" : ""}`}
                      data-on={on ? "true" : "false"}
                      aria-hidden={on ? undefined : true}
                    >
                      <p className="cut-phase">
                        <span className="cut-num">{step.number}</span>
                        {step.phaseTag}
                      </p>
                      <h3 className="cut-title">{step.title}</h3>
                      <p className="cut-desc">{step.description}</p>
                      <p className="sr-only">You get: {step.youGet}</p>
                      <ul className="cut-gets" aria-label="You get">
                        {step.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <p className="cut-gate">
                        <strong>Checkpoint</strong>
                        {step.checkpoint}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (min-width: 900px) {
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

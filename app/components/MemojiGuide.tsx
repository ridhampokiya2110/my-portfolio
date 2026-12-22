"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Memoji from "./Memoji";
import { personalInfo } from "../lib/data";
import styles from "./MemojiGuide.module.css";

type Tip = { id: string; name: string; text: string };

/** One line from Ridham for each part of the page, in page order. */
export const TIPS: Tip[] = [
  { id: "hero", name: "Start", text: "Hi, I'm Ridham 👋 I build cloud systems and SaaS products. Tap me any time and I'll walk you through the page." },
  { id: "presence", name: "Portraits", text: "A few portraits from a studio shoot. Keep scrolling and the next one slides in." },
  { id: "work", name: "Selected work", text: "Two systems I built for clients. Open “See how it was built” for the architecture behind each one." },
  { id: "services", name: "Services", text: "Six things I can take on for you. Tap any row to see what's included." },
  { id: "products", name: "Products", text: "Software I own and run myself: Heeratrack and Validexio. Scroll to move from one to the next." },
  { id: "approach", name: "How projects run", text: "Every project goes through four stages. Watch the stone get cut as you scroll through them." },
  { id: "about", name: "About", text: "The short version of me: Surat, AWS, and a lot of CI/CD pipelines." },
  { id: "experience", name: "Experience", text: "Where I've worked so far. The line fills in as you read down." },
  { id: "skills", name: "Skills", text: "The tools I use most. More filled facets means more experience with that tool." },
  { id: "certificates", name: "Certificates", text: "29 course certificates. Pick an issuer to see its list. Most can be verified with the issuer." },
  { id: "blog", name: "Writing", text: "Things I've written about cloud, DevOps and building products." },
  { id: "side-projects", name: "Lab", text: "Smaller builds and experiments. Most of them have a live preview you can open." },
  { id: "books", name: "The book", text: "I also wrote a book, Millionaire's Mindset. It's on Amazon Kindle." },
  { id: "contact", name: "Contact", text: "That's the tour. Email or WhatsApp me, whichever suits you, and tell me what you're building." },
];

/**
 * Ridham's Memoji as a guide that follows you down the page, like the one on
 * tesconix.com. Tap him for a tip about the section you're reading; tap
 * again for the next section. He steps aside while his own Memoji is on
 * screen in About or Contact, so there is never two of him at once.
 */
export default function MemojiGuide() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [current, setCurrent] = useState(0);
  const [away, setAway] = useState(false);
  const [tucked, setTucked] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Appear shortly after load.
  useEffect(() => {
    const show = window.setTimeout(() => setReady(true), 1400);
    return () => window.clearTimeout(show);
  }, []);

  // Which section is being read, and is his own Memoji already on screen.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let found = 0;
      TIPS.forEach((tip, i) => {
        const el = document.getElementById(tip.id);
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) found = i;
      });
      setCurrent(found);
      const twins = document.querySelectorAll(".about-memoji, .contact-cast");
      let seen = false;
      twins.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight && r.width > 0) seen = true;
      });
      // On a phone the hero fills the screen with his photo and intro, so
      // the guide waits until the reader moves past it.
      const hero = document.getElementById("hero");
      const phone = window.matchMedia?.("(max-width: 819px)")?.matches;
      if (phone && hero && hero.getBoundingClientRect().bottom > window.innerHeight * 0.5) seen = true;
      setAway(seen);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // On phones he tucks away while you scroll down, and comes back when you
  // stop or scroll up, so he never sits on what you are reading.
  useEffect(() => {
    const phone = window.matchMedia?.("(max-width: 767px)");
    let last = window.scrollY;
    let timer = 0;
    const onScroll = () => {
      if (!phone?.matches) {
        setTucked(false);
        return;
      }
      const y = window.scrollY;
      if (y > last + 4 && y > 120) setTucked(true);
      else if (y < last - 4) setTucked(false);
      last = y;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setTucked(false), 1200);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  // Escape or a tap elsewhere closes the bubble.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const goTo = useCallback(
    (index: number) => {
      const el = document.getElementById(TIPS[index].id);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 8;
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    },
    [reduce]
  );

  // Greet once per visit, a moment after he first comes into view.
  const showing = ready && !away && !tucked;
  useEffect(() => {
    if (!showing) return;
    let hello = 0;
    try {
      if (sessionStorage.getItem("memoji-guide-hello")) return;
      hello = window.setTimeout(() => {
        setTeaser(true);
        sessionStorage.setItem("memoji-guide-hello", "1");
        // Once shown, the bubble keeps its own seven seconds.
        window.setTimeout(() => setTeaser(false), 7000);
      }, 1600);
    } catch {
      /* storage blocked: skip the greeting */
    }
    return () => window.clearTimeout(hello);
  }, [showing]);

  if (!ready) return null;

  const tip = TIPS[current];
  const next = current < TIPS.length - 1 ? TIPS[current + 1] : null;
  const hidden = (away || tucked) && !open;

  return (
    <div ref={rootRef} className={`${styles.root} ${hidden ? styles.away : ""}`}>
      <AnimatePresence>
        {(open || teaser) && (
          <motion.div
            key={open ? `tip-${tip.id}` : "teaser"}
            className={`${styles.bubble} ${open ? "" : styles.hello}`}
            role={open ? "dialog" : "status"}
            aria-label={open ? "Ridham, your guide" : undefined}
            initial={reduce ? false : { opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          >
            {open ? (
              <>
                <p className={styles.where}>{tip.name}</p>
                <p className={styles.text}>{tip.text}</p>
                <div className={styles.actions}>
                  {next ? (
                    <button type="button" className={styles.primary} onClick={() => goTo(current + 1)}>
                      Next: {next.name}
                    </button>
                  ) : (
                    <a className={styles.primary} href={`mailto:${personalInfo.email}`}>
                      Email Ridham
                    </a>
                  )}
                  {tip.id !== "contact" && (
                    <button type="button" className={styles.secondary} onClick={() => goTo(TIPS.length - 1)}>
                      Contact
                    </button>
                  )}
                </div>
                <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Close the guide">
                  ×
                </button>
              </>
            ) : (
              <p className={styles.text}>Hi, I&apos;m Ridham 👋 Tap me for a quick tour.</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={styles.face}
        onClick={() => {
          setTeaser(false);
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-label={open ? "Close Ridham's guide" : "Open Ridham's guide to this page"}
        tabIndex={hidden ? -1 : 0}
      >
        <Memoji crop />
        <span className={styles.ping} aria-hidden="true" />
      </button>
    </div>
  );
}

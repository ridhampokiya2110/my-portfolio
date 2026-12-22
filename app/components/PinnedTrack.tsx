"use client";

import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styles from "./PinnedTrack.module.css";

type PinnedTrackProps = {
  children: ReactNode;
  /** Accessible name for the group, e.g. "Products". */
  label: string;
  /** Names shown under the progress line, one per panel. */
  steps?: string[];
  className?: string;
  /** Extra class for the moving row. */
  trackClassName?: string;
};

/**
 * A row of panels that moves sideways while the page scrolls down.
 *
 * The section pins to the screen and ordinary vertical scrolling (wheel,
 * trackpad or thumb) slides the row across, one pixel across for each pixel
 * down, so nobody has to find a sideways swipe. With reduced motion the
 * panels simply stack.
 */
export default function PinnedTrack({ children, label, steps, className, trackClassName }: PinnedTrackProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [fits, setFits] = useState(true);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;
    const measure = () => {
      // Work from the panels themselves, so the answer is the same whether
      // the row is laid out sideways or stacked.
      const cs = getComputedStyle(track);
      const panels = Array.from(track.children) as HTMLElement[];
      const gap = parseFloat(cs.columnGap) || 0;
      const row =
        panels.reduce((sum, p) => sum + p.offsetWidth, 0) +
        gap * Math.max(0, panels.length - 1) +
        (parseFloat(cs.paddingLeft) || 0) +
        (parseFloat(cs.paddingRight) || 0);
      setDistance(Math.max(0, Math.round(row - stage.clientWidth)));
      // Room left for the panels once the pinned stage keeps clear of the
      // top bar, the phone rail and the progress line.
      const room = window.innerHeight - (window.innerWidth < 820 ? 222 : 160);
      const tallest = Math.max(0, ...panels.map((p) => p.offsetHeight));
      setFits(tallest <= room);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const count = steps?.length ?? 0;
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (count) setActive(Math.min(count - 1, Math.round(v * (count - 1))));
  });

  // Jump the page so that panel `i` is in view.
  const goTo = useCallback(
    (i: number) => {
      const outer = outerRef.current;
      if (!outer || !count) return;
      const top = outer.getBoundingClientRect().top + window.scrollY;
      const share = count > 1 ? i / (count - 1) : 0;
      window.scrollTo({ top: top + share * distance + 1, behavior: reduce ? "auto" : "smooth" });
    },
    [count, distance, reduce]
  );

  // Keyboard users tabbing into a panel off to the side: scroll the page to it.
  const onFocus = useCallback(
    (e: React.FocusEvent<HTMLDivElement>) => {
      const stage = stageRef.current;
      const track = trackRef.current;
      const outer = outerRef.current;
      if (!stage || !track || !outer || reduce) return;
      stage.scrollLeft = 0;
      const panel = (e.target as HTMLElement).closest<HTMLElement>("[data-panel]");
      if (!panel) return;
      const want = Math.min(distance, Math.max(0, panel.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft || "0")));
      const top = outer.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + want, behavior: "auto" });
    },
    [distance, reduce]
  );

  // Panels too tall for this screen would be cut off, so they stack instead.
  const pinned = !reduce && distance > 0 && fits;

  return (
    <div
      ref={outerRef}
      className={`${styles.outer} ${pinned ? styles.pinned : styles.flat} ${className ?? ""}`}
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
      data-pinned={pinned ? "true" : "false"}
      role="group"
      aria-label={label}
    >
      <div ref={stageRef} className={styles.stage}>
        <motion.div
          ref={trackRef}
          className={`${styles.track} ${trackClassName ?? ""}`}
          style={{ x: pinned ? x : 0 }}
          onFocusCapture={onFocus}
        >
          {children}
        </motion.div>

        {pinned && (
          <div className={styles.meter}>
            <div className={styles.line} aria-hidden="true">
              <motion.span style={{ scaleX: bar }} />
            </div>
            {count > 1 && (
              <div className={styles.steps}>
                {steps!.map((s, i) => (
                  <button
                    key={s}
                    type="button"
                    className={i === active ? styles.on : undefined}
                    aria-current={i === active ? "true" : undefined}
                    onClick={() => goTo(i)}
                  >
                    <i aria-hidden="true" />
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

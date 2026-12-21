"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { FACETS, facetFill, facetsCut, stonePoints } from "../lib/brilliant";
import styles from "./StoneRail.module.css";

export const CHAPTERS = [
  { id: "presence", name: "Portraits" },
  { id: "work", name: "Selected work" },
  { id: "services", name: "Services" },
  { id: "products", name: "Products" },
  { id: "approach", name: "How projects run" },
  { id: "about", name: "About" },
  { id: "experience", name: "Experience" },
  { id: "skills", name: "Skills" },
  { id: "certificates", name: "Certificates" },
  { id: "blog", name: "Writing" },
  { id: "side-projects", name: "Lab" },
  { id: "books", name: "The book" },
  { id: "contact", name: "Contact" },
];

const LAST = CHAPTERS.length - 1;
const INSET = 34;
const HINT_KEY = "stone-hint-seen";
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/**
 * Phone-only section control. A rough diamond sits at the thumb and is cut a
 * little further with every section read. Sliding it jumps between sections.
 */
export default function StoneRail() {
  const [chapter, setChapter] = useState(0);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState<number | null>(null);
  const [hint, setHint] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const carrierRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const facetRefs = useRef<(SVGPolygonElement | null)[]>([]);
  const press = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
  const heldRef = useRef<number | null>(null);
  const requestPaint = useRef<() => void>(() => {});

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 819px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tops: number[] = [];
    let end = 1;
    let frame = 0;
    let roundness = 0;
    // Each section's own colours, read from the spectrum stylesheet.
    const COPIED = ["--accent", "--canvas", "--ink", "--border-hairline", "--border-strong"];
    let looks: { hue: number; canvas: string; vars: string[] }[] = [];
    let heroCanvas = "";
    let painted = "";
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const lookOf = (el: Element | null) => {
      const style = el ? getComputedStyle(el) : null;
      return {
        hue: Number(style?.getPropertyValue("--hue")) || 264,
        canvas: style?.getPropertyValue("--canvas").trim() ?? "",
        vars: COPIED.map((name) => style?.getPropertyValue(name).trim() ?? ""),
      };
    };

    const measure = () => {
      tops = CHAPTERS.map(({ id }) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
      });
      end = document.documentElement.scrollHeight - window.innerHeight;
      looks = CHAPTERS.map(({ id }) => lookOf(document.getElementById(id)));
      heroCanvas = lookOf(document.getElementById("hero")).canvas;
      painted = "";
      schedule();
    };

    const paint = () => {
      frame = 0;
      const y = window.scrollY;
      const eye = y + window.innerHeight * 0.4;

      let now = 0;
      while (now < LAST && tops[now + 1] <= eye) now++;

      // The browser's own bar takes the colour of the section under it.
      const under = y + 40 < tops[0] ? heroCanvas : looks[now]?.canvas;
      if (meta && under && meta.content !== under) meta.content = under;

      if (!phone.matches) return;
      // The last section may be too short to ever reach the reading line.
      if (end > 0 && y >= end - 4) now = LAST;
      const next = now < LAST ? tops[now + 1] : end + window.innerHeight * 0.4;
      const within = clamp((eye - tops[now]) / Math.max(1, next - tops[now]), 0, 1);

      setChapter(now);
      setVisible(y > window.innerHeight * 0.6);

      const at = heldRef.current ?? Math.min(LAST, now + within * 0.9);
      const width = (stripRef.current?.clientWidth ?? 0) - INSET * 2;
      const share = at / LAST;
      if (carrierRef.current) {
        carrierRef.current.style.transform = `translate3d(${share * width}px,0,0)`;
      }
      if (doneRef.current) doneRef.current.style.transform = `scaleX(${share})`;

      const shown = heldRef.current ?? now;
      const look = looks[shown];
      // The strip wears the colours of the section it sits over.
      const key = `${shown}|${look?.vars.join()}`;
      if (look && rootRef.current && painted !== key) {
        painted = key;
        const root = rootRef.current;
        COPIED.forEach((name, i) => root.style.setProperty(name, look.vars[i]));
      }
      const cut = facetsCut(shown + 1, CHAPTERS.length);
      const goal = shown / LAST;
      roundness = still ? goal : roundness + (goal - roundness) * 0.18;
      const turn = still ? 0 : y * 0.0022 + at * 0.35;
      const points = stonePoints(roundness, turn).map(
        ([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`
      );
      FACETS.forEach(({ corners }, i) => {
        const el = facetRefs.current[i];
        if (!el) return;
        const done = i < cut;
        const fill = facetFill(i, done, turn, look?.hue);
        el.setAttribute("points", corners.map((c) => points[c]).join(" "));
        el.style.fill = fill;
        el.style.stroke = done ? "#FFFFFF" : fill;
      });
      if (Math.abs(goal - roundness) > 0.004) schedule();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    requestPaint.current = schedule;

    measure();
    const main = document.querySelector("main");
    const watcher = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    if (main) watcher?.observe(main);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    // Light and dark themes change every section's colours.
    const themes = typeof MutationObserver === "undefined" ? null : new MutationObserver(measure);
    themes?.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(frame);
      watcher?.disconnect();
      themes?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Say what the stone is for, once per visitor.
  useEffect(() => {
    if (!visible) return;
    try {
      if (localStorage.getItem(HINT_KEY)) return;
      localStorage.setItem(HINT_KEY, "1");
    } catch {
      return;
    }
    const on = setTimeout(() => setHint(true), 500);
    const off = setTimeout(() => setHint(false), 6000);
    return () => {
      clearTimeout(on);
      clearTimeout(off);
      setHint(false);
    };
  }, [visible]);

  const hold = useCallback((index: number | null) => {
    if (heldRef.current === index) return;
    if (index !== null && heldRef.current !== null) navigator.vibrate?.(8);
    heldRef.current = index;
    setHeld(index);
    requestPaint.current();
  }, []);

  const jump = useCallback((index: number) => {
    const el = document.getElementById(CHAPTERS[index].id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    // Going up brings the header back, so leave it some room.
    const room = top < window.scrollY ? 36 : 0;
    window.scrollTo({ top: top - room, behavior: "instant" });
  }, []);

  const indexAt = (clientX: number) => {
    const box = stripRef.current!.getBoundingClientRect();
    const share = (clientX - box.left - INSET) / Math.max(1, box.width - INSET * 2);
    return clamp(Math.round(share * LAST), 0, LAST);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    press.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p || p.id !== e.pointerId) return;
    if (!p.moved && Math.abs(e.clientX - p.x) < 6) return;
    p.moved = true;
    setHint(false);
    hold(indexAt(e.clientX));
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p || p.id !== e.pointerId) return;
    press.current = null;
    if (p.moved) {
      jump(heldRef.current ?? indexAt(e.clientX));
      hold(null);
    } else if (Math.abs(e.clientY - p.y) < 10) {
      jump(indexAt(e.clientX));
    }
  };

  const onPointerCancel = () => {
    press.current = null;
    hold(null);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const to = {
      ArrowRight: chapter + 1,
      ArrowDown: chapter + 1,
      ArrowLeft: chapter - 1,
      ArrowUp: chapter - 1,
      Home: 0,
      End: LAST,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    jump(clamp(to, 0, LAST));
  };

  const shown = held ?? chapter;
  const complete = shown === LAST;

  return (
    <div ref={rootRef} className={`stone-rail ${styles.root}`}>
      <div className={`${styles.veil} ${held !== null ? styles.veilOn : ""}`} aria-hidden="true">
        <ol
          className={styles.drum}
          style={{ transform: `translateY(calc(var(--row) * ${-shown}))` }}
        >
          {CHAPTERS.map((c, i) => (
            <li key={c.id} className={`${styles.name} ${i === shown ? styles.nameOn : ""}`}>
              {c.name}
            </li>
          ))}
        </ol>
      </div>

      <div
        ref={stripRef}
        className={`${styles.strip} ${visible || held !== null ? "" : styles.hidden}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        <div className={styles.track}>
          <div ref={doneRef} className={styles.done} />
          {CHAPTERS.map((c, i) => (
            <span
              key={c.id}
              className={`${styles.tick} ${i <= shown ? styles.tickDone : ""}`}
              style={{ left: `${(i / LAST) * 100}%` }}
            />
          ))}
          <div ref={carrierRef} className={styles.carrier}>
            <span
              aria-hidden="true"
              className={`${styles.label} ${shown > LAST / 2 ? styles.labelLeft : ""} ${
                held !== null ? styles.labelOff : ""
              }`}
            >
              {hint ? "Slide to jump" : CHAPTERS[shown].name}
            </span>
            <div
              className={`${styles.stone} ${held !== null ? styles.held : ""}`}
              role="slider"
              tabIndex={0}
              aria-label="Jump to section"
              aria-valuemin={1}
              aria-valuemax={CHAPTERS.length}
              aria-valuenow={shown + 1}
              aria-valuetext={CHAPTERS[shown].name}
              onKeyDown={onKeyDown}
            >
              <svg viewBox="-50 -50 100 100" aria-hidden="true">
                {FACETS.map((_, i) => (
                  <polygon
                    key={i}
                    ref={(el) => {
                      facetRefs.current[i] = el;
                    }}
                    strokeWidth={0.9}
                    strokeLinejoin="round"
                  />
                ))}
                {complete && (
                  <path
                    className={styles.glint}
                    d="M18 -42 L21 -23 L40 -20 L21 -17 L18 2 L15 -17 L-4 -20 L15 -23 Z"
                    fill="#FFFFFF"
                  />
                )}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

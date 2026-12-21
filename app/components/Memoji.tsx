"use client";

import { useEffect, useId, useRef } from "react";
import styles from "./Memoji.module.css";

type MemojiProps = {
  /** Crop to the head and shoulders, as in the tesconix.com help button. */
  crop?: boolean;
  className?: string;
  /** Accessible name. Leave empty to hide the drawing from screen readers. */
  label?: string;
};

/**
 * Ridham's Memoji, the same drawing as the guide on tesconix.com.
 * He blinks now and then, his eyes follow a mouse, and light runs across the
 * lenses. All motion stops when reduced motion is asked for.
 */
export default function Memoji({ crop = false, className, label }: MemojiProps) {
  const raw = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const id = (name: string) => `${name}-${raw}`;
  const url = (name: string) => `url(#${id(name)})`;
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || typeof window.matchMedia !== "function") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = svg.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const dx = Math.max(-1, Math.min(1, (x - (r.left + r.width / 2)) / (window.innerWidth / 2)));
        const dy = Math.max(-1, Math.min(1, (y - (r.top + r.height * 0.42)) / (window.innerHeight / 2)));
        svg.style.setProperty("--look-x", `${(dx * 1.8).toFixed(2)}px`);
        svg.style.setProperty("--look-y", `${(dy * 1.3).toFixed(2)}px`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={crop ? "22 18 156 168" : "0 0 200 220"}
      className={`${styles.memoji} ${className ?? ""}`}
      shapeRendering="geometricPrecision"
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <radialGradient id={id("skin")} cx="40%" cy="34%" r="75%">
          <stop offset="0" stopColor="#F3EBCF" />
          <stop offset="0.55" stopColor="#F6C49C" />
          <stop offset="1" stopColor="#DE9F76" />
        </radialGradient>
        <radialGradient id={id("ear")} cx="50%" cy="40%" r="70%">
          <stop offset="0" stopColor="#F8CBA6" />
          <stop offset="1" stopColor="#D99571" />
        </radialGradient>
        <linearGradient id={id("neck")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D8976F" />
          <stop offset="1" stopColor="#ECB38C" />
        </linearGradient>
        <linearGradient id={id("hair")} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#5A3E2E" />
          <stop offset="0.5" stopColor="#2E1F17" />
          <stop offset="1" stopColor="#1C130E" />
        </linearGradient>
        <linearGradient id={id("shirt")} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="0.7" stopColor="#F1F3EF" />
              <stop offset="1" stopColor="#DBE1DC" />
        </linearGradient>
        <linearGradient id={id("lens")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D8EFE2" stopOpacity="0.35" />
              <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="1" stopColor="#C5EBA0" stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id={id("sky")} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#7FC4CC" stopOpacity="0.45" />
          <stop offset="1" stopColor="#7FC4CC" stopOpacity="0" />
        </radialGradient>
        <filter id={id("soft")} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0E7C5A" floodOpacity="0.18" />
        </filter>
        <clipPath id={id("lenses")}>
          <rect x="64.5" y="81" width="32" height="23" rx="5.5" />
          <rect x="103.5" y="81" width="32" height="23" rx="5.5" />
        </clipPath>
      </defs>

      <g filter={url("soft")}>
        {/* Shoulders */}
        <path d="M18 220 C20 182 46 164 80 157 L120 157 C154 164 180 182 182 220 Z" fill={url("shirt")} />
        <path d="M44 176 C50 190 52 206 52 220" stroke="#D6DCD7" strokeWidth="2" fill="none" />
        <path d="M156 176 C150 190 148 206 148 220" stroke="#D6DCD7" strokeWidth="2" fill="none" />
        <path d="M84 128 L116 128 L119 160 C110 170 90 170 81 160 Z" fill={url("neck")} />

        {/* Polo collar, placket and the Tesconix mark */}
            <path d="M79 153 L100 171 L91 182 L71 161 Z" fill="#FFFFFF" stroke="#D9DFDA" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M121 153 L100 171 L109 182 L129 161 Z" fill="#FFFFFF" stroke="#D9DFDA" strokeWidth="1.5" strokeLinejoin="round" />
            <rect x="96.5" y="171" width="7" height="30" rx="2" fill="#F4F6F3" stroke="#DCE2DD" strokeWidth="1" />
            <circle cx="100" cy="180" r="1.6" fill="#CBD2CD" />
            <circle cx="100" cy="192" r="1.6" fill="#CBD2CD" />
            <g transform="translate(118 184)">
              {[
                [0, 2],
                [3, 0],
                [3, 4],
                [6, 2],
                [6, 6],
                [9, 4],
                [0, 6],
              ].map(([x, y], i) => (
                <rect key={i} x={x} y={y} width="2.2" height="2.2" rx="0.4" fill={i % 2 ? "#D99A1E" : "#0E7C5A"} />
              ))}
              <text x="13" y="7.4" fontSize="7.2" fontWeight="800" fontFamily="system-ui, sans-serif" fill="#0E7C5A" letterSpacing="0.2">
                TESCONIX
              </text>
              <text x="13.5" y="11" fontSize="2.6" fontFamily="system-ui, sans-serif" fill="#5E7A6C" letterSpacing="0.9">
                TECHNOLOGIES
              </text>
            </g>

        {/* Ears and the stud */}
        <ellipse cx="57" cy="96" rx="9" ry="13" fill={url("ear")} />
        <ellipse cx="143" cy="96" rx="9" ry="13" fill={url("ear")} />
        <path d="M54 92 C57 97 57 101 55 104" stroke="#C9845F" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M146 92 C143 97 143 101 145 104" stroke="#C9845F" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <circle cx="145" cy="106" r="2.2" fill="#FFFFFF" stroke="#C3CBC5" strokeWidth="0.8" />
        <circle cx="144.4" cy="105.4" r="0.7" fill="#FFF0D9" className={styles.stud} />

        {/* Face, stubble and moustache */}
        <path d="M58 88 C58 56 76 40 100 40 C124 40 142 56 142 88 C142 116 128 140 100 142 C72 140 58 116 58 88 Z" fill={url("skin")} />
        <path d="M62 106 C66 128 82 141 100 141 C118 141 134 128 138 106 C133 124 120 134 100 134 C80 134 67 124 62 106 Z" fill="#3B2A21" opacity="0.32" />
        <path d="M92 130 C96 134 104 134 108 130 C106 137 94 137 92 130 Z" fill="#3B2A21" opacity="0.4" />
        <path d="M86 116.5 Q100 111 114 116.5" stroke="#3B2A21" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.35" />

        {/* Hair */}
        <path
          d="M57 92 C52 66 60 46 78 38 C84 26 108 20 124 28 C140 34 150 52 145 86 C142 74 138 66 132 61 C126 52 112 47 98 49 C84 50 72 56 66 66 C61 73 59 82 57 92 Z"
          fill={url("hair")}
        />
        <path d="M78 40 C92 30 116 28 130 38 C116 34 96 34 82 44 Z" fill="#7A5844" opacity="0.55" />
        <path d="M70 56 C80 46 96 42 110 44" stroke="#8B6650" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />

        {/* Cheeks and brows */}
        <ellipse cx="72" cy="112" rx="10" ry="6" fill={url("sky")} />
        <ellipse cx="128" cy="112" rx="10" ry="6" fill={url("sky")} />
        <path d="M67 78 C74 72 84 72 92 76" stroke="#24170F" strokeWidth="4.6" strokeLinecap="round" fill="none" />
        <path d="M108 76 C116 72 126 72 133 78" stroke="#24170F" strokeWidth="4.6" strokeLinecap="round" fill="none" />

        {/* Eyes */}
        <g className={styles.eyes}>
          <g className={styles.pupils}>
            <ellipse cx="81" cy="93" rx="4.6" ry="5.2" fill="#2A1A12" />
            <ellipse cx="119" cy="93" rx="4.6" ry="5.2" fill="#2A1A12" />
            <circle cx="82.6" cy="91.2" r="1.5" fill="#FFFFFF" />
            <circle cx="120.6" cy="91.2" r="1.5" fill="#FFFFFF" />
          </g>
        </g>
        <path d="M74 101 C78 103 84 103 88 101" stroke="#D08A63" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.7" />
        <path d="M112 101 C116 103 122 103 126 101" stroke="#D08A63" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.7" />

        {/* Glasses */}
        <rect x="64.5" y="81" width="32" height="23" rx="5.5" fill={url("lens")} stroke="#121212" strokeWidth="4.6" />
        <rect x="103.5" y="81" width="32" height="23" rx="5.5" fill={url("lens")} stroke="#121212" strokeWidth="4.6" />
        <g clipPath={url("lenses")}>
          <rect className={styles.glint} x="40" y="70" width="6" height="44" fill="#FFFFFF" opacity="0" transform="skewX(-24)" />
        </g>
        <path d="M96.5 88 C98.5 86 101.5 86 103.5 88" stroke="#121212" strokeWidth="3.6" fill="none" />
        <path d="M64.5 87 L56 85" stroke="#121212" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M135.5 87 L144 85" stroke="#121212" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M69 85 L75 85" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
        <path d="M108 85 L114 85" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />

        {/* Nose and smile */}
        <path d="M100 99 C98 106 96 110 98.5 112.5 C100.5 114 103 113.5 105 112" stroke="#C47F5A" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M83 119 Q100 137 117 119 Q100 125 83 119 Z" fill="#FFFFFF" stroke="#8F3E30" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M87 121.5 Q100 126 113 121.5" stroke="#E7E1DC" strokeWidth="1" fill="none" />
        <path d="M80 117.5 C81.5 118.5 82.5 119 83.5 119" stroke="#C47F5A" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M120 117.5 C118.5 118.5 117.5 119 116.5 119" stroke="#C47F5A" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <ellipse cx="86" cy="62" rx="14" ry="5" fill="#FFFFFF" opacity="0.18" transform="rotate(-12 86 62)" />
      </g>
    </svg>
  );
}

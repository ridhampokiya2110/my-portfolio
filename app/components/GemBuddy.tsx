import styles from "./GemBuddy.module.css";

/**
 * A small cut stone with a face: the same brilliant that sits on the phone
 * rail, come to life. Its facets take the colour of the section it sits in.
 */
export default function GemBuddy({ className }: { className?: string }) {
  const f = (l: number, c: number, shift = 0) => ({
    fill: `oklch(${l} ${c} calc(var(--hue, 264) + ${shift}))`,
  });
  return (
    <svg viewBox="0 0 120 130" className={`${styles.buddy} ${className ?? ""}`} aria-hidden="true" focusable="false">
      <ellipse cx="60" cy="124" rx="30" ry="4" fill="#000" opacity=".22" className={styles.buddyShadow} />
      <g className={styles.buddyBody}>
        {/* crown */}
        <path d="M30 22 L90 22 L112 46 L8 46 Z" style={f(0.86, 0.1)} />
        <path d="M30 22 L48 22 L40 46 L8 46 Z" style={f(0.93, 0.06, -20)} />
        <path d="M48 22 L72 22 L80 46 L40 46 Z" style={f(0.8, 0.13)} />
        <path d="M72 22 L90 22 L112 46 L80 46 Z" style={f(0.7, 0.15, 20)} />
        {/* pavilion */}
        <path d="M8 46 L112 46 L60 112 Z" style={f(0.62, 0.17)} />
        <path d="M8 46 L40 46 L60 112 Z" style={f(0.76, 0.14, -25)} />
        <path d="M40 46 L80 46 L60 112 Z" style={f(0.68, 0.16)} />
        <path d="M80 46 L112 46 L60 112 Z" style={f(0.52, 0.17, 25)} />
        {/* table glint */}
        <path d="M36 25 L50 25 L46 33 L33 33 Z" fill="#fff" opacity=".7" />
        <path d="M30 22 L90 22 L112 46 L60 112 L8 46 Z" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5" strokeLinejoin="round" />
        {/* face */}
        <g className={styles.buddyEyes}>
          <ellipse cx="46" cy="60" rx="4.2" ry="5.4" fill="#151020" />
          <ellipse cx="74" cy="60" rx="4.2" ry="5.4" fill="#151020" />
          <circle cx="47.6" cy="57.8" r="1.6" fill="#fff" />
          <circle cx="75.6" cy="57.8" r="1.6" fill="#fff" />
        </g>
        <path d="M52 72 C56 77 64 77 68 72" stroke="#151020" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <ellipse cx="38" cy="69" rx="5" ry="2.6" fill="#FF8FA3" opacity=".45" />
        <ellipse cx="82" cy="69" rx="5" ry="2.6" fill="#FF8FA3" opacity=".45" />
      </g>
      {/* sparkles */}
      <path className={styles.spark1} d="M104 10 L106 16 L112 18 L106 20 L104 26 L102 20 L96 18 L102 16 Z" fill="#fff" />
      <path className={styles.spark2} d="M14 8 L15.4 12 L19.4 13.4 L15.4 14.8 L14 18.8 L12.6 14.8 L8.6 13.4 L12.6 12 Z" fill="#fff" />
    </svg>
  );
}

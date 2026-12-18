"use client";
import { useEffect, useRef } from "react";
import styles from "./Marquee.module.css";

const items = [
  "Olmetie lettuce", "Hydroponically grown", "No soil", "No pesticides",
  "Harvested fresh", "₱40 per piece", "3 for ₱100", "Free delivery",
];

// A ribbon that follows a wave, with the words sliding along it.
export default function Marquee() {
  const pathRef = useRef<SVGTextPathElement>(null);
  const textRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let offset = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const half = (textRef.current?.getComputedTextLength() ?? 0) / 2;
      offset -= (now - last) * 0.06;
      last = now;
      if (half && offset < -half) offset += half;
      pathRef.current?.setAttribute("startOffset", String(offset));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const line = [...items, ...items, ...items, ...items].join("  ✦  ") + "  ✦  ";

  return (
    <div className={styles.wrap} data-marquee aria-label={items.join(", ")}>
      <svg className={styles.svg} viewBox="0 0 1600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path id="ribbonWave" d="M-200 150 C 100 40, 300 40, 600 140 S 1100 250, 1400 130 S 1700 60, 1900 120" fill="none" />
        <use href="#ribbonWave" className={styles.band} />
        <text ref={textRef} className={styles.text} dy="17">
          <textPath ref={pathRef} href="#ribbonWave">{line}</textPath>
        </text>
      </svg>
    </div>
  );
}

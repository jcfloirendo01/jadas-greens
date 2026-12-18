import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.top}>
        <p className={`eyebrow ${styles.eyebrow}`} data-hero-eyebrow>
          Hydroponically grown <i /> Cabuyao, Laguna <i /> Est. 2024
        </p>

        <h1 className={`display ${styles.h1}`}>
          <span className={styles.lineWrap}><span className={styles.line} data-hero-line>Fresh lettuce,</span></span>
          <span className={styles.lineWrap}><span className={styles.line} data-hero-line>grown <em>right here.</em></span></span>
        </h1>

        <p className={styles.sub} data-hero-desc>
          Crisp, pesticide-free hydroponic lettuce from a small family farm in Cabuyao, Laguna —
          harvested fresh and delivered free to your door in Gran Seville.
        </p>

        <div className={styles.cta} data-hero-cta>
          <Link className="pill dark" href="#order"><span className="dot" />Order lettuce</Link>
          <Link className="pill ghost" href="#about">About the farm</Link>
        </div>
      </div>

      {/* growth rings: arcs stacked like the rings of the badge, rising into the next section */}
      <div className={styles.stage}>
        <div className={styles.rings} aria-hidden="true">
          <i className={styles.r1} data-ring />
          <i className={styles.r2} data-ring />
          <i className={styles.r3} data-ring />
          <i className={styles.r4} data-ring />
        </div>

        <div className={styles.head} data-hero-head>
          <Image src="/assets/cutout/olmetie-01.png" alt="A head of Olmetie lettuce" width={274} height={247} priority />
        </div>

        <div className={`${styles.badge} ${styles.b1}`} data-hero-badge>
          <b>₱40</b><span>per piece</span>
        </div>
        <div className={`${styles.badge} ${styles.b2}`} data-hero-badge>
          <span>3 for</span><b>₱100</b>
        </div>

        <p className={`hand ${styles.note}`} data-hero-badge>
          no soil,<br />no pesticides
          <svg width="56" height="38" viewBox="0 0 56 38" aria-hidden="true"><path d="M4 4c6 16 20 26 44 26m0 0-7-7m7 7-8 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </p>
      </div>
    </header>
  );
}

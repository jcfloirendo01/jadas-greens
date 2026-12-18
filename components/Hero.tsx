import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.clip} aria-hidden="true">
        {/* floating lettuce heads at the edges */}
        <Image className={`${styles.floaty} ${styles.f1}`} src="/assets/cutout/thurinus-01.png" alt="" width={304} height={291} data-hero-meta />
        <Image className={`${styles.floaty} ${styles.f2}`} src="/assets/cutout/rincon-03.png" alt="" width={345} height={351} data-hero-meta />
        <Image className={`${styles.floaty} ${styles.f3}`} src="/assets/cutout/olmetie-03.png" alt="" width={256} height={270} data-hero-meta />
        <Image className={`${styles.floaty} ${styles.f4}`} src="/assets/cutout/rincon-01.png" alt="" width={381} height={363} data-hero-meta />
      </div>

      <div className={styles.lead} data-hero-eyebrow>
        <span>Fresh from</span>
        <Image className={styles.badge} src="/assets/logo-circle.png" alt="Jada's Greens" width={140} height={140} priority />
        <span>Cabuyao</span>
      </div>

      <h1 className={`display ${styles.h1}`}>
        <span className={styles.lineWrap}><span className={styles.line} data-hero-line>Fresh Lettuce,</span></span>
        <span className={styles.lineWrap}><span className={styles.line} data-hero-line>Grown Right Here.</span></span>
      </h1>

      <p className={styles.sub} data-hero-desc>
        Crisp, pesticide-free hydroponic lettuce from a small family farm in Cabuyao, Laguna —
        harvested fresh and delivered free to your door in Gran Seville.
      </p>

      <div className={styles.cta} data-hero-cta>
        <Link className="pill dark" href="#order"><span className="dot" />Order Lettuce</Link>
        <Link className="pill ghost" href="#about">About the Farm</Link>
      </div>

      <p className={`hand ${styles.noteL}`} data-hero-meta>
        no soil, no pesticides
        <svg width="60" height="40" viewBox="0 0 60 40" aria-hidden="true"><path d="M6 4c4 14 18 26 44 28m0 0-8-7m8 7-9 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </p>
      <p className={`hand ${styles.noteR}`} data-hero-meta>
        free delivery in<br />Gran Seville ♥
      </p>

      <div className={`tex ${styles.hill}`} />

      <div className={styles.plate} data-hero-card>
        <div className={styles.plateDisc} />
        <Image className={styles.head} src="/assets/cutout/olmetie-01.png" alt="A head of Olmetie lettuce" width={274} height={247} priority />
        <div className={`sticker spin ${styles.s1}`} data-hero-bubble>
          <span><b className={styles.big}>₱40</b><br />per piece</span>
        </div>
        <div className={`sticker ${styles.s2}`} data-hero-bubble>
          <span><b className={styles.big}>3 for</b><br /><b className={styles.big}>₱100</b></span>
        </div>
      </div>
    </header>
  );
}

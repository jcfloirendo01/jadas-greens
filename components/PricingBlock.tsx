import Link from "next/link";
import styles from "./PricingBlock.module.css";

export default function PricingBlock() {
  return (
    <section className={styles.section}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy} data-price-copy>
          <p className="eyebrow">Pricing</p>
          <h2 className={`display ${styles.h2}`}>Simple, honest pricing.</h2>
          <p>One variety, two ways to buy. Order via Facebook or call us — we&apos;ll harvest the same day and deliver free within Gran Seville Subdivision.</p>
          <Link className="pill dark" href="#order" style={{ marginTop: 22 }}><span className="dot" />Order now</Link>
        </div>

        {/* two seed-packet cards with crimped tops */}
        <div className={styles.packets}>
          <article className={styles.packet} data-packet>
            <header className={styles.flap}><span>Jada&apos;s Greens</span><span>No. 01</span></header>
            <div className={styles.body}>
              <span className="eyebrow">Per piece</span>
              <div className={`display ${styles.big}`}><small>₱</small>40</div>
              <p className="hand">single head, root on</p>
              <div className={styles.foot}><span>Olmetie</span><span>1 head</span></div>
            </div>
          </article>

          <article className={`${styles.packet} ${styles.best}`} data-packet>
            <span className={styles.flag}>Best<br />value</span>
            <header className={styles.flap}><span>Jada&apos;s Greens</span><span>No. 02</span></header>
            <div className={styles.body}>
              <span className="eyebrow">3 pieces</span>
              <div className={`display ${styles.big}`}><small>₱</small>100</div>
              <p className="hand">save ₱20 vs. buying singly</p>
              <div className={styles.foot}><span>Olmetie</span><span>3 heads</span></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import styles from "./PricingBlock.module.css";

export default function PricingBlock() {
  return (
    <div className="wrap" style={{ paddingBottom: "22vh" }}>
      <div className={`tex ${styles.block}`}>
        <div className={styles.copy}>
          <span className="kicker">03 — Pricing</span>
          <h3 className={`display ${styles.h3}`}>Simple,<br />honest pricing.</h3>
          <p>One variety, two ways to buy. Order via Facebook or call us — we&apos;ll harvest the same day and deliver free within Gran Seville Subdivision.</p>
          <Link className="pill lime" href="#order" style={{ marginTop: 22 }}><span className="dot" />Order Now</Link>
        </div>
        <div className={`${styles.tile} ${styles.t1}`}>
          <i className="tape" style={{ top: -15, left: 26, transform: "rotate(-5deg)" }} />
          <div className={styles.big}><span className={styles.peso}>₱</span>40</div>
          <div className={styles.lbl}>Per piece</div>
          <small className="hand">single head, root on</small>
        </div>
        <div className={`${styles.tile} ${styles.t2}`}>
          <i className="tape" style={{ top: -15, right: 26, transform: "rotate(5deg)" }} />
          <span className={`sticker spin ${styles.best}`}>Best value</span>
          <div className={styles.big}><span className={styles.peso}>₱</span>100</div>
          <div className={styles.lbl}>3 pieces</div>
          <small className="hand">save ₱20 vs. buying singly</small>
        </div>
      </div>
    </div>
  );
}

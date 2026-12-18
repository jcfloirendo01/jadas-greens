"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import OrderForm from "./OrderForm";
import styles from "./OrderCTA.module.css";

export default function OrderCTA() {
  const [open, setOpen] = useState(false);
  return (
    <section id="order" className={styles.section}>
      {/* the hero's growth rings, upside down, closing the page */}
      <div className={styles.rings} aria-hidden="true">
        <i className={styles.r1} /><i className={styles.r2} /><i className={styles.r3} />
      </div>

      <div className={`wrap ${styles.inner}`}>
        <p className="eyebrow" data-order-in>Order today</p>
        <h2 className={`display ${styles.huge}`} data-order-in>Crisp lettuce, <em>a&nbsp;tap away.</em></h2>
        <p className={`hand ${styles.scrawl}`} data-order-in>harvested in the morning, at your gate by lunch</p>

        <div className={styles.grid}>
          <div className={styles.qr} data-order-in>
            <Image src="/assets/sticker-qr.png" alt="Scan to visit Jada's Greens on Facebook" width={280} height={280} />
            <span className={styles.qrLabel}>Scan to order</span>
          </div>
          <div>
            <p className={styles.copy}>Scan the code, message us on Facebook, or fill out the order form. We&apos;ll harvest in the morning and deliver free within Gran Seville.</p>
            <div className={styles.actions}>
              <button className="pill dark" onClick={() => setOpen(true)}>
                <span className="dot" />
                Place an order
              </button>
              <Link className="pill" href="tel:09760920033">Call 0976 092 0033</Link>
              <Link className="pill ghost" href="https://www.facebook.com/people/Jadas-Greens/61568664689559/" target="_blank" rel="noopener">
                Facebook page
              </Link>
            </div>
          </div>
        </div>
      </div>
      {open && <OrderForm onClose={() => setOpen(false)} />}
    </section>
  );
}

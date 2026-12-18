"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import OrderForm from "./OrderForm";
import styles from "./OrderCTA.module.css";

export default function OrderCTA() {
  const [open, setOpen] = useState(false);
  return (
    <section id="order" className={`band band-lime ${styles.section}`}>
      <div className="wrap">
        <p className={`display ${styles.kick}`}>Crisp lettuce,</p>
        <h2 className={`display ${styles.huge}`}>A tap away</h2>
        <p className={`hand ${styles.scrawl}`}>harvested in the morning,<br />at your gate by lunch</p>

        <div className={styles.grid}>
          <div>
            <span className="kicker">06 — Order today</span>
            <p className={styles.copy}>Scan the code, message us on Facebook, or fill out the order form. We&apos;ll harvest in the morning and deliver free within Gran Seville.</p>
            <div className={styles.actions}>
              <button className="pill dark" onClick={() => setOpen(true)}>
                <span className="dot" />
                Place an Order
              </button>
              <Link className="pill" href="tel:09760920033">Call 0976 092 0033</Link>
              <Link className="pill yellow" href="https://www.facebook.com/people/Jadas-Greens/61568664689559/" target="_blank" rel="noopener">
                Facebook Page
              </Link>
            </div>
          </div>
          <div className={styles.qr}>
            <i className="tape" style={{ top: -14, left: "50%", transform: "translateX(-50%) rotate(4deg)" }} />
            <Image src="/assets/sticker-qr.png" alt="Scan to visit Jada's Greens on Facebook" width={280} height={280} style={{ maxWidth: "100%", height: "auto", display: "block", margin: "0 auto" }} />
            <div className={`display ${styles.qrLabel}`}>Scan to order</div>
            <small className="hand">opens our Facebook page</small>
          </div>
        </div>
      </div>
      {open && <OrderForm onClose={() => setOpen(false)} />}
    </section>
  );
}

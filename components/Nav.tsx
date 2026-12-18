"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Nav.module.css";

const links = [
  { href: "#about", label: "Farm" },
  { href: "#varieties", label: "Lettuce" },
  { href: "#how", label: "How We Grow" },
  { href: "#delivery", label: "Delivery" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* top-left note: dashed rule + small caps, as on Jada's Bites */}
      <div className={`${styles.topNote} ${scrolled ? styles.hide : ""}`}>
        Hydroponic lettuce,<br />grown in Cabuyao, Laguna
        <a href="tel:09760920033" className={styles.phone}>Call 0976 092 0033</a>
      </div>

      {/* hanging paper tag, top right */}
      <Link href="#order" className={styles.tag} aria-label="Order lettuce">
        Order<span className={styles.tagDot}>₱40</span>
      </Link>

      {/* floating pill dock, bottom centre */}
      <nav className={styles.dock} aria-label="Sections">
        <Link href="#" className={styles.home} aria-label="Back to top">JG</Link>
        {links.map((l) => (
          <Link key={l.href} href={l.href}>{l.label}</Link>
        ))}
        <Link href="#order" className={styles.order}>Order</Link>
      </nav>
    </>
  );
}

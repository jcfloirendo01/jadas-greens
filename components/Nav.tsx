"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Nav.module.css";

const links = [
  { href: "#about", label: "Our farm" },
  { href: "#varieties", label: "Lettuce" },
  { href: "#how", label: "How we grow" },
  { href: "#delivery", label: "Delivery" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`${styles.bar} ${scrolled ? styles.scrolled : ""} ${open ? styles.open : ""}`} aria-label="Main">
      <Link href="#" className={styles.brand} aria-label="Jada's Greens, back to top" onClick={() => setOpen(false)}>
        <Image src="/assets/logo-circle.png" alt="" width={44} height={44} priority />
        <span className={styles.name}>Jada&apos;s Greens</span>
      </Link>

      <div className={styles.links}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
      </div>

      <div className={styles.right}>
        <Link href="#order" className={styles.order} onClick={() => setOpen(false)}>Order · ₱40</Link>
        <button className={styles.menu} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span /><span />
        </button>
      </div>
    </nav>
  );
}

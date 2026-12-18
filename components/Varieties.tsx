"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./Varieties.module.css";

const varieties = [
  {
    tag: "In season", disc: "var(--lettuce)",
    attrs: "Curly · Crisp · Fresh", name: "Olmetie",
    latin: "Lactuca sativa — green leaf lettuce",
    desc: "Our flagship — and currently our only — variety. Frilly, bright green leaves with a soft, fresh crunch. Beautiful in salads, wraps, or piled high on a sandwich. Harvested whole-head, with roots on for longer life in your fridge.",
    price: "₱40 / pc · 3 for ₱100", avail: "Available now",
    images: ["/assets/cutout/olmetie-01.png", "/assets/cutout/olmetie-02.png", "/assets/cutout/olmetie-03.png", "/assets/cutout/olmetie-04.png"],
  },
  {
    tag: "Coming soon", disc: "var(--tan)",
    attrs: "Upright · Sweet · Ruby", name: "Thurinus",
    latin: "Red Romaine — coming soon",
    desc: "Tall, upright heads with deep ruby tips and a sweet, slightly nutty crunch. Perfect for caesar salads with a twist of color, or grilled cut-side down.",
    price: "Pricing soon", avail: "Next planting",
    images: ["/assets/cutout/thurinus-01.png", "/assets/cutout/thurinus-02.png", "/assets/cutout/thurinus-03.png", "/assets/cutout/thurinus-04.png"],
  },
  {
    tag: "Coming soon", disc: "var(--sage)",
    attrs: "Upright · Crisp · Bright", name: "Rincon",
    latin: "Green Romaine — coming soon",
    desc: "Classic green romaine — tall, ribbed leaves with a satisfying crunch and clean flavor. The salad-bowl workhorse, ready for caesar, BLTs, or wraps.",
    price: "Pricing soon", avail: "Next planting",
    images: ["/assets/cutout/rincon-01.png", "/assets/cutout/rincon-02.png", "/assets/cutout/rincon-03.png", "/assets/cutout/rincon-04.png"],
  },
];

type Variety = (typeof varieties)[number];

function Panel({ v, i }: { v: Variety; i: number }) {
  const [current, setCurrent] = useState(0);
  const soon = v.tag === "Coming soon";

  return (
    <article className={styles.panel} style={{ ["--disc" as string]: v.disc }}>
      <span className={`display ${styles.giant}`} aria-hidden="true">{v.name}</span>

      <div className={styles.art}>
        <div className={styles.disc}>
          {v.images.map((src, k) => (
            <Image
              key={src}
              className={`${styles.shot} ${k === current ? styles.on : ""}`}
              src={src}
              alt={k === current ? `${v.name} lettuce, photo ${k + 1}` : ""}
              fill
              sizes="(max-width: 900px) 70vw, 420px"
              style={{ objectFit: "contain" }}
              priority={i === 0 && k === 0}
            />
          ))}
          <span className={`${styles.tag} ${soon ? styles.soon : ""}`}>{v.tag}</span>
        </div>
        <div className={styles.thumbs}>
          {v.images.map((src, k) => (
            <button
              key={src}
              className={`${styles.thumb} ${k === current ? styles.thumbOn : ""}`}
              onClick={() => setCurrent(k)}
              aria-label={`Show ${v.name} photo ${k + 1}`}
            >
              <Image src={src} alt="" width={56} height={56} />
            </button>
          ))}
        </div>
      </div>

      <div className={styles.card}>
        <span className="eyebrow">{String(i + 1).padStart(2, "0")} / 03 · {v.attrs}</span>
        <h3 className={`display ${styles.name}`}>{v.name}</h3>
        <span className={styles.latin}>{v.latin}</span>
        <p>{v.desc}</p>
        <div className={styles.meta}>
          <span className={styles.price}>{v.price}</span>
          <span className={styles.avail}>{v.avail}</span>
        </div>
      </div>
    </article>
  );
}

export default function Varieties() {
  return (
    <section id="varieties" className={styles.section}>
      <div className={`wrap ${styles.intro}`} data-variety-head>
        <div>
          <p className="eyebrow">The lettuce</p>
          <h2 className="section-title">What we&apos;re growing</h2>
        </div>
        <p className={`hand ${styles.note}`}>one in season, two on the way →</p>
      </div>
      <div className={styles.pin} data-variety-pin>
        <div className={styles.track} data-variety-track>
          {varieties.map((v, i) => <Panel key={v.name} v={v} i={i} />)}
        </div>
      </div>
    </section>
  );
}

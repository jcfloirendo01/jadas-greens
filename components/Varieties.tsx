"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./Varieties.module.css";

const varieties = [
  {
    tag: "In Season", imgClass: "",
    attrs: "Curly · Crisp · Fresh", name: "Olmetie",
    latin: "Lactuca sativa — green leaf lettuce",
    desc: "Our flagship — and currently our only — variety. Frilly, bright green leaves with a soft, fresh crunch. Beautiful in salads, wraps, or piled high on a sandwich. Harvested whole-head, with roots on for longer life in your fridge.",
    price: "₱40 / pc · 3 for ₱100", avail: "Available now",
    images: [
      "/assets/cutout/olmetie-01.png",
      "/assets/cutout/olmetie-02.png",
      "/assets/cutout/olmetie-03.png",
      "/assets/cutout/olmetie-04.png",
    ],
  },
  {
    tag: "Coming Soon", imgClass: styles.red,
    attrs: "Upright · Sweet · Ruby", name: "Thurinus",
    latin: "Red Romaine — coming soon",
    desc: "Tall, upright heads with deep ruby tips and a sweet, slightly nutty crunch. Perfect for caesar salads with a twist of color, or grilled cut-side down.",
    price: "Pricing soon", avail: "Next planting",
    images: [
      "/assets/cutout/thurinus-01.png",
      "/assets/cutout/thurinus-02.png",
      "/assets/cutout/thurinus-03.png",
      "/assets/cutout/thurinus-04.png",
    ],
  },
  {
    tag: "Coming Soon", imgClass: styles.greenVariant,
    attrs: "Upright · Crisp · Bright", name: "Rincon",
    latin: "Green Romaine — coming soon",
    desc: "Classic green romaine — tall, ribbed leaves with a satisfying crunch and clean flavor. The salad-bowl workhorse, ready for caesar, BLTs, or wraps.",
    price: "Pricing soon", avail: "Next planting",
    images: [
      "/assets/cutout/rincon-01.png",
      "/assets/cutout/rincon-02.png",
      "/assets/cutout/rincon-03.png",
      "/assets/cutout/rincon-04.png",
    ],
  },
];

function Carousel({
  images, name, tag,
}: {
  images: string[];
  name: string;
  tag: string;
}) {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent(c => (c - 1 + images.length) % images.length);
  const next = () => setCurrent(c => (c + 1) % images.length);

  return (
    <div className={styles.carousel}>
      {/* slides */}
      <div
        className={styles.carouselTrack}
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((src, i) => (
          <div key={i} className={styles.carouselSlide}>
            <Image
              src={src}
              alt={`${name} photo ${i + 1}`}
              fill
              sizes="(max-width: 1000px) 100vw, 40vw"
              style={{ objectFit: "contain" }}
              priority={i === 0}
            />
          </div>
        ))}
      </div>

      {/* variety tag — top-left, above images */}
      {tag === "Coming Soon"
        ? <span className={`display ${styles.stamp}`}>{tag}</span>
        : <span className={`sticker spin ${styles.fave}`}>{tag}</span>}

      {/* bottom nav bar: dots + arrow buttons */}
      <div className={styles.carouselNav}>
        <div className={styles.carouselDots}>
          {images.map((_, i) => (
            <button
              key={i}
              className={`${styles.carouselDot} ${i === current ? styles.dotActive : ""}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <div className={styles.carouselBtns}>
          <button className={styles.carouselBtn} onClick={prev} aria-label="Previous">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button className={styles.carouselBtn} onClick={next} aria-label="Next">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Varieties() {
  return (
    <section id="varieties" className={styles.section}>
      <div className="wrap">
        <div className="section-head" data-variety-head>
          <div>
            <span className="kicker">02 — The Lettuce</span>
            <h2 className="section-title">What we&apos;re<br />growing</h2>
          </div>
          <p className={`hand ${styles.note}`}>one in season,<br />two on the way</p>
        </div>
        <div className={styles.grid}>
          {varieties.map((v, i) => (
            <article key={v.name} className={styles.card} data-variety-card style={{ ["--tilt" as string]: ["-1.5deg", "1.2deg", "-0.8deg"][i] }}>
              <i className="tape" style={{ top: -15, left: "50%", transform: `translateX(-50%) rotate(${i % 2 ? 4 : -3}deg)` }} />
              <div className={`${styles.img} ${v.imgClass}`}>
                <Carousel
                  images={v.images}
                  name={v.name}
                  tag={v.tag}
                />
              </div>
              <div className={styles.body}>
                <span className={styles.attrs}>{v.attrs}</span>
                <h3 className={styles.name}>{v.name}</h3>
                <span className={styles.latin}>{v.latin}</span>
                <p>{v.desc}</p>
                <div className={styles.meta}>
                  <span className={styles.price}>{v.price}</span>
                  <span className={styles.avail}>{v.avail}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

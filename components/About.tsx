import Image from "next/image";
import Link from "next/link";
import styles from "./About.module.css";

const facts = [
  { n: "0", t: "Soil", d: "100% hydroponic" },
  { n: "1", t: "In season", d: "Olmetie, available now" },
  { n: "2", t: "On the way", d: "Thurinus and Rincon" },
];

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={`wrap ${styles.grid}`}>
        {/* the farm photo, framed like the logo badge with its ring text turning */}
        <div className={styles.lens} data-about-visual>
          <svg className={styles.ringText} viewBox="0 0 400 400" aria-hidden="true">
            <defs><path id="ringPath" d="M200,200 m-176,0 a176,176 0 1,1 352,0 a176,176 0 1,1 -352,0" /></defs>
            <text><textPath href="#ringPath">Hydroponically grown · Cabuyao, Laguna · Est. 2024 · </textPath></text>
          </svg>
          <div className={styles.photo}>
            <Image src="/assets/our-story.jpg" alt="Inside the Jada's Greens hydroponic farm" fill sizes="(max-width: 900px) 70vw, 420px" style={{ objectFit: "cover" }} />
          </div>
          <span className={`hand ${styles.caption}`}>our backyard farm,<br />Cabuyao</span>
        </div>

        <div className={styles.copy}>
          <p className="eyebrow" data-about-tag>Our story</p>
          <h2 className={`display ${styles.h2}`} data-about-h2>
            <span className={styles.lineWrap}><span className={styles.line} data-about-line>A small farm,</span></span>
            <span className={styles.lineWrap}><span className={styles.line} data-about-line>a big crunch.</span></span>
          </h2>
          <p data-about-p>
            Jada&apos;s Greens started in 2024 in our backyard in Cabuyao, Laguna — a hydroponic
            setup born out of a simple idea: lettuce should taste like lettuce, and it shouldn&apos;t
            have to travel across the country to reach your salad bowl.
          </p>
          <p data-about-p>
            We grow our greens in nutrient-rich water — no soil, no pesticides, no chemicals.
            Just clean water, sunlight, and a lot of care. Every head is harvested by hand,
            washed, and delivered the same day to neighbours within Gran Seville.
          </p>
          <p data-about-p>
            And yes — that little french bulldog on our logo is real. He supervises every harvest.
          </p>
          <p className={`hand ${styles.sig}`} data-about-p>— Jada &amp; the Greens crew</p>

          <ul className={styles.facts}>
            {facts.map((f) => (
              <li key={f.t} data-stat>
                <span className={styles.num}>{f.n}</span>
                <span><b>{f.t}</b><small>{f.d}</small></span>
              </li>
            ))}
          </ul>

          <div className="cta-row" style={{ marginTop: 30 }} data-about-cta>
            <Link className="pill dark" href="#order"><span className="dot" />Get a bundle</Link>
            <Link className="pill ghost" href="#how">See how we grow</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

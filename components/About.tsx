import Image from "next/image";
import Link from "next/link";
import styles from "./About.module.css";

const todo = [
  { t: "Check pH + nutrients", done: true },
  { t: "Harvest the Olmetie", done: true },
  { t: "Pet the frenchie", done: false },
  { t: "Deliver to Gran Seville", done: false },
];

export default function About() {
  return (
    <section id="about" className={`tex ${styles.section}`}>
      <div className={styles.grid}>
        <div className={styles.notes}>
          <div className={styles.sticky} data-about-tag>
            <i className="tape" style={{ top: -16, left: "50%", transform: "translateX(-50%) rotate(3deg)" }} />
            <h2 className="display">Today on the farm</h2>
            <ul>
              {todo.map((item) => (
                <li key={item.t} className={item.done ? styles.done : ""}>
                  <span className={styles.box} />
                  <span className="hand">{item.t}</span>
                </li>
              ))}
            </ul>
          </div>

          <figure className={styles.polaroid} data-about-visual>
            <i className="tape" style={{ top: -14, left: 40, width: 90, transform: "rotate(-12deg)" }} />
            <div className={styles.ph}>
              <Image src="/assets/our-story.jpg" alt="Inside the Jada's Greens hydroponic farm" fill sizes="280px" style={{ objectFit: "cover" }} />
            </div>
            <figcaption className="hand">our backyard farm, Cabuyao</figcaption>
          </figure>
        </div>

        <div className={styles.kraft}>
          <i className="tape" style={{ top: -14, right: "12%", transform: "rotate(-6deg)" }} />
          <i className="tape" style={{ top: -14, left: "8%", transform: "rotate(8deg)" }} />
          <span className="kicker">01 — Our Story</span>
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
          <div className="cta-row" style={{ marginTop: 24 }} data-about-cta>
            <Link className="pill dark" href="#order"><span className="dot" />Get a Bundle</Link>
            <Link className="pill ghost" href="#how">See How We Grow</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

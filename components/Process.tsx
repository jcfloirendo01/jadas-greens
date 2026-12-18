import styles from "./Process.module.css";

const steps = [
  { n: "01", title: "Seed", body: "Non-GMO Olmetie seeds nestle into a soil-free plug. The plug holds the seedling steady while roots develop in clean water." },
  { n: "02", title: "Float", body: "Plugs are transferred into our hydroponic channels. Roots dangle in nutrient-rich water that recirculates around the clock — no waste, no runoff." },
  { n: "03", title: "Tend", body: "We check the water's nutrients and pH every day. No pesticides, no chemicals. Just care, sunlight, and clean water doing what they do best." },
  { n: "04", title: "Harvest", body: "Heads are cut by hand the morning of delivery — roots still on so they keep growing in your fridge. Crisp on Tuesday. Crisp on Friday." },
  { n: "05", title: "Deliver", body: "We bring it straight to your gate within Gran Seville Subdivision — free. Outside the subdivision? Just message us; we work it out." },
];

export default function Process() {
  return (
    <section id="how" className={`band band-forest ${styles.section}`}>
      <div className="wrap">
        <div className={styles.head} data-process-head>
          <span className="kicker">04 — How we grow</span>
          <h2 className="section-title">Soil-free,<br />fuss-free.</h2>
          <p className={`hand ${styles.note}`}>five steps, zero dirt</p>
        </div>
        <div className={styles.steps}>
          {steps.map((s, i) => (
            <div key={s.n} className={styles.step} data-step style={{ ["--r" as string]: ["-3deg", "2deg", "-1.5deg", "2.5deg", "-2deg"][i] }}>
              <i className="tape" style={{ top: -15, left: 30, transform: "rotate(-5deg)" }} />
              <div className={styles.num}>{s.n}</div>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

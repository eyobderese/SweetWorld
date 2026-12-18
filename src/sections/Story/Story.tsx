/* eslint-disable @next/next/no-img-element */
import styles from "./Story.module.css";

const POINTS = [
  {
    title: "Single-origin cacao",
    text: "[Where the cacao comes from and who grows it.]",
  },
  {
    title: "Ethiopian coffee",
    text: "[Region, roaster and how it is brewed here.]",
  },
  {
    title: "Made in small batches",
    text: "[What is made in-house, and how.]",
  },
];

export default function Story() {
  return (
    <section id="story" className={styles.story}>
      <div className={`container section ${styles.grid}`}>
        <div className={styles.photos}>
          <div className={styles.photoWide}>
            <img
              src="/img/pastries.jpg"
              alt="Artisan chocolate bar, broken pieces and coffee beans on marble"
              style={{ objectPosition: "45% 50%" }}
            />
          </div>
          <div className={styles.photoRow}>
            <div className={styles.photoSmall}>
              <img
                src="/img/counter.jpg"
                alt="Staff preparing orders behind the counter"
                style={{ objectPosition: "78% 50%" }}
              />
            </div>
            <div className={`placeholder-box ${styles.photoSmall}`}>
              [Photo: the people behind Sweet World]
            </div>
          </div>
        </div>

        <div className={styles.text}>
          <span className="eyebrow">Our story</span>
          <h2 className="section-title">Two seeds, one counter</h2>
          <p className="lead">
            A cacao nib and a coffee bean start the same way: a fruit, a seed,
            a slow roast. We give both the same attention. Chocolate sits
            behind the glass. Espresso is pulled to order in front of it.
          </p>
          <p className={styles.founding}>
            [Founding story: who started Sweet World, when, and why.]
          </p>
          <ul className={styles.points}>
            {POINTS.map((point, i) => (
              <li key={point.title}>
                <span className={styles.number}>0{i + 1}</span>
                <div>
                  <strong>{point.title}</strong>
                  <div className={styles.pointText}>{point.text}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className={styles.links}>
            <a href="#story" className="text-link">
              Read the full story
            </a>
            <a href="#story" className="text-link">
              Meet our producers
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

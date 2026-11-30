import { PORTFOLIO_DATA } from "../../data/portfolio";
import { BriefcaseIcon, MapPinIcon } from "../../components/Icons";
import ScrollDepth from "../../components/ScrollDepth";
import styles from "./Experience.module.css";

export default function Experience() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section
      id="experience"
      className="section section-alt"
      data-accent="pink"
      data-glow="right"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <div className="section-header reveal">
          <p className="section-eyebrow">{experience.eyebrow}</p>
          <h2 id="experience-title" className="section-title">
            {experience.title}
          </h2>
        </div>

        <ol className={styles.timeline}>
          {experience.items.map((job) => (
            <li
              key={`${job.company}-${job.period}`}
              className={`reveal ${styles.item}`}
            >
              <span className={styles.marker} aria-hidden="true">
                <BriefcaseIcon size={16} />
              </span>

              <ScrollDepth
                options={{ tilt: 10, scale: 0.97, lift: 32, origin: "50% 0%" }}
              >
                <article className={`card ${styles.card}`}>
                  <header className={styles.head}>
                    <div>
                      <h3 className={styles.role}>{job.role}</h3>
                      <p className={styles.company}>
                        <strong>{job.company}</strong>
                        <span className={styles.dot} aria-hidden="true">
                          ·
                        </span>
                        <span className={styles.loc}>
                          <MapPinIcon size={13} />
                          {job.location}
                        </span>
                      </p>
                    </div>
                    <p className={styles.period}>
                      <time>{job.period}</time>
                    </p>
                  </header>

                  <p className={styles.summary}>{job.summary}</p>

                  <ul className={styles.highlights}>
                    {job.highlights.map((h) => (
                      <li key={h.slice(0, 32)}>{h}</li>
                    ))}
                  </ul>
                </article>
              </ScrollDepth>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import { PORTFOLIO_DATA } from '../../data/portfolio';
import { GraduationCapIcon } from '../../components/Icons';
import styles from './Education.module.css';

export default function Education() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="section" data-accent="cyan" aria-labelledby="education-title">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-eyebrow">Education</p>
          <h2 id="education-title" className="section-title">
            Academic background
          </h2>
        </div>

        <div className={styles.grid}>
          {education.map((item, i) => (
            <article
              key={item.degree}
              className={`card card-hover reveal ${styles.card}`}
              style={{ '--reveal-delay': `${i * 70}ms` }}
            >
              <span className={styles.icon} aria-hidden="true">
                <GraduationCapIcon size={20} />
              </span>
              <div className={styles.content}>
                <div className={styles.top}>
                  <h3 className={styles.degree}>{item.degree}</h3>
                  <span className="badge">{item.highlight}</span>
                </div>
                <p className={styles.institution}>{item.institution}</p>
                <p className={styles.period}>{item.period}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

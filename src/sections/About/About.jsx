import { PORTFOLIO_DATA } from '../../data/portfolio';
import { BriefcaseIcon, MapPinIcon } from '../../components/Icons';
import TechTag from '../../components/TechTag/TechTag';
import { DownloadCvLink, ViewCvLink } from '../../components/CvLinks';
import styles from './About.module.css';

function formatStat({ numericValue, decimals = 0, suffix }) {
  return `${numericValue.toFixed(decimals)}${suffix}`;
}

export default function About() {
  const { about, profile } = PORTFOLIO_DATA;

  return (
    <section id="about" className="section section-alt" data-accent="violet" data-glow="right" aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.bio}>
          <div className="section-header reveal" style={{ marginBottom: '1.5rem' }}>
            <p className="section-eyebrow">{about.eyebrow}</p>
            <h2 id="about-title" className="section-title">
              {about.title}
            </h2>
          </div>

          <div className={`reveal ${styles.copy}`}>
            {about.paragraphs.map((p, i) => (
              <p key={p.slice(0, 24)} className={i === 0 ? styles.lead : undefined}>
                {p}
              </p>
            ))}
          </div>
        </div>

        <aside
          className={`card glow-card reveal ${styles.facts}`}
          style={{ '--reveal-delay': '120ms' }}
          aria-labelledby="facts-title"
        >
          <h3 id="facts-title" className={styles.factsTitle}>
            Quick facts
          </h3>

          <dl className={styles.stats}>
            {about.stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt className={styles.statLabel}>{stat.label}</dt>
                <dd className={styles.statValue}>{formatStat(stat)}</dd>
              </div>
            ))}
          </dl>

          <dl className={styles.rows}>
            <div className={styles.row}>
              <dt>
                <MapPinIcon size={15} />
                Location
              </dt>
              <dd>{profile.location}</dd>
            </div>
            <div className={styles.row}>
              <dt>
                <BriefcaseIcon size={15} />
                Status
              </dt>
              <dd className={styles.available}>{profile.availability}</dd>
            </div>
          </dl>

          <div className={styles.stackBlock}>
            <p className={styles.stackLabel}>Main stack</p>
            <ul className="tag-list">
              {profile.primaryStack.map((t) => (
                <TechTag key={t} label={t} />
              ))}
            </ul>
          </div>

          <div className={styles.cvRow}>
            <DownloadCvLink className="btn btn-primary" />
            <ViewCvLink className="btn btn-secondary" />
          </div>
        </aside>
      </div>
    </section>
  );
}

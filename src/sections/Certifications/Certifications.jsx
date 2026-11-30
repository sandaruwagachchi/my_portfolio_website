import { PORTFOLIO_DATA } from '../../data/portfolio';
import { AwardIcon, ExternalLinkIcon } from '../../components/Icons';
import styles from './Certifications.module.css';

export default function Certifications() {
  const { certifications } = PORTFOLIO_DATA;

  return (
    <section id="certifications" className={styles.section} data-accent="violet" aria-labelledby="certs-title">
      <div className="container">
        <div className="section-header reveal" style={{ marginBottom: '1.75rem' }}>
          <p className="section-eyebrow">Certifications</p>
          <h2 id="certs-title" className="section-title">
            Verified credentials
          </h2>
        </div>

        <ul className={styles.grid}>
          {certifications.map((cert, i) => (
            <li
              key={`${cert.title}-${cert.issuer}`}
              className={`card reveal ${styles.card}`}
              style={{ '--reveal-delay': `${(i % 3) * 60}ms` }}
            >
              <span className={styles.icon} aria-hidden="true">
                <AwardIcon size={16} />
              </span>
              <div className={styles.body}>
                <h3 className={styles.title}>{cert.title}</h3>
                <p className={styles.meta}>
                  {cert.issuer} · <time>{cert.date}</time>
                </p>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Verify credential
                  <ExternalLinkIcon size={13} />
                  <span className="visually-hidden">
                    : {cert.title} from {cert.issuer} (opens in new tab)
                  </span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

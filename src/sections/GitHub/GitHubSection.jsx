import { PORTFOLIO_DATA } from '../../data/portfolio';
import { ExternalLinkIcon, GitHubIcon } from '../../components/Icons';
import TechTag from '../../components/TechTag/TechTag';
import styles from './GitHubSection.module.css';

export default function GitHubSection() {
  const { profile, githubHighlights } = PORTFOLIO_DATA;

  return (
    <section id="github" className="section section-alt" data-accent="emerald" data-glow="right" aria-labelledby="github-title">
      <div className="container">
        <div className={`reveal ${styles.headerRow}`}>
          <div className="section-header" style={{ marginBottom: 0 }}>
            <p className="section-eyebrow">Open Source &amp; Code</p>
            <h2 id="github-title" className="section-title">
              GitHub highlights
            </h2>
            <p className="section-subtitle">
              Selected repositories across mobile, web, and full-stack development.
            </p>
          </div>

          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <GitHubIcon size={16} />
            View GitHub Profile
            <span className="visually-hidden">(opens in new tab)</span>
          </a>
        </div>

        <ul className={styles.grid}>
          {githubHighlights.map((repo, i) => (
            <li key={repo.name} className="reveal" style={{ '--reveal-delay': `${(i % 2) * 70}ms` }}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`card card-hover glow-card ${styles.repo}`}
              >
                <span className={styles.repoTop}>
                  <span className={styles.repoName}>
                    <GitHubIcon size={16} />
                    {repo.name}
                  </span>
                  <ExternalLinkIcon size={14} />
                </span>
                <span className={styles.repoDesc}>{repo.description}</span>
                <span className={styles.lang}>
                  <TechTag as="span" label={repo.language} />
                </span>
                <span className="visually-hidden">(opens in new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

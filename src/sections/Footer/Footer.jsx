import { PORTFOLIO_DATA } from '../../data/portfolio';
import { ArrowUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../../components/Icons';
import styles from './Footer.module.css';

export default function Footer() {
  const { profile, navLinks } = PORTFOLIO_DATA;
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <span className={styles.name}>{profile.name}</span>
          <span className={styles.copy}>
            &copy; {year} {profile.name}. All rights reserved.
          </span>
        </div>

        <nav className={styles.links} aria-label="Footer">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className={styles.link}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.right}>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={styles.icon}>
            <GitHubIcon size={16} />
            <span className="visually-hidden">GitHub (opens in new tab)</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={styles.icon}>
            <LinkedInIcon size={16} />
            <span className="visually-hidden">LinkedIn (opens in new tab)</span>
          </a>
          <a href={`mailto:${profile.email}`} className={styles.icon}>
            <MailIcon size={16} />
            <span className="visually-hidden">Email</span>
          </a>
          <a href="#hero" className={styles.icon}>
            <ArrowUpIcon size={16} />
            <span className="visually-hidden">Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

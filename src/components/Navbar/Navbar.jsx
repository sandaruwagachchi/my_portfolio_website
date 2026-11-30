import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useTheme } from '../../common/ThemeContext';
import { CloseIcon, DownloadIcon, MenuIcon, MoonIcon, SunIcon } from '../Icons';
import { DownloadCvLink } from '../CvLinks';
import Logo from '../Logo';
import styles from './Navbar.module.css';

const { navLinks } = PORTFOLIO_DATA;

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Highlight the section that crosses the middle of the viewport.
  useEffect(() => {
    const ids = [...navLinks.map((l) => l.id), 'certifications'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const hero = document.getElementById('hero');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          if (id === 'hero') setActiveId('');
          else setActiveId(id === 'certifications' ? 'education' : id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    [hero, ...sections].filter(Boolean).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const nextTheme = theme === 'light' ? 'dark' : 'light';

  return (
    <header className={`${styles.header} ${scrolled || menuOpen ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#hero" className={styles.brand}>
          <Logo size={34} className={styles.brandMark} />
          <span className={styles.brandName}>Sandaru Wagachchi</span>
        </a>

        <nav className={styles.desktopNav} aria-label="Primary">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={styles.navLink}
                  aria-current={activeId === link.id ? 'true' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={toggleTheme}
            className={styles.iconButton}
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme} theme`}
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>

          <DownloadCvLink className={`btn btn-primary btn-sm ${styles.cvButton}`}>
            <DownloadIcon size={14} />
            CV
            <span className="visually-hidden"> (download PDF)</span>
          </DownloadCvLink>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`${styles.iconButton} ${styles.menuButton}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        className={styles.mobileNav}
        aria-label="Mobile"
        hidden={!menuOpen}
      >
        <ul className="container">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className={styles.mobileLink}
                aria-current={activeId === link.id ? 'true' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

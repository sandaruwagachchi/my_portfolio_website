import { PORTFOLIO_DATA } from "../../data/portfolio";
import {
  CloudIcon,
  MonitorIcon,
  ServerIcon,
  SmartphoneIcon,
  WrenchIcon,
} from "../../components/Icons";
import ScrollDepth from "../../components/ScrollDepth";
import TechTag from "../../components/TechTag/TechTag";
import styles from "./Skills.module.css";

const ICONS = {
  Backend: ServerIcon,
  Frontend: MonitorIcon,
  Mobile: SmartphoneIcon,
  "Cloud / DevOps": CloudIcon,
  "Tools & Practices": WrenchIcon,
};

export default function Skills() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section
      id="skills"
      className="section"
      data-accent="cyan"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <div className="section-header reveal">
          <p className="section-eyebrow">{skills.eyebrow}</p>
          <h2 id="skills-title" className="section-title">
            {skills.title}
          </h2>
          <p className="section-subtitle">{skills.subtitle}</p>
        </div>

        <ScrollDepth
          className={styles.grid}
          options={{ tilt: 14, scale: 0.95, origin: "50% 0%" }}
        >
          {skills.categories.map((cat, i) => {
            const Icon = ICONS[cat.name] ?? WrenchIcon;
            const core = new Set(cat.core ?? []);
            return (
              <article
                key={cat.name}
                className={`card card-hover reveal ${styles.card}`}
                style={{ "--reveal-delay": `${(i % 3) * 70}ms` }}
              >
                <header className={styles.head}>
                  <span className={styles.icon}>
                    <Icon size={18} />
                  </span>
                  <h3 className={styles.name}>{cat.name}</h3>
                </header>
                <ul className="tag-list">
                  {cat.items.map((item) => (
                    <TechTag key={item} label={item} core={core.has(item)} />
                  ))}
                </ul>
              </article>
            );
          })}
        </ScrollDepth>
      </div>
    </section>
  );
}

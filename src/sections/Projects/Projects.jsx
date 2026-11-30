import { useRef } from "react";
import { m } from "framer-motion";
import { useScrollDepth } from "../../hooks/useScrollDepth";
import ScrollDepth from "../../components/ScrollDepth";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import { TECH, techKey, tileColors } from "../../data/techIcons";
import TechTag, { TechIcon } from "../../components/TechTag/TechTag";
import {
  ChevronDownIcon,
  ExternalLinkIcon,
  GitHubIcon,
} from "../../components/Icons";
import styles from "./Projects.module.css";

const HIGHLIGHT_IDS = ["beautlyai", "antiquelion"];

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

const srcSet = (base, widths) =>
  widths.map((w) => `${base}-${w}.webp ${w}w`).join(", ");

/** Live-site screenshot in a clean browser window. */
function DeviceMockup({ project, featured }) {
  const base = `/projects/${project.id}`;
  const ref = useRef(null);
  const depth = useScrollDepth(ref, {
    tilt: 24,
    scale: 0.9,
    lift: 64,
    end: "center 60%",
  });
  return (
    <m.a
      ref={ref}
      style={depth}
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.mockup}
      data-cursor="view"
      tabIndex={-1}
      aria-hidden="true"
    >
      <span className={styles.browser}>
        <span className={styles.browserBar}>
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.url}>
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            {hostOf(project.liveUrl)}
          </span>
        </span>
        <span className={styles.screen}>
          <img
            src={`${base}-1280.webp`}
            srcSet={srcSet(base, [640, 1280, 1920])}
            sizes={
              featured
                ? "(min-width: 960px) 600px, 92vw"
                : "(min-width: 760px) 520px, 92vw"
            }
            width={1280}
            height={800}
            alt=""
            loading="lazy"
            decoding="async"
            className={styles.shot}
          />
        </span>
      </span>
    </m.a>
  );
}

function ProjectCard({ project, featured }) {
  const solo = project.role.toLowerCase().includes("solo");

  return (
    <article
      className={`card card-hover glow-card reveal ${styles.card} ${featured ? styles.featured : ""}`}
    >
      <DeviceMockup project={project} featured={featured} />

      <div className={styles.body}>
        <div className={styles.metaRow}>
          <span
            className={`badge ${solo ? styles.soloBadge : styles.teamBadge}`}
          >
            {project.role}
          </span>
        </div>

        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.subtitle}>{project.subtitle}</p>
        <p className={styles.summary}>{project.summary}</p>

        <ul className="tag-list" aria-label={`${project.title} tech stack`}>
          {project.techStack.map((t) => (
            <TechTag key={t} label={t} />
          ))}
        </ul>

        <details className={styles.details}>
          <summary>
            Key engineering achievements
            <ChevronDownIcon size={16} />
          </summary>
          <ul>
            {project.achievements.map((a) => (
              <li key={a.slice(0, 32)}>{a}</li>
            ))}
          </ul>
        </details>

        <div className={styles.links}>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <ExternalLinkIcon size={14} />
            Live site
            <span className="visually-hidden">
              : {project.title} (opens in new tab)
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

/** Colourful header for GitHub-only projects: brand tiles of the project's stack. */
function StackArt({ tech }) {
  const keys = [...new Set(tech.map(techKey).filter(Boolean))].slice(0, 3);
  const [a, b] = [
    TECH[keys[0]]?.hex ?? "#6366F1",
    TECH[keys[1]]?.hex ?? "#8B5CF6",
  ];
  return (
    <div
      className={styles.art}
      style={{ "--art-a": a, "--art-b": b }}
      aria-hidden="true"
    >
      <span className={styles.artGrid} />
      <span className={styles.artTiles}>
        {keys.map((k, i) => {
          const { body, glyph } = tileColors(k);
          return (
            <span
              key={k}
              className={styles.artTile}
              style={{ background: body, color: glyph, "--i": i }}
            >
              <TechIcon name={k} size={22} />
            </span>
          );
        })}
      </span>
    </div>
  );
}

export default function Projects() {
  const { featuredProjects, otherProjects } = PORTFOLIO_DATA;
  const highlighted = featuredProjects.filter((p) =>
    HIGHLIGHT_IDS.includes(p.id),
  );
  const rest = featuredProjects.filter((p) => !HIGHLIGHT_IDS.includes(p.id));

  return (
    <section
      id="projects"
      className="section"
      data-accent="indigo"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <div className="section-header reveal">
          <p className="section-eyebrow">Featured Work</p>
          <h2 id="projects-title" className="section-title">
            Production systems &amp; case studies
          </h2>
          <p className="section-subtitle">
            Live SaaS platforms, marketplaces, and multi-tenant web applications
            shipped for real users.
          </p>
        </div>

        <div className={styles.featuredList}>
          {highlighted.map((p) => (
            <ProjectCard key={p.id} project={p} featured />
          ))}
        </div>

        <div className={styles.grid}>
          {rest.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>

        <div className={`reveal ${styles.otherHeader}`}>
          <h3 className={styles.otherTitle}>Other Projects</h3>
          <p className={styles.otherSubtitle}>
            Mobile, real-time tracking, and interactive 3D frontend projects on
            GitHub.
          </p>
        </div>
        <ScrollDepth options={{ tilt: 12, scale: 0.96, origin: "50% 0%" }}>
          <ul className={styles.otherGrid}>
            {otherProjects.map((p, i) => (
              <li
                key={p.title}
                className={`card card-hover glow-card reveal ${styles.otherCard}`}
                style={{ "--reveal-delay": `${(i % 3) * 60}ms` }}
              >
                <StackArt tech={p.tech} />
                <div className={styles.otherBody}>
                  <div className={styles.otherHead}>
                    <h4 className={styles.otherName}>{p.title}</h4>
                    <span className={styles.otherDate}>{p.date}</span>
                  </div>
                  <p className={styles.otherSummary}>{p.summary}</p>
                  <ul className="tag-list">
                    {p.tech.map((t) => (
                      <TechTag key={t} label={t} />
                    ))}
                  </ul>
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-link ${styles.otherLink}`}
                  >
                    <GitHubIcon size={15} />
                    Source code
                    <span className="visually-hidden">
                      : {p.title} on GitHub (opens in new tab)
                    </span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </ScrollDepth>
      </div>
    </section>
  );
}

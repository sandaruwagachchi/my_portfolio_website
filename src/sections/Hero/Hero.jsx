import { useEffect, useRef, useState } from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import { canTilt, pointer, trackPointer } from "../../hooks/pointer";
import ResponsiveImage from "../../components/ResponsiveImage";
import MagneticLink from "../../components/MagneticLink";
import TechTag from "../../components/TechTag/TechTag";
import { DownloadCvLink, ViewCvLink } from "../../components/CvLinks";
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from "../../components/Icons";
import styles from "./Hero.module.css";

const MAX_TILT = 4; // degrees

export default function Hero() {
  const { profile } = PORTFOLIO_DATA;
  const heroRef = useRef(null);
  const tiltRef = useRef(null);
  const [inView, setInView] = useState(true);

  // Scroll-out depth: the photo card tips back into 3D space while the text drifts up and fades.
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });
  const photoRotX = useTransform(p, [0, 1], [0, 28]);
  const photoRotY = useTransform(p, [0, 1], [0, -10]);
  const photoScale = useTransform(p, [0, 1], [1, 0.82]);
  const photoY = useTransform(p, [0, 1], [0, 90]);
  const fade = useTransform(p, [0, 0.85], [1, 0]);
  const textY = useTransform(p, [0, 1], [0, -70]);
  const photoStyle = reduce
    ? undefined
    : {
        rotateX: photoRotX,
        rotateY: photoRotY,
        scale: photoScale,
        y: photoY,
        opacity: fade,
        transformPerspective: 1000,
      };
  const textStyle = reduce ? undefined : { y: textY, opacity: fade };

  // Track whether the hero is on screen (pauses the tilt and spotlight loop).
  useEffect(() => {
    const el = heroRef.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Damped tilt of the photo card + a soft spotlight that follows the mouse.
  useEffect(() => {
    const el = tiltRef.current;
    const hero = heroRef.current;
    if (!el || !hero || !inView || !canTilt()) return undefined;
    trackPointer();
    let raf;
    let rx = 0;
    let ry = 0;
    let sx = null;
    let sy = null;
    const tick = () => {
      rx += (pointer.y * MAX_TILT * 0.75 - rx) * 0.07;
      ry += (pointer.x * MAX_TILT - ry) * 0.07;
      el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;

      if (pointer.clientX > -9999) {
        const r = hero.getBoundingClientRect();
        const tx = pointer.clientX - r.left;
        const ty = pointer.clientY - r.top;
        sx = sx === null ? tx : sx + (tx - sx) * 0.12;
        sy = sy === null ? ty : sy + (ty - sy) * 0.12;
        hero.style.setProperty("--spot-x", `${sx.toFixed(0)}px`);
        hero.style.setProperty("--spot-y", `${sy.toFixed(0)}px`);
        hero.dataset.spot = "on";
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [inView]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className={styles.hero}
      data-accent="indigo"
      aria-labelledby="hero-title"
    >
      <div className={styles.backdrop} aria-hidden="true">
        <span className={`${styles.aurora} ${styles.auroraA}`} />
        <span className={`${styles.aurora} ${styles.auroraB}`} />
        <span className={`${styles.aurora} ${styles.auroraC}`} />
        <span className={styles.spotlight} />
        <span className={styles.grid} />
        <span className={styles.noise} />
      </div>

      <div className={`container ${styles.layout}`}>
        <m.div className={styles.photoCol} style={photoStyle}>
          <span className={styles.glow} aria-hidden="true" />

          <div ref={tiltRef} className={styles.tilt}>
            {/* Soft halo in the brand gradient, behind the card */}
            <span className={styles.halo} aria-hidden="true" />
            <div className={styles.photoFrame}>
              <ResponsiveImage
                base="/images/sandaru-1"
                widths={[480, 840, 1003]}
                formats={["avif", "webp"]}
                fallbackWidth={840}
                sizes="(min-width: 900px) 420px, (min-width: 600px) 280px, 240px"
                width={1003}
                height={1254}
                alt="Portrait of Sandaru Wagachchi, smiling, wearing glasses and a navy blazer"
                priority
                imgClassName={styles.photo}
              />
            </div>
          </div>
        </m.div>

        <div className={styles.content}>
          <m.div style={textStyle}>
            <div className={styles.meta}>
              <span className={styles.status}>
                <span className={styles.statusDot} aria-hidden="true" />
                {profile.availability}
              </span>
              <span className={styles.location}>
                <MapPinIcon size={14} />
                {profile.location}
              </span>
            </div>

            <h1 id="hero-title" className={styles.name}>
              {profile.name}
            </h1>
            <p className={styles.role}>{profile.role}</p>
            <p className={styles.value}>{profile.valueStatement}</p>

            <div className={styles.stack}>
              <span className={styles.stackLabel}>Main stack</span>
              <ul className="tag-list" aria-label="Main tech stack">
                {profile.primaryStack.map((tech) => (
                  <TechTag key={tech} label={tech} />
                ))}
              </ul>
            </div>

            <div className={styles.ctas}>
              <DownloadCvLink magnetic />
              <ViewCvLink className="btn btn-secondary" />
              <MagneticLink href="#projects" className="btn btn-secondary">
                View Projects
                <ArrowRightIcon />
              </MagneticLink>
              <MagneticLink href="#contact" className="btn btn-ghost">
                Contact
              </MagneticLink>
            </div>

            <ul className={styles.socials}>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.social}
                >
                  <GitHubIcon size={18} />
                  <span className="visually-hidden">
                    GitHub (opens in new tab)
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.social}
                >
                  <LinkedInIcon size={18} />
                  <span className="visually-hidden">
                    LinkedIn (opens in new tab)
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className={styles.social}>
                  <MailIcon size={18} />
                  <span className="visually-hidden">Email {profile.email}</span>
                </a>
              </li>
            </ul>
          </m.div>
        </div>
      </div>
    </section>
  );
}

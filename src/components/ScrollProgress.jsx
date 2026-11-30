import { m, useScroll, useSpring, useReducedMotion } from "framer-motion";

/** Thin brand-gradient bar at the top showing reading progress. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const spring = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.3,
  });
  return (
    <m.div
      className="scroll-progress"
      style={{ scaleX: reduce ? scrollYProgress : spring }}
      aria-hidden="true"
    />
  );
}

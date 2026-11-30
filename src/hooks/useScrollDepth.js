import {
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

const SPRING = { stiffness: 140, damping: 26, mass: 0.35 };
const isSmall = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(max-width: 759px)").matches;

/**
 * Scroll-linked 3D "rise": the element starts tilted back in perspective and
 * settles flat as it scrolls into view. Returns a Framer Motion style object
 * (or undefined with prefers-reduced-motion). Transform/opacity only.
 */
export function useScrollDepth(
  ref,
  {
    tilt = 16,
    scale = 0.94,
    lift = 48,
    origin = "50% 100%",
    end = "start 40%",
  } = {},
) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", end],
  });
  const p = useSpring(scrollYProgress, SPRING);
  const k = isSmall() ? 0.5 : 1;
  const rotateX = useTransform(p, [0, 1], [tilt * k, 0]);
  const s = useTransform(p, [0, 1], [1 - (1 - scale) * k, 1]);
  const y = useTransform(p, [0, 1], [lift * k, 0]);
  if (reduce) return undefined;
  return {
    rotateX,
    scale: s,
    y,
    transformPerspective: 1200,
    transformOrigin: origin,
  };
}

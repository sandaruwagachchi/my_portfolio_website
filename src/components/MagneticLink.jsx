import { m, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const MAX_OFFSET = 8; // px

/** Anchor that drifts a few pixels toward the mouse and springs back. */
export default function MagneticLink({ children, strength = 0.3, ...props }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 260, damping: 18, mass: 0.4 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const clamp = (v) => Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, v));

  const handleMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(clamp((e.clientX - (r.left + r.width / 2)) * strength));
    y.set(clamp((e.clientY - (r.top + r.height / 2)) * strength));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.a style={{ x: sx, y: sy }} onPointerMove={handleMove} onPointerLeave={reset} onBlur={reset} {...props}>
      {children}
    </m.a>
  );
}

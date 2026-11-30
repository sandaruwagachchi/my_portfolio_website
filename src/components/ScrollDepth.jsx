import { useRef } from "react";
import { m } from "framer-motion";
import { useScrollDepth } from "../hooks/useScrollDepth";

/** Wraps content in a plane that tilts up from 3D depth as it scrolls into view. */
export default function ScrollDepth({ children, className, options }) {
  const ref = useRef(null);
  const style = useScrollDepth(ref, options);
  return (
    <m.div ref={ref} className={className} style={style}>
      {children}
    </m.div>
  );
}

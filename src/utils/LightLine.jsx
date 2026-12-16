import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

// A line of text that starts dim and lights up as it scrolls into view.
// `max` is the brightest it gets (0 to 1). Default 1 = full colour.
export default function LightLine({ children, className = "", max = 1 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.55"],
  });
  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    [Math.min(0.22, max), max],
  );

  return (
    <motion.span
      ref={ref}
      style={{ opacity: reduce ? max : opacity }}
      className={`block ${className}`}
    >
      {children}
    </motion.span>
  );
}

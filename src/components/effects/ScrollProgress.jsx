import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion
} from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();

  const progress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-purple-500"
      style={{
        scaleX: reduceMotion ? scrollYProgress : progress
      }}
    />
  );
}

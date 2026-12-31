import {
  motion,
  useScroll,
  useMotionValueEvent,
  useReducedMotion
} from "framer-motion";

import { useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (value) => {
    setVisible(value > 500);
  });

  if (!visible) return null;

  return (
    <motion.button
      type="button"
      aria-label="Back to top"
      initial={reduceMotion ? false : { opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: reduceMotion ? "instant" : "smooth"
        })
      }
      className="fixed bottom-6 right-6 z-50 rounded-full border border-purple-500/30 bg-purple-600 p-3 text-white shadow-lg transition hover:bg-purple-500"
    >
      <ArrowUp size={22} />
    </motion.button>
  );
}

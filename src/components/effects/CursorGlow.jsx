import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion
} from "framer-motion";

export default function CursorGlow() {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const reduceMotion = useReducedMotion();

  const springX = useSpring(x, {
    stiffness: 140,
    damping: 25
  });

  const springY = useSpring(y, {
    stiffness: 140,
    damping: 25
  });

  useEffect(() => {
    function handlePointerMove(event) {
      if (event.pointerType !== "mouse") return;

      x.set(event.clientX);
      y.set(event.clientY);
    }

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );
    };
  }, [x, y]);

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 hidden h-80 w-80 rounded-full md:block"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        background:
          "radial-gradient(circle, rgba(139,92,246,0.13), transparent 70%)"
      }}
    />
  );
}

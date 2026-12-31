import { useEffect, useRef, useState } from "react";
import {
  useInView,
  useReducedMotion
} from "framer-motion";

export default function AnimatedCounter({
  value = 0,
  suffix = ""
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion || value === 0) {
      setCount(value);
      return;
    }

    const duration = 900;
    let startTime;
    let frame;

    function animate(timestamp) {
      if (startTime === undefined) {
        startTime = timestamp;
      }

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      setCount(Math.round(value * progress));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    }

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [isInView, reduceMotion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

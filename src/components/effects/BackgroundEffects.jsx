import {
  motion,
  useReducedMotion
} from "framer-motion";

const particles = [
  { x: "8%", y: "15%", size: 4, duration: 7 },
  { x: "18%", y: "65%", size: 3, duration: 9 },
  { x: "32%", y: "30%", size: 5, duration: 8 },
  { x: "48%", y: "80%", size: 3, duration: 11 },
  { x: "62%", y: "18%", size: 4, duration: 10 },
  { x: "74%", y: "55%", size: 5, duration: 8 },
  { x: "88%", y: "25%", size: 3, duration: 9 },
  { x: "92%", y: "78%", size: 4, duration: 12 }
];

export default function BackgroundEffects() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 grid-background opacity-40" />

      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-purple-900/10 blur-[120px]" />

      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-900/10 blur-[120px]" />

      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-purple-400"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size
          }}
          animate={
            reduceMotion
              ? {}
              : {
                  y: [0, -24, 0],
                  opacity: [0.15, 0.55, 0.15]
                }
          }
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

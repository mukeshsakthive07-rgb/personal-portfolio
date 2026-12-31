import { useEffect, useState } from "react";

const gradients = [
  {
    color: "#3B0764",
    size: 900,
    opacity: 0.8,
    left: "-20%",
    top: "-20%",
    duration: 15,
    x: "45vw",
    y: "30vh",
  },
  {
    color: "#6D28D9",
    size: 800,
    opacity: 0.7,
    left: "55%",
    top: "-25%",
    duration: 18,
    x: "-35vw",
    y: "40vh",
  },
  {
    color: "#8B5CF6",
    size: 700,
    opacity: 0.6,
    left: "25%",
    top: "60%",
    duration: 20,
    x: "25vw",
    y: "-40vh",
  },
  {
    color: "#A78BFA",
    size: 600,
    opacity: 0.4,
    left: "-10%",
    top: "50%",
    duration: 22,
    x: "50vw",
    y: "-25vh",
  },
  {
    color: "#C4B5FD",
    size: 500,
    opacity: 0.25,
    left: "70%",
    top: "65%",
    duration: 25,
    x: "-40vw",
    y: "-35vh",
  },
];

export default function AnimatedGradientBackground() {
  const [paused, setPaused] = useState(document.hidden);

  useEffect(() => {
    const updateVisibility = () => {
      setPaused(document.hidden);
    };

    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  return (
    <div
      className={`global-gradient ${paused ? "is-paused" : ""}`}
      aria-hidden="true"
    >
      {gradients.map((gradient) => (
        <div
          key={`${gradient.color}-${gradient.duration}`}
          className="gradient-orb"
          style={{
            "--color": gradient.color,
            "--size": `${gradient.size}px`,
            "--opacity": gradient.opacity,
            "--left": gradient.left,
            "--top": gradient.top,
            "--duration": `${gradient.duration}s`,
            "--move-x": gradient.x,
            "--move-y": gradient.y,
          }}
        />
      ))}

      <div className="gradient-overlay" />
    </div>
  );
}

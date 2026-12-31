import { useEffect, useRef } from "react";
import * as THREE from "three";
import CLOUDS from "vanta/dist/vanta.clouds.min";

export default function VantaBackground() {
  const backgroundRef = useRef(null);

  useEffect(() => {
    if (!backgroundRef.current) return;

    const createClouds = typeof CLOUDS === "function" ? CLOUDS : CLOUDS?.default;
    if (typeof createClouds !== "function") return;

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    let effect = null;

    try {
      effect = createClouds({
        el: backgroundRef.current,
        THREE,

        mouseControls: true,
        touchControls: true,
        gyroControls: false,

        minHeight: 200,
        minWidth: 200,

        backgroundColor: 0x09090b,
        skyColor: 0x241047,
        cloudColor: 0xa78bfa,
        cloudShadowColor: 0x3b0764,

        sunColor: 0x8b5cf6,
        sunGlareColor: 0xc084fc,
        sunlightColor: 0x6d28d9,

        speed: prefersReducedMotion ? 0 : 0.5,
      });
    } catch {
      // Fallback to solid #09090b background if WebGL is unavailable.
    }

    return () => {
      effect?.destroy?.();
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      className="vanta-background"
      aria-hidden="true"
    />
  );
}

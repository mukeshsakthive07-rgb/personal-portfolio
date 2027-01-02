import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { earthJourneyConfig } from "../../config/earthJourney";

const { layers, scroll, performance } = earthJourneyConfig;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerpRgb(c1, c2, t) {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t))
  ];
}

// Deterministic pseudo-random generator for stable star/cloud/tree/firefly positions
function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createSceneData() {
  const rand = mulberry32(2027);

  const stars = Array.from({ length: 140 }, () => ({
    x: rand(),
    y: rand(),
    r: 0.5 + rand() * 1.6,
    twinkleSpeed: 0.8 + rand() * 2.2,
    phase: rand() * Math.PI * 2,
    alpha: 0.35 + rand() * 0.65
  }));

  const birds = Array.from({ length: 14 }, (_, i) => ({
    x: rand(),
    y: 0.25 + rand() * 0.5,
    scale: 0.5 + rand() * 0.7,
    speed: 0.018 + rand() * 0.025,
    phase: rand() * Math.PI * 2,
    isButterfly: i >= 11
  }));

  const clouds = Array.from({ length: 16 }, () => ({
    x: rand(),
    y: 0.15 + rand() * 0.7,
    w: 140 + rand() * 240,
    h: 45 + rand() * 65,
    speed: 0.004 + rand() * 0.008,
    alpha: 0.12 + rand() * 0.18
  }));

  const pines = Array.from({ length: 34 }, (_, i) => ({
    x: i / 33 + (rand() - 0.5) * 0.02,
    height: 0.16 + rand() * 0.22,
    width: 24 + rand() * 34,
    layer: i % 2
  }));

  const fireflies = Array.from({ length: 28 }, () => ({
    x: rand(),
    y: 0.45 + rand() * 0.52,
    r: 1.5 + rand() * 2.2,
    speedX: (rand() - 0.5) * 0.02,
    speedY: (rand() - 0.5) * 0.015,
    phase: rand() * Math.PI * 2
  }));

  return { stars, birds, clouds, pines, fireflies };
}

export default function EarthJourneyBackground() {
  const canvasRef = useRef(null);
  const [activeLayerIndex, setActiveLayerIndex] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const scene = createSceneData();
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let currentProgress = 0;
    let targetProgress = 0;
    let lastReportedIndex = 0;

    function updateTargetProgress() {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetProgress = clamp(window.scrollY / maxScroll, 0, 1);
    }

    function resize() {
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        performance.limitPixelRatio
      );
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getLayerWeight(progress, index) {
      const total = layers.length - 1;
      const pos = progress * total;
      const dist = Math.abs(pos - index);
      return clamp(1 - dist * 0.85, 0, 1);
    }

    function drawSky(progress) {
      const total = layers.length - 1;
      const scaled = progress * total;
      const idx = Math.min(Math.floor(scaled), total - 1);
      const frac = scaled - idx;

      const topRgb = lerpRgb(layers[idx].skyTop, layers[idx + 1].skyTop, frac);
      const botRgb = lerpRgb(
        layers[idx].skyBottom,
        layers[idx + 1].skyBottom,
        frac
      );

      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, `rgb(${topRgb[0]}, ${topRgb[1]}, ${topRgb[2]})`);
      grad.addColorStop(1, `rgb(${botRgb[0]}, ${botRgb[1]}, ${botRgb[2]})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    function drawSpace(progress, time) {
      const alpha = getLayerWeight(progress, 0);
      if (alpha <= 0.01) return;

      const parallaxY = -progress * height * layers[0].parallax;
      ctx.save();
      ctx.globalAlpha = alpha;

      // Subtle Milky Way diagonal glow
      const mwGrad = ctx.createLinearGradient(0, 0, width, height);
      mwGrad.addColorStop(0, "rgba(139, 92, 246, 0)");
      mwGrad.addColorStop(0.5, "rgba(139, 92, 246, 0.12)");
      mwGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = mwGrad;
      ctx.fillRect(0, 0, width, height);

      // Stars
      for (const star of scene.stars) {
        const sy = ((star.y * height + parallaxY * 0.4) % height + height) % height;
        const twinkle = prefersReducedMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(time * star.twinkleSpeed + star.phase);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(star.x * width, sy, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cratered Moon
      const moonX = width * 0.82;
      const moonY = height * 0.2 + parallaxY * 0.5;
      const moonR = Math.min(width, height) * 0.06;
      const moonGrad = ctx.createRadialGradient(
        moonX - moonR * 0.3,
        moonY - moonR * 0.3,
        moonR * 0.1,
        moonX,
        moonY,
        moonR
      );
      moonGrad.addColorStop(0, "#f8fafc");
      moonGrad.addColorStop(0.7, "#cbd5e1");
      moonGrad.addColorStop(1, "#64748b");
      ctx.fillStyle = moonGrad;
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
      ctx.fill();

      // Earth Blue Limb at bottom
      const limbY = height * 1.48 + parallaxY * 0.6;
      const limbR = Math.max(width, height) * 0.72;
      const limbGrad = ctx.createRadialGradient(
        width * 0.5,
        limbY,
        limbR * 0.92,
        width * 0.5,
        limbY,
        limbR
      );
      limbGrad.addColorStop(0, "rgba(15, 23, 42, 0.9)");
      limbGrad.addColorStop(0.6, "rgba(56, 189, 248, 0.35)");
      limbGrad.addColorStop(1, "rgba(139, 92, 246, 0)");
      ctx.fillStyle = limbGrad;
      ctx.beginPath();
      ctx.arc(width * 0.5, limbY, limbR, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawBirdsAndButterflies(progress, time) {
      const alpha = getLayerWeight(progress, 1);
      if (alpha <= 0.01) return;

      const offsetY = (0.16 - progress) * height * layers[1].parallax;
      ctx.save();
      ctx.globalAlpha = alpha;

      for (const b of scene.birds) {
        const bx = ((b.x + (prefersReducedMotion ? 0 : time * b.speed)) % 1.1 - 0.05) * width;
        const by = b.y * height + offsetY + Math.sin(time * 2 + b.phase) * 10;
        const flap = prefersReducedMotion ? 0.3 : Math.sin(time * 7 + b.phase);

        if (b.isButterfly) {
          ctx.fillStyle = "rgba(196, 181, 253, 0.75)";
          const wingW = 7 * b.scale;
          const wingH = (4 + flap * 3) * b.scale;
          ctx.beginPath();
          ctx.ellipse(bx - wingW * 0.5, by, wingW, Math.abs(wingH) + 2, -0.3, 0, Math.PI * 2);
          ctx.ellipse(bx + wingW * 0.5, by, wingW, Math.abs(wingH) + 2, 0.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = "rgba(226, 232, 240, 0.65)";
          ctx.lineWidth = 1.6 * b.scale;
          ctx.beginPath();
          const span = 10 * b.scale;
          const lift = flap * 5 * b.scale;
          ctx.moveTo(bx - span, by + lift);
          ctx.quadraticCurveTo(bx - span * 0.4, by - Math.abs(lift), bx, by);
          ctx.quadraticCurveTo(bx + span * 0.4, by - Math.abs(lift), bx + span, by + lift);
          ctx.stroke();
        }
      }

      ctx.restore();
    }

    function drawClouds(progress, time) {
      const alpha = getLayerWeight(progress, 2);
      if (alpha <= 0.01) return;

      const offsetY = (0.33 - progress) * height * layers[2].parallax;
      ctx.save();
      ctx.globalAlpha = alpha;

      // Crepuscular rays
      const rayGrad = ctx.createLinearGradient(width * 0.2, 0, width * 0.7, height);
      rayGrad.addColorStop(0, "rgba(196, 181, 253, 0.12)");
      rayGrad.addColorStop(1, "rgba(196, 181, 253, 0)");
      ctx.fillStyle = rayGrad;
      ctx.beginPath();
      ctx.moveTo(width * 0.15, 0);
      ctx.lineTo(width * 0.45, 0);
      ctx.lineTo(width * 0.85, height);
      ctx.lineTo(width * 0.35, height);
      ctx.closePath();
      ctx.fill();

      // Cumulus clouds
      for (const c of scene.clouds) {
        const cx = ((c.x + (prefersReducedMotion ? 0 : time * c.speed)) % 1.3 - 0.15) * width;
        const cy = c.y * height + offsetY;
        const grad = ctx.createRadialGradient(cx, cy, c.h * 0.2, cx, cy, c.w * 0.55);
        grad.addColorStop(0, `rgba(226, 232, 240, ${c.alpha})`);
        grad.addColorStop(1, "rgba(167, 139, 250, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(cx, cy, c.w * 0.6, c.h * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function drawMountains(progress) {
      const alpha = getLayerWeight(progress, 3);
      if (alpha <= 0.01) return;

      const offsetY = (0.5 - progress) * height * layers[3].parallax * 0.5;
      ctx.save();
      ctx.globalAlpha = alpha;

      // Far ridge
      ctx.fillStyle = "rgba(30, 41, 59, 0.85)";
      ctx.beginPath();
      ctx.moveTo(0, height);
      const pts1 = [0.68, 0.5, 0.62, 0.44, 0.6, 0.48, 0.66];
      pts1.forEach((p, i) => {
        ctx.lineTo((i / (pts1.length - 1)) * width, p * height + offsetY);
      });
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Near ridge with snow crests
      ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
      ctx.beginPath();
      ctx.moveTo(0, height);
      const pts2 = [0.78, 0.58, 0.72, 0.54, 0.7, 0.6, 0.76];
      pts2.forEach((p, i) => {
        ctx.lineTo((i / (pts2.length - 1)) * width, p * height + offsetY * 1.3);
      });
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    function drawValleys(progress, time) {
      const alpha = getLayerWeight(progress, 4);
      if (alpha <= 0.01) return;

      const offsetY = (0.66 - progress) * height * layers[4].parallax * 0.4;
      ctx.save();
      ctx.globalAlpha = alpha;

      // Left & right mossy cliffs
      ctx.fillStyle = "rgba(14, 32, 30, 0.9)";
      ctx.beginPath();
      ctx.moveTo(0, height * 0.55 + offsetY);
      ctx.lineTo(width * 0.36, height * 0.68 + offsetY);
      ctx.lineTo(width * 0.32, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(width, height * 0.52 + offsetY);
      ctx.lineTo(width * 0.62, height * 0.66 + offsetY);
      ctx.lineTo(width * 0.68, height);
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Silver waterfall ribbon
      const wfX = width * 0.49;
      const wfGrad = ctx.createLinearGradient(wfX, height * 0.56 + offsetY, wfX, height);
      const shimmer = prefersReducedMotion ? 0.35 : 0.3 + 0.1 * Math.sin(time * 4);
      wfGrad.addColorStop(0, `rgba(226, 232, 240, ${shimmer})`);
      wfGrad.addColorStop(1, "rgba(167, 243, 208, 0.08)");
      ctx.fillStyle = wfGrad;
      ctx.fillRect(wfX - 18, height * 0.56 + offsetY, 36, height * 0.44 - offsetY);

      ctx.restore();
    }

    function drawForest(progress) {
      const alpha = getLayerWeight(progress, 5);
      if (alpha <= 0.01) return;

      const offsetY = (0.83 - progress) * height * layers[5].parallax * 0.35;
      ctx.save();
      ctx.globalAlpha = alpha;

      for (const p of scene.pines) {
        const px = p.x * width;
        const ph = p.height * height;
        const py = height - ph * 0.6 + offsetY * (p.layer ? 1.2 : 0.8);
        ctx.fillStyle = p.layer ? "rgba(8, 24, 18, 0.92)" : "rgba(14, 38, 28, 0.85)";
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - p.width, height + 20);
        ctx.lineTo(px + p.width, height + 20);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }

    function drawGroundAndFireflies(progress, time) {
      const alpha = getLayerWeight(progress, 6);
      if (alpha <= 0.01) return;

      ctx.save();
      ctx.globalAlpha = alpha;

      // Ground flora silhouettes
      ctx.fillStyle = "rgba(5, 12, 10, 0.95)";
      ctx.fillRect(0, height * 0.92, width, height * 0.08);

      // Golden fireflies
      for (const f of scene.fireflies) {
        const fx = ((f.x + (prefersReducedMotion ? 0 : time * f.speedX)) % 1 + 1) % 1 * width;
        const fy = ((f.y + (prefersReducedMotion ? 0 : Math.sin(time + f.phase) * 0.02)) % 1) * height;
        const glow = prefersReducedMotion ? 0.8 : 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(time * 2.5 + f.phase));

        const grad = ctx.createRadialGradient(fx, fy, 0, fx, fy, f.r * 5);
        grad.addColorStop(0, `rgba(252, 211, 77, ${glow})`);
        grad.addColorStop(1, "rgba(245, 158, 11, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(fx, fy, f.r * 5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function render(now) {
      const time = now * 0.001;
      currentProgress = prefersReducedMotion
        ? targetProgress
        : lerp(currentProgress, targetProgress, scroll.lerpFactor);

      const newIndex = Math.min(
        layers.length - 1,
        Math.round(currentProgress * (layers.length - 1))
      );
      if (newIndex !== lastReportedIndex) {
        lastReportedIndex = newIndex;
        setActiveLayerIndex(newIndex);
      }

      drawSky(currentProgress);
      drawSpace(currentProgress, time);
      drawBirdsAndButterflies(currentProgress, time);
      drawClouds(currentProgress, time);
      drawMountains(currentProgress);
      drawValleys(currentProgress, time);
      drawForest(currentProgress);
      drawGroundAndFireflies(currentProgress, time);

      // Subtle dark luxury scrim for WCAG AA text contrast
      ctx.fillStyle = "rgba(9, 9, 11, 0.42)";
      ctx.fillRect(0, 0, width, height);

      rafId = requestAnimationFrame(render);
    }

    resize();
    updateTargetProgress();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateTargetProgress, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateTargetProgress);
    };
  }, []);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const currentLayer = layers[activeLayerIndex] || layers[0];
  const nextLayer = layers[(activeLayerIndex + 1) % layers.length];
  const hideBottomPill = activeLayerIndex === layers.length - 1;

  function jumpToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-dvh w-full"
      />

      {isHome && (
        <nav
          aria-label="Earth Journey altitude navigation"
          className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
        >
          {layers.map((layer, index) => {
            const active = index === activeLayerIndex;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => jumpToSection(layer.sectionId)}
                aria-current={active ? "true" : undefined}
                className={`group flex items-center gap-2.5 rounded-full border px-3 py-1.5 text-xs backdrop-blur-md transition ${
                  active
                    ? "border-purple-400/60 bg-[#09090B]/85 text-white shadow-[0_0_20px_rgba(139,92,246,0.25)]"
                    : "border-white/10 bg-[#09090B]/55 text-zinc-400 hover:border-purple-400/40 hover:text-white"
                }`}
              >
                <span className="font-mono text-[11px] text-purple-300">
                  {layer.altitude}
                </span>
                <span className="hidden group-hover:inline">
                  {layer.label}
                </span>
                {active && (
                  <span className="inline group-hover:hidden">
                    {layer.label}
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full transition ${
                    active ? "bg-purple-400" : "bg-zinc-600 group-hover:bg-purple-300"
                  }`}
                />
              </button>
            );
          })}
        </nav>
      )}

      {!hideBottomPill && (
        isHome ? (
          <button
            type="button"
            onClick={() => jumpToSection(nextLayer.sectionId)}
            aria-label={`Current altitude ${currentLayer.altitude} ${currentLayer.label}. Tap to jump to ${nextLayer.label}`}
            className="fixed bottom-4 left-4 z-20 flex items-center gap-2 rounded-full border border-white/15 bg-[#09090B]/80 px-3.5 py-2 text-xs text-zinc-200 backdrop-blur-md transition hover:border-purple-400/50 sm:bottom-6 sm:left-6 xl:hidden"
          >
            <span className="h-2 w-2 rounded-full bg-purple-400" aria-hidden="true" />
            <span className="font-mono font-semibold text-purple-300">
              {currentLayer.altitude}
            </span>
            <span className="text-zinc-500" aria-hidden="true">·</span>
            <span>{currentLayer.label}</span>
          </button>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed bottom-4 left-4 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-[#09090B]/75 px-3.5 py-2 text-xs text-zinc-300 backdrop-blur-md sm:bottom-6 sm:left-6"
          >
            <span className="h-2 w-2 rounded-full bg-purple-400" />
            <span className="font-mono font-semibold text-purple-300">
              {currentLayer.altitude}
            </span>
            <span className="text-zinc-500">·</span>
            <span>{currentLayer.label}</span>
          </div>
        )
      )}
    </>
  );
}

import { useEffect, useRef, useState } from "react";
import { User } from "lucide-react";
import {
  buildAngleLookupTable,
  lookupFrameIndex,
  normalizeAngle,
  stepAngle,
} from "../../utils/headTracking";

export default function HeadTrackCanvas({
  alt = "Mukesh",
  zoom = 1,
  fallbackSrc = "/images/profile.webp",
  className = "h-full w-full",
}) {
  const canvasRef = useRef(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    let centerImg = null;
    let frameImgs = [];
    let lookupTable = null;
    let bgColor = "#140C28";

    let pointerMoved = false;
    let pointerX = 0;
    let pointerY = 0;
    let scrollingUntil = 0;
    let currentAngle = 270;
    let idleAngle = 270;
    let lastDrawnImg = null;
    let lastTime = performance.now();

    function drawCover(img) {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, targetW, targetH);

      const scale =
        Math.max(targetW / img.naturalWidth, targetH / img.naturalHeight) *
        zoom;
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const dx = (targetW - drawW) / 2;
      const dy = (targetH - drawH) / 2;

      ctx.drawImage(img, dx, dy, drawW, drawH);
      lastDrawnImg = img;
    }

    async function loadImage(src) {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });
      if (typeof img.decode === "function") {
        await img.decode().catch(() => {});
      }
      return img;
    }

    function onPointerMove(event) {
      if (event.pointerType === "touch") return;
      pointerMoved = true;
      pointerX = event.clientX;
      pointerY = event.clientY;
    }

    function onScroll() {
      scrollingUntil = performance.now() + 260;
    }

    function onResize() {
      if (lastDrawnImg) {
        drawCover(lastDrawnImg);
      }
    }

    function tick(now) {
      if (cancelled) return;
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (prefersReducedMotion || frameImgs.length === 0) {
        if (centerImg && lastDrawnImg !== centerImg) {
          drawCover(centerImg);
        }
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const faceX = rect.left + rect.width / 2;
      const faceY = rect.top + rect.height / 2;
      const centerThreshold =
        Math.min(window.innerWidth, window.innerHeight) * 0.12;

      let chosenImg = centerImg;

      if (now < scrollingUntil) {
        currentAngle = stepAngle(currentAngle, 90, dt);
        const idx = lookupFrameIndex(lookupTable, currentAngle);
        if (idx >= 0) chosenImg = frameImgs[idx];
      } else if (!pointerMoved) {
        idleAngle = normalizeAngle(idleAngle + 28 * Math.min(dt, 0.05));
        currentAngle = stepAngle(currentAngle, idleAngle, dt);
        const idx = lookupFrameIndex(lookupTable, currentAngle);
        if (idx >= 0) chosenImg = frameImgs[idx];
      } else {
        const dx = pointerX - faceX;
        const dy = pointerY - faceY;
        const dist = Math.hypot(dx, dy);

        if (dist <= centerThreshold) {
          chosenImg = centerImg;
        } else {
          const targetDeg = normalizeAngle((Math.atan2(dy, dx) * 180) / Math.PI);
          currentAngle = stepAngle(currentAngle, targetDeg, dt);
          const idx = lookupFrameIndex(lookupTable, currentAngle);
          if (idx >= 0) chosenImg = frameImgs[idx];
        }
      }

      if (chosenImg && chosenImg !== lastDrawnImg) {
        drawCover(chosenImg);
      }

      rafId = requestAnimationFrame(tick);
    }

    async function init() {
      try {
        const res = await fetch("/frames/frames.json");
        if (!res.ok) throw new Error("Manifest unavailable");
        const manifest = await res.json();
        if (cancelled) return;

        if (manifest.backgroundColor) {
          bgColor = manifest.backgroundColor;
        }

        const centerPath = manifest.center || fallbackSrc;
        centerImg = await loadImage(centerPath);
        if (cancelled) return;

        const frames = Array.isArray(manifest.frames) ? manifest.frames : [];
        if (frames.length > 0) {
          frameImgs = await Promise.all(frames.map((f) => loadImage(f.file)));
          if (cancelled) return;
          lookupTable = buildAngleLookupTable(frames);
        }

        drawCover(centerImg);

        if (!prefersReducedMotion && frameImgs.length > 0) {
          window.addEventListener("pointermove", onPointerMove, { passive: true });
          window.addEventListener("scroll", onScroll, { passive: true });
          rafId = requestAnimationFrame(tick);
        }
      } catch {
        try {
          centerImg = await loadImage(fallbackSrc);
          if (!cancelled) drawCover(centerImg);
        } catch {
          if (!cancelled) setLoadFailed(true);
        }
      }
    }

    window.addEventListener("resize", onResize, { passive: true });
    init();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [fallbackSrc, zoom]);

  if (loadFailed) {
    return <User size={120} color="#A78BFA" aria-hidden="true" />;
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className={className}
    />
  );
}

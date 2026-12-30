"use client";

import { useEffect, useRef } from "react";

export type ParticleVariant = "hero" | "projects" | "certificates" | "ambient";

export interface ParticleBackgroundProps {
  variant?: ParticleVariant;
  interactive?: boolean;
  particleCount?: number;
  color?: string;
  opacity?: number;
  className?: string;
}

interface VariantPreset {
  counts: {
    desktop: number;
    laptop: number;
    tablet: number;
    mobile: number;
  };
  minSize: number;
  maxSize: number;
  primaryColor: string;
  secondaryColor: string;
  primaryRatio: number;
  minOpacity: number;
  maxOpacity: number;
  speed: number;
  fpsLimit: number;
  baseOpacity: number;
  tabletOpacityMultiplier: number;
  mobileOpacityMultiplier: number;
  reducedMotionOpacity: number;
  links: {
    enabled: boolean;
    distance: number;
    width: number;
    color: string;
    opacity: number;
  };
  glow: {
    enabled: boolean;
    minBlur: number;
    maxBlur: number;
  };
  twinkle: {
    enabled: boolean;
    speed: number;
  };
  repulse: {
    defaultEnabled: boolean;
    distance: number;
    strength: number;
  };
  blendMode?: "normal" | "screen";
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
  color: string;
  alpha: number;
  baseAlpha: number;
  twinklePhase: number;
  blur: number;
}

const VARIANT_PRESETS: Record<ParticleVariant, VariantPreset> = {
  hero: {
    counts: {
      desktop: 120,
      laptop: 95,
      tablet: 65,
      mobile: 35,
    },
    minSize: 1.5,
    maxSize: 3.5,
    primaryColor: "#7F1D1D",
    secondaryColor: "#EF4444",
    primaryRatio: 0.78,
    minOpacity: 0.14,
    maxOpacity: 0.48,
    speed: 0.8,
    fpsLimit: 60,
    baseOpacity: 1,
    tabletOpacityMultiplier: 0.7,
    mobileOpacityMultiplier: 0.48,
    reducedMotionOpacity: 0.18,
    links: {
      enabled: true,
      distance: 150,
      width: 1,
      color: "127, 29, 29",
      opacity: 0.2,
    },
    glow: {
      enabled: false,
      minBlur: 0,
      maxBlur: 0,
    },
    twinkle: {
      enabled: false,
      speed: 0,
    },
    repulse: {
      defaultEnabled: true,
      distance: 180,
      strength: 0.45,
    },
  },
  projects: {
    counts: {
      desktop: 130,
      laptop: 95,
      tablet: 65,
      mobile: 35,
    },
    minSize: 1,
    maxSize: 3,
    primaryColor: "#EF2B2B",
    secondaryColor: "#7F1D1D",
    primaryRatio: 0.45,
    minOpacity: 0.1,
    maxOpacity: 0.7,
    speed: 0.25,
    fpsLimit: 40,
    baseOpacity: 0.82,
    tabletOpacityMultiplier: 0.72,
    mobileOpacityMultiplier: 0.5,
    reducedMotionOpacity: 0.42,
    links: {
      enabled: false,
      distance: 0,
      width: 0,
      color: "127, 29, 29",
      opacity: 0,
    },
    glow: {
      enabled: true,
      minBlur: 2,
      maxBlur: 9,
    },
    twinkle: {
      enabled: true,
      speed: 0.02,
    },
    repulse: {
      defaultEnabled: false,
      distance: 0,
      strength: 0,
    },
    blendMode: "screen",
  },
  certificates: {
    counts: {
      desktop: 150,
      laptop: 110,
      tablet: 75,
      mobile: 35,
    },
    minSize: 1,
    maxSize: 3,
    primaryColor: "#EF2027",
    secondaryColor: "#7F1015",
    primaryRatio: 0.45,
    minOpacity: 0.08,
    maxOpacity: 0.72,
    speed: 0.2,
    fpsLimit: 40,
    baseOpacity: 0.82,
    tabletOpacityMultiplier: 0.58,
    mobileOpacityMultiplier: 0.4,
    reducedMotionOpacity: 0.4,
    links: {
      enabled: false,
      distance: 0,
      width: 0,
      color: "127, 16, 21",
      opacity: 0,
    },
    glow: {
      enabled: true,
      minBlur: 2,
      maxBlur: 10,
    },
    twinkle: {
      enabled: true,
      speed: 0.016,
    },
    repulse: {
      defaultEnabled: false,
      distance: 0,
      strength: 0,
    },
    blendMode: "screen",
  },
  ambient: {
    counts: {
      desktop: 35,
      laptop: 30,
      tablet: 24,
      mobile: 16,
    },
    minSize: 1,
    maxSize: 3,
    primaryColor: "#FF2D2D",
    secondaryColor: "#8E1111",
    primaryRatio: 0.5,
    minOpacity: 0.12,
    maxOpacity: 0.35,
    speed: 0.25,
    fpsLimit: 40,
    baseOpacity: 0.7,
    tabletOpacityMultiplier: 0.75,
    mobileOpacityMultiplier: 0.5,
    reducedMotionOpacity: 0.35,
    links: {
      enabled: false,
      distance: 0,
      width: 0,
      color: "142, 17, 17",
      opacity: 0,
    },
    glow: {
      enabled: false,
      minBlur: 0,
      maxBlur: 0,
    },
    twinkle: {
      enabled: false,
      speed: 0,
    },
    repulse: {
      defaultEnabled: false,
      distance: 0,
      strength: 0,
    },
  },
};

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function getViewportBucket(viewportWidth: number): keyof VariantPreset["counts"] {
  if (viewportWidth < 768) return "mobile";
  if (viewportWidth < 1024) return "tablet";
  if (viewportWidth < 1280) return "laptop";
  return "desktop";
}

function resolveParticleCount(
  preset: VariantPreset,
  viewportWidth: number,
  customCount?: number
): number {
  const bucket = getViewportBucket(viewportWidth);
  if (typeof customCount !== "number" || !Number.isFinite(customCount)) {
    return preset.counts[bucket];
  }

  const base = Math.max(0, Math.floor(customCount));
  if (bucket === "mobile") return Math.max(8, Math.round(base * 0.4));
  if (bucket === "tablet") return Math.max(12, Math.round(base * 0.6));
  if (bucket === "laptop") return Math.max(16, Math.round(base * 0.8));
  return base;
}

function resolveOpacityMultiplier(
  preset: VariantPreset,
  viewportWidth: number
): number {
  if (viewportWidth < 768) return preset.mobileOpacityMultiplier;
  if (viewportWidth < 1024) return preset.tabletOpacityMultiplier;
  return 1;
}

function createParticles(
  count: number,
  width: number,
  height: number,
  preset: VariantPreset,
  colorOverride?: string
): Particle[] {
  const list: Particle[] = [];

  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speedMag = preset.speed * randomBetween(0.45, 1.15);
    const vx = Math.cos(angle) * speedMag;
    const vy = Math.sin(angle) * speedMag;
    const baseAlpha = randomBetween(preset.minOpacity, preset.maxOpacity);
    const isPrimary = Math.random() < preset.primaryRatio;

    list.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx,
      vy,
      baseVx: vx,
      baseVy: vy,
      radius: randomBetween(preset.minSize, preset.maxSize),
      color: colorOverride ?? (isPrimary ? preset.primaryColor : preset.secondaryColor),
      alpha: baseAlpha,
      baseAlpha,
      twinklePhase: Math.random() * Math.PI * 2,
      blur: preset.glow.enabled
        ? randomBetween(preset.glow.minBlur, preset.glow.maxBlur)
        : 0,
    });
  }

  return list;
}

export function ParticleBackground({
  variant = "ambient",
  interactive,
  particleCount,
  color,
  opacity,
  className = "",
}: ParticleBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const preset = VARIANT_PRESETS[variant];
  const resolvedOpacity = Math.min(1, Math.max(0, opacity ?? preset.baseOpacity));

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const activePreset = VARIANT_PRESETS[variant];
    const enableRepulse = interactive ?? activePreset.repulse.defaultEnabled;
    const repulseRadius = activePreset.repulse.distance > 0 ? activePreset.repulse.distance : 180;
    const repulseStrength = activePreset.repulse.strength > 0 ? activePreset.repulse.strength : 0.45;
    const frameInterval = 1000 / activePreset.fpsLimit;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let prefersReducedMotion = reducedMotionQuery.matches;
    let isInViewport = true;
    let isPageVisible = !document.hidden;
    let isWindowFocused = true;
    let rafId: number | null = null;
    let lastTimestamp = 0;

    let cssWidth = 0;
    let cssHeight = 0;
    let viewportOpacityMultiplier = resolveOpacityMultiplier(activePreset, window.innerWidth);
    let particles: Particle[] = [];

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };

    const drawFrame = (animate: boolean) => {
      if (cssWidth <= 0 || cssHeight <= 0) return;

      ctx.clearRect(0, 0, cssWidth, cssHeight);

      const effectiveOpacityFactor = prefersReducedMotion
        ? activePreset.reducedMotionOpacity / Math.max(activePreset.baseOpacity, 0.01)
        : viewportOpacityMultiplier;

      const repulseRadiusSq = repulseRadius * repulseRadius;

      if (animate) {
        for (const p of particles) {
          if (enableRepulse && pointer.active && !prefersReducedMotion) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq > 0.01 && distSq < repulseRadiusSq) {
              const dist = Math.sqrt(distSq);
              const force = ((repulseRadius - dist) / repulseRadius) * repulseStrength;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          // Smoothly relax velocity back to natural drift
          p.vx += (p.baseVx - p.vx) * 0.04;
          p.vy += (p.baseVy - p.vy) * 0.04;

          p.x += p.vx;
          p.y += p.vy;

          if (p.x <= p.radius) {
            p.x = p.radius;
            p.vx = Math.abs(p.vx);
            p.baseVx = Math.abs(p.baseVx);
          } else if (p.x >= cssWidth - p.radius) {
            p.x = cssWidth - p.radius;
            p.vx = -Math.abs(p.vx);
            p.baseVx = -Math.abs(p.baseVx);
          }

          if (p.y <= p.radius) {
            p.y = p.radius;
            p.vy = Math.abs(p.vy);
            p.baseVy = Math.abs(p.baseVy);
          } else if (p.y >= cssHeight - p.radius) {
            p.y = cssHeight - p.radius;
            p.vy = -Math.abs(p.vy);
            p.baseVy = -Math.abs(p.baseVy);
          }

          if (activePreset.twinkle.enabled) {
            p.twinklePhase += activePreset.twinkle.speed;
            const wave = 0.5 + 0.5 * Math.sin(p.twinklePhase);
            p.alpha =
              activePreset.minOpacity +
              wave * (activePreset.maxOpacity - activePreset.minOpacity);
          } else {
            p.alpha = p.baseAlpha;
          }
        }
      }

      // Draw connecting lines first (Hero variant)
      if (activePreset.links.enabled) {
        const linkDist = activePreset.links.distance;
        const linkDistSq = linkDist * linkDist;
        ctx.lineWidth = activePreset.links.width;

        for (let i = 0; i < particles.length; i += 1) {
          const a = particles[i];
          for (let j = i + 1; j < particles.length; j += 1) {
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < linkDistSq) {
              const distRatio = 1 - Math.sqrt(distSq) / linkDist;
              const lineAlpha =
                distRatio * activePreset.links.opacity * effectiveOpacityFactor;
              if (lineAlpha > 0.005) {
                ctx.strokeStyle = `rgba(${activePreset.links.color}, ${lineAlpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
              }
            }
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        const alpha = prefersReducedMotion
          ? Math.min(0.45, Math.max(0.08, p.baseAlpha * effectiveOpacityFactor))
          : Math.min(1, Math.max(0, p.alpha * effectiveOpacityFactor));

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;

        if (activePreset.glow.enabled && !prefersReducedMotion && p.blur > 0) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = p.blur;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const canAnimate = () =>
      !prefersReducedMotion && isInViewport && isPageVisible && isWindowFocused;

    const tick = (timestamp: number) => {
      if (!canAnimate()) {
        rafId = null;
        return;
      }

      if (timestamp - lastTimestamp >= frameInterval) {
        lastTimestamp = timestamp;
        drawFrame(true);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== null || !canAnimate()) return;
      lastTimestamp = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const syncCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(0, Math.floor(rect.width));
      const nextHeight = Math.max(0, Math.floor(rect.height));

      if (nextWidth === 0 || nextHeight === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssWidth = nextWidth;
      cssHeight = nextHeight;

      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      viewportOpacityMultiplier = resolveOpacityMultiplier(
        activePreset,
        window.innerWidth
      );
      const count = resolveParticleCount(
        activePreset,
        window.innerWidth,
        particleCount
      );

      particles = createParticles(count, cssWidth, cssHeight, activePreset, color);
      drawFrame(false);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!enableRepulse || prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;

      if (
        localX >= -repulseRadius &&
        localX <= rect.width + repulseRadius &&
        localY >= -repulseRadius &&
        localY <= rect.height + repulseRadius
      ) {
        pointer.x = localX;
        pointer.y = localY;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (canAnimate()) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const handleWindowBlur = () => {
      isWindowFocused = false;
      pointer.active = false;
      stopLoop();
    };

    const handleWindowFocus = () => {
      isWindowFocused = true;
      if (canAnimate()) {
        startLoop();
      }
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      pointer.active = false;
      if (prefersReducedMotion) {
        stopLoop();
        drawFrame(false);
      } else if (canAnimate()) {
        startLoop();
      }
    };

    const handleWindowResize = () => {
      syncCanvasSize();
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            syncCanvasSize();
          })
        : null;

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isInViewport = entry.isIntersecting;
              if (canAnimate()) {
                startLoop();
              } else {
                stopLoop();
              }
            },
            { threshold: 0 }
          )
        : null;

    syncCanvasSize();

    if (resizeObserver) {
      resizeObserver.observe(container);
    } else {
      window.addEventListener("resize", handleWindowResize, { passive: true });
    }

    if (intersectionObserver) {
      intersectionObserver.observe(container);
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("focus", handleWindowFocus);
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    if (enableRepulse) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave);
    }

    if (canAnimate()) {
      startLoop();
    }

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("focus", handleWindowFocus);
      reducedMotionQuery.removeEventListener("change", handleReducedMotionChange);
      window.removeEventListener("resize", handleWindowResize);
      if (enableRepulse) {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, [variant, interactive, particleCount, color]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${
        className ? className : "absolute inset-0"
      }`}
      style={{
        opacity: resolvedOpacity,
        mixBlendMode: preset.blendMode,
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none block h-full w-full"
      />
    </div>
  );
}

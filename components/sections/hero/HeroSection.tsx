"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { GlowLayer } from "@/components/decorations/GlowLayer";
import { ParticleBackground } from "@/components/decorations/ParticleBackground";
import { heroData } from "@/data/hero";

const PRIMARY_EASE = [0.22, 1, 0.36, 1] as const;

const PARTICLE_MASK_STYLE: CSSProperties = {
  WebkitMaskImage:
    "radial-gradient(ellipse at 72% 45%, black 0%, black 48%, transparent 84%)",
  maskImage:
    "radial-gradient(ellipse at 72% 45%, black 0%, black 48%, transparent 84%)",
};

const ROLE_FADE_TRANSITION = { duration: 0.35, ease: PRIMARY_EASE } as const;
const ROLE_REDUCED_TRANSITION = { duration: 0.15 } as const;
const INSTANT_TRANSITION = { duration: 0.001 } as const;

const WHO_INITIAL = { opacity: 0, y: 24 } as const;
const WHO_ANIMATE = { opacity: 1, y: 0 } as const;
const WHO_TRANSITION = { duration: 0.7, delay: 0.18, ease: PRIMARY_EASE } as const;

const IAM_INITIAL = { opacity: 0, y: 24 } as const;
const IAM_ANIMATE = { opacity: 1, y: 0 } as const;
const IAM_TRANSITION = { duration: 0.7, delay: 0.32, ease: PRIMARY_EASE } as const;

const DIVIDER_INITIAL = { opacity: 0, scaleX: 0 } as const;
const DIVIDER_ANIMATE = { opacity: 1, scaleX: 1 } as const;
const DIVIDER_TRANSITION = { duration: 0.65, delay: 0.48, ease: PRIMARY_EASE } as const;

const ROLE_WRAP_INITIAL = { opacity: 0, x: -14 } as const;
const ROLE_WRAP_ANIMATE = { opacity: 1, x: 0 } as const;
const ROLE_WRAP_TRANSITION = { duration: 0.6, delay: 0.56, ease: PRIMARY_EASE } as const;

const CTA_INITIAL = { opacity: 0, y: 18 } as const;
const CTA_ANIMATE = { opacity: 1, y: 0 } as const;
const CTA_TRANSITION = { duration: 0.65, delay: 0.68, ease: PRIMARY_EASE } as const;

const ROLE_EXIT_MOTION = { opacity: 0, y: -6 } as const;
const ROLE_ENTER_MOTION = { opacity: 0, y: 6 } as const;
const ROLE_ACTIVE_MOTION = { opacity: 1, y: 0 } as const;
const ROLE_FADE_ONLY = { opacity: 0 } as const;

const HERO_GLOW = (
  <GlowLayer
    variant="hero"
    intensity="medium"
    className="absolute inset-0 z-[1]"
  />
);

const HERO_PARTICLES = (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute left-[25vw] top-[10%] z-[2] h-[62%] w-[75vw] overflow-hidden md:left-[40vw] md:top-[8%] md:h-[74%] md:w-[56vw] lg:left-[43vw] lg:w-[50vw] xl:left-[43%] xl:top-[6%] xl:h-[78%] xl:w-[52%]"
    style={PARTICLE_MASK_STYLE}
  >
    <ParticleBackground
      variant="hero"
      interactive
      className="absolute inset-0"
    />
  </div>
);

interface RoleRotatorProps {
  prefersReducedMotion: boolean;
}

/**
 * Isolated at module level so 3000ms role ticks do not re-render
 * the parent HeroSection, headings, particles, or CTA button.
 */
function RoleRotator({ prefersReducedMotion }: RoleRotatorProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const rolesCount = heroData.roles.length;
    if (rolesCount <= 1) return;

    let intervalId: number | null = null;

    const startRotation = () => {
      if (intervalId !== null || document.hidden) return;
      intervalId = window.setInterval(() => {
        setRoleIndex((prev) => (prev + 1) % rolesCount);
      }, heroData.roleRotationInterval);
    };

    const stopRotation = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopRotation();
      } else {
        startRotation();
      }
    };

    startRotation();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopRotation();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const currentRole = heroData.roles[roleIndex] ?? heroData.roles[0];

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="min-w-0 max-w-full overflow-hidden text-left sm:min-w-[280px]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={currentRole}
          initial={prefersReducedMotion ? ROLE_FADE_ONLY : ROLE_ENTER_MOTION}
          animate={ROLE_ACTIVE_MOTION}
          exit={prefersReducedMotion ? ROLE_FADE_ONLY : ROLE_EXIT_MOTION}
          transition={
            prefersReducedMotion ? ROLE_REDUCED_TRANSITION : ROLE_FADE_TRANSITION
          }
          className="whitespace-nowrap text-[11px] font-normal leading-[16px] tracking-[4px] text-[#D4D4D8] sm:text-[13px] md:text-[14px] md:tracking-[6px]"
        >
          {currentRole}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative w-full min-h-[calc(100svh-74px)] overflow-hidden border border-[#1B1B1B] bg-[#000000] md:min-h-[calc(100svh-86px)] lg:min-h-[calc(100svh-92px)] xl:min-h-[calc(100svh-105px)]"
    >
      {/* Subtle Crimson Ambient Glow */}
      {HERO_GLOW}

      {/* Right-side Interactive Particle Field (Mandatory Enhancement) */}
      {HERO_PARTICLES}

      {/* Main Content Container */}
      <div className="relative z-[10] mx-auto flex min-h-[calc(100svh-76px)] w-full max-w-[var(--container-max-width)] flex-col justify-between px-8 pb-11 pt-[clamp(76px,14vh,120px)] md:min-h-[calc(100svh-88px)] md:px-[72px] md:pb-[7vh] md:pt-[clamp(96px,15vh,148px)] lg:min-h-[calc(100svh-94px)] lg:px-[clamp(88px,10vw,128px)] lg:pb-[8vh] xl:min-h-[calc(100svh-107px)] xl:pb-[82px] xl:pl-[147px] xl:pr-[86px] xl:pt-[156px]">
        {/* Left-Aligned Hero Identity */}
        <div className="max-w-[420px]">
          <h1 id="hero-title" className="flex flex-col font-extrabold uppercase">
            <motion.span
              initial={prefersReducedMotion ? false : WHO_INITIAL}
              animate={WHO_ANIMATE}
              transition={prefersReducedMotion ? INSTANT_TRANSITION : WHO_TRANSITION}
              className="text-[clamp(52px,16vw,68px)] leading-[0.84] tracking-[-2px] text-[#BD1219] [text-shadow:0_0_18px_rgba(189,18,25,0.08)] md:text-[72px] md:tracking-[-3px] lg:text-[clamp(76px,7vw,88px)] xl:text-[92px] xl:tracking-[-3.5px]"
            >
              {heroData.heading.firstLine}
            </motion.span>

            <motion.span
              initial={prefersReducedMotion ? false : IAM_INITIAL}
              animate={IAM_ANIMATE}
              transition={prefersReducedMotion ? INSTANT_TRANSITION : IAM_TRANSITION}
              className="mt-2.5 text-[clamp(52px,16vw,68px)] italic leading-[0.86] tracking-[-2px] text-[#FFFFFF] md:mt-3 md:text-[72px] md:tracking-[-3px] lg:text-[clamp(76px,7vw,88px)] xl:mt-[20px] xl:text-[92px] xl:tracking-[-3.5px]"
            >
              {heroData.heading.secondLine}
            </motion.span>
          </h1>

          {/* Glow Divider */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : DIVIDER_INITIAL}
            animate={DIVIDER_ANIMATE}
            transition={
              prefersReducedMotion ? INSTANT_TRANSITION : DIVIDER_TRANSITION
            }
            className="pointer-events-none relative mt-5 flex origin-left items-center md:mt-6 xl:mt-[24px]"
          >
            <span className="relative z-[1] h-[7px] w-[7px] shrink-0 rounded-full bg-white shadow-[0_0_4px_#FFFFFF,0_0_10px_#FF1A1A,0_0_22px_rgba(255,26,26,0.95),0_0_38px_rgba(189,18,25,0.60)]" />
            <span className="-ml-1 h-[2px] w-[150px] bg-gradient-to-r from-[#FF1A1A] via-[rgba(189,18,25,0.70)] to-transparent shadow-[0_0_12px_rgba(255,26,26,0.70)] md:w-[200px]" />
          </motion.div>

          {/* Rotating Role Label */}
          <motion.div
            initial={prefersReducedMotion ? false : ROLE_WRAP_INITIAL}
            animate={ROLE_WRAP_ANIMATE}
            transition={
              prefersReducedMotion ? INSTANT_TRANSITION : ROLE_WRAP_TRANSITION
            }
            className="mt-6 flex items-center gap-4 md:mt-7 md:gap-[22px] xl:mt-[30px]"
          >
            <span
              aria-hidden="true"
              className="h-[16px] w-[2px] shrink-0 bg-[#EF1B24]"
            />
            <RoleRotator prefersReducedMotion={prefersReducedMotion} />
          </motion.div>
        </div>

        {/* Bottom About CTA Button */}
        <motion.div
          initial={prefersReducedMotion ? false : CTA_INITIAL}
          animate={CTA_ANIMATE}
          transition={prefersReducedMotion ? INSTANT_TRANSITION : CTA_TRANSITION}
          className="relative z-[20] mt-16 self-start md:ml-auto md:mr-[4vw] md:mt-20 lg:mr-[10vw] xl:ml-[68%] xl:mr-0"
        >
          <a
            href={heroData.aboutButton.href}
            className="flex h-[44px] w-[170px] items-center justify-between gap-5 rounded-none bg-[#670000] pl-[26px] pr-[20px] text-[18px] font-normal leading-none text-white transition-[transform,background-color,box-shadow] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] hover:bg-[#7F0000] hover:shadow-[0_10px_28px_rgba(103,0,0,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF4444] active:translate-y-0 active:scale-[0.99] md:w-[189px] md:pl-[34px] md:pr-[24px]"
          >
            <span>{heroData.aboutButton.label}</span>
            <ArrowDown className="h-5 w-5 shrink-0 stroke-[1.75]" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

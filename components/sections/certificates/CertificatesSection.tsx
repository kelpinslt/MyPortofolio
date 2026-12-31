"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CertificateCard } from "@/components/cards/CertificateCard";
import { DotGrid } from "@/components/decorations/DotGrid";
import { GlowLayer } from "@/components/decorations/GlowLayer";
import { Hexagon } from "@/components/decorations/Hexagon";
import { NoiseLayer } from "@/components/decorations/NoiseLayer";
import { ParticleBackground } from "@/components/decorations/ParticleBackground";
import { certificates, certificatesSectionData } from "@/data/certificates";

const CERT_EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT_ONCE = { once: true, amount: 0.12 } as const;
const INSTANT_TRANSITION = { duration: 0.001 } as const;

const HEADER_INITIAL = { opacity: 0, y: 18 } as const;
const HEADER_IN_VIEW = { opacity: 1, y: 0 } as const;
const HEADER_TRANSITION = { duration: 0.65, ease: CERT_EASE } as const;

const QUOTE_INITIAL = { opacity: 0, y: 14 } as const;
const QUOTE_IN_VIEW = { opacity: 1, y: 0 } as const;
const QUOTE_TRANSITION = { duration: 0.55, delay: 0.15, ease: CERT_EASE } as const;

const GRID_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
} as const;

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: CERT_EASE,
    },
  },
} as const;

const CERTIFICATES_DECOR = (
  <>
    <NoiseLayer opacity={0.04} className="z-[2] mix-blend-soft-light" />
    <GlowLayer
      variant="certificates"
      intensity="medium"
      className="absolute inset-0 z-[1]"
    />
    <ParticleBackground
      variant="certificates"
      interactive={false}
      className="absolute inset-0 z-[4]"
    />
    <DotGrid
      columns={5}
      rows={6}
      dotSize={2}
      gap={17}
      color="#EF2027"
      opacity={0.38}
      className="absolute right-[22%] top-[48px] z-[5] hidden md:block md:opacity-45 lg:opacity-70"
    />
    {/* Top-Right Hexagon Cluster */}
    <Hexagon
      size={78}
      strokeColor="rgba(239, 32, 39, 0.36)"
      fillColor="transparent"
      strokeWidth={1}
      opacity={0.58}
      glow
      className="absolute right-[13%] top-[27px] z-[5] hidden sm:block sm:opacity-40 md:opacity-55 lg:opacity-65"
    />
    <Hexagon
      size={86}
      strokeColor="rgba(239, 32, 39, 0.54)"
      fillColor="transparent"
      strokeWidth={1}
      opacity={0.78}
      glow
      className="absolute right-[5%] top-[86px] z-[5] hidden sm:block sm:opacity-45 md:opacity-65 lg:opacity-80"
    />
    <Hexagon
      size={20}
      strokeColor="rgba(239, 32, 39, 0.47)"
      fillColor="transparent"
      strokeWidth={1}
      opacity={0.7}
      className="absolute right-[19%] top-[118px] z-[5] hidden lg:block"
    />
    {/* Bottom-Left Hexagon Cluster */}
    <Hexagon
      size={42}
      strokeColor="rgba(239, 32, 39, 0.35)"
      fillColor="transparent"
      strokeWidth={1}
      opacity={0.62}
      className="absolute bottom-[120px] left-4 z-[5] hidden md:block"
    />
    <Hexagon
      size={52}
      strokeColor="rgba(239, 32, 39, 0.25)"
      fillColor="transparent"
      strokeWidth={1}
      opacity={0.45}
      className="absolute bottom-[32px] left-[88px] z-[5] hidden lg:block"
    />
  </>
);

const QUOTE_ICON = (
  <span
    aria-hidden="true"
    className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border border-[#EF2027] bg-[rgba(239,32,39,0.08)] text-[#FF2A31] shadow-[0_0_9px_rgba(239,32,39,0.35)]"
  >
    <svg
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="h-2.5 w-2.5"
    >
      <path d="M6 1L7.2 4.8L11 6L7.2 7.2L6 11L4.8 7.2L1 6L4.8 4.8L6 1Z" />
    </svg>
  </span>
);

export function CertificatesSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { heading, description, quote } = certificatesSectionData;

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-title"
      className="relative w-full scroll-mt-[84px] overflow-x-hidden bg-[#020202] py-4 md:py-6 xl:py-[14px]"
    >
      <div className="mx-auto w-full max-w-[var(--container-max-width)] px-2 md:px-3 xl:px-[14px]">
        <div className="relative overflow-hidden rounded-[20px] border border-[rgba(239,32,39,0.78)] bg-[linear-gradient(135deg,rgba(4,4,4,0.96)_0%,rgba(5,3,3,0.94)_50%,rgba(3,2,2,0.98)_100%)] px-4 pb-9 pt-9 shadow-[0_0_26px_rgba(239,32,39,0.055),inset_0_0_14px_rgba(239,32,39,0.025)] backdrop-blur-[1px] md:rounded-[24px] md:px-7 md:pb-10 md:pt-11 lg:rounded-[28px] lg:px-12 xl:rounded-[31px] xl:px-[68px] xl:pb-[43px] xl:pt-[54px]">
          {CERTIFICATES_DECOR}

          {/* Section Header */}
          <motion.div
            initial={prefersReducedMotion ? false : HEADER_INITIAL}
            whileInView={HEADER_IN_VIEW}
            viewport={VIEWPORT_ONCE}
            transition={prefersReducedMotion ? INSTANT_TRANSITION : HEADER_TRANSITION}
            className="relative z-[20] max-w-[565px]"
          >
            {/* Header Top Ornament */}
            <div
              aria-hidden="true"
              className="pointer-events-none flex items-center"
            >
              <span className="h-[14px] w-[14px] shrink-0 rounded-full border-2 border-[#EF2027] bg-[#050303] shadow-[0_0_9px_rgba(239,32,39,0.40)] md:h-[16px] md:w-[16px]" />
              <span className="h-[1px] w-[124px] bg-[linear-gradient(90deg,rgba(239,32,39,0.95)_0%,rgba(239,32,39,0.70)_100%)] opacity-[0.91] shadow-[0_0_6px_rgba(239,32,39,0.25)] md:w-[145px]" />
              <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#FF2A31] shadow-[0_0_10px_1px_rgba(255,42,49,0.55)] md:h-[7px] md:w-[7px]" />
            </div>

            {/* Main Heading */}
            <h2
              id="certificates-title"
              className="mt-5 flex flex-wrap items-baseline gap-x-2 text-[clamp(36px,11vw,46px)] font-extrabold leading-[1.05] tracking-[-1.6px] md:mt-6 md:gap-x-3 md:text-[50px] md:leading-[56px] md:tracking-[-2px] xl:text-[58px] xl:leading-[64px] xl:tracking-[-2.4px]"
            >
              <span className="text-[#F5F5F5] [text-shadow:0_3px_9px_rgba(255,255,255,0.18)]">
                {heading.firstLine}
              </span>
              <span className="bg-[linear-gradient(90deg,#FF2A31_0%,#E51C24_70%,#BD1118_100%)] bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(239,32,39,0.25)]">
                {heading.highlightedText}
              </span>
            </h2>

            {/* Description */}
            <div className="mt-3 max-w-[480px] text-pretty text-[14px] font-normal leading-[22px] text-[#B3B3B3] opacity-[0.91] md:mt-3.5 md:leading-[23px] xl:text-[15px] xl:leading-[25px]">
              {description.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </motion.div>

          {/* 4 -> 3 -> 2 -> 1 Responsive Certificates Grid */}
          <motion.ul
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={prefersReducedMotion ? undefined : GRID_VARIANTS}
            className="relative z-[30] mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-[18px] xl:grid-cols-4 xl:gap-x-[18px] xl:gap-y-[16px]"
          >
            {certificates.map((certificate) => (
              <motion.li
                key={certificate.id}
                variants={prefersReducedMotion ? undefined : CARD_VARIANTS}
                className="min-w-0"
              >
                <CertificateCard certificate={certificate} />
              </motion.li>
            ))}
          </motion.ul>

          {/* Bottom Quote Box (max-width: 620px) */}
          <motion.div
            initial={prefersReducedMotion ? false : QUOTE_INITIAL}
            whileInView={QUOTE_IN_VIEW}
            viewport={VIEWPORT_ONCE}
            transition={prefersReducedMotion ? INSTANT_TRANSITION : QUOTE_TRANSITION}
            className="relative z-[31] mx-auto mt-[26px] w-full max-w-[620px] md:mt-[36px]"
          >
            <blockquote className="flex items-center justify-start gap-3 rounded-[14px] border border-[rgba(239,32,39,0.38)] bg-[linear-gradient(90deg,rgba(21,9,10,0.58)_0%,rgba(12,8,8,0.74)_50%,rgba(21,9,10,0.58)_100%)] px-4 py-[13px] shadow-[0_8px_22px_-8px_rgba(0,0,0,0.72),0_0_13px_rgba(239,32,39,0.06)] backdrop-blur-[4px] md:justify-center md:px-6 md:py-[14px]">
              {QUOTE_ICON}
              <p className="min-w-0 text-left text-[13px] font-normal leading-[19px] text-[#AFAFAF] opacity-[0.88] md:text-center md:text-[14px] md:leading-[20px]">
                {quote}
              </p>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

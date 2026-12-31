"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { DotGrid } from "@/components/decorations/DotGrid";
import { GlowLayer } from "@/components/decorations/GlowLayer";
import { Hexagon } from "@/components/decorations/Hexagon";
import { NoiseLayer } from "@/components/decorations/NoiseLayer";
import { ParticleBackground } from "@/components/decorations/ParticleBackground";
import { projects, projectsSectionData } from "@/data/projects";

const PROJECTS_EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT_ONCE = { once: true, amount: 0.12 } as const;
const INSTANT_TRANSITION = { duration: 0.001 } as const;

const HEADER_INITIAL = { opacity: 0, y: 18 } as const;
const HEADER_IN_VIEW = { opacity: 1, y: 0 } as const;
const HEADER_TRANSITION = { duration: 0.65, ease: PROJECTS_EASE } as const;

const GRID_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
} as const;

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
      ease: PROJECTS_EASE,
    },
  },
} as const;

const PROJECTS_DECOR = (
  <>
    <NoiseLayer opacity={0.04} className="z-[2] mix-blend-soft-light" />
    <GlowLayer
      variant="projects"
      intensity="medium"
      className="absolute inset-0 z-[1]"
    />
    <ParticleBackground
      variant="projects"
      interactive={false}
      className="absolute inset-0 z-[3]"
    />
    <DotGrid
      columns={5}
      rows={6}
      dotSize={2}
      gap={18}
      color="#EF2B2B"
      opacity={0.38}
      className="absolute right-[24%] top-[62px] z-[4] hidden lg:block"
    />
    <DotGrid
      columns={4}
      rows={4}
      dotSize={2}
      gap={18}
      color="#EF2B2B"
      opacity={0.35}
      className="absolute bottom-[56px] right-7 z-[4] hidden lg:block"
    />
    {/* Top-Right Hexagon Cluster */}
    <Hexagon
      size={78}
      strokeColor="rgba(185, 28, 28, 0.32)"
      fillColor="transparent"
      strokeWidth={1}
      opacity={0.66}
      glow
      className="absolute right-[13%] top-[42px] z-[4] hidden md:block"
    />
    <Hexagon
      size={84}
      strokeColor="rgba(239, 43, 43, 0.42)"
      fillColor="transparent"
      strokeWidth={1}
      opacity={0.82}
      glow
      className="absolute right-[6%] top-[106px] z-[4] hidden md:block"
    />
    <Hexagon
      size={20}
      strokeColor="rgba(185, 28, 28, 0.45)"
      fillColor="transparent"
      strokeWidth={1}
      opacity={0.75}
      className="absolute right-[19%] top-[142px] z-[4] hidden lg:block"
    />
    {/* Bottom-Left Hexagon Cluster */}
    <Hexagon
      size={42}
      strokeColor="rgba(185, 28, 28, 0.34)"
      fillColor="transparent"
      strokeWidth={1}
      opacity={0.68}
      className="absolute bottom-[110px] left-6 z-[4] hidden md:block"
    />
    <Hexagon
      size={46}
      strokeColor="rgba(185, 28, 28, 0.23)"
      fillColor="transparent"
      strokeWidth={1}
      opacity={0.54}
      className="absolute bottom-[18px] left-[96px] z-[4] hidden lg:block"
    />
  </>
);

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { sectionLabel, heading, description, actions } = projectsSectionData;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative w-full scroll-mt-[84px] overflow-x-hidden bg-[linear-gradient(180deg,#030303_0%,#070505_52%,#050303_100%)] py-4 md:py-6 xl:py-[13px]"
    >
      <div className="mx-auto w-full max-w-[var(--container-max-width)] px-2.5 md:px-4 xl:px-[18px]">
        <div className="relative overflow-hidden rounded-[22px] border border-[rgba(185,28,28,0.70)] bg-[rgba(3,3,3,0.38)] px-4 pb-9 pt-8 shadow-[0_0_30px_rgba(239,43,43,0.045)] backdrop-blur-[2px] md:rounded-[30px] md:px-9 md:pb-11 md:pt-10 xl:px-[64px] xl:pb-[46px] xl:pt-[43px]">
          {PROJECTS_DECOR}

          {/* Section Header */}
          <motion.div
            initial={prefersReducedMotion ? false : HEADER_INITIAL}
            whileInView={HEADER_IN_VIEW}
            viewport={VIEWPORT_ONCE}
            transition={prefersReducedMotion ? INSTANT_TRANSITION : HEADER_TRANSITION}
            className="relative z-[20] max-w-[520px]"
          >
            {/* Eyebrow Row */}
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-[17px] w-[17px] shrink-0 rounded-full border-2 border-[#EF2B2B] bg-[#050505] shadow-[0_0_8px_rgba(239,43,43,0.24)] md:h-[19px] md:w-[19px]"
              />
              <span
                aria-hidden="true"
                className="h-[1px] w-[15px] shrink-0 bg-[#EF2B2B] opacity-[0.88]"
              />
              <p className="text-[13px] font-semibold uppercase leading-5 tracking-[1.2px] text-[#FF2D2D] [text-shadow:0_0_6px_rgba(239,43,43,0.12)] md:text-[15px]">
                {sectionLabel}
              </p>
              <span
                aria-hidden="true"
                className="h-[1px] w-[52px] shrink-0 bg-[linear-gradient(90deg,#EF2B2B_0%,rgba(239,43,43,0.36)_100%)] opacity-[0.92] sm:w-[92px]"
              />
              <span
                aria-hidden="true"
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#EF2B2B] shadow-[0_0_9px_1px_rgba(239,43,43,0.50)]"
              />
            </div>

            {/* Main Heading */}
            <h2
              id="projects-title"
              className="mt-3 flex flex-wrap items-baseline gap-x-3 text-[clamp(36px,10vw,48px)] font-extrabold leading-[1.05] tracking-[-1.6px] md:text-[52px] md:tracking-[-2px] xl:text-[56px] xl:leading-[59px] xl:tracking-[-2.15px]"
            >
              <span className="text-[#F5F5F5] [text-shadow:0_3px_9px_rgba(255,255,255,0.16)]">
                {heading.firstLine}
              </span>
              <span className="bg-[linear-gradient(90deg,#EF2B2B_0%,#B91C1C_100%)] bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(239,43,43,0.20)]">
                {heading.highlightedText}
              </span>
            </h2>

            {/* Description */}
            <p className="mt-3 max-w-[430px] text-pretty text-[14px] font-normal leading-[23px] text-[#A3A3A3] opacity-[0.92] md:mt-[13px] md:text-[15px] md:leading-[25px]">
              {description}
            </p>
          </motion.div>

          {/* 4 -> 3 -> 2 -> 1 Responsive Projects Grid */}
          <motion.ul
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={prefersReducedMotion ? undefined : GRID_VARIANTS}
            className="relative z-[30] mt-6 grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {projects.map((project) => (
              <motion.li
                key={project.id}
                variants={prefersReducedMotion ? undefined : CARD_VARIANTS}
                className="min-w-0"
              >
                <ProjectCard
                  project={project}
                  caseStudyLabel={actions.caseStudyLabel}
                  websiteLabel={actions.websiteLabel}
                />
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

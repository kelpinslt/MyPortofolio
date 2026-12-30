"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Gauge,
  MonitorSmartphone,
  PenTool,
  Server,
  Sparkles,
  SquareCode,
  Users,
} from "lucide-react";
import { DotGrid } from "@/components/decorations/DotGrid";
import { GlowLayer } from "@/components/decorations/GlowLayer";
import { Hexagon } from "@/components/decorations/Hexagon";
import { NoiseLayer } from "@/components/decorations/NoiseLayer";
import { ParticleBackground } from "@/components/decorations/ParticleBackground";
import {
  skills,
  skillsSectionData,
  type SkillCategory,
  type SkillCategoryId,
  type SkillItem,
} from "@/data/skills";

const SKILLS_EASE = [0.22, 0.61, 0.36, 1] as const;
const VIEWPORT_ONCE = { once: true, amount: 0.15 } as const;
const INSTANT_TRANSITION = { duration: 0.001 } as const;

const HEADER_INITIAL = { opacity: 0, y: 18 } as const;
const HEADER_IN_VIEW = { opacity: 1, y: 0 } as const;
const HEADER_TRANSITION = { duration: 0.65, ease: SKILLS_EASE } as const;

const CARD_INITIAL = { opacity: 0, y: 20 } as const;
const CARD_IN_VIEW = { opacity: 1, y: 0 } as const;

const CARD_TRANSITIONS: Record<SkillCategoryId, { duration: number; delay: number; ease: typeof SKILLS_EASE }> = {
  frontend: { duration: 0.6, delay: 0.06, ease: SKILLS_EASE },
  backend: { duration: 0.6, delay: 0.14, ease: SKILLS_EASE },
  tools: { duration: 0.6, delay: 0.2, ease: SKILLS_EASE },
  other: { duration: 0.6, delay: 0.28, ease: SKILLS_EASE },
};

const CATEGORY_TILE_GRID_CLASS: Record<SkillCategoryId, string> = {
  frontend: "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 xl:gap-3.5",
  backend: "grid grid-cols-2 gap-3 sm:grid-cols-3 xl:gap-3.5",
  tools: "grid grid-cols-2 gap-3 sm:grid-cols-4 xl:gap-3",
  other: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:gap-3",
};

const CATEGORY_ICONS: Record<string, ReactNode> = {
  code: <Code2 className="h-5 w-5 shrink-0 stroke-[1.8]" aria-hidden="true" />,
  server: <Server className="h-5 w-5 shrink-0 stroke-[1.8]" aria-hidden="true" />,
  "pen-tool": <PenTool className="h-5 w-5 shrink-0 stroke-[1.8]" aria-hidden="true" />,
  sparkles: <Sparkles className="h-5 w-5 shrink-0 stroke-[1.8]" aria-hidden="true" />,
};

const OTHER_SKILL_ICONS: Record<string, ReactNode> = {
  "responsive-design": (
    <MonitorSmartphone className="h-10 w-10 stroke-[1.5] xl:h-11 xl:w-11" aria-hidden="true" />
  ),
  "performance-optimization": (
    <Gauge className="h-10 w-10 stroke-[1.5] xl:h-11 xl:w-11" aria-hidden="true" />
  ),
  "clean-code": (
    <SquareCode className="h-10 w-10 stroke-[1.5] xl:h-11 xl:w-11" aria-hidden="true" />
  ),
  "problem-solving": (
    <Users className="h-10 w-10 stroke-[1.5] xl:h-11 xl:w-11" aria-hidden="true" />
  ),
};

const SKILLS_BY_CATEGORY: Record<SkillCategoryId, SkillItem[]> = {
  frontend: skills.filter((item) => item.category === "frontend"),
  backend: skills.filter((item) => item.category === "backend"),
  tools: skills.filter((item) => item.category === "tools"),
  other: skills.filter((item) => item.category === "other"),
};

const CATEGORIES_BY_ID: Record<SkillCategoryId, SkillCategory> = {
  frontend: skillsSectionData.categories[0],
  backend: skillsSectionData.categories[1],
  tools: skillsSectionData.categories[2],
  other: skillsSectionData.categories[3],
};

const SKILLS_DECOR = (
  <>
    <NoiseLayer opacity={0.05} className="z-[1] mix-blend-soft-light" />
    <GlowLayer
      variant="skills"
      intensity="medium"
      className="absolute inset-0 z-[2]"
    />
    <ParticleBackground
      variant="ambient"
      interactive={false}
      opacity={0.25}
      className="absolute inset-0 z-[2]"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.45)_100%)] opacity-[0.45]"
    />
    <DotGrid
      columns={10}
      rows={6}
      dotSize={3}
      gap={14}
      color="rgba(255, 45, 45, 0.60)"
      opacity={0.2}
      className="absolute left-6 top-8 z-[2] hidden md:block"
    />
    <DotGrid
      columns={9}
      rows={6}
      dotSize={3}
      gap={14}
      color="rgba(255, 45, 45, 0.55)"
      opacity={0.18}
      className="absolute bottom-8 right-6 z-[2] hidden md:block"
    />
    <Hexagon
      size={126}
      strokeColor="rgba(255, 0, 0, 0.35)"
      fillColor="rgba(255, 20, 20, 0.015)"
      strokeWidth={1.5}
      opacity={0.75}
      className="absolute -left-6 top-14 z-[2] hidden lg:block"
    />
    <Hexagon
      size={78}
      strokeColor="rgba(255, 0, 0, 0.35)"
      fillColor="transparent"
      strokeWidth={1.5}
      opacity={0.65}
      className="absolute left-[10%] top-32 z-[2] hidden lg:block"
    />
    <Hexagon
      size={118}
      strokeColor="rgba(255, 0, 0, 0.35)"
      fillColor="rgba(255, 20, 20, 0.015)"
      strokeWidth={1.5}
      opacity={0.75}
      className="absolute -right-5 top-12 z-[2] hidden lg:block"
    />
    <Hexagon
      size={68}
      strokeColor="rgba(255, 0, 0, 0.35)"
      fillColor="transparent"
      strokeWidth={1.5}
      opacity={0.6}
      className="absolute bottom-14 right-[8%] z-[2] hidden lg:block"
    />
    {/* Bottom circuit accent & center glow */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] flex justify-center"
    >
      <div className="h-[1px] w-[72%] bg-[linear-gradient(90deg,transparent_0%,rgba(255,45,45,0.30)_25%,rgba(255,58,58,0.85)_50%,rgba(255,45,45,0.30)_75%,transparent_100%)] shadow-[0_0_22px_rgba(255,58,58,0.65)]" />
    </div>
  </>
);

interface CategoryCardProps {
  category: SkillCategory;
  items: SkillItem[];
  prefersReducedMotion: boolean;
}

function CategoryCard({
  category,
  items,
  prefersReducedMotion,
}: CategoryCardProps) {
  const isOther = category.id === "other";
  const categoryIcon = CATEGORY_ICONS[category.iconKey] ?? null;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : CARD_INITIAL}
      whileInView={CARD_IN_VIEW}
      viewport={VIEWPORT_ONCE}
      transition={
        prefersReducedMotion
          ? INSTANT_TRANSITION
          : CARD_TRANSITIONS[category.id]
      }
      className="relative flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-[rgba(255,50,50,0.34)] bg-[linear-gradient(180deg,rgba(13,10,10,0.97)_0%,rgba(6,6,6,0.99)_100%)] shadow-[0_18px_42px_rgba(0,0,0,0.40),0_0_34px_rgba(255,0,0,0.05)] md:rounded-[24px]"
    >
      {/* Card Header */}
      <div className="relative flex h-[60px] items-center gap-3 border-b border-white/[0.04] px-5 md:h-[70px] md:px-7 xl:h-[76px] xl:px-[32px]">
        <span className="text-[#FF3434]">{categoryIcon}</span>
        <h3 className="text-[16px] font-semibold uppercase tracking-[0.06em] text-[#FF3434] md:text-[18px] xl:text-[21px]">
          {category.title}
        </h3>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-5 h-[2px] w-[88px] bg-[#FF2D2D] shadow-[0_0_12px_rgba(255,45,45,0.45)] md:left-7 md:w-[108px] xl:left-[32px] xl:w-[121px]"
        />
      </div>

      {/* Skill Tiles */}
      <ul
        className={`${CATEGORY_TILE_GRID_CLASS[category.id]} flex-1 p-4 md:p-5 xl:p-6`}
      >
        {items.map((skill) => {
          if (isOther) {
            const symbolIcon =
              skill.icon.type === "symbol"
                ? OTHER_SKILL_ICONS[skill.icon.key] ?? null
                : null;

            return (
              <li
                key={skill.id}
                className="group relative flex min-h-[158px] min-w-0 flex-col items-center justify-center rounded-[14px] border border-white/[0.055] bg-white/[0.018] px-3 py-5 text-center shadow-[inset_0_0_20px_rgba(255,255,255,0.012)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-1.5 hover:border-[rgba(255,50,50,0.48)] hover:shadow-[0_0_30px_rgba(255,0,0,0.15)] motion-reduce:hover:translate-y-0"
              >
                <div className="text-[#FF3434]">{symbolIcon}</div>
                <p className="mt-3 text-[14px] font-medium leading-[1.25] text-[#F2F2F2] xl:text-[15px]">
                  {skill.name}
                </p>
                {skill.description ? (
                  <p className="mt-2 text-[11.5px] font-light leading-[17px] text-[#8F8F8F] xl:text-[12px] xl:leading-[18px]">
                    {skill.description}
                  </p>
                ) : null}
              </li>
            );
          }

          return (
            <li
              key={skill.id}
              className="group relative flex min-h-[144px] min-w-0 flex-col items-center justify-between rounded-[14px] border border-white/[0.055] bg-white/[0.018] px-2.5 pb-4 pt-6 text-center shadow-[inset_0_0_20px_rgba(255,255,255,0.012)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-1.5 hover:border-[rgba(255,50,50,0.48)] hover:shadow-[0_0_30px_rgba(255,0,0,0.15)] motion-reduce:hover:translate-y-0 md:min-h-[164px] xl:min-h-[178px]"
            >
              <div className="relative flex h-[54px] w-[54px] items-center justify-center md:h-[60px] md:w-[60px] xl:h-[66px] xl:w-[66px]">
                {skill.icon.type === "image" ? (
                  <Image
                    src={skill.icon.src}
                    alt={skill.icon.alt}
                    fill
                    sizes="(max-width: 767px) 54px, (max-width: 1279px) 60px, 66px"
                    className="object-contain"
                  />
                ) : null}
              </div>

              <p className="mt-3 text-[13px] font-normal leading-[1.2] text-[#D8D8D8] md:text-[14px] xl:text-[15px]">
                {skill.name}
              </p>

              <span
                aria-hidden="true"
                className="mt-3 h-[7px] w-[7px] rounded-full bg-[#FF2D2D] shadow-[0_0_12px_rgba(255,45,45,0.85)] md:h-[8px] md:w-[8px]"
              />
            </li>
          );
        })}
      </ul>
    </motion.article>
  );
}

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { sectionLabel, heading, description } = skillsSectionData;

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative w-full scroll-mt-[84px] overflow-x-hidden bg-[linear-gradient(180deg,#030303_0%,#050303_100%)] py-5 md:py-7 xl:py-8"
    >
      <div className="mx-auto w-full max-w-[var(--container-max-width)] px-2 md:px-4 lg:px-5 xl:px-3">
        <div className="relative overflow-hidden rounded-[24px] border border-[rgba(255,40,40,0.55)] bg-[linear-gradient(135deg,rgba(8,8,8,0.98)_0%,rgba(5,5,5,0.99)_55%,rgba(3,3,3,1)_100%)] px-4 pb-11 pt-12 shadow-[0_28px_90px_rgba(0,0,0,0.55),0_0_150px_rgba(255,0,0,0.06)] md:rounded-[34px] md:px-[26px] md:pb-14 md:pt-[60px] lg:px-[34px] lg:pb-[64px] lg:pt-[64px] xl:rounded-[38px] xl:px-[40px] xl:pb-[56px] xl:pt-[48px]">
          {SKILLS_DECOR}

          {/* Centered Header */}
          <motion.div
            initial={prefersReducedMotion ? false : HEADER_INITIAL}
            whileInView={HEADER_IN_VIEW}
            viewport={VIEWPORT_ONCE}
            transition={prefersReducedMotion ? INSTANT_TRANSITION : HEADER_TRANSITION}
            className="relative z-[20] mx-auto flex max-w-[760px] flex-col items-center text-center"
          >
            {/* Eyebrow Label with Flanking Glow Lines */}
            <div className="flex w-full max-w-[520px] items-center justify-center gap-3 sm:gap-5">
              <span
                aria-hidden="true"
                className="flex flex-1 items-center justify-end"
              >
                <span className="h-[1px] w-full max-w-[153px] bg-[linear-gradient(90deg,transparent_0%,rgba(255,0,0,0.50)_100%)]" />
                <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#FF2D2D] shadow-[0_0_12px_rgba(255,45,45,0.85)]" />
              </span>

              <p className="shrink-0 text-[14px] font-semibold uppercase leading-none tracking-[2.4px] text-[#FF3434] md:text-[17px] xl:text-[20px] xl:tracking-[3px]">
                {sectionLabel}
              </p>

              <span
                aria-hidden="true"
                className="flex flex-1 items-center justify-start"
              >
                <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#FF2D2D] shadow-[0_0_12px_rgba(255,45,45,0.85)]" />
                <span className="h-[1px] w-full max-w-[153px] bg-[linear-gradient(90deg,rgba(255,0,0,0.50)_0%,transparent_100%)]" />
              </span>
            </div>

            {/* Section Title */}
            <h2
              id="skills-title"
              className="mt-4 flex flex-col items-center justify-center gap-0.5 text-[clamp(34px,10.5vw,48px)] font-extrabold leading-[1.04] tracking-[-1.5px] sm:flex-row sm:flex-wrap sm:gap-x-3 md:text-[clamp(44px,6vw,58px)] lg:text-[clamp(48px,5.2vw,62px)] xl:mt-5 xl:text-[64px] xl:leading-none"
            >
              <span className="text-[#FFFFFF] [text-shadow:0_0_16px_rgba(255,255,255,0.10)]">
                {heading.firstLine}
              </span>
              <span className="text-[#FF3131] [text-shadow:0_0_30px_rgba(255,0,0,0.12)]">
                {heading.highlightedText}
              </span>
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-[520px] text-pretty text-[14px] font-light leading-[22px] text-[#A0A0A0] md:text-[16px] md:leading-[24px] xl:mt-5 xl:text-[17px] xl:leading-[23px]">
              {description}
            </p>
          </motion.div>

          {/* Staggered Asymmetric 2x2 Category Grid */}
          <div className="relative z-[10] mt-9 flex flex-col gap-4 md:mt-11 md:gap-5 xl:mt-[46px] xl:gap-[20px]">
            {/* Row 1: Frontend (1.35fr) + Backend (1fr) */}
            <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] xl:gap-[23px]">
              <CategoryCard
                category={CATEGORIES_BY_ID.frontend}
                items={SKILLS_BY_CATEGORY.frontend}
                prefersReducedMotion={prefersReducedMotion}
              />
              <CategoryCard
                category={CATEGORIES_BY_ID.backend}
                items={SKILLS_BY_CATEGORY.backend}
                prefersReducedMotion={prefersReducedMotion}
              />
            </div>

            {/* Row 2: Tools & Design (1fr) + Other Skills (1.35fr) */}
            <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] xl:gap-[23px]">
              <CategoryCard
                category={CATEGORIES_BY_ID.tools}
                items={SKILLS_BY_CATEGORY.tools}
                prefersReducedMotion={prefersReducedMotion}
              />
              <CategoryCard
                category={CATEGORIES_BY_ID.other}
                items={SKILLS_BY_CATEGORY.other}
                prefersReducedMotion={prefersReducedMotion}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

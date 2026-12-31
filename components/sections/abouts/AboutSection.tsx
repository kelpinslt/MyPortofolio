"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, User } from "lucide-react";
import { DotGrid } from "@/components/decorations/DotGrid";
import { GlowLayer } from "@/components/decorations/GlowLayer";
import { Hexagon } from "@/components/decorations/Hexagon";
import { NoiseLayer } from "@/components/decorations/NoiseLayer";
import { aboutData } from "@/data/about";

const ABOUT_EASE = [0.22, 0.61, 0.36, 1] as const;
const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;
const INSTANT_TRANSITION = { duration: 0.001 } as const;

const CONTENT_INITIAL = { opacity: 0, y: 20 } as const;
const CONTENT_IN_VIEW = { opacity: 1, y: 0 } as const;
const CONTENT_TRANSITION = { duration: 0.65, ease: ABOUT_EASE } as const;

const PHOTO_INITIAL = { opacity: 0, x: 20, scale: 0.98 } as const;
const PHOTO_IN_VIEW = { opacity: 1, x: 0, scale: 1 } as const;
const PHOTO_TRANSITION = { duration: 0.75, delay: 0.14, ease: ABOUT_EASE } as const;

const CTA_INITIAL = { opacity: 0, y: 16 } as const;
const CTA_IN_VIEW = { opacity: 1, y: 0 } as const;
const CTA_TRANSITION = { duration: 0.55, delay: 0.2, ease: ABOUT_EASE } as const;

type SocialId = (typeof aboutData.socialLinks)[number]["id"];

const SOCIAL_ICONS: Record<SocialId, ReactNode> = {
  instagram: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="h-6 w-6 xl:h-[26px] xl:w-[26px]"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  ),
  github: (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="h-6 w-6 xl:h-[26px] xl:w-[26px]"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.9a9.3 9.3 0 0 1 2.5.34c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  ),
  linkedin: (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="h-6 w-6 xl:h-[26px] xl:w-[26px]"
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 12.69C20.44 9.57 18.77 8.12 16.54 8.12C14.74 8.12 13.93 9.11 13.48 9.81V8.5H10.12C10.17 9.45 10.12 19.5 10.12 19.5H13.48V13.36C13.48 13.02 13.5 12.69 13.6 12.45C13.87 11.78 14.48 11.09 15.51 11.09C16.86 11.09 17.4 12.12 17.4 13.63V19.5H20.75V13.21C20.75 13.03 20.44 12.86 20.44 12.69Z" />
    </svg>
  ),
};

const ABOUT_BACKGROUND_DECOR = (
  <>
    <NoiseLayer opacity={0.04} className="z-[1] mix-blend-soft-light" />
    <GlowLayer
      variant="about"
      intensity="medium"
      className="absolute inset-0 z-[2]"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.48)_100%)] opacity-[0.42]"
    />
    <DotGrid
      columns={3}
      rows={8}
      dotSize={5}
      gap={20}
      color="#EF3438"
      opacity={0.45}
      className="absolute left-3 top-24 z-[3] hidden sm:block lg:left-[26px] lg:top-[140px] lg:opacity-75"
    />
    <DotGrid
      columns={6}
      rows={14}
      dotSize={3}
      gap={18}
      color="rgba(239, 52, 56, 0.28)"
      opacity={0.22}
      className="absolute left-[50%] top-[68px] z-[3] hidden lg:block"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-[28%] top-[44%] z-[4] hidden h-[138px] w-[138px] -translate-y-1/2 rounded-full border border-[rgba(255,70,70,0.18)] lg:block"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-6 top-[44%] z-[4] hidden h-[33px] w-[33px] rounded-full border border-white/10 md:block"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 z-[8] h-[3px] w-[38%] bg-[#F03337] shadow-[0_0_20px_rgba(240,51,55,0.48)]"
    />
  </>
);

const PHOTO_DECOR = (
  <>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-8 z-[1] rounded-full bg-[radial-gradient(circle,rgba(255,0,0,0.18)_0%,transparent_68%)] blur-2xl"
    />
    <DotGrid
      columns={4}
      rows={4}
      dotSize={3}
      gap={14}
      color="rgba(255, 163, 58, 0.55)"
      opacity={0.45}
      className="absolute -left-5 top-[48%] z-[3] hidden sm:block"
    />
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 36 38"
      fill="none"
      className="pointer-events-none absolute -top-4 right-3 z-[12] h-[28px] w-[26px] sm:right-5 sm:h-[33px] sm:w-[31px]"
    >
      <polygon
        points="4,4 32,16 12,34"
        stroke="rgba(255, 45, 45, 0.52)"
        strokeWidth="2"
        fill="transparent"
      />
    </svg>
    <Hexagon
      size={112}
      strokeColor="rgba(255, 45, 45, 0.60)"
      fillColor="rgba(255, 20, 20, 0.025)"
      strokeWidth={2}
      rotation={-12}
      opacity={0.9}
      className="absolute -bottom-6 -right-5 z-[11] hidden sm:block lg:-right-8 lg:scale-110"
    />
  </>
);

const PORTRAIT_PLACEHOLDER = (
  <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_38%,rgba(229,49,53,0.18)_0%,rgba(50,16,18,0.45)_42%,rgba(18,18,18,0.96)_80%)] p-8 text-center">
    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[rgba(255,45,45,0.45)] bg-[rgba(229,49,53,0.12)] text-[#E53135] shadow-[0_0_32px_rgba(255,40,40,0.22)]">
      <User className="h-11 w-11 stroke-[1.5]" aria-hidden="true" />
    </div>
    <p className="mt-5 text-[15px] font-medium tracking-[0.2em] text-[#F5F5F5]/90 uppercase">
      {aboutData.heading.highlightedName}
    </p>
  </div>
);

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const { sectionLabel, heading, subtitle, description, contact, profileImage, socialLinks } =
    aboutData;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative w-full scroll-mt-[84px] overflow-x-hidden bg-[linear-gradient(135deg,#1A1B1C_0%,#111213_100%)] py-7 md:py-11 xl:py-[54px]"
    >
      <div className="mx-auto w-full max-w-[var(--container-max-width)] px-[10px] md:px-5 lg:px-7 xl:px-[68px]">
        <div className="relative overflow-hidden rounded-[24px] border border-white/12 bg-[linear-gradient(135deg,rgba(38,38,38,0.96)_0%,rgba(28,28,28,0.96)_52%,rgba(22,22,22,0.98)_100%)] shadow-[0_28px_80px_rgba(0,0,0,0.42),0_0_150px_rgba(255,0,0,0.06)] md:rounded-[34px]">
          {ABOUT_BACKGROUND_DECOR}

          <div className="relative z-[20] grid grid-cols-1 gap-11 px-6 py-[52px] md:gap-14 md:px-12 md:py-[68px] lg:min-h-[553px] lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10 lg:px-[68px] lg:py-[56px] xl:gap-12 xl:pl-[125px] xl:pr-[102px] xl:py-[52px]">
            {/* Left Text Column */}
            <motion.div
              initial={prefersReducedMotion ? false : CONTENT_INITIAL}
              whileInView={CONTENT_IN_VIEW}
              viewport={VIEWPORT_ONCE}
              transition={prefersReducedMotion ? INSTANT_TRANSITION : CONTENT_TRANSITION}
              className="min-w-0"
            >
              <p className="text-[15px] font-normal uppercase leading-none tracking-[2px] text-[#E53135] md:text-[18px] xl:text-[21px] xl:tracking-[2.3px]">
                {sectionLabel}
              </p>

              <h2
                id="about-title"
                className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[clamp(38px,11.5vw,56px)] leading-[0.98] tracking-[-1.5px] md:mt-5 lg:text-[clamp(46px,4.5vw,58px)] xl:gap-x-[14px] xl:text-[59px] xl:leading-[0.95] xl:tracking-[-2px]"
              >
                <span className="font-bold text-[#F5F5F5] [text-shadow:0_2px_12px_rgba(255,255,255,0.14)]">
                  {heading.firstLine}
                </span>
                <span className="bg-[linear-gradient(90deg,#F13B3F_0%,#DE2A2F_65%,#C31E23_100%)] bg-clip-text font-extrabold text-transparent drop-shadow-[0_0_28px_rgba(255,0,0,0.20)]">
                  {heading.highlightedName}
                </span>
              </h2>

              <p className="mt-4 text-[clamp(22px,6vw,29px)] font-normal leading-[1.15] text-[#C4C4C4] md:mt-5 lg:text-[clamp(24px,2.4vw,30px)] xl:mt-[24px] xl:text-[31px] xl:leading-[1.1]">
                {subtitle}
              </p>

              <div className="mt-6 max-w-[544px] space-y-3 text-[15px] font-light leading-[27px] text-[#C0C0C0] md:mt-7 md:text-[17px] md:leading-[31px] xl:mt-[30px] xl:space-y-[14px] xl:text-[19px] xl:leading-[36px]">
                {description.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              {/* CTA Group (No Download CV per final reference) */}
              <motion.div
                initial={prefersReducedMotion ? false : CTA_INITIAL}
                whileInView={CTA_IN_VIEW}
                viewport={VIEWPORT_ONCE}
                transition={prefersReducedMotion ? INSTANT_TRANSITION : CTA_TRANSITION}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 md:mt-9 xl:mt-[36px] xl:gap-[21px]"
              >
                {contact.href ? (
                  <a
                    href={contact.href}
                    className="inline-flex h-[58px] w-full items-center justify-center gap-3.5 rounded-[12px] bg-[linear-gradient(135deg,#D83539_0%,#A91D21_100%)] px-6 text-[18px] font-normal text-white shadow-[0_18px_38px_rgba(179,25,30,0.28),0_0_28px_rgba(255,0,0,0.12)] transition-[transform,background-color,box-shadow] duration-[220ms] hover:-translate-y-0.5 hover:shadow-[0_20px_42px_rgba(179,25,30,0.34)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3A3A] active:translate-y-0 active:scale-[0.99] sm:w-[182px] xl:h-[67px] xl:text-[20px]"
                  >
                    <Mail
                      className="h-6 w-6 shrink-0 stroke-[1.8] xl:h-[27px] xl:w-[27px]"
                      aria-hidden="true"
                    />
                    <span>{contact.buttonLabel}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="Email belum dikonfigurasi"
                    className="inline-flex h-[58px] w-full cursor-not-allowed items-center justify-center gap-3.5 rounded-[12px] bg-[linear-gradient(135deg,#D83539_0%,#A91D21_100%)] px-6 text-[18px] font-normal text-white opacity-75 shadow-[0_18px_38px_rgba(179,25,30,0.22),0_0_24px_rgba(255,0,0,0.10)] sm:w-[182px] xl:h-[67px] xl:text-[20px]"
                  >
                    <Mail
                      className="h-6 w-6 shrink-0 stroke-[1.8] xl:h-[27px] xl:w-[27px]"
                      aria-hidden="true"
                    />
                    <span>{contact.buttonLabel}</span>
                  </button>
                )}

                <div className="flex w-full items-center gap-3 sm:w-auto sm:gap-4 xl:gap-[21px]">
                  {socialLinks.map((social) => {
                    const icon = SOCIAL_ICONS[social.id];

                    return social.href ? (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="inline-flex h-[58px] flex-1 items-center justify-center rounded-[12px] border-2 border-white/13 bg-white/[0.018] text-[#F2F2F2] shadow-[inset_0_0_18px_rgba(255,255,255,0.015)] transition-[transform,border-color,color,box-shadow] duration-[220ms] hover:-translate-y-0.5 hover:border-[rgba(239,49,53,0.65)] hover:text-white hover:shadow-[0_0_22px_rgba(239,49,53,0.15)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3A3A] sm:w-[68px] sm:flex-none xl:h-[67px] xl:w-[71px]"
                      >
                        {icon}
                      </a>
                    ) : (
                      <button
                        key={social.id}
                        type="button"
                        disabled
                        aria-disabled="true"
                        aria-label={`${social.label} belum tersedia`}
                        title={`${social.label} belum dikonfigurasi`}
                        className="inline-flex h-[58px] flex-1 cursor-not-allowed items-center justify-center rounded-[12px] border-2 border-white/13 bg-white/[0.018] text-[#F2F2F2] opacity-70 shadow-[inset_0_0_18px_rgba(255,255,255,0.015)] sm:w-[68px] sm:flex-none xl:h-[67px] xl:w-[71px]"
                      >
                        {icon}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </motion.div>

            {/* Right Portrait Frame Column */}
            <motion.div
              initial={prefersReducedMotion ? false : PHOTO_INITIAL}
              whileInView={PHOTO_IN_VIEW}
              viewport={VIEWPORT_ONCE}
              transition={prefersReducedMotion ? INSTANT_TRANSITION : PHOTO_TRANSITION}
              className="relative mx-auto w-full max-w-[434px] lg:ml-auto lg:mr-0"
            >
              {PHOTO_DECOR}

              <div className="relative z-[7] aspect-[434/449] w-full overflow-hidden rounded-[16px] border-2 border-[rgba(255,45,45,0.82)] bg-[linear-gradient(135deg,rgba(50,30,31,0.78)_0%,rgba(18,18,18,0.98)_100%)] shadow-[0_0_26px_rgba(255,40,40,0.18),0_28px_65px_rgba(0,0,0,0.48)]">
                {profileImage.src ? (
                  <Image
                    src={profileImage.src}
                    alt={profileImage.alt || "Foto profil Kelpinn"}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 520px, 434px"
                    className="object-contain object-bottom"
                  />
                ) : (
                  PORTRAIT_PLACEHOLDER
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

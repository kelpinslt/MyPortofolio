import Image from "next/image";
import { BookOpen, FolderGit2, Globe2 } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

export interface ProjectCardProps {
  project: ProjectItem;
  caseStudyLabel?: string;
  websiteLabel?: string;
  priority?: boolean;
}

export function ProjectCard({
  project,
  caseStudyLabel = "View Case Study",
  websiteLabel = "Visit Website",
  priority = false,
}: ProjectCardProps) {
  const {
    title,
    description,
    image,
    imageAlt,
    technologies,
    caseStudyUrl,
    websiteUrl,
  } = project;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[rgba(185,28,28,0.43)] bg-gradient-to-b from-[#0E0D0D] to-[#080808] p-[9px] shadow-[0_8px_25px_rgba(0,0,0,0.55),0_0_17px_rgba(239,43,43,0.09)] transition-all duration-300 hover:-translate-y-[7px] hover:scale-[1.012] hover:border-[rgba(239,43,43,0.76)] hover:shadow-[0_15px_36px_-8px_rgba(239,43,43,0.18)]">
      {/* Project Image Frame */}
      <div className="relative aspect-[2.289/1] w-full overflow-hidden rounded-[9px] border border-[rgba(185,28,28,0.17)] bg-[#111111] shadow-[0_6px_15px_-4px_rgba(0,0,0,0.66)]">
        {image ? (
          <Image
            src={image}
            alt={imageAlt || title}
            fill
            priority={priority}
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
            className="object-cover object-center opacity-[0.92] saturate-90 contrast-105 brightness-90 transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          /* Visual Fallback Placeholder for image: null (Dark-red gradient) */
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#180608] via-[#0B0B0B] to-[#2A080C] p-4 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(185,28,28,0.35)] bg-[rgba(185,28,28,0.12)] text-[#FF2D2D]">
                <FolderGit2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="line-clamp-1 text-[11px] font-medium text-[#A3A3A3]">
                {title}
              </span>
            </div>
          </div>
        )}
        {/* Subtle Bottom Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[9px] bg-gradient-to-b from-transparent via-[rgba(0,0,0,0.07)] to-[rgba(0,0,0,0.22)]"
        />
      </div>

      {/* Content Body */}
      <div className="mt-3 flex flex-1 flex-col gap-2 px-2 pb-1.5">
        <h3 className="line-clamp-1 text-[16px] font-semibold leading-[22px] tracking-[-0.25px] text-[#F5F5F5] transition-colors duration-200 group-hover:text-[#FF2D2D]">
          {title}
        </h3>

        <p className="line-clamp-2 text-[12px] font-normal leading-[18px] text-[#A3A3A3] opacity-[0.92]">
          {description}
        </p>

        {/* Technology Badges */}
        <div className="mt-0.5 flex flex-wrap gap-1.5">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="inline-flex h-[22px] items-center rounded-[4px] border border-[rgba(185,28,28,0.62)] bg-[rgba(20,10,10,0.82)] px-2 py-[3px] text-[10px] font-normal leading-[14px] text-[#BDBDBD] shadow-[0_0_6px_rgba(239,43,43,0.04)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-auto flex items-center gap-2.5 pt-3">
          {caseStudyUrl ? (
            <a
              href={caseStudyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[34px] flex-1 items-center justify-center gap-2 rounded-[6px] border border-[#C91D1D] bg-gradient-to-b from-[rgba(127,29,29,0.22)] to-[rgba(60,8,8,0.30)] px-3 py-2 text-[11px] font-medium leading-4 text-[#FF2D2D] shadow-[0_0_13px_rgba(239,43,43,0.19)] transition-all hover:border-[#FF4343] hover:bg-[rgba(239,43,43,0.16)] hover:text-[#FF4343] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2D2D]"
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0 stroke-[2]" aria-hidden="true" />
              <span className="truncate">{caseStudyLabel}</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="flex h-[34px] flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-[6px] border border-[#C91D1D]/70 bg-gradient-to-b from-[rgba(127,29,29,0.18)] to-[rgba(60,8,8,0.24)] px-3 py-2 text-[11px] font-medium leading-4 text-[#FF2D2D] opacity-65 shadow-[0_0_13px_rgba(239,43,43,0.12)]"
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0 stroke-[2]" aria-hidden="true" />
              <span className="truncate">{caseStudyLabel}</span>
            </button>
          )}

          {websiteUrl ? (
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[34px] flex-1 items-center justify-center gap-2 rounded-[6px] border border-[rgba(255,255,255,0.22)] bg-[rgba(12,12,12,0.86)] px-3 py-2 text-[11px] font-medium leading-4 text-[#D4D4D4] shadow-[0_4px_11px_-4px_rgba(0,0,0,0.60)] transition-all hover:border-[rgba(255,255,255,0.4)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2D2D]"
            >
              <Globe2 className="h-3.5 w-3.5 shrink-0 stroke-[2]" aria-hidden="true" />
              <span className="truncate">{websiteLabel}</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="flex h-[34px] flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-[6px] border border-[rgba(255,255,255,0.18)] bg-[rgba(12,12,12,0.86)] px-3 py-2 text-[11px] font-medium leading-4 text-[#D4D4D4] opacity-65 shadow-[0_4px_11px_-4px_rgba(0,0,0,0.60)]"
            >
              <Globe2 className="h-3.5 w-3.5 shrink-0 stroke-[2]" aria-hidden="true" />
              <span className="truncate">{websiteLabel}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

import Image from "next/image";
import { Award, CalendarDays, ExternalLink } from "lucide-react";
import type { CertificateItem } from "@/data/certificates";

export interface CertificateCardProps {
  certificate: CertificateItem;
  className?: string;
  priority?: boolean;
}

export function CertificateCard({
  certificate,
  className = "",
  priority = false,
}: CertificateCardProps) {
  const { organization, category, issuedDate, image, imageAlt, credentialUrl } =
    certificate;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[rgba(239,32,39,0.38)] bg-gradient-to-b from-[rgba(13,10,10,0.95)] to-[rgba(6,6,6,0.98)] p-[13px] shadow-[0_8px_24px_-5px_rgba(0,0,0,0.72),0_0_15px_rgba(239,32,39,0.065)] transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.012] hover:border-[rgba(239,32,39,0.78)] hover:shadow-[0_12px_28px_-6px_rgba(239,32,39,0.22)] sm:px-[18px] sm:py-[14px] ${className}`}
    >
      {/* Certificate Image Frame */}
      <div className="relative aspect-[1.815/1] w-full overflow-hidden rounded-[10px] border border-[rgba(255,255,255,0.13)] bg-[#0D0A0A] shadow-[0_5px_12px_-4px_rgba(0,0,0,0.75)]">
        {image ? (
          <Image
            src={image}
            alt={imageAlt || organization}
            fill
            priority={priority}
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
            className="object-cover object-center opacity-[0.97] transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          /* Visual Fallback Placeholder for image: null (Dark-red gradient) */
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1A0608] via-[#0D0A0A] to-[#2B080D] p-4 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(239,32,39,0.4)] bg-[rgba(239,32,39,0.12)] text-[#FF3037]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="line-clamp-1 text-[11px] font-medium text-[#B3B3B3]">
                {organization}
              </span>
            </div>
          </div>
        )}
        {/* Subtle Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[10px] bg-gradient-to-b from-transparent via-[rgba(0,0,0,0.015)] to-[rgba(0,0,0,0.085)]"
        />
      </div>

      {/* Card Info Section */}
      <div className="mt-2 flex flex-1 flex-col gap-1.5">
        {/* Organization Name */}
        <h3 className="line-clamp-1 text-[16px] font-medium leading-[22px] tracking-[-0.2px] text-[#F1F1F1] transition-colors duration-200 group-hover:text-[#FF3037] sm:text-[17px]">
          {organization}
        </h3>

        {/* Category Badge */}
        <div className="flex items-center">
          <span className="inline-flex h-[23px] max-w-[170px] items-center justify-center rounded-[5px] border border-[rgba(239,32,39,0.60)] bg-[rgba(70,6,9,0.25)] px-[9px] py-[3px] text-[11px] font-normal leading-4 text-[#FF3037] shadow-[0_0_7px_rgba(239,32,39,0.07)]">
            <span className="truncate">{category}</span>
          </span>
        </div>

        {/* Date Row & Credential Action */}
        <div className="mt-auto flex items-center gap-2 pt-1 text-[#B3B3B3]">
          <CalendarDays
            className="h-[15px] w-[15px] shrink-0 stroke-[1.7] text-[#B3B3B3] opacity-[0.87]"
            aria-hidden="true"
          />
          <span className="line-clamp-1 text-[12px] leading-[18px] opacity-90">
            {issuedDate}
          </span>

          {credentialUrl ? (
            <a
              href={credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Lihat kredensial ${organization}`}
              className="ml-auto inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] border border-[rgba(239,32,39,0.45)] bg-[rgba(70,6,9,0.25)] text-[#FF3037] transition-colors hover:border-[#FF2A31] hover:bg-[rgba(239,32,39,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF2027]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              aria-label={`Kredensial ${organization} belum tersedia`}
              className="ml-auto inline-flex h-6 w-6 shrink-0 cursor-not-allowed items-center justify-center rounded-[5px] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] text-[#8A8A8A] opacity-55"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

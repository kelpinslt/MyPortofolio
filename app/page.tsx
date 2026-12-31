import Navbar from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/abouts/AboutSection";
import { CertificatesSection } from "@/components/sections/certificates/CertificatesSection";
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { ProjectsSection } from "@/components/sections/projects/ProjectsSection";
import { SkillsSection } from "@/components/sections/skills/SkillsSection";

export default function Home() {
  return (
    <div
      id="top"
      className="relative min-h-screen bg-[#020202] text-[#F5F5F5] selection:bg-[#EF2B2B] selection:text-white"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:border focus:border-[#EF2B2B] focus:bg-[#040000] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF2B2B]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificatesSection />
      </main>

      <footer className="border-t border-[#520000]/45 bg-[#020202] py-6">
        <div className="mx-auto flex w-full max-w-[var(--container-max-width)] flex-col items-center justify-between gap-2 px-4 text-xs text-[#8A8A8A] sm:flex-row sm:px-6 xl:px-8">
          <p>Kelpinn Portfolio</p>
          <a
            href="#top"
            className="rounded-sm text-[#A3A3A3] transition-colors duration-200 hover:text-[#FF2D2D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF2B2B]"
          >
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}

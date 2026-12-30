"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { heroData } from "@/data/hero";
import { navigationItems } from "@/data/navigation";

const DEFAULT_ACTIVE_ID = navigationItems[0].id;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(DEFAULT_ACTIVE_ID);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Close mobile menu if viewport expands to desktop/tablet
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // Track active section while scrolling (default stays on "about")
  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;

      const sections = navigationItems
        .map((item) => {
          const sectionId = item.href.replace(/^#/, "");
          const element = document.getElementById(sectionId);
          return element ? { id: item.id, element } : null;
        })
        .filter((entry): entry is { id: (typeof navigationItems)[number]["id"]; element: HTMLElement } => entry !== null);

      if (sections.length === 0) return;

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      if (nearBottom) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      const triggerY = window.innerHeight * 0.35;
      let currentId: string = DEFAULT_ACTIVE_ID;

      for (const section of sections) {
        if (section.element.getBoundingClientRect().top <= triggerY) {
          currentId = section.id;
        }
      }

      setActiveId(currentId);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-[10px] z-[50] mx-auto w-full max-w-[var(--container-max-width)] px-[10px] md:top-[14px] md:px-[14px] lg:px-4 xl:px-3">
      <nav
        aria-label="Main navigation"
        className="flex h-[64px] w-full items-center justify-between rounded-[14px] border border-[#520000] bg-[#040000] px-[20px] text-white transition-colors duration-200 hover:border-[#780000] md:h-[72px] md:px-[28px] lg:h-[78px] lg:px-[34px] xl:h-[91px] xl:pl-[42px] xl:pr-[86px]"
      >
        {/* Brand */}
        <a
          href="#top"
          onClick={() => handleNavClick(DEFAULT_ACTIVE_ID)}
          className="flex shrink-0 items-center gap-3.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-[#BD1219] md:gap-5 xl:gap-6"
        >
          <span className="font-['Georgia','Times_New_Roman',serif] text-[30px] font-bold leading-none text-white md:text-[34px] xl:text-[40px]">
            {heroData.brand.initial}
          </span>
          <span className="whitespace-nowrap text-[15px] font-normal leading-none text-white xl:text-[16px]">
            {heroData.brand.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden h-full items-center md:flex md:gap-[34px] lg:gap-[52px] xl:gap-[100px]">
          {navigationItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="relative flex h-full items-center">
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => handleNavClick(item.id)}
                  className={`whitespace-nowrap rounded-sm text-[14px] font-normal leading-[20px] transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-[#BD1219] ${
                    isActive
                      ? "text-white opacity-100"
                      : "text-white opacity-[0.92] hover:opacity-100"
                  }`}
                >
                  {item.label}
                </a>

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-1/2 h-[2px] w-[56px] -translate-x-1/2 bg-[#BD1219] shadow-[0_0_8px_rgba(189,18,25,0.45)] lg:w-[68px] xl:w-[79px]"
                  >
                    <span className="absolute left-1/2 top-1/2 h-[4px] w-[4px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF1A1A] shadow-[0_0_6px_rgba(255,26,26,0.9)]" />
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-white transition-colors hover:text-[#EF1B24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BD1219] md:hidden"
        >
          {isOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation Dropdown Panel */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="mt-2 rounded-[14px] border border-[#520000] bg-[#040000] p-3 text-white shadow-[0_12px_32px_rgba(0,0,0,0.8)] md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navigationItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-[8px] border px-4 py-2.5 text-[14px] font-normal leading-[20px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BD1219] ${
                      isActive
                        ? "border-[#520000] bg-[#140202] text-white"
                        : "border-transparent text-white/90 hover:border-[#3A0000] hover:bg-[#0D0202] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#BD1219] shadow-[0_0_8px_rgba(189,18,25,0.8)]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}

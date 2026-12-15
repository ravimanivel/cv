"use client";

import * as React from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_PROFILE } from "@/data/profile";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("home");
  const [scrolled, setScrolled] = React.useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (window.scrollY < 120) {
        setActiveSection("home");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 120) {
          setActiveSection("home");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      event.preventDefault();
      setMobileOpen(false);
      setActiveSection(targetId);
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-200",
        scrolled
          ? "border-b border-zinc-200/80 bg-white/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#09090b]/85"
          : "border-b border-transparent bg-white/75 backdrop-blur-sm dark:bg-[#09090b]/75"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-10">
        {/* Zone 1: Minimal Personal Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="font-display text-[15px] font-bold tracking-[0.06em] text-[#111113] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 dark:text-[#f4f4f5]"
        >
          {SITE_PROFILE.wordmark}
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200",
                  isActive
                    ? "text-[#111113] dark:text-[#f4f4f5]"
                    : "text-zinc-500 hover:text-[#111113] dark:text-zinc-400 dark:hover:text-[#f4f4f5]"
                )}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#1d4ed8] dark:bg-[#3b82f6]"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle, Resume Action & Mobile Trigger */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          <ThemeToggle />

          <a
            href={SITE_PROFILE.resumePath}
            download={SITE_PROFILE.resumeFileName}
            className="hidden h-10 items-center gap-2 rounded-lg bg-[#111113] px-4 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#27272a] active:scale-[0.98] sm:inline-flex dark:bg-[#f4f4f5] dark:text-[#09090b] dark:hover:bg-white"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.9} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-950 md:hidden dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
          >
            {mobileOpen ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
            ) : (
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none h-[2px] w-full origin-left bg-[#1d4ed8]/85 dark:bg-[#3b82f6]/90"
      />

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100dvh-64px)] overflow-y-auto border-b border-zinc-200 bg-white px-5 pt-3 pb-6 shadow-md md:hidden dark:border-zinc-800 dark:bg-[#09090b]"
          >
            <div className="mx-auto flex max-w-[1200px] flex-col divide-y divide-zinc-100 dark:divide-zinc-900">
              {NAV_ITEMS.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      "flex min-h-[48px] items-center justify-between text-base font-medium transition-colors",
                      isActive
                        ? "text-[#1d4ed8] dark:text-[#60a5fa]"
                        : "text-zinc-700 hover:text-[#111113] dark:text-zinc-300 dark:hover:text-[#f4f4f5]"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="font-mono text-xs text-zinc-400">
                        Current
                      </span>
                    ) : null}
                  </a>
                );
              })}
              <div className="pt-4">
                <a
                  href={SITE_PROFILE.resumePath}
                  download={SITE_PROFILE.resumeFileName}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#111113] px-5 text-sm font-medium text-white transition-colors hover:bg-[#27272a] dark:bg-[#f4f4f5] dark:text-[#09090b] dark:hover:bg-white"
                >
                  <Download className="h-4 w-4" strokeWidth={1.9} />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

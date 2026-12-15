"use client";

import { ArrowUp } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-zinc-200/80 bg-white dark:border-zinc-800/80 dark:bg-[#09090b]">
      <div className="mx-auto max-w-[1200px] px-6 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-base font-semibold tracking-tight text-[#111113] dark:text-[#f4f4f5]">
              Ravi M.
            </p>
            <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
              Designed and developed with precision.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600 dark:text-zinc-400">
            <a
              href={SITE_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center transition-colors hover:text-[#111113] dark:hover:text-[#f4f4f5]"
            >
              GitHub
            </a>
            <a
              href={SITE_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center transition-colors hover:text-[#111113] dark:hover:text-[#f4f4f5]"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${SITE_PROFILE.email}`}
              className="inline-flex min-h-[40px] items-center transition-colors hover:text-[#111113] dark:hover:text-[#f4f4f5]"
            >
              Email
            </a>
            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="group inline-flex min-h-[40px] items-center gap-1.5 font-medium text-[#111113] transition-colors hover:text-[#1d4ed8] dark:text-zinc-200 dark:hover:text-[#60a5fa]"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                strokeWidth={1.9}
              />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-zinc-200/70 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center dark:border-zinc-800/70 dark:text-zinc-400">
          <p className="tabular-nums">
            © {currentYear} {SITE_PROFILE.name}. All rights reserved.
          </p>
          <p>{SITE_PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}

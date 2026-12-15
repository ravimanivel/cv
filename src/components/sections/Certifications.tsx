"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CERTIFICATION_FILTERS,
  CERTIFICATIONS_LIST,
  type CertificationFilter,
} from "@/data/certifications";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Certifications() {
  const [activeFilter, setActiveFilter] =
    React.useState<CertificationFilter>("All");

  const filteredCertifications = React.useMemo(() => {
    if (activeFilter === "All") return CERTIFICATIONS_LIST;
    return CERTIFICATIONS_LIST.filter(
      (item) => item.filterGroup === activeFilter
    );
  }, [activeFilter]);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-20 border-b border-zinc-200/80 bg-[#f7f8fa] py-20 sm:py-28 lg:py-32 dark:border-zinc-800/80 dark:bg-[#111114]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              id="certifications-heading"
              eyebrow="Certifications & Workshops"
              title="Verified credentials and continuous technical depth."
              description="Courses, industry conclaves, and national-level workshops completed across React, AWS AI, DevOps, cybersecurity, and web fundamentals."
            />

            <p className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
              {filteredCertifications.length} of {CERTIFICATIONS_LIST.length}{" "}
              credentials
            </p>
          </div>

          {/* Accenture-inspired Sliding Indicator Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter certifications by domain"
            className="mt-10 flex items-center gap-1 overflow-x-auto border-b border-zinc-200/80 pb-3 [-ms-overflow-style:none] [scrollbar-width:none] dark:border-zinc-800/80 [&::-webkit-scrollbar]:hidden"
          >
            {CERTIFICATION_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "relative min-h-[40px] cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200",
                    isActive
                      ? "text-[#111113] dark:text-[#f4f4f5]"
                      : "text-zinc-500 hover:text-[#111113] dark:text-zinc-400 dark:hover:text-[#f4f4f5]"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="cert-filter-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-x-1 -bottom-[13px] h-[2px] bg-[#1d4ed8] dark:bg-[#3b82f6]"
                    />
                  ) : null}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Architectural Editorial Certification Directory (Zero 3D View Button) */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredCertifications.map((cert, idx) => (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(idx * 0.025, 0.18),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  "group relative flex flex-col justify-between border-b border-zinc-200/80 py-7 transition-colors duration-200 hover:bg-white/70 dark:border-zinc-800/80 dark:hover:bg-zinc-900/40",
                  idx % 2 === 0
                    ? "md:border-r md:pr-10 md:pl-4"
                    : "md:pl-10 md:pr-4"
                )}
              >
                {/* Accenture-style Top Hairline Sweep on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#1d4ed8] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 dark:bg-[#3b82f6]"
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                    <span className="text-[#1d4ed8] dark:text-[#60a5fa]">
                      {cert.date}
                    </span>
                    <span>{cert.category}</span>
                  </div>

                  <h3 className="mt-3 text-[17px] leading-snug font-semibold tracking-tight text-[#111113] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 dark:text-[#f4f4f5]">
                    {cert.title}
                  </h3>

                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {cert.issuer}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

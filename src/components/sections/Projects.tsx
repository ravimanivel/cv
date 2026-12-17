"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { ADDITIONAL_PROJECTS, FEATURED_PROJECTS } from "@/data/projects";
import type { ProjectItem } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectShowcase } from "@/components/ui/ProjectShowcase";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const PROJECT_FILTERS = [
  "All Projects",
  "Desktop Apps",
  "AI & FinTech",
  "Enterprise Systems",
] as const;

type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export function Projects() {
  const [activeFilter, setActiveFilter] =
    React.useState<ProjectFilter>("All Projects");
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectItem | null>(null);

  const visibleProjects = React.useMemo(() => {
    if (activeFilter === "All Projects") return FEATURED_PROJECTS;
    if (activeFilter === "Desktop Apps") {
      return FEATURED_PROJECTS.filter((p) =>
        ["chrome-glass-browser"].includes(p.id)
      );
    }
    if (activeFilter === "AI & FinTech") {
      return FEATURED_PROJECTS.filter((p) =>
        [
          "agentguard-ai-payment-firewall",
          "sbfr-digital-banking-platform",
          "finora-personal-finance-manager",
        ].includes(p.id)
      );
    }
    return FEATURED_PROJECTS.filter((p) =>
      ["institutional-erp-system", "exam-invigilator-allocation"].includes(p.id)
    );
  }, [activeFilter]);

  React.useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-b border-zinc-200/80 bg-[#f7f8fa] py-20 sm:py-28 lg:py-32 dark:border-zinc-800/80 dark:bg-[#111114]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              id="projects-heading"
              eyebrow="Selected Projects"
              title="Systems built for real operational workflows."
              description="A curated selection of AI security prototypes, digital banking systems, institutional ERP platforms, and full-stack web applications."
            />

            {/* Interactive Executive Domain Filter */}
            <div
              role="tablist"
              aria-label="Filter featured projects"
              className="flex items-center gap-1 overflow-x-auto border-b border-zinc-200/80 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] dark:border-zinc-800/80 [&::-webkit-scrollbar]:hidden"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={cn(
                      "relative min-h-[40px] cursor-pointer px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200",
                      isActive
                        ? "text-[#111113] dark:text-[#f4f4f5]"
                        : "text-zinc-500 hover:text-[#111113] dark:text-zinc-400 dark:hover:text-[#f4f4f5]"
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="project-filter-underline"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-x-1 -bottom-[9px] h-[2px] bg-[#1d4ed8] dark:bg-[#3b82f6]"
                      />
                    ) : null}
                    <span>{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Large Alternating Editorial Project Showcases */}
        <motion.div
          layout
          className="mt-10 divide-y divide-zinc-200/80 border-t border-zinc-200/80 lg:mt-14 dark:divide-zinc-800/80 dark:border-zinc-800/80"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project, index) => (
              <ProjectShowcase
                key={project.id}
                project={project}
                reversed={index % 2 === 1}
                onInspectImage={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Additional Verified Work Index */}
        <Reveal className="mt-16 border-t border-zinc-200/80 pt-14 dark:border-zinc-800/80">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h3 className="text-lg font-semibold tracking-tight text-[#111113] dark:text-[#f4f4f5]">
              Additional Selected Work
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Earlier production utilities and institutional tools
            </p>
          </div>

          <div className="mt-6 divide-y divide-zinc-200/70 border-t border-zinc-200/70 dark:divide-zinc-800/70 dark:border-zinc-800/70">
            {ADDITIONAL_PROJECTS.map((item) => (
              <div
                key={item.title}
                className="group relative grid grid-cols-1 gap-3 py-5 transition-colors duration-200 hover:bg-white/60 sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-3 dark:hover:bg-zinc-900/40"
              >
                <div className="sm:col-span-4">
                  <p className="font-medium text-[#111113] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 dark:text-zinc-100">
                    {item.title}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {item.stack}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-zinc-600 sm:col-span-5 dark:text-zinc-400">
                  {item.description}
                </p>
                <div className="flex items-center gap-4 sm:col-span-3 sm:justify-end">
                  {item.liveUrl ? (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-[#111113] transition-colors hover:text-[#1d4ed8] dark:text-zinc-200 dark:hover:text-[#60a5fa]"
                    >
                      <span>Live</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        strokeWidth={1.8}
                      />
                    </a>
                  ) : null}
                  {item.githubUrl ? (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-zinc-500 transition-colors hover:text-[#111113] dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        strokeWidth={1.8}
                      />
                    </a>
                  ) : null}
                  {!item.liveUrl && !item.githubUrl ? (
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      Institutional
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Fullscreen Lightbox Preview Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} image preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-xl border border-zinc-800 bg-[#09090b] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-zinc-800 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-zinc-100 sm:text-base">
                    {selectedProject.title}
                  </p>
                  <p className="font-mono text-xs text-zinc-400 tabular-nums">
                    {selectedProject.category} · {selectedProject.year}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close image preview"
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
                >
                  <X className="h-4 w-4" strokeWidth={1.9} />
                </button>
              </div>

              <div className="relative aspect-[16/9] w-full bg-zinc-950">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1024px"
                  className="object-contain"
                  priority
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 px-5 py-3.5 text-xs text-zinc-400">
                <span className="font-mono">
                  {selectedProject.technologies.join(" · ")}
                </span>
                <div className="flex items-center gap-4">
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-zinc-100 hover:text-[#60a5fa]"
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-zinc-300 hover:text-white"
                    >
                      <span>Source Code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

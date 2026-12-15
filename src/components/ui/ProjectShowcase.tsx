"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import type { ProjectItem } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectShowcaseProps {
  project: ProjectItem;
  reversed?: boolean;
  onInspectImage?: (project: ProjectItem) => void;
}

export function ProjectShowcase({
  project,
  reversed = false,
  onInspectImage,
}: ProjectShowcaseProps) {
  const [imageError, setImageError] = React.useState(false);
  const articleRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ["start end", "end start"],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <motion.article
      ref={articleRef}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 items-center gap-10 py-14 first:pt-8 lg:grid-cols-12 lg:gap-14 lg:py-20"
    >
      {/* Visual Column with Subtle Scroll Parallax */}
      <div
        className={cn(
          "lg:col-span-7",
          reversed ? "lg:order-2" : "lg:order-1"
        )}
      >
        <div className="group relative overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100 transition-colors duration-300 hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-zinc-900 dark:hover:border-zinc-700">
          {!imageError ? (
            <button
              type="button"
              onClick={() => onInspectImage?.(project)}
              aria-label={`Inspect ${project.title} preview`}
              className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden text-left"
            >
              <motion.div
                style={{ y: imageParallaxY }}
                className="relative -inset-y-4 h-[calc(100%+2rem)] w-full"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  onError={() => setImageError(true)}
                />
              </motion.div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/70 text-white opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100"
              >
                <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </button>
          ) : (
            <div className="flex aspect-[16/10] w-full flex-col justify-between bg-gradient-to-br from-zinc-100 to-zinc-200/70 p-8 dark:from-zinc-900 dark:to-zinc-950">
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                {project.index} / {project.category}
              </span>
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {project.title}
                </p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {project.technologies.slice(0, 4).join(" · ")}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Editorial Narrative Column */}
      <div
        className={cn(
          "lg:col-span-5",
          reversed ? "lg:order-1" : "lg:order-2"
        )}
      >
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
          <span className="text-[#1d4ed8] dark:text-[#60a5fa]">
            {project.index}
          </span>
          <span aria-hidden="true">/</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
        </div>

        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[#111113] sm:text-[28px] sm:leading-[1.2] dark:text-[#f4f4f5]">
          {project.title}
        </h3>

        <p className="mt-4 text-[15px] leading-[1.7] text-zinc-600 dark:text-zinc-400">
          {project.summary}
        </p>

        <dl className="mt-6 space-y-4 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
          <div>
            <dt className="text-xs font-semibold tracking-tight text-[#111113] dark:text-zinc-200">
              Engineering Challenge
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {project.challenge}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-tight text-[#111113] dark:text-zinc-200">
              My Contribution
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {project.contribution}
            </dd>
          </div>
        </dl>

        {/* Unboxed Zero-Pill Tech Stack */}
        <p className="mt-5 font-mono text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          {project.technologies.join(" · ")}
        </p>

        {/* Actions or Production Context */}
        <div className="mt-6 flex flex-wrap items-center gap-5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#111113] transition-colors hover:text-[#1d4ed8] dark:text-zinc-100 dark:hover:text-[#60a5fa]"
            >
              <span>Live Demo</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-1.5 left-0 h-[1.5px] origin-left scale-x-0 bg-[#1d4ed8] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 dark:bg-[#60a5fa]"
              />
            </a>
          ) : null}

          {project.secondaryUrl ? (
            <a
              href={project.secondaryUrl.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-[#111113] dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <span>{project.secondaryUrl.label}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </a>
          ) : null}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-[#111113] dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <span>Source Code</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-1.5 left-0 h-[1.5px] origin-left scale-x-0 bg-current transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
            </a>
          ) : null}

          {!project.liveUrl && !project.githubUrl && project.deploymentNote ? (
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {project.deploymentNote}
            </span>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ABOUT_HIGHLIGHTS, SITE_PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function About() {
  const [activePillar, setActivePillar] = React.useState<string>(
    ABOUT_HIGHLIGHTS[0].index
  );

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-b border-zinc-200/80 bg-[#f7f8fa] py-20 sm:py-28 lg:py-32 dark:border-zinc-800/80 dark:bg-[#111114]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                id="about-heading"
                eyebrow="About"
                title="More than just writing code."
              />

              <div className="mt-8 space-y-5 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/80">
                <div>
                  <p className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                    Education · {SITE_PROFILE.education.period}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#111113] dark:text-zinc-200">
                    {SITE_PROFILE.education.degree}
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {SITE_PROFILE.education.institution}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    Core Strengths &amp; Languages
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#111113] dark:text-zinc-200">
                    {SITE_PROFILE.softSkills.join(" · ")}
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                    Languages: {SITE_PROFILE.languages.join(" · ")}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                    Publication · {SITE_PROFILE.publication.year}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#111113] dark:text-zinc-200">
                    &ldquo;{SITE_PROFILE.publication.title}&rdquo;
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {SITE_PROFILE.publication.venue} · DOI{" "}
                    <span className="font-mono tabular-nums">
                      {SITE_PROFILE.publication.doi}
                    </span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="max-w-[65ch] space-y-6 text-base leading-[1.8] text-zinc-700 sm:text-[17px] dark:text-zinc-300">
                <p>
                  I&apos;m a Full Stack Developer with hands-on experience
                  developing and maintaining enterprise applications, ERP
                  platforms, and production systems.
                </p>
                <p>
                  My work spans the complete development lifecycle — from
                  designing user interfaces and building backend services to
                  database management, cloud deployment, and production
                  maintenance.
                </p>
                <p>
                  I enjoy solving real-world engineering problems and building
                  software that makes everyday operations simpler and more
                  efficient.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Accenture-inspired Interactive Editorial Capability Pillars */}
        <div className="mt-16 grid grid-cols-1 border-t border-zinc-200/80 md:grid-cols-3 lg:mt-20 dark:border-zinc-800/80">
          {ABOUT_HIGHLIGHTS.map((highlight) => {
            const isActive = activePillar === highlight.index;
            return (
              <div
                key={highlight.index}
                onMouseEnter={() => setActivePillar(highlight.index)}
                onClick={() => setActivePillar(highlight.index)}
                className={cn(
                  "group relative cursor-pointer border-b border-zinc-200/80 py-8 pr-6 transition-colors duration-200 md:border-b-0 md:px-6 md:first:pl-0 md:last:pr-0 dark:border-zinc-800/80"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="about-pillar-bar"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-1px] left-0 h-[2px] w-full bg-[#1d4ed8] dark:bg-[#3b82f6]"
                  />
                ) : null}

                <span
                  className={cn(
                    "font-mono text-xs font-medium tabular-nums transition-colors duration-200",
                    isActive
                      ? "text-[#1d4ed8] dark:text-[#60a5fa]"
                      : "text-zinc-400 dark:text-zinc-500"
                  )}
                >
                  {highlight.index}
                </span>
                <h3
                  className={cn(
                    "mt-3 text-lg font-semibold tracking-tight transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    isActive
                      ? "translate-x-0.5 text-[#111113] dark:text-[#f4f4f5]"
                      : "text-zinc-700 group-hover:text-[#111113] dark:text-zinc-300 dark:group-hover:text-[#f4f4f5]"
                  )}
                >
                  {highlight.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-zinc-600 dark:text-zinc-400">
                  {highlight.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

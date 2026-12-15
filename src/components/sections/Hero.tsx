"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import { ButtonLink } from "@/components/ui/Button";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const metaY = useTransform(scrollYProgress, [0, 1], [0, 14]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-20 overflow-hidden border-b border-zinc-200/80 bg-white dark:border-zinc-800/80 dark:bg-[#09090b]"
    >
      <div className="mx-auto max-w-[1200px] px-6 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24 lg:px-10 lg:pt-36 lg:pb-28">
        <motion.div style={{ y: headlineY }} className="max-w-4xl">
          {/* Quiet Unboxed Editorial Lead Metadata */}
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className="font-mono text-xs tracking-[0.02em] text-zinc-500 sm:text-[13px] dark:text-zinc-400"
          >
            Full Stack Developer
            <span
              className="mx-2 text-zinc-300 dark:text-zinc-700"
              aria-hidden="true"
            >
              /
            </span>
            Web Developer
            <span
              className="mx-2 text-zinc-300 dark:text-zinc-700"
              aria-hidden="true"
            >
              /
            </span>
            AI Solutions Engineer
          </motion.p>

          {/* Commanding Display Headline */}
          <motion.h1
            id="hero-heading"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease }}
            className="mt-6 font-display text-[clamp(2.35rem,5.4vw,4.35rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-[#111113] dark:text-[#f4f4f5]"
          >
            Building Digital Experiences.
            <br />
            <span className="text-zinc-500 dark:text-zinc-400">
              Engineering Real Solutions.
            </span>
          </motion.h1>

          {/* Personal Introduction & Supporting Narrative */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease }}
            className="mt-8 max-w-2xl space-y-4"
          >
            <p className="text-lg leading-[1.65] font-normal text-zinc-700 sm:text-xl dark:text-zinc-300">
              I&apos;m Ravi M, a Full Stack Developer focused on building
              scalable web applications, enterprise solutions, and reliable
              digital infrastructure.
            </p>
            <p className="text-base leading-[1.7] text-zinc-600 dark:text-zinc-400">
              From frontend experiences to backend architecture and cloud
              infrastructure, I turn complex problems into practical solutions.
            </p>
          </motion.div>

          {/* Primary & Secondary Actions */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease }}
            className="mt-10 flex flex-wrap items-center gap-3.5"
          >
            <ButtonLink
              href="#projects"
              variant="primary"
              size="lg"
              className="group"
            >
              <span>Explore My Work</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={1.85}
              />
            </ButtonLink>

            <ButtonLink
              href={SITE_PROFILE.resumePath}
              download={SITE_PROFILE.resumeFileName}
              variant="secondary"
              size="lg"
              className="group"
            >
              <Download
                className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0.5"
                strokeWidth={1.85}
              />
              <span>Download Resume</span>
            </ButtonLink>
          </motion.div>
        </motion.div>

        {/* Hairline Editorial Meta Strip */}
        <motion.div
          style={{ y: metaY }}
          className="mt-16 grid grid-cols-1 gap-6 border-t border-zinc-200/80 pt-8 sm:grid-cols-3 lg:mt-24 dark:border-zinc-800/80"
        >
          <div className="group transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5">
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              Current Position
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#111113] dark:text-zinc-200">
              {SITE_PROFILE.currentRole}
            </p>
          </div>

          <div className="group transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5">
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              Location
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#111113] dark:text-zinc-200">
              {SITE_PROFILE.shortLocation}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              Profiles
            </p>
            <div className="mt-1.5 flex items-center gap-5 text-sm font-medium">
              <a
                href={SITE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-[#111113] transition-colors hover:text-[#1d4ed8] dark:text-zinc-200 dark:hover:text-[#60a5fa]"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.8}
                />
              </a>
              <a
                href={SITE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-[#111113] transition-colors hover:text-[#1d4ed8] dark:text-zinc-200 dark:hover:text-[#60a5fa]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.8}
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Experience() {
  const [activeId, setActiveId] = React.useState<string>(
    EXPERIENCE_ITEMS[0].id
  );

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-b border-zinc-200/80 bg-white py-20 sm:py-28 lg:py-32 dark:border-zinc-800/80 dark:bg-[#09090b]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow="Experience"
            title="Production engineering in institutional environments."
            description="Chronological record of full-stack development, ERP ownership, third-party integrations, and cloud infrastructure management."
          />
        </Reveal>

        <div className="mt-14 divide-y divide-zinc-200/80 border-t border-zinc-200/80 lg:mt-16 dark:divide-zinc-800/80 dark:border-zinc-800/80">
          {EXPERIENCE_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <article
                key={item.id}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                className="group relative grid grid-cols-1 gap-8 py-12 transition-colors duration-200 lg:grid-cols-12 lg:gap-12 lg:py-16"
              >
                {/* Sliding Executive Focus Line */}
                {isActive ? (
                  <motion.span
                    layoutId="experience-active-line"
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 34,
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-1px] left-0 h-[2px] w-full bg-[#1d4ed8] dark:bg-[#3b82f6]"
                  />
                ) : null}

                {/* Timeline Metadata Column */}
                <div className="lg:col-span-4">
                  <p
                    className={cn(
                      "font-mono text-xs font-medium tabular-nums transition-colors duration-200",
                      isActive
                        ? "text-[#1d4ed8] dark:text-[#60a5fa]"
                        : "text-zinc-500 dark:text-zinc-400"
                    )}
                  >
                    {item.period}
                  </p>
                  <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#111113] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 dark:text-[#f4f4f5]">
                    {item.organization}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    {item.location}
                  </p>
                </div>

                {/* Role & Responsibilities Column */}
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-xl font-semibold tracking-tight text-[#111113] sm:text-2xl dark:text-[#f4f4f5]">
                      {item.role}
                    </h4>
                    {item.isCurrent ? (
                      <span className="font-mono text-xs text-[#1d4ed8] dark:text-[#60a5fa]">
                        Current Role
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.7] text-zinc-600 dark:text-zinc-400">
                    {item.summary}
                  </p>

                  <ul className="mt-6 space-y-3 text-[15px] leading-[1.65] text-zinc-700 dark:text-zinc-300">
                    {item.responsibilities.map((point) => (
                      <li key={point} className="flex items-start gap-3.5">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-[10px] h-1 w-1 shrink-0 rounded-full transition-colors duration-200",
                            isActive
                              ? "bg-[#1d4ed8] dark:bg-[#60a5fa]"
                              : "bg-zinc-400 dark:bg-zinc-600"
                          )}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-7 border-t border-zinc-200/70 pt-4 font-mono text-xs leading-relaxed text-zinc-500 dark:border-zinc-800/70 dark:text-zinc-400">
                    {item.stack.join(" · ")}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

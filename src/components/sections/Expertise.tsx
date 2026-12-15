"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { TECHNOLOGY_CATEGORIES } from "@/data/technologies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Expertise() {
  const [activeCategory, setActiveCategory] = React.useState<string>(
    TECHNOLOGY_CATEGORIES[0].id
  );

  return (
    <section
      id="technologies"
      aria-labelledby="technologies-heading"
      className="scroll-mt-20 border-b border-zinc-200/80 bg-white py-20 sm:py-28 lg:py-32 dark:border-zinc-800/80 dark:bg-[#09090b]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="technologies-heading"
            eyebrow="Technical Expertise"
            title="Tools and technologies I build and operate in production."
            description="A focused stack spanning frontend engineering, backend APIs, data architecture, cloud servers, and continuous delivery."
          />
        </Reveal>

        {/* Interactive Architectural Specification Matrix */}
        <div className="mt-14 divide-y divide-zinc-200/80 border-t border-zinc-200/80 lg:mt-16 dark:divide-zinc-800/80 dark:border-zinc-800/80">
          {TECHNOLOGY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <div
                key={category.id}
                onMouseEnter={() => setActiveCategory(category.id)}
                onClick={() => setActiveCategory(category.id)}
                className="group relative grid cursor-default grid-cols-1 gap-6 py-9 transition-colors duration-200 lg:grid-cols-12 lg:gap-12 lg:py-11"
              >
                {isActive ? (
                  <motion.span
                    layoutId="expertise-active-rule"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 34,
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-1px] left-0 h-[2px] w-full bg-[#1d4ed8] dark:bg-[#3b82f6]"
                  />
                ) : null}

                <div className="lg:col-span-4">
                  <h3
                    className={cn(
                      "text-base font-semibold tracking-tight transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-lg",
                      isActive
                        ? "translate-x-1 text-[#111113] dark:text-[#f4f4f5]"
                        : "text-zinc-700 dark:text-zinc-300"
                    )}
                  >
                    {category.title}
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {category.description}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <ul className="grid grid-cols-2 gap-x-8 gap-y-3.5 sm:grid-cols-3 md:grid-cols-4">
                    {category.items.map((tech) => (
                      <li
                        key={tech}
                        className={cn(
                          "flex items-center text-[15px] font-medium transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1 hover:text-[#1d4ed8] dark:hover:text-[#60a5fa]",
                          isActive
                            ? "text-[#111113] dark:text-zinc-100"
                            : "text-zinc-600 dark:text-zinc-400"
                        )}
                      >
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

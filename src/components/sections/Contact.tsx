"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-white py-20 sm:py-28 lg:py-32 dark:bg-[#09090b]"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Heading & Supporting Narrative */}
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeading
                id="contact-heading"
                eyebrow="Contact"
                title="Have an idea? Let's build something meaningful."
                description="I'm always interested in connecting with developers, engineering teams, and people working on interesting technology projects."
              />
            </Reveal>
          </div>

          {/* Direct Contact Channels with Executive Hairline Sweeps */}
          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <div className="divide-y divide-zinc-200/80 border-t border-b border-zinc-200/80 dark:divide-zinc-800/80 dark:border-zinc-800/80">
                {/* Email Channel */}
                <div className="group relative flex flex-wrap items-center justify-between gap-4 py-5 transition-colors">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-1px] left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#1d4ed8] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 dark:bg-[#3b82f6]"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_PROFILE.email}`}
                      className="mt-1 inline-block break-all text-base font-medium text-[#111113] transition-all duration-200 group-hover:translate-x-1 hover:text-[#1d4ed8] dark:text-[#f4f4f5] dark:hover:text-[#60a5fa]"
                    >
                      {SITE_PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 text-xs font-medium text-zinc-700 transition-all duration-200 hover:border-zinc-300 hover:text-[#111113] active:scale-[0.98] dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1d4ed8] dark:text-[#60a5fa]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Channel */}
                <a
                  href={SITE_PROFILE.phoneHref}
                  className="group relative flex items-center justify-between gap-4 py-5 transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-1px] left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#1d4ed8] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 dark:bg-[#3b82f6]"
                  />
                  <div>
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      Phone
                    </p>
                    <p className="mt-1 font-mono text-base font-medium text-[#111113] tabular-nums transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#1d4ed8] dark:text-[#f4f4f5] dark:group-hover:text-[#60a5fa]">
                      {SITE_PROFILE.phone}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1d4ed8] dark:group-hover:text-[#60a5fa]"
                    strokeWidth={1.8}
                  />
                </a>

                {/* LinkedIn Channel */}
                <a
                  href={SITE_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-between gap-4 py-5 transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-1px] left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#1d4ed8] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 dark:bg-[#3b82f6]"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      LinkedIn
                    </p>
                    <p className="mt-1 break-all text-base font-medium text-[#111113] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#1d4ed8] sm:break-normal dark:text-[#f4f4f5] dark:group-hover:text-[#60a5fa]">
                      linkedin.com/in/ravi-manivel-87887a254
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1d4ed8] dark:group-hover:text-[#60a5fa]"
                    strokeWidth={1.8}
                  />
                </a>

                {/* GitHub Channel */}
                <a
                  href={SITE_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-between gap-4 py-5 transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-1px] left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#1d4ed8] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 dark:bg-[#3b82f6]"
                  />
                  <div>
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      GitHub
                    </p>
                    <p className="mt-1 text-base font-medium text-[#111113] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#1d4ed8] dark:text-[#f4f4f5] dark:group-hover:text-[#60a5fa]">
                      github.com/ravimanivel
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1d4ed8] dark:group-hover:text-[#60a5fa]"
                    strokeWidth={1.8}
                  />
                </a>

                {/* Resume Download */}
                <a
                  href={SITE_PROFILE.resumePath}
                  download={SITE_PROFILE.resumeFileName}
                  className="group relative flex items-center justify-between gap-4 py-5 transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[-1px] left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#1d4ed8] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 dark:bg-[#3b82f6]"
                  />
                  <div>
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      Resume
                    </p>
                    <p className="mt-1 text-base font-medium text-[#111113] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#1d4ed8] dark:text-[#f4f4f5] dark:group-hover:text-[#60a5fa]">
                      Download Curriculum Vitae (PDF)
                    </p>
                  </div>
                  <Download
                    className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-[#1d4ed8] dark:group-hover:text-[#60a5fa]"
                    strokeWidth={1.8}
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

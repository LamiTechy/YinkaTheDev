"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import {
  matchesFilter,
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from "@/data/projects";
import { cn } from "@/lib/cn";

function WorkBrowser({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : [-16, 16],
  );

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-[9px] border border-white/10 bg-surface-2 shadow-[0_36px_80px_-32px_rgba(0,0,0,0.9)]"
    >
      <div className="flex items-center gap-1.5 border-b border-white/8 px-3 py-2.5">
        <span className="h-[7px] w-[7px] rounded-full bg-white/25" />
        <span className="h-[7px] w-[7px] rounded-full bg-white/15" />
        <span className="h-[7px] w-[7px] rounded-full bg-white/15" />
        <span className="ml-2 flex h-[22px] flex-1 items-center overflow-hidden rounded-[4px] bg-void/85 px-2.5 font-mono text-[9px] text-ash">
          {project.id}.yinkathedev.dev
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-void">
        <motion.div
          style={{ y }}
          className="absolute inset-0"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 1024px) 44vw, 92vw"
            className="object-contain"
          />
        </motion.div>
      </div>
    </div>
  );
}

function WorkCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      data-cursor="view"
      className="static mb-5 md:sticky md:mb-8 px-5 md:px-8 lg:px-10"
      style={{ top: `${96 + index * 12}px` }}
    >
      <div className="gradient-border relative overflow-hidden rounded-[10px] border border-white/10 bg-surface-1 shadow-[0_-24px_60px_-30px_rgba(0,0,0,0.8)]">
        <span className="gradient-border-line" aria-hidden />

        <div className="grid gap-7 p-5 md:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          <div className="flex flex-col lg:col-span-5">
            <div className="flex items-center justify-between gap-4 font-mono text-[11px]">
              <span className="text-accent">{project.number}</span>
              <span className="text-ash">
                {project.platform} · {project.year}
              </span>
            </div>

            <h3 className="mt-6 text-[clamp(1.6rem,3.2vw,2.85rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
              {project.title}
            </h3>

            <p className="mt-4 max-w-[48ch] text-[15px] leading-relaxed text-ash">
              {project.description}
            </p>

            <p className="mt-5 font-mono text-[11px] leading-relaxed text-ash">
              {project.tech.join(" / ")}
            </p>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs lg:mt-auto lg:pt-8">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="text-ink underline decoration-accent decoration-1 underline-offset-4 transition-colors hover:text-accent"
              >
                View live ↗
              </a>
              {project.appStore ? (
                <a
                  href={project.appStore}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-ash underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  App Store ↗
                </a>
              ) : null}
              {project.googlePlay ? (
                <a
                  href={project.googlePlay}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-ash underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  Google Play ↗
                </a>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-7">
            <WorkBrowser project={project} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const [filter, setFilter] = useState<"all" | ProjectFilter>("all");
  const visible = projects.filter((project) => matchesFilter(project, filter));

  return (
    <section id="work" className="relative border-b border-white/8">
      <div className="mx-auto w-full max-w-[1500px] px-5 pt-24 md:px-8 md:pt-32 lg:px-10">
        <SectionHeader number="03" title="Selected Work" />

        <div className="mt-9 flex flex-wrap items-center justify-between gap-6 pb-2">
          <div
            className="flex items-center gap-6 font-mono text-xs"
            role="group"
            aria-label="Filter projects by platform"
          >
            {projectFilters.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setFilter(option.id)}
                aria-pressed={filter === option.id}
                className={cn(
                  "rounded-[3px] pb-1 transition-colors",
                  filter === option.id
                    ? "border-b border-accent text-accent"
                    : "border-b border-transparent text-ash hover:text-ink",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>

          <span className="font-mono text-[11px] text-ash" aria-live="polite">
            {String(visible.length).padStart(2, "0")} project
            {visible.length === 1 ? "" : "s"}
          </span>
        </div>
      </div>

      <div
        key={filter}
        className="fade-swap mx-auto w-full max-w-[1500px] pt-6 pb-20 md:pb-28"
      >
        {visible.map((project, index) => (
          <WorkCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

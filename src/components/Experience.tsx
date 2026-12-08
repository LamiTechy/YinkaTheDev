"use client";

import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="relative border-b border-white/8">
      <div className="mx-auto w-full max-w-[1500px] px-5 py-24 md:px-8 md:py-32 lg:px-10">
        <SectionHeader number="05" title="Experience" />

        <div className="mt-12 border-t border-white/8">
          {experience.map((row, index) => (
            <Reveal key={row.period + row.role} delay={index * 60}>
              <div className="grid grid-cols-1 gap-2 border-b border-white/8 py-6 transition-colors duration-300 hover:bg-white/[0.02] md:grid-cols-12 md:gap-6 md:py-8">
                <span className="font-mono text-[11px] text-ash md:col-span-3 md:pt-2">
                  {row.period}
                </span>

                <h3 className="font-display text-[clamp(1.1rem,1.9vw,1.45rem)] font-semibold leading-snug tracking-[-0.02em] text-ink md:col-span-4">
                  {row.role}
                </h3>

                <span className="text-sm text-ink/80 md:col-span-2 md:pt-1.5">
                  {row.place}
                </span>

                <p className="max-w-[46ch] text-sm leading-relaxed text-ash md:col-span-3 md:pt-1.5">
                  {row.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

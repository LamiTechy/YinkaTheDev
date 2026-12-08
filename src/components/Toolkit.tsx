"use client";

import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { toolkit } from "@/data/toolkit";

export function Toolkit() {
  return (
    <section id="toolkit" className="relative border-b border-white/8">
      <div className="mx-auto w-full max-w-[1500px] px-5 py-24 md:px-8 md:py-32 lg:px-10">
        <SectionHeader number="04" title="Toolkit" />

        <div className="mt-12 border-t border-white/8">
          {toolkit.map((row, index) => (
            <Reveal key={row.id} delay={index * 60}>
              <div className="group relative overflow-hidden border-b border-white/8">
                <span
                  className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  aria-hidden
                />
                <div className="relative flex flex-col gap-2.5 px-1 py-7 transition-colors duration-300 group-hover:text-void md:flex-row md:items-baseline md:justify-between md:gap-10 md:py-9">
                  <h3 className="font-display text-[clamp(1.5rem,4vw,3.1rem)] font-extrabold leading-[1] tracking-[-0.035em] text-ink transition-colors duration-300 group-hover:text-void">
                    {row.name}
                  </h3>
                  <p className="font-mono text-[12px] leading-[1.9] text-ash transition-colors duration-300 group-hover:text-void/75 md:max-w-[58%] md:text-right md:text-[13px]">
                    {row.items.join(" · ")}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

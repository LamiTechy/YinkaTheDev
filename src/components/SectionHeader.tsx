"use client";

import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

interface SectionHeaderProps {
  number: string;
  title: ReactNode;
  className?: string;
}

export function SectionHeader({ number, title, className }: SectionHeaderProps) {
  return (
    <Reveal className={className}>
      <div className="flex items-baseline gap-5 border-t border-white/8 pt-6 md:gap-10">
        <span
          className="font-display text-[clamp(2.75rem,7vw,6rem)] font-extrabold leading-[0.8] tracking-[-0.05em] text-stroke-ash"
          aria-hidden
        >
          {number}
        </span>
        <h2 className="font-display text-[clamp(1.9rem,5vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-ink">
          {title}
        </h2>
      </div>
    </Reveal>
  );
}

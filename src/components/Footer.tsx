"use client";

import { LagosClock } from "@/components/LagosClock";
import { Wordmark } from "@/components/Wordmark";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-void">
      <div className="mx-auto w-full max-w-[1500px] px-5 pb-10 pt-16 md:px-8 md:pb-12 md:pt-20 lg:px-10">
        <a
          href="#top"
          aria-label={`${profile.brand} — back to top`}
          className="block w-fit rounded-[4px]"
        >
          <Wordmark className="block text-[clamp(2.6rem,10.5vw,8.5rem)] leading-[0.92]" />
        </a>

        <p className="mt-5 text-[clamp(1.15rem,2vw,1.6rem)] font-medium tracking-[-0.02em] text-ink">
          {profile.fullName}
        </p>
        <p className="mt-1.5 font-mono text-[11px] text-ash">
          {profile.role} · {profile.location}
        </p>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/8 pt-6 font-mono text-[11px] text-ash">
          <span>© 2026 {profile.fullName}</span>
          <LagosClock />
          <a
            href="#top"
            className="rounded-[3px] transition-colors hover:text-accent"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

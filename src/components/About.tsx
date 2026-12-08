"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { SpotlightTile } from "@/components/SpotlightTile";
import { profile } from "@/data/profile";

interface Token {
  text: string;
  accent: boolean;
}

function buildTokens(): Token[] {
  const tokens: Token[] = [];
  for (const segment of profile.statement) {
    const accent = "accent" in segment && segment.accent;
    const parts = segment.text.split(" ");
    parts.forEach((part, index) => {
      if (part.length > 0) {
        tokens.push({ text: part, accent });
      }
      if (index < parts.length - 1) {
        tokens.push({ text: " ", accent: false });
      }
    });
  }
  return tokens;
}

const tokens = buildTokens();

function StatementWord({
  progress,
  index,
  total,
  accent,
  children,
}: {
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  index: number;
  total: number;
  accent: boolean;
  children: string;
}) {
  const start = Math.max(0, (index - 1) / total);
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start, end], [0.16, 1]);

  return (
    <motion.span
      className={accent ? "text-accent" : "text-ink"}
      style={{ opacity }}
    >
      {children}
    </motion.span>
  );
}

function ScrollStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.55"],
  });

  const className =
    "text-[clamp(1.4rem,2.9vw,2.5rem)] font-medium leading-[1.28] tracking-[-0.02em]";

  if (reduced) {
    return (
      <p ref={ref} className={className}>
        {tokens.map((token, index) => (
          <span
            key={index}
            className={token.accent ? "text-accent" : "text-ink"}
          >
            {token.text}
          </span>
        ))}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      {tokens.map((token, index) => (
        <StatementWord
          key={index}
          progress={scrollYProgress}
          index={index}
          total={tokens.length}
          accent={token.accent}
        >
          {token.text}
        </StatementWord>
      ))}
    </p>
  );
}

function BrowserIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className="h-7 w-7"
      aria-hidden
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="M2.5 9.5h19" />
      <circle cx="5.5" cy="7" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="7" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="11.5" cy="7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className="h-7 w-7"
      aria-hidden
    >
      <rect x="7" y="2.5" width="10" height="19" rx="2.6" />
      <path d="M10.5 18.6h3" />
    </svg>
  );
}

export function About() {
  return (
    <section id="about" className="relative border-b border-white/8">
      <div className="mx-auto w-full max-w-[1500px] px-5 py-24 md:px-8 md:py-32 lg:px-10">
        <SectionHeader number="02" title="About" />

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ScrollStatement />

            <Reveal delay={80}>
              <p className="mt-8 max-w-[52ch] text-[15px] leading-relaxed text-ash md:text-base">
                From client websites in Lagos to apps published on the App Store
                and Google Play — I treat web and mobile as equal halves of the
                same craft, shipping fast without cutting corners on quality.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4 lg:col-span-5">
            <Reveal className="col-span-2 md:col-span-2" delay={40}>
              <SpotlightTile className="h-full min-h-[150px] bg-surface-2 p-5 md:min-h-[170px]">
                <div className="flex h-full flex-col justify-between">
                  <span className="font-mono text-[10px] text-ash">
                    BASED IN
                  </span>
                  <div>
                    <p className="text-[1.6rem] font-semibold leading-none tracking-[-0.03em] text-ink">
                      Lagos
                    </p>
                    <p className="mt-1.5 whitespace-nowrap font-mono text-[10px] text-ash">
                      6.5244° N, 3.3792° E
                    </p>
                  </div>
                  <span className="flex items-center gap-2 font-mono text-[10px] text-accent">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
                    WAT (UTC+1)
                  </span>
                </div>
              </SpotlightTile>
            </Reveal>

            <Reveal className="col-span-2 md:col-span-4" delay={100}>
              <SpotlightTile
                className="h-full min-h-[150px] bg-surface-1 md:min-h-[170px]"
                gradientBorder
              >
                <div className="grid h-full grid-cols-2 divide-x divide-white/8">
                  <div className="flex flex-col justify-between p-5">
                    <span className="text-ink">
                      <BrowserIcon />
                    </span>
                    <div>
                      <p className="text-lg font-semibold tracking-[-0.02em] text-ink">
                        Web
                      </p>
                      <p className="mt-1 font-mono text-[10px] leading-relaxed text-ash">
                        Next.js · React
                        <br />
                        APIs · E-commerce
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between p-5">
                    <span className="text-accent">
                      <PhoneIcon />
                    </span>
                    <div>
                      <p className="text-lg font-semibold tracking-[-0.02em] text-ink">
                        iOS &amp; Android
                      </p>
                      <p className="mt-1 font-mono text-[10px] leading-relaxed text-ash">
                        React Native · Expo
                        <br />
                        Store publishing
                      </p>
                    </div>
                  </div>
                </div>
              </SpotlightTile>
            </Reveal>

            <Reveal className="col-span-2 md:col-span-2" delay={160}>
              <SpotlightTile className="h-full min-h-[150px] bg-surface-3 p-5 md:min-h-[165px]">
                <div className="flex h-full flex-col justify-between">
                  <span className="font-mono text-[10px] text-ash">
                    PROJECTS SHIPPED
                  </span>
                  <CountUp
                    value={profile.projectsShipped}
                    className="font-display text-[clamp(2.75rem,6vw,4rem)] font-extrabold leading-none tracking-[-0.05em] text-accent"
                  />
                  <span className="font-mono text-[10px] text-ash">
                    web + mobile
                  </span>
                </div>
              </SpotlightTile>
            </Reveal>

            <Reveal className="col-span-2 md:col-span-2" delay={200}>
              <SpotlightTile className="h-full min-h-[150px] bg-surface-2 p-5 md:min-h-[165px]">
                <div className="flex h-full flex-col justify-between">
                  <span className="font-mono text-[10px] text-ash">
                    DAILY STACK
                  </span>
                  <p className="font-mono text-[11px] leading-[1.9] text-ink">
                    TypeScript
                    <br />
                    React / Next.js
                    <br />
                    React Native
                    <br />
                    Tailwind CSS
                  </p>
                </div>
              </SpotlightTile>
            </Reveal>

            <Reveal className="col-span-2 md:col-span-2" delay={240}>
              <SpotlightTile className="h-full min-h-[150px] bg-accent p-5 md:min-h-[165px] md:p-6">
                <div className="flex h-full flex-col justify-between gap-4">
                  <span className="font-mono text-[10px] text-void/70">
                    HOW I WORK
                  </span>
                  <p className="max-w-[44ch] text-[15px] font-medium leading-snug text-void md:text-base">
                    {profile.howIWork}
                  </p>
                </div>
              </SpotlightTile>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

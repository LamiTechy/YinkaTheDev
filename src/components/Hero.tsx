"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BrowserMockup, PhoneMockup } from "@/components/DeviceMocks";
import { Marquee } from "@/components/Marquee";
import { Magnetic } from "@/components/Magnetic";
import { profile } from "@/data/profile";

function WordMask({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <span
      className="word-reveal"
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      <span>{children}</span>
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/8"
      aria-label="Introduction"
    >
      <div
        className="glow-lime -top-[22%] left-[8%] h-[70vw] w-[70vw] max-w-[860px] opacity-80 md:-top-[18%]"
        aria-hidden
      />
      <div
        className="glow-lime bottom-[8%] right-[-12%] h-[46vw] w-[46vw] max-w-[560px] opacity-50"
        aria-hidden
      />
      <div className="grid-dots absolute inset-0" aria-hidden />

      <div className="relative mx-auto flex min-h-[calc(100svh-54px)] w-full max-w-[1500px] flex-col px-5 pt-28 md:px-8 md:pt-32 lg:px-10">
        <div className="flex items-start justify-between gap-4">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 rounded-[4px] border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-ink backdrop-blur-md"
          >
            <span className="relative flex h-1.5 w-1.5" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
            </span>
            Available for projects
          </motion.span>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="hidden font-mono text-[11px] text-ash md:block"
            aria-hidden
          >
            01 / Lagos, NG
          </motion.span>
        </div>

        <div className="relative z-10 mt-8 md:mt-11">
          <h1>
            <span className="sr-only">
              YinkaTheDev — Soyemi Mujeeb, full-stack and mobile app developer
            </span>
            <span
              aria-hidden
              className="block text-[clamp(2.5rem,12vw,11rem)] font-extrabold leading-[0.86] tracking-[-0.045em] text-ink"
            >
              <WordMask delay={0}>Yinka</WordMask>
              <WordMask delay={90}>
                <span className="font-serif font-normal italic text-accent">
                  The
                </span>
              </WordMask>
              <WordMask delay={180}>Dev</WordMask>
              <sup
                className="ml-2 align-top font-mono font-normal text-ash"
                style={{ fontSize: "0.13em" }}
              >
                ®
              </sup>
            </span>
          </h1>

          <div className="pointer-events-none absolute right-0 top-0 hidden w-[100px] rotate-[-4deg] sm:right-[2%] sm:block sm:w-[140px] md:right-[6%] md:w-[168px] min-[1680px]:right-[10%] min-[1680px]:w-[clamp(170px,12vw,236px)] min-[1680px]:rotate-[-7deg] min-[1680px]:z-20">
            <div className="overflow-hidden rounded-[6px] border border-white/12 bg-surface-2 shadow-[0_36px_70px_-28px_rgba(0,0,0,0.95)]">
              <Image
                src={profile.portrait}
                alt={profile.portraitAlt}
                width={640}
                height={800}
                priority
                sizes="(min-width: 1680px) 236px, 168px"
                className="h-auto w-full grayscale-[18%] contrast-[1.05]"
              />
              <div className="flex items-center justify-between gap-2 border-t border-white/8 bg-surface-1 px-2 py-1.5 min-[1680px]:px-2.5">
                <span className="font-mono text-[8px] text-accent min-[1680px]:text-[9px]">
                  YinkaTheDev
                </span>
                <span className="font-mono text-[8px] text-ash min-[1680px]:text-[9px]">
                  LAGOS
                </span>
              </div>
            </div>
            <span
              className="absolute -left-3 -top-2.5 h-5 w-14 rotate-[-8deg] bg-accent/85"
              aria-hidden
            />
          </div>

          <div className="mt-8 md:mt-10">
            <div className="flex items-start justify-between gap-4 sm:block">
              <div className="min-w-0 flex-1">
                <p className="text-[clamp(1.55rem,3.4vw,3rem)] font-medium leading-[1.03] tracking-[-0.035em] text-ink">
                  Soyemi Mujeeb.
                </p>
                <p className="mt-2 text-[clamp(0.98rem,1.4vw,1.25rem)] leading-snug text-ash">
                  Full-stack &amp; mobile app developer.
                </p>
                <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-ash md:text-base">
                  {profile.tagline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Magnetic>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-[5px] bg-accent px-5 py-3 font-mono text-[12px] font-medium text-void transition-colors hover:bg-ink"
                    >
                      Let&rsquo;s talk ↗
                    </a>
                  </Magnetic>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 rounded-[5px] border border-white/12 bg-white/[0.03] px-5 py-3 font-mono text-[12px] text-ink transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    Selected work ↓
                  </a>
                </div>
              </div>

              <div className="pointer-events-none relative w-[112px] shrink-0 rotate-[-4deg] sm:hidden">
                <div className="overflow-hidden rounded-[6px] border border-white/12 bg-surface-2 shadow-[0_36px_70px_-28px_rgba(0,0,0,0.95)]">
                  <Image
                    src={profile.portrait}
                    alt={profile.portraitAlt}
                    width={640}
                    height={800}
                    priority
                    sizes="112px"
                    className="h-auto w-full grayscale-[18%] contrast-[1.05]"
                  />
                  <div className="flex items-center justify-between gap-2 border-t border-white/8 bg-surface-1 px-2 py-1.5">
                    <span className="font-mono text-[8px] text-accent">
                      YinkaTheDev
                    </span>
                    <span className="font-mono text-[8px] text-ash">LAGOS</span>
                  </div>
                </div>
                <span
                  className="absolute -left-3 -top-2.5 h-5 w-14 rotate-[-8deg] bg-accent/85"
                  aria-hidden
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-10 flex flex-col gap-5 sm:mt-12 min-[1680px]:hidden">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-ash">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-accent"
              >
                {social.label} ↗
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-accent"
            >
              Email ↗
            </a>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/8 pt-4 font-mono text-[10px] text-ash">
            <span>
              {profile.projectsShipped}+ projects · {profile.yearsBuilding} yrs
              building
            </span>
            <span className="flex items-center gap-2">
              SCROLL
              <span className="relative block h-8 w-px overflow-hidden bg-white/12">
                <span className="absolute inset-x-0 top-0 block h-3 bg-accent animate-scroll-line" />
              </span>
            </span>
          </div>
        </div>

        <div className="pointer-events-none relative z-0 mt-12 hidden h-[300px] sm:h-[340px] min-[1680px]:absolute min-[1680px]:bottom-16 min-[1680px]:right-8 min-[1680px]:mt-0 min-[1680px]:block min-[1680px]:h-[430px] min-[1680px]:w-[min(52%,660px)] min-[1800px]:right-10">
          <PhoneMockup className="absolute bottom-0 right-0 w-[142px] sm:w-[160px] min-[1680px]:w-[196px]" />
          <BrowserMockup className="absolute bottom-[18%] left-0 w-[212px] sm:w-[252px] min-[1680px]:w-[330px]" />
        </div>

        <div
          className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 min-[1680px]:flex"
          aria-hidden
        >
          <span className="font-mono text-[10px] tracking-[0.18em] text-ash">
            SCROLL
          </span>
          <span className="relative block h-12 w-px overflow-hidden bg-white/12">
            <span className="absolute inset-x-0 top-0 block h-5 bg-accent animate-scroll-line" />
          </span>
        </div>
      </div>

      <Marquee />
    </section>
  );
}

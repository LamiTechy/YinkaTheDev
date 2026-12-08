"use client";

import { Magnetic } from "@/components/Magnetic";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { profile } from "@/data/profile";

export function Contact() {
  const email = profile.email;

  return (
    <section id="contact" className="relative overflow-hidden">
      <div
        className="glow-lime bottom-[-38%] left-1/2 h-[75vw] w-[120vw] max-w-[1400px] -translate-x-1/2 opacity-90"
        aria-hidden
      />
      <div className="grid-dots absolute inset-x-0 top-0 h-[60%] opacity-60" aria-hidden />

      <div className="relative mx-auto w-full max-w-[1500px] px-5 py-24 md:px-8 md:py-36 lg:px-10">
        <SectionHeader
          number="06"
          title={
            <>
              Let&rsquo;s build{" "}
              <span className="font-serif font-normal italic text-accent">
                something.
              </span>
            </>
          }
        />

        <Reveal delay={60}>
          <div className="mt-14 md:mt-20">
            <p className="font-mono text-[11px] text-ash">
              New projects, collaborations, ideas —
            </p>

            <Magnetic strength={0.18} className="mt-5 block w-full">
              <a
                href={`mailto:${email}`}
                className="group block w-fit max-w-full rounded-[4px]"
              >
                <span className="relative inline-block max-w-full break-all text-[clamp(1.35rem,5.4vw,4.6rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">
                  <span className="text-ink transition-colors duration-300 group-hover:text-ash">
                    {email}
                  </span>
                  <span
                    aria-hidden
                    className="absolute inset-0 text-accent [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:[clip-path:inset(0_0%_0_0)]"
                  >
                    {email}
                  </span>
                </span>
              </a>
            </Magnetic>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 font-mono text-[13px] md:mt-14">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-[4px] border border-accent/50 bg-accent/10 px-4 py-2.5 text-accent transition-colors hover:bg-accent hover:text-void"
              >
                WhatsApp ↗
              </a>

              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-ash underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {social.label}
                </a>
              ))}

              <span className="text-ash/70">{profile.location}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

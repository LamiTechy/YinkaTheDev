"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Wordmark } from "@/components/Wordmark";
import { useIntro } from "@/lib/intro";

const COUNT_DURATION = 1600;
const EASE = [0.65, 0, 0.35, 1] as const;

export function Preloader() {
  const { completeIntro } = useIntro();
  const [phase, setPhase] = useState<"counting" | "exiting" | "done">(
    "counting",
  );
  const [count, setCount] = useState(0);
  const frameRef = useRef(0);
  const finishedRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;

    if (root.classList.contains("intro-skip")) {
      completeIntro();
      const skipTimer = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(skipTimer);
    }

    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / COUNT_DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setPhase("exiting");
      }
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameRef.current);
  }, [completeIntro]);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      sessionStorage.setItem("ytd:intro", "seen");
    } catch {
      /* ignore */
    }
    completeIntro();
    setPhase("done");
  };

  if (phase === "done") return null;

  return (
    <motion.div
      className="preloader fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-void px-5 py-6 md:px-10 md:py-8"
      initial={false}
      animate={phase === "exiting" ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.95, ease: EASE }}
      onAnimationComplete={() => {
        if (phase === "exiting") finish();
      }}
      aria-hidden={phase === "exiting"}
    >
      <div className="flex items-start justify-between">
        <Wordmark className="text-lg md:text-xl" />
        <span className="font-mono text-[11px] text-ash">Lagos, NG</span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <div className="max-w-[42ch]">
          <p className="font-mono text-[11px] leading-relaxed text-ash">
            Full-stack &amp; mobile app developer
          </p>
          <p className="mt-2 font-mono text-[11px] text-ash/70">
            Building for Africa and beyond
          </p>
        </div>

        <span
          className="font-display text-[clamp(4.5rem,16vw,11rem)] font-extrabold leading-[0.8] tracking-[-0.05em] text-ink tabular-nums"
          aria-hidden
        >
          {count}
          <span className="align-top text-[0.22em] font-mono font-normal text-accent">
            %
          </span>
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-white/8">
        <div
          className="h-full bg-accent transition-[width] duration-100 ease-linear"
          style={{ width: `${count}%` }}
        />
      </div>
    </motion.div>
  );
}

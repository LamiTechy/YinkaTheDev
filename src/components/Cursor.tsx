"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/cn";

const subscribeToPointer = () => () => {};

export function Cursor() {
  const enabled = useSyncExternalStore(
    subscribeToPointer,
    () =>
      window.matchMedia("(any-pointer: fine)").matches ||
      window.matchMedia("(pointer: fine)").matches,
    () => false,
  );
  const [label, setLabel] = useState<string | null>(null);
  const labelRef = useRef<string | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 34, mass: 0.45 });
  const ringY = useSpring(y, { stiffness: 320, damping: 34, mass: 0.45 });

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("custom-cursor");

    const handleMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);

      const target = event.target as HTMLElement | null;
      const host = target?.closest?.("[data-cursor]") as HTMLElement | null;
      const next = host?.dataset.cursor ?? null;

      if (next !== labelRef.current) {
        labelRef.current = next;
        setLabel(next);
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const active = label === "view";

  return (
    <div className="pointer-events-none fixed inset-0 z-[120]" aria-hidden>
      <motion.div
        style={{ x, y }}
        className={cn(
          "absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-200",
          active ? "bg-void" : "bg-accent",
        )}
      />
      <motion.div
        style={{ x: ringX, y: ringY }}
        className={cn(
          "absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-300 ease-out",
          active
            ? "h-[72px] w-[72px] border-accent bg-accent"
            : "h-8 w-8 border-white/30",
        )}
      >
        {active ? (
          <span className="font-mono text-[11px] font-medium tracking-tight text-void">
            View
          </span>
        ) : null}
      </motion.div>
    </div>
  );
}
